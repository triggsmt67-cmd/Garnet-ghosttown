import { navLabels } from "@/lib/navigation";
import { Suspense } from "react";
import { HeroConditions } from "@/components/hero-conditions";
import { getVisitorUpdates } from "@/lib/content/updates";
import { formatEventDate } from "@/lib/content/time";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { CtaLink } from "@/components/cta-link";
import { HomeHero } from "@/components/home-hero";
import { SeasonalFieldGuide } from "@/components/seasonal-field-guide";
import { garnetDay2027, garnetDayHasNotEnded, stepBackInTime2027, stepBackInTimeHasNotEnded } from "@/lib/content/garnet-day";
import { EventThumbnail } from "@/components/event-thumbnail";
import { EventBanner } from "@/components/event-banner";
import { getEvents, getRoadReport, pickHomepageEvent } from "@/lib/content";
import { eventSchema, jsonLd } from "@/lib/content/schema";

// Re-render at least every 2 minutes so road-report staleness and past-event
// cutoffs are re-evaluated even between WordPress webhooks.
export const revalidate = 120;

export const metadata = { alternates: { canonical: "/" } };

const placeSchema = {
  "@context": "https://schema.org",
  "@type": "TouristAttraction",
  name: "Garnet Ghost Town",
  url: "https://garnetghosttown.org/",
  description:
    "A preserved historic mining town in the Garnet Mountains east of Missoula, Montana.",
  geo: {
    "@type": "GeoCoordinates",
    latitude: 46.82559,
    longitude: -113.33945,
  },
  isAccessibleForFree: false,
  publicAccess: true,
};

