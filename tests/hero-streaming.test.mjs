import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import React from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { PassThrough } from 'node:stream';

function load(file, dependencies) {
  const loaded = { exports: {} };
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText;
  // Keep the save-the-date fixture independent of when these tests are run.
  class FixtureDate extends Date {
    constructor(...args) {
      super(...(args.length ? args : ["2026-12-03T16:30:00Z"]));
    }
  }
  vm.runInNewContext(code, {
    module: loaded, exports: loaded.exports, URL, Date: FixtureDate,
    process: { env: { NODE_ENV: "production" } },
    require(name) {
      if (name === 'react') return React;
      if (name === 'react/jsx-runtime') return jsxRuntime;
      if (name in dependencies) return dependencies[name];
      throw new Error('Unexpected dependency: ' + name);
    },
  }, { filename: file });
  return loaded.exports;
}
const jsxRuntime = await import('react/jsx-runtime');
const e = React.createElement;
const block = ({ children }) => e('div', null, children);
const image = ({ src, alt }) => e('img', { src, alt });
const link = ({ children, href }) => e('a', { href }, children);
const defaultExport = value => ({ __esModule: true, default: value });
const icons = new Proxy({}, { get: () => () => e('svg') });
const shared = {
  '@/lib/content/garnet-day': load('lib/content/garnet-day.ts', {}),
  '@/lib/navigation': load('lib/navigation.ts', {}),
  'next/image': defaultExport(image),
  'next/link': defaultExport(link),
  '@/components/icons': icons,
  '@/components/reveal': { Reveal: block },
};
const thumbnail = load('components/event-thumbnail.tsx', shared);
shared['@/components/event-thumbnail'] = thumbnail;
const { RouteHero } = load('components/route-hero.tsx', shared);
shared['@/components/route-hero'] = { RouteHero };

