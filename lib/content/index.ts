import "server-only";
import { publicContent } from "../site";
import storySnapshot from "./story-snapshot.json";
import { getVisitorUpdates } from "./updates";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { isWordPressConfigured, wpFetch } from "./client";
import { getMockEvents, mockStories } from "./mock";
import { EVENTS_QUERY, STORIES_QUERY } from "./queries";
import { formatShortDate } from "./time";
import type {
  GarnetEvent,
  GarnetStory,
  RoadReport,
  Sourced,
  VisitorStatus,
} from "./types";
import {
  mapEvent,
  mapStory,
  type WpEventsResponse,
  type WpStoriesResponse,
} from "./wordpress";

export * from "./types";
export * from "./time";

/** Cache tags. The WordPress webhook sends these to /api/revalidate. */
export const CONTENT_TAGS = {
  events: "events",
  visitorUpdates: "visitor-updates",
  boardMembers: "board-members",
  visitorStatus: "visitor-status",
  stories: "stories",
  photoGalleries: "photo-galleries",
} as const;

/** A road report older than this is treated as unconfirmed. */
export const ROAD_REPORT_STALE_DAYS = 7;

/**
 * Outage policy:
 * - WordPress not configured → mock data (local development).
 * - Any WordPress error in development → cautious fallback plus a console
 *   warning, so a half-configured local WordPress never blanks the page.
 * - WordPress unreachable during `next build` → cautious fallback, build continues.
 * - WordPress unreachable at production runtime → rethrow. Next.js then keeps
 *   serving the last successfully generated page instead of caching a degraded one.
 */