async function HomeUpdates() {
  const [{ data: events }, { updates }] = await Promise.all([
    getEvents(), getVisitorUpdates(),
  ]);
  const featuredUpdate = updates.find(item => item.featured && item.category !== "meeting" && (!item.stale || item.sample));
  const realEvents = events.filter(event => !event.isSample && !/step back in time mock event/i.test(event.title));
  const dates = [
    { ...garnetDay2027, active: garnetDayHasNotEnded(), pattern: /^garnet (?:appreciation )?days?\b/i },
    { ...stepBackInTime2027, active: stepBackInTimeHasNotEnded(), pattern: /^step back in time\b/i, image: undefined },
  ].filter(item => item.active);
  const matched = (item: typeof dates[number]) => realEvents.find(event =>
    item.pattern.test(event.title.trim()) && formatEventDate(event.startDate) === item.displayDate.replace(/^Saturday, /, ""),
  );
  const homepageEvent = pickHomepageEvent(realEvents.filter(event => !dates.some(item => matched(item)?.id === event.id)));

  return (<>
      {[homepageEvent, ...dates.map(matched)].filter(event => event != null && !event.isSample).map(event => (
        <script
          key={event!.id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(eventSchema(event!)) }}
        />
      ))}

      <aside aria-label="Current visitor updates" className="border-b border-[#24352b]/15 bg-[#e9e1d1] px-5 py-6 md:px-10"><div className="mx-auto flex max-w-[82rem] flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><p className="text-xs font-semibold tracking-wider text-[#784528] uppercase">{featuredUpdate?.sample ? "Current updates · Sample content" : "Current updates"}</p><p className="mt-2 max-w-3xl leading-7 text-[#24352b]">{featuredUpdate ? featuredUpdate.summary : "Check seasonal access and find the winter trail map before your trip."}</p>{featuredUpdate?.verifiedAt && <p className="mt-2 text-xs text-[#625b50]">Last checked {formatEventDate(featuredUpdate.verifiedAt)}</p>}</div><Link href={featuredUpdate ? `/updates#update-${featuredUpdate.id}` : "/updates"} className="shrink-0 self-start border-b border-[#3d5a3e] pb-2 font-semibold text-[#24352b] md:self-center">{navLabels.updates} <span aria-hidden="true">→</span></Link></div></aside>

      {dates.length > 0 && (
        <section id="events" aria-label="Upcoming events at Garnet" className="scroll-mt-28 bg-[#1e2f1f] px-5 py-3 text-[#f8f6f1] md:px-10">
          <div className="mx-auto max-w-[82rem] divide-y divide-white/15">
            {dates.map(item => {
              const event = matched(item);
              return (
                <div key={item.id} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
                  <div className="flex min-w-0 items-center gap-4 sm:gap-6">
                    {item.image && <EventThumbnail image={item.image} />}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#e0c46d]">{event?.status === "cancelled" ? "Cancelled" : event?.status === "postponed" ? "Postponed" : event?.status === "sold_out" ? "Sold out" : "Save the date"}</p>
                      <h2 className="display-type mt-1 text-2xl md:text-3xl">{item.title}</h2>
                      <time dateTime={item.date} className="mt-1 block text-sm text-white/80">{item.displayDate}</time>
                    </div>
                  </div>
                  <Link href={event ? "/events#calendar" : `/events#${item.id}`} className="inline-flex min-h-11 items-center gap-2 border-b border-[#d3b350] text-sm font-semibold hover:text-[#e0c46d]">
                    {item.id === garnetDay2027.id ? "Garnet Day details" : "Step Back in Time details"} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}
      {(homepageEvent || dates.length === 0) && <EventBanner event={homepageEvent} sectionId={dates.length > 0 ? "featured-event" : "events"} />}

  </>);
}

async function HomeRoadConditions() {
  return <HeroConditions roadReport={await getRoadReport()} layout="strip" />;
}

export default function Home() {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(placeSchema) }}
      />
      <HomeHero conditions={
        <Suspense fallback={<HeroConditions layout="strip" />}>
          <HomeRoadConditions />
        </Suspense>
      } />
      <Suspense fallback={<div role="status" className="border-b border-[#24352b]/15 bg-[#e9e1d1] px-5 py-6 text-[#24352b] md:px-10"><p className="mx-auto max-w-[82rem]">Loading current updates and events…</p></div>}>
        <HomeUpdates />
      </Suspense>

      <div className="bg-[#f2eee4] px-5 pt-8 md:px-10">
        <div className="mx-auto grid max-w-[82rem] gap-3 lg:grid-cols-[1fr_auto]">
          <Link href="/passes-and-payment" className="group flex min-w-0 items-center justify-between gap-5 border border-[#555653]/40 border-l-4 border-l-[#555653] bg-[#dedcd4] px-5 py-4 text-[#24352b] transition-colors hover:border-[#3d5a3e] hover:bg-[#d2d4cb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d5a3e] sm:px-6">
            <span className="min-w-0">
              <span className="block text-[0.65rem] font-bold uppercase tracking-[0.15em] text-[#555653]">Plan your visit</span>
              <span className="display-type mt-1 block text-2xl leading-tight md:text-3xl">Passes and Payment</span>
              <span className="mt-1 block text-sm leading-5 text-[#394039]">Day passes, payment on arrival, and membership</span>
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#3d5a3e]/50 text-[#24352b] transition-colors group-hover:bg-[#24352b] group-hover:text-white" aria-hidden="true">
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
          <Link href="/license-plate" className="group flex items-center gap-4 border border-[#24352b]/20 bg-white px-4 py-3 text-[#24352b] transition-colors hover:border-[#3d5a3e] hover:bg-[#e9e1d1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d5a3e]">
            <Image src="/images/support/garnet-license-plate-photo.webp" alt="Explore Montana Ghost Towns specialty license plate" width={1155} height={582} sizes="112px" className="h-auto w-28 shrink-0 border border-black/10" />
            <span><span className="block font-semibold">Support Garnet</span><span className="mt-1 block text-sm underline underline-offset-4">Get the specialty plate <span aria-hidden="true">→</span></span></span>
          </Link>
        </div>
      </div>

      <section className="overflow-hidden bg-[#f2eee4] px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-[82rem]">
          <Reveal className="grid items-start gap-12 lg:grid-cols-[.82fr_1.18fr] lg:gap-16">
            <div className="lg:sticky lg:top-32">
              <h2 className="display-type leading-[.92] tracking-[-0.04em] section-heading">
                Step inside the buildings of a Montana mining town.
              </h2>
              <p className="mt-8 max-w-md text-lg leading-8 text-black/72">
                Garnet&apos;s hotel, saloons, schoolhouse, and cabins still stand where the
                mining community built them. Step inside open buildings and look for newspaper
                insulation, worn thresholds, and rooms shaped by work, meals, school, and long
                mountain winters.
              </p>
              <div className="mt-9">
                <CtaLink href="/history">{navLabels.history}</CtaLink>
              </div>
            </div>

            <div>
              <div className="image-reveal relative aspect-[4/3] overflow-hidden bg-[#0e1c27]">
                <Image
                  src="/images/Home-Building-Interior.webp"
                  alt="Wooden staircase and wallpaper inside a preserved Garnet building"
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover object-[center_40%]"
                />
              </div>
              <p className="archive-caption max-w-lg text-black/65">
                Preserved stairways, wallpaper, and worn wood help you picture
                everyday life in Garnet.
              </p>
            </div>
          </Reveal>

          <Reveal className="mx-auto mt-12 max-w-4xl border-t border-[#0e1c27]/25 pt-8 text-center md:mt-16 md:pt-10 pb-4">
            <p className="display-type italic text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.05] tracking-tight text-[#18202a]">
              In <span className="text-[#3d5a3e]">1898</span>, nearly <span className="text-[#3d5a3e]">1,000</span> people lived here. They built hotels, stores, a
              school, and thirteen saloons before the mines slowed and families left.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="paper-grain overflow-hidden bg-[#0e1c27] text-[#f8f6f1]">
        <div className="mx-auto grid max-w-[90rem] lg:min-h-[38rem] lg:grid-cols-[1.08fr_.92fr]">
          <Reveal className="relative min-h-[24rem] sm:min-h-[34rem] lg:min-h-full">
            <Image
              src="/images/Home-Main-Street2.webp"
              alt="Historic wooden boardwalk and weathered timber buildings along Garnet's main street"
              fill
              unoptimized
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1218]/55 via-transparent to-transparent" />
            <p className="absolute inset-x-6 bottom-6 z-10 max-w-lg text-sm leading-6 text-white/68 md:inset-x-10 md:bottom-9">
              Allow two or three hours for the historic street, building interiors, and
              nearby trails.
            </p>
          </Reveal>

          <div className="flex items-center px-5 py-16 md:px-14 lg:px-16 xl:px-20">
            <Reveal>
              <h2 className="display-type leading-[.96] tracking-[-0.035em] section-heading">
                Spend the first hour on Main Street.
              </h2>
              <p className="mt-8 max-w-lg text-lg leading-8 text-white/78">
                Begin with the Wells Hotel, Kelly&apos;s Saloon, the schoolhouse, and the
                cabins along the commercial street. Open doors lead into rooms that
                still hold the shape of work, meals, sleep, and celebration.
              </p>
              <p className="mt-5 max-w-lg leading-8 text-white/72">
                After exploring the buildings, follow a mining trail into the forest.
                Most are under two miles and require no permit. Expect uneven ground.
                The trails offer a closer look at the mountain setting that drew miners here.
              </p>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-5">
                <CtaLink href="/explore" light>
                  {navLabels.explore}
                </CtaLink>
                <Link
                  href="/explore#town-map"
                  className="inline-flex items-center border-b border-white/35 pb-2 text-sm font-semibold text-white/78 transition-colors hover:border-white hover:text-white"
                >
                  Open the building map
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="conditions"
        className="scroll-mt-28 overflow-hidden bg-[#f2eee4] px-5 py-16 md:px-10 md:py-20"
      >
        <div className="mx-auto max-w-[82rem]">
          <Reveal className="grid gap-8 lg:grid-cols-[.82fr_1.18fr] lg:items-end lg:gap-16">
            <h2 className="display-type leading-[.97] tracking-[-0.035em] section-heading">
              Make the last decisions while you still have service.
            </h2>
            <p className="max-w-xl text-lg leading-8 text-black/72 lg:pb-2">
              Garnet&apos;s remoteness is part of the visit. It also means your payment choice,
              route, fuel, water, and parking plan should be settled before the final
              mountain miles.
            </p>
          </Reveal>

          <Reveal className="mt-14 grid overflow-hidden border border-[#0e1c27]/18 bg-white shadow-[0_28px_75px_rgba(13,18,24,.08)] lg:grid-cols-[.82fr_1.18fr]">
            <div className="relative overflow-hidden bg-[#3d5a3e] px-7 py-10 text-white md:px-12 md:py-14">
              <div className="absolute right-[-5rem] top-[-5rem] h-64 w-64 rounded-full border border-white/12" />
              <div className="relative">
                <h3 className="display-type max-w-lg text-[clamp(2.2rem,6vw,4.8rem)] leading-[.96] tracking-[-0.035em]">
                  $10 for visitors age 16 and older.
                </h3>
                <p className="mt-5 text-base text-white/68">
                  Visitors younger than 16 enter free.
                </p>
                <p className="mt-9 max-w-md leading-7 text-white/78">
                  Pay ahead through Recreation.gov or pay on arrival at the parking-lot
                  card kiosk or with a cash/check fee envelope. Review pass and membership
                  options before your trip. Special living history events require a separate ticket.
                </p>
                <a
                  href="/passes-and-payment"
                  className="group mt-8 inline-flex items-center gap-4 bg-[#f8f6f1] px-5 py-4 text-sm font-semibold text-[#18202a] transition-[background,transform] hover:-translate-y-1 hover:bg-white"
                >
                  See pass and payment options
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </div>
            </div>

            <div className="px-7 py-4 md:px-12 md:py-8">
              <dl>
                <div className="grid gap-3 border-b border-[#0e1c27]/15 py-7 md:grid-cols-[9rem_1fr] md:gap-8">
                  <dt className="display-type text-2xl text-[#1e2f1f]">Parking</dt>
                  <dd className="leading-7 text-black/72">
                    Spaces are limited. Arrive early on summer weekends and carpool
                    when you can; a day pass does not reserve a parking space.
                  </dd>
                </div>
                <div className="grid gap-3 border-b border-[#0e1c27]/15 py-7 md:grid-cols-[9rem_1fr] md:gap-8">
                  <dt className="display-type text-2xl text-[#1e2f1f]">No services</dt>
                  <dd className="leading-7 text-black/72">
                    There is no cell coverage, food concessions, fuel, or running tap water at Garnet.
                    Bring drinking water and snacks, fill your gas tank or EV charge in
                    Missoula, Bonner, or Drummond, and download offline maps.
                  </dd>
                </div>
                <div className="grid gap-3 py-7 md:grid-cols-[9rem_1fr] md:gap-8">
                  <dt className="display-type text-2xl text-[#1e2f1f]">Recommended route</dt>
                  <dd className="leading-7 text-black/72">
                    From January through April, Garnet Range Road is closed to wheeled motor vehicles. <Link href="/visit#winter-trail-map" className="font-semibold text-[#24352b] underline underline-offset-4">Download the winter trail map</Link>.
                    <br /><br />
                    When the road is open, <Link href="/visit#driving-route" className="font-semibold text-[#24352b] underline underline-offset-4">take Highway 200 to Mile Marker 22</Link> and follow Garnet Range Road for 11 miles.
                    The first 3.7 miles are paved; the remaining 7.3 miles are gravel. RVs and
                    trailers should avoid the narrow, steep cliff drop-offs of Cave Gulch from I-90.
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#0e1c27]/15 py-7">
                <Link
                  href="/visit"
                  className="inline-flex border-b border-[#3d5a3e] pb-2 text-sm font-semibold"
                >
                  {navLabels.visit}
                </Link>
                <a
                  href="https://www.blm.gov/visit/garnet-ghost-town"
                  className="text-sm font-semibold text-black/70 underline decoration-black/30 underline-offset-4"
                >
                  Official BLM visitor information ↗
                </a>
              </div>
              <aside aria-label="Free-land clarification" className="mb-6 border-l-2 border-[#3d5a3e] bg-[#f2eee4] px-5 py-4 text-sm leading-6 text-[#24352b]">
                <p>Garnet does not offer free land or a place to relocate.</p>
                <p className="mt-2">
                  Interested in helping?{" "}
                  <Link href="/preserve#volunteer" className="font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d5a3e]">
                    View volunteer information
                  </Link>.
                </p>
              </aside>
            </div>
          </Reveal>
        </div>
      </section>

      <SeasonalFieldGuide />

    </main>
  );
}