for (const [path, title] of [
  ['app/page.tsx', 'Garnet,'],
  ['app/events/page.tsx', 'Learn about life in Garnet.'],
  ['app/history/page.tsx', 'How a mining town became a ghost town.'],
  ['app/visit/page.tsx', 'Plan the last 11 miles before you go.'],
]) {
  test(`${path}: hero streams before stalled fire and CMS responses, then live content completes`, async () => {
    let release;
    const waiting = new Promise(resolve => { release = resolve; });
    const fire = { status: 'Stage 2 restrictions', jurisdiction: 'Missoula County', isUrgent: true, failed: false };
    const { pendingFireStatus } = load('lib/fire-shared.ts', {});
    const FireStatusBar = ({ fire: value }) => e('aside', null, value.status);
    const FireRestrictionsCard = FireStatusBar;
    const live = load('components/live-fire-status.tsx', {
      '@/lib/fire': { getFireStatus: async () => { await waiting; return fire; } },
      './fire-status-bar': { FireStatusBar },
      './fire-restrictions-card': { FireRestrictionsCard },
    });
    const RootLayout = load('app/layout.tsx', {
      'next/font/google': { Barlow: () => ({ variable: 'sans' }), Newsreader: () => ({ variable: 'display' }) },
      './globals.css': {},
      '@/components/header': { Header: ({ fireStatus }) => e('header', null, fireStatus) },
      '@/components/footer': { Footer: () => e('footer') },
      '@/components/scroll-progress': { ScrollProgress: () => null },
      '@/components/live-fire-status': live,
      '@/components/fire-status-bar': { FireStatusBar },
      '@/lib/fire-shared': { pendingFireStatus },
      '@/lib/site': { isIndexable: false, SITE_URL: 'https://garnetghosttown.org' },
    }).default;
    const HeroConditions = ({ roadReport }) => e('aside', null, roadReport?.status ?? 'Confirm access before leaving');
    const { homeHeroCopy } = load('components/home-hero-copy.ts', shared);
    const journal = load('components/home-hero-journal.tsx', {
      ...shared, './home-hero-copy': { homeHeroCopy }, './icons': icons,
      './hero-conditions': { HeroConditions },
    });
    const hero = load('components/home-hero.tsx', { './home-hero-journal': journal });
    const Page = load(path, {
      ...shared,
      '@/lib/content': {
        getEvents: async () => { await waiting; return { data: [{ title: 'Step Back in Time', isSample: true }] }; },
        splitEvents: () => ({ upcoming: [], recent: [] }),
        getStories: async () => { await waiting; return { data: [] }; },
        getRoadReport: async () => { await waiting; return { status: 'Live road advisory' }; },
        pickHomepageEvent: events => events[0] ?? null,
      },
      '@/lib/content/updates': { getVisitorUpdates: async () => { await waiting; return { updates: [] }; } },
      '@/lib/content/time': {},
      '@/lib/content/schema': { jsonLd: JSON.stringify },
      '@/lib/content/timeline': { buildTimeline: () => [] },
      '@/components/home-hero': hero,
      '@/components/hero-conditions': { HeroConditions },
      '@/components/cta-link': { CtaLink: block },
      '@/components/seasonal-field-guide': { SeasonalFieldGuide: () => null },
      '@/components/event-banner': { EventBanner: () => null },
      '@/components/event-meta': {},
      '@/components/location-photo-gallery': { LocationPhotoGallery: () => null },
      '@/lib/location-photos': { locationPhotos: { 'warren-park': [] } },
      '@/components/weather-card': { WeatherCard: () => null },
      '@/components/fire-restrictions-card': { FireRestrictionsCard },
      '@/components/live-fire-status': live,
      '@/components/visit-cards': { VisitCards: () => null },
      '@/lib/fire-shared': { pendingFireStatus },
    }).default;
    const output = new PassThrough();
    let html = '';
    output.on('data', chunk => { html += chunk; });
    const complete = new Promise(resolve => output.on('end', resolve));
    let stream;
    let deadline;
    const shell = new Promise((resolve, reject) => {
      deadline = setTimeout(() => reject(new Error('Hero blocked on external data')), 2000);
      stream = renderToPipeableStream(e(RootLayout, null, e(Page)), {
        onShellReady() { stream.pipe(output); setImmediate(resolve); },
        onShellError: reject,
        onError: reject,
      });
    });
    try {
      await shell;
      assert.ok(html.includes(title), 'The hero must be in the initial shell');
      assert.ok(html.includes('Check the official map'), 'Show a neutral status while fire data is pending');
      assert.ok(!html.includes('Stage 2 restrictions'), 'Fire response must still be pending');
      if (path === 'app/events/page.tsx') assert.ok(html.includes('Loading the event calendar'));
      release();
      await complete;
      assert.ok(html.includes('Stage 2 restrictions'), 'Stream the real fire status after it resolves');
      if (path === 'app/events/page.tsx') {
        assert.match(html, /dateTime="2027-06-12"|datetime="2027-06-12"/i);
        assert.ok(html.includes("Saturday, June 12, 2027"));
        assert.ok(html.includes("Photo supplied by Gloria Wahlin"));
        assert.ok(!html.includes("No upcoming events"));
        assert.ok(html.includes("Saturday, September 25, 2027"));
        assert.ok(html.includes("/explore#warren-park-trail"));
        assert.ok(!html.includes("scholarworks.umt.edu/garnet_oralhistory/2/"));
      }
      if (path === 'app/page.tsx') {
        assert.ok(html.includes('Live road advisory'));
        assert.ok(html.includes('Garnet Day 2027'));
        assert.ok(html.includes('garnet-day-gold-panning.webp'));
        assert.ok(html.includes('Photo supplied by Gloria Wahlin'));
        assert.ok(html.includes('Saturday, June 12, 2027'));
        assert.ok(html.includes('/events#garnet-day-2027'));
        assert.ok(html.includes('Saturday, September 25, 2027'));
        assert.ok(html.includes('/events#step-back-in-time-2027'));
        assert.ok(html.indexOf('Garnet Day 2027') < html.indexOf('Step Back in Time 2027'));
        assert.ok(html.includes('/images/support/garnet-license-plate-photo.webp'));
      }
    } finally {
      clearTimeout(deadline);
      release();
      stream.abort();
    }
  });
}


test('homepage event banner shows a future event’s featured image only when supplied', async () => {
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { EventBanner } = load('components/event-banner.tsx', {
    ...shared,
    './event-thumbnail': thumbnail,
    './icons': icons,
    './reveal': { Reveal: block },
    '@/lib/content/time': { formatEventDate: () => 'September 25, 2027', formatEventDayTime: () => 'Saturday' },
    './event-meta': { EventStatusBadge: () => null, SampleEventBadge: () => null, formatEventPrice: () => '' },
  });
  const event = { title: 'Future event', status: 'scheduled', startDate: '2027-09-25T10:00:00-06:00' };
  const withImage = renderToStaticMarkup(e(EventBanner, { event: {
    ...event, featuredImage: { url: '/future-event.webp', alt: 'Visitors at Garnet' },
  } }));
  assert.match(withImage, /<img[^>]+src="\/future-event.webp"[^>]+alt="Visitors at Garnet"/);
  assert.doesNotMatch(renderToStaticMarkup(e(EventBanner, { event })), /<img|<figure/);
});

test('fall save-the-date remains visible after Garnet Day ends', () => {
  const { garnetDayHasNotEnded, stepBackInTimeHasNotEnded } = load('lib/content/garnet-day.ts', {});
  assert.equal(garnetDayHasNotEnded(new Date('2027-06-13T06:00:00Z')), false);
  assert.equal(stepBackInTimeHasNotEnded(new Date('2027-06-13T06:00:00Z')), true);
  assert.equal(stepBackInTimeHasNotEnded(new Date('2027-09-26T05:59:59Z')), true);
  assert.equal(stepBackInTimeHasNotEnded(new Date('2027-09-26T06:00:00Z')), false);
});
