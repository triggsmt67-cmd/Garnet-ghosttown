import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

// Load server TypeScript in isolation so tests never call or modify the real CMS.
function load(file, dependencies = {}, globals = {}) {
  const loadedModule = { exports: {} };
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(code, {
    module: loadedModule, exports: loadedModule.exports, console, URL, AbortSignal,
    process: { env: { WORDPRESS_GRAPHQL_URL: 'https://cms.example.test/graphql', NODE_ENV: 'production' } },
    require(name) { if (name === 'server-only') return {}; if (name in dependencies) return dependencies[name]; throw new Error('Unexpected dependency: ' + name); },
    ...globals,
  }, { filename: file });
  return loadedModule.exports;
}

test('CMS calls enforce a 10-second deadline and propagate cancellation', async () => {
  let deadline;
  const client = load('lib/content/client.ts', {}, {
    AbortSignal: { timeout(ms) { deadline = ms; return AbortSignal.timeout(15); } },
    fetch: async (_url, options) => new Promise((_resolve, reject) => {
      options.signal.addEventListener('abort', () => reject(options.signal.reason), { once: true });
      // Keep Node alive while the intentionally stalled request times out.
      const keepAlive = setTimeout(() => {}, 100);
      options.signal.addEventListener('abort', () => clearTimeout(keepAlive), { once: true });
    }),
  });
  await assert.rejects(client.wpFetch('query {}', { tags: ['test'] }), { name: 'TimeoutError' });
  assert.equal(deadline, 10000);
});

test('album-change errors survive GraphQL transport as a typed code', async () => {
  const client = load('lib/content/client.ts', {}, { fetch: async () => ({ ok: true, json: async () => ({ errors: [{ message: 'Album changed', extensions: { code: 'GARNET_ALBUM_CHANGED' } }] }) }) });
  await assert.rejects(client.wpFetch('query {}', { tags: ['test'] }), error => error instanceof client.WordPressError && error.code === 'GARNET_ALBUM_CHANGED');
});

let updates = [];
let unavailable = false;
const content = load('lib/content/index.ts', {
  '../site': { publicContent: false }, './story-snapshot.json': {},
  './updates': { getVisitorUpdates: async () => ({ updates, unavailable }) },
  'next/constants': { PHASE_PRODUCTION_BUILD: 'phase-production-build' },
  './client': { isWordPressConfigured: true }, './mock': {}, './queries': {}, './wordpress': {}, './types': {},
  './time': { formatShortDate: value => value.slice(0, 10) },
});

test('missing, old, invalid, and future road reports retain the BLM fallback', () => {
  const now = new Date('2026-10-21T18:00:00Z');
  assert.equal(content.toRoadReport(null, now).href, 'https://www.blm.gov/visit/garnet-ghost-town');
  assert.doesNotMatch(content.toRoadReport(null, now).note, /3914/);
  for (const date of ['2026-10-01T18:00:00Z', '', 'invalid', '2026-10-22T18:00:00Z']) {
    const report = content.toRoadReport({ roadStatus: 'Open', roadNote: 'Old assurance', lastVerified: date, tone: 'open' }, now);
    assert.equal(report.needsConfirmation, true);
    assert.equal(report.tone, 'caution');
    assert.equal(report.href, 'https://www.blm.gov/visit/garnet-ghost-town');
    assert.doesNotMatch(report.note, /3914/);
    assert.notEqual(report.status, 'Open');
  }
  const fresh = content.toRoadReport({ roadStatus: 'Access advisory', roadNote: 'Confirmed note', lastVerified: '2026-10-20T18:00:00Z', tone: 'caution' }, now);
  assert.equal(fresh.status, 'Access advisory');
});

test('road status uses published Current Updates and excludes demonstrations', async () => {
  updates = [{ category: 'road', sample: true, title: 'Sample open road' }];
  assert.equal((await content.getVisitorStatus()).data, null);
  updates = [{ category: 'road', sample: false, id: '42', title: 'Seasonal closure', summary: 'Use winter access', verifiedAt: '2026-10-20T18:00:00Z' }];
  const status = await content.getVisitorStatus();
  assert.equal(status.data.roadStatus, 'Seasonal closure');
  assert.equal(status.data.reportUrl, '/updates#update-42');
  unavailable = true; updates = [];
  assert.equal((await content.getVisitorStatus()).source, 'fallback');
  assert.equal((await content.getRoadReport()).needsConfirmation, true);
});