async function load<T>(
  label: string,
  loader: () => Promise<T>,
  mock: () => T,
  fallback: () => T,
): Promise<Sourced<T>> {
  if (!isWordPressConfigured) return { data: mock(), source: "mock" };
  try {
    return { data: await loader(), source: "wordpress" };
  } catch (error) {
    const isBuild = process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD;
    const isDev = process.env.NODE_ENV !== "production";
    if (isBuild || isDev) {
      console.warn(
        `[content] ${label}: WordPress request failed; using fallback.\n  ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      return { data: fallback(), source: "fallback" };
    }
    throw error;
  }
}

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

export async function getEvents(): Promise<Sourced<GarnetEvent[]>> {
  const result = await load(
    "Events",
    async () => {
      const data = await wpFetch<WpEventsResponse>(EVENTS_QUERY, { tags: [CONTENT_TAGS.events] });
      return (data.events?.nodes ?? []).map(mapEvent).filter((e): e is GarnetEvent => e !== null);
    },
    getMockEvents,
    () => [],
  );
  if (publicContent) {
    result.data = result.data.filter(event => !event.isSample && !/step back in time mock event/i.test(event.title));
  }
  result.data = [...result.data].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
  );
  return result;
}

const DEFAULT_EVENT_LENGTH_MS = 12 * 60 * 60 * 1000;

/** An event stays "upcoming" until it ends (or 12 hours after start if no end is set). */
export function isUpcoming(event: GarnetEvent, now = new Date()): boolean {
  const end = event.endDate
    ? new Date(event.endDate).getTime()
    : new Date(event.startDate).getTime() + DEFAULT_EVENT_LENGTH_MS;
  return end >= now.getTime();
}

export function splitEvents(events: GarnetEvent[], now = new Date()) {
  const upcoming = events.filter((e) => isUpcoming(e, now));
  const recent = events
    .filter((e) => !isUpcoming(e, now))
    .reverse()
    .slice(0, 3);
  return { upcoming, recent };
}

/**
 * Homepage rule: earliest upcoming featured event; otherwise earliest upcoming
 * event; never a past event. Cancelled/postponed events still show, with status.
 */
export function pickHomepageEvent(events: GarnetEvent[], now = new Date()): GarnetEvent | null {
  const upcoming = events.filter((e) => isUpcoming(e, now));
  return upcoming.find((e) => e.featureOnHomepage) ?? upcoming[0] ?? null;
}

// ---------------------------------------------------------------------------
// Road and winter access
// ---------------------------------------------------------------------------

export async function getVisitorStatus(): Promise<Sourced<VisitorStatus | null>> {
  // Free ACF exposes road reports through Current Updates, not an options page.
  const { updates, unavailable } = await getVisitorUpdates();
  const road = updates.find(item => item.category === "road" && !item.sample);
  return {
    source: unavailable ? "fallback" : isWordPressConfigured ? "wordpress" : "mock",
    data: road ? {
      roadStatus: road.title,
      roadNote: road.summary,
      lastVerified: road.verifiedAt || "",
      tone: "caution",
      reportUrl: `/updates#update-${road.id}`,
    } : null,
  };
}

const unavailableReport: RoadReport = {
  status: "Confirm access before leaving",
  note: "Check official BLM visitor information before traveling",
  updatedLabel: "Road report unavailable",
  href: "https://www.blm.gov/visit/garnet-ghost-town",
  tone: "caution",
  needsConfirmation: true,
};

/** Applies the safety rules: missing or stale reports never read as "open". */
export function toRoadReport(status: VisitorStatus | null, now = new Date()): RoadReport {
  if (!status) return unavailableReport;

  const verifiedAt = new Date(status.lastVerified);
  const ageDays = (now.getTime() - verifiedAt.getTime()) / 86_400_000;
  const verifiedLabel = `Verified ${formatShortDate(status.lastVerified)}`;

  if (Number.isNaN(ageDays) || ageDays < 0 || ageDays > ROAD_REPORT_STALE_DAYS) {
    return {
      ...unavailableReport,
      status: "Not recently confirmed",
      updatedLabel: Number.isNaN(ageDays) || ageDays < 0 ? "Road report unavailable" : `Last ${verifiedLabel.toLowerCase()}`,
    };
  }

  return {
    status: status.roadStatus,
    note: status.roadNote,
    updatedLabel: status.isSample ? `Sample report · ${verifiedLabel}` : verifiedLabel,
    href: status.reportUrl || "#conditions",
    tone: status.tone,
  };
}

export async function getRoadReport(): Promise<RoadReport> {
  const { data } = await getVisitorStatus();
  return toRoadReport(data);
}

// ---------------------------------------------------------------------------
// Stories of Garnet
// ---------------------------------------------------------------------------

export async function getStories(): Promise<Sourced<GarnetStory[]>> {
  // An explicit development option previews local snapshot edits without CMS writes.
  // Production ignores this option; configured hosted WordPress stays authoritative.
  const previewSnapshot = process.env.NODE_ENV === "development" &&
    process.env.GARNET_STORY_SOURCE === "snapshot";
  const localCmsInProduction = process.env.NODE_ENV === "production" &&
    new URL(process.env.WORDPRESS_GRAPHQL_URL || "http://unconfigured.invalid").hostname.endsWith(".local");
  if (previewSnapshot || !isWordPressConfigured || localCmsInProduction) {
    const response = storySnapshot.data as WpStoriesResponse;
    const data = (response.garnetStories?.nodes ?? []).map(mapStory)
      .filter((story): story is GarnetStory => story !== null)
      .sort((a, b) => a.startYear - b.startYear || a.title.localeCompare(b.title));
    return { data, source: "fallback" };
  }
  const result = await load(
    "Stories",
    async () => {
      const data = await wpFetch<WpStoriesResponse>(STORIES_QUERY, {
        tags: [CONTENT_TAGS.stories],
      });
      return (data.garnetStories?.nodes ?? [])
        .map(mapStory)
        .filter((s): s is GarnetStory => s !== null);
    },
    () => mockStories,
    () => [],
  );
  result.data = [...result.data].sort(
    (a, b) => a.startYear - b.startYear || a.title.localeCompare(b.title),
  );
  return result;
}

export async function getStory(slug: string): Promise<GarnetStory | null> {
  const { data } = await getStories();
  return data.find((story) => story.slug === slug) ?? null;
}