test('pagination API returns a refresh conflict for a changed album', async () => {
  const client = load('lib/content/client.ts');
  const route = load('app/api/gallery/[slug]/photos/route.ts', {
    '@/lib/content/galleries': { getGalleryAlbum: async () => { throw new client.WordPressError('Changed', 'GARNET_ALBUM_CHANGED'); } },
    '@/lib/content/client': client,
  }, { Response });
  const response = await route.GET({ nextUrl: new URL('https://example.test/api/gallery/historic-garnet/photos?after=YWJj') }, { params: Promise.resolve({ slug: 'historic-garnet' }) });
  assert.equal(response.status, 409);
  assert.match((await response.json()).message, /Refresh/);
});


test('story snapshot has portable media paths and no local CMS references', () => {
  const snapshot = JSON.parse(fs.readFileSync('lib/content/story-snapshot.json', 'utf8'));
  assert.ok(snapshot.data.garnetStories.nodes.length > 0);
  assert.doesNotMatch(JSON.stringify(snapshot), /https?:\/\/[^" ]*\.local/);
  const paths = JSON.stringify(snapshot).match(/\/images\/story-snapshot\/[^"\\]+/g) || [];
  assert.ok(paths.length > 0);
  for (const path of paths) assert.ok(fs.existsSync('public' + path), 'Missing snapshot image: ' + path);
});


test('approved Ritchey corrections display from CMS and snapshot shapes without mutating sources', () => {
  const mapper = load('lib/content/wordpress.ts', {
    './sanitize': { sanitizeStoryHtml: html => html }, './time': {},
  });
  const snapshot = JSON.parse(fs.readFileSync('lib/content/story-snapshot.json', 'utf8'));
  const saved = snapshot.data.garnetStories.nodes.find(node => node.slug === 'sam-ritchey');
  const original = JSON.stringify(saved);
  const mapped = mapper.mapStory(saved);
  assert.match(mapped.bodyHtml, /In 1852, he and his brother/);
  assert.doesNotMatch(mapped.leadIn, /39|&amp;/);
  for (const entity of ["Montana&amp;39's", 'Montana&amp;#39;s', 'Montana&#39;s']) {
    const node = { ...saved, content: '<p>In 1852, him and his brother left. ' + entity + '</p>', storyDetails: { ...saved.storyDetails, leadIn: entity } };
    const story = mapper.mapStory(node);
    assert.doesNotMatch(story.bodyHtml, /him and his brother|39|&amp;/);
    assert.doesNotMatch(story.leadIn, /39|&amp;/);
    assert.equal(mapper.mapStory({ ...node, slug: 'another-story' }).bodyHtml, node.content);
  }
  assert.equal(JSON.stringify(saved), original);
});

test('launch mode cannot publish demonstration updates, gallery albums or album API data', async () => {
  const deps = {
    '../site': { publicContent: true }, react: { cache: fn => fn },
    './client': { isWordPressConfigured: false },
    './sample-updates.json': [{ databaseId: 1, updateDetails: { summary: 'Demo', isSample: true } }],
    './time': {}, 'next/constants': {},
    '../gallery-preview': { galleryAlbums: [{ slug: 'demo' }] },
  };
  const gallery = load('lib/content/galleries.ts', deps);
  assert.equal((await gallery.getGalleryAlbums()).albums.length, 0);
  assert.equal((await gallery.getGalleryAlbum('demo')).album, null);
  const feed = load('lib/content/updates.ts', deps);
  assert.equal((await feed.getVisitorUpdates()).updates.length, 0);
  deps['./client'] = { isWordPressConfigured: true, wpFetch: async () => ({
    visitorUpdates: { nodes: [...deps['./sample-updates.json'], { databaseId: 2, updateDetails: { summary: 'Real' } }], pageInfo: {} },
    photoAlbum: { slug: 'demo', albumDetails: { isSample: true }, galleryPhotos: { totalCount: 1, nodes: [{ id: '1', src: 'https://example.org/test.jpg' }] } },
  }) };
  const hosted = load('lib/content/updates.ts', { ...deps, './time': { toDenverISO: () => null } });
  const result = await hosted.getVisitorUpdates();
  assert.equal(result.updates.length, 1);
  assert.equal(result.updates[0].summary, 'Real');
  assert.equal((await load('lib/content/galleries.ts', deps).getGalleryAlbum('demo')).album, null);
});

test('public content can be rehearsed with indexing disabled', () => {
  const site = env => load('lib/site.ts', {}, { process: { env } });
  assert.equal(site({}).publicContent, false);
  assert.equal(site({ GARNET_PUBLIC_MODE: 'true' }).isIndexable, false);
  assert.equal(site({ GARNET_PUBLIC_MODE: 'true' }).publicContent, true);
  assert.equal(site({ SITE_INDEXABLE: 'true' }).publicContent, true);
});
