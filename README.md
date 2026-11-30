# Garnet Ghost Town Website

Visitor-focused Next.js concept for Garnet Ghost Town, built with the App Router,
TypeScript, and Tailwind CSS.

## Start here — November 30, 2026

Trevor approved the reviewed local updates for a GitHub audit. See the [Gloria update handoff](docs/handoffs/2026-11-30-gloria-update.md) and [site review with follow-up repairs](docs/reviews/2026-11-30-site-review.md).

- Added the winter trail download, university oral-history catalog links, approved history corrections, corrected map labels, and seven approved member photos on their relevant pages. Story URLs are unchanged; the snapshot contains the approved Newman, Fitzgerald and Chinese-history copy.
- Local WordPress story edits match the snapshot. The test event is Draft. The June 2027 Garnet Days mockup is development-only and is not a confirmed event or a hosted-site listing.
- Restored five missing local WordPress image files and the three grant PDFs. The latest local crawl checked 39 HTML pages, 130 internal URLs, 76 image URLs and 176 fragment links with no broken links, missing anchors or heading issues. Lint, TypeScript, ten automated tests and an isolated production build passed. Phone-width previews were checked; offline PDF reopening on a real phone remains unverified.
- Trevor deferred the two Montana MVD links and the Smithsonian link. Their automated HTTP 403 responses do not establish that the destinations are broken.
- Two pre-existing boardwalk image deletions remain local and unstaged; their committed copies are retained. No hosted WordPress edits or outreach were performed. A push to `main` can trigger the existing automatic Vercel review builds.

Still waiting: confirmed Garnet Day details and announcement, the Sierra Mine guide and sharing permission, approved/tested public geocache information, and unresolved historical photo identification. Unlabeled photos and photo-storage work remain on hold. Run `npm run dev -- --port 3000` for the local preview.

## Earlier release checkpoint — November 13, 2026

The application release through `a5b6c58d` is live on the [Garnet review site](https://garnet-ghosttown-gdro.vercel.app/). Both Vercel projects connected to `main` reported successful deployments. [Application deployment](https://vercel.com/trevor-riggs-projects/garnet-ghosttown-gdro/EmbACEHQPkTiT6Ltdtmxw9etPtB9)

- Visitors can view or download the upright, two-page walking tour from Things to Do. Events & Programs links to the guide, and the interactive map has its own download link. Desktop and mobile downloads matched the committed PDF. [Interactive map and download](https://garnet-ghosttown-gdro.vercel.app/explore#town-map)
- The smaller map shows the selected building’s description beside the photo on larger screens and brings it into view on phones. All five markers and their list buttons passed browser checks at widths of 320, 390, 768, and 1440 pixels.
- Desktop and mobile menus, the footer, homepage links, and landing-page headings use the revised visitor labels. Photo Gallery is under Things to Do. The scrolled navigation bar switches to solid charcoal.
- The deployed crawl checked 109 internal URLs and 80 fragment links with no internal 404s or missing anchors. Of 41 external destinations, 38 loaded. Two Montana MVD links on the license plate page and the Smithsonian article in the footer presented browser challenges and still need a manual check.
- Verified 17 permanent redirects for legacy URLs. In an isolated launch-mode production build, all 31 sitemap entries loaded and declared the matching canonical on the intended domain. The reliability and hero-streaming test suites passed.

### Next session

The public domain still serves the legacy site. At cutover, connect `garnetghosttown.org` to the approved Vercel project, redirect `www` to the apex, and enable `SITE_INDEXABLE=true` on the launch deployment. Verify robots.txt, the sitemap, canonical URLs, and legacy redirects on the custom domain before submitting the sitemap in Google Search Console. The review site currently disallows crawling and serves an empty sitemap. Actual Google indexing remains unverified.

Hosted WordPress, approved launch content, and the client and archival follow-ups below are still pending. Five pre-existing local deletions (three grant PDFs and two boardwalk images) remain unstaged. Their committed copies are part of the release. To resume local development, run `npm run dev -- --port 3001`.

## Earlier release checkpoint — November 6, 2026

- Pushed `890edb00` and `c7c6a5be` to `origin/main`. Vercel Production reached
  READY for `c7c6a5be` on the [Garnet review site](https://garnet-ghosttown-gdro.vercel.app/).
  [Deployment record](https://vercel.com/trevor-riggs-projects/garnet-ghosttown-gdro/E24mAWxw7RyZpPbq1dW7tcWU4ALs)
- Verified the live grant email and mail instructions, existing application
  download, and thank-you quotes from Friends of the 1356 and Bonner Milltown
  History Center. The Get Involved page now shows the association contact
  details without the paused Zeffy placeholders.
- Verified the live stories: John Leshou was bank vice president, the Fitzgerald
  family left in 1918, Frank returned in 1945, and the Seadins arrived in 1902.
  Gloria’s photo of Frank outside Ole’s Tavern is on the Dahl family story.
- Restored the missing local images from Git and the story snapshot. The
  local rescan found no broken images across the 69 image URLs checked.
- Sent Gloria “Garnet website updates are ready to view” on November 6 from
  Trevor’s TruePath account. [Sent email](https://mail.google.com/mail/u/?authuser=trevor%40truepath406.com#sent/1a1b23f50180a1a9)

Still open: clear BLM and GPA logos, the board’s opt-in roster decisions,
the Education & Events materials listed below, and the remaining historical
sources tracked in [the historical audit](docs/historical-content-audit-2026-10-12.md).

## Earlier release checkpoint — November 4, 2026

- Application changes were committed and pushed to `origin/main` as
  `0c3b2d97050c9822670159450e8d4e5e1b67d910` — “Add grant downloads and Montana
  ghost town directory.” This documentation follow-up records the verified result;
  use `git log -1` and Vercel to identify the latest documentation commit/build.
- Production: <https://garnet-ghosttown-gdro.vercel.app/>. The application deployment
  `dpl_7mDETLDUcrJ1BojwYUz8ohdL1wUM` reached **READY**, sourced from that exact
  Git commit. New page: <https://garnet-ghosttown-gdro.vercel.app/montana-ghost-towns>.
- Verified eight deployed pages, four downloads, the new map, and all 33 excluded
  images. All 38 file responses returned HTTP 200 and exactly matched committed
  bytes. Desktop (1440 × 1000) and mobile (390 × 844) directory rendering and
  navigation passed without overflow, broken images, or browser page errors.
- Full lint, TypeScript, six reliability tests, four hero-streaming tests, and an
  isolated build of the staged Git tree passed. The isolated tree included the
  unchanged committed images; the original checkout was not repaired or restored.
- The 33 missing tracked images remain **local, unstaged deletions only**. None
  were included in the release; all are present on the deployed site. Their local
  intent remains unresolved. Do not stage or restore them automatically.
- The existing Vercel connection has two projects on this same repository and
  production branch `main`: `garnet-ghosttown-gdro` (this checkout's linked target)
  and `garnet-ghosttown`. Both rebuilt successfully on the push. No production
  branch, build, domain, or SSO settings were changed. The verification CLI created
  an automation bypass token unexpectedly; that exact token was revoked after
  verification, leaving zero automation bypass tokens and existing SSO protection
  enabled. Runtime error/fatal log scan for the application deployment was empty.
- Local release evidence is in
  `/Users/trevorriggs/Documents/Codex/2026-11-04/task-3/release-verification.json`.
  The earlier reports and screenshots listed below remain outside this repository.
- **Next session:** inspect Git status and the 33 local missing images, review the
  outstanding client assets/content and ghost-town caveats below, then continue
  hosted WordPress and launch-content work. The deployment succeeded; those client
  dependencies and the local image disposition remain open.

### Earlier implementation handoff — before the release

The following checkpoint records the local state before the authorized commit,
push, and Vercel rebuild above. Its local-only release statements are historical;
the completed work, client dependencies, and older integration notes remain useful.

### Current checkout and release state

- Project: `/Users/trevorriggs/Documents/Garnet Ghost Town Website Mockup Number Two`.
- Branch: `main`. Local HEAD inspected today: `943e52f9` — “Update education
  content and improve hero loading.” The older commit IDs below are historical.
- The November 4 work described here is **local, uncommitted, and not deployed**.
  No commit, push, or deployment was performed for these changes. GitHub remote
  state and the current Vercel deployed commit were not verified in this session.
- Local preview was running at `http://localhost:3001/` at this checkpoint.
  Next time, start Garnet CMS in Local if CMS editing is needed, run `npm run dev`
  (or `npm run dev -- --port 3001`), and use the URL printed by Next.js. Port 3000
  may belong to another project; do not stop another site's server.
- **Preserve the working tree.** There are 33 missing tracked images under
  `public/images/`, including About, Home, Events, Explore, Preserve, boardwalk,
  and University archive files. Their intent has not been established. They were
  already missing before today's download/page edits and were not restored,
  deleted, or staged by this work. Inspect `git status` and resolve their intended
  disposition with Trevor before any release; do not stage all files or infer
  that the successful build proves image completeness.
- New untracked deliverables are `public/downloads/`,
  `app/montana-ghost-towns/`, and `public/images/montana-ghost-towns-map.webp`.
  Preserve them along with the existing tracked changes.

### Completed locally

- **Downloads:** `public/downloads/` contains the transportation grant application
  in editable Word and printable PDF formats, plus the license-plate grant
  application and cover-letter PDFs. `/events` links both transportation formats;
  `/license-plate#grants` links both grant PDFs. Links use local files, format
  labels, and native download attributes. The PDFs have no built-in fillable
  fields. The transportation Word document remains the option for typing answers.
  Grant PDF filenames retain the supplied 2024 version; a newer approved version
  has not been established.
- **Cabin booking:** `/cabin-rentals` and the Dahl Cabin reference in
  `lib/buildings.ts` link to the official
  [Recreation.gov cabin listing](https://www.recreation.gov/camping/campgrounds/10388435),
  confirmed through the [BLM Garnet page](https://www.blm.gov/visit/garnet-ghost-town).
  The CTA reads “Check availability & book on Recreation.gov.” The seasonal
  guide links to the local cabin page. Conflicting mailed-application, lottery,
  seven-day refund, and $5 processing-fee instructions were replaced with current
  online booking guidance. The unconfirmed $50 nightly rate was removed; visitors
  are directed to current rates and cancellation terms on Recreation.gov. The
  packing list now refers to reservation confirmation and access instructions,
  not a separate application or permit. No permit terms were invented.
- **Montana ghost towns:** `/montana-ghost-towns` uses Trevor's supplied static,
  uncropped vintage map illustration and lists all 20 supplied towns with
  descriptions and individually usable links. The page matches the site's forest
  green, parchment, and editorial type styles; two columns become one on phones.
  Desktop: **Plan Your Visit → Montana ghost towns**. Mobile: open navigation →
  **Plan Your Visit** section → **Montana ghost towns →**. Also in the footer's
  **Explore** group. Added page metadata, closing CTA, and sitemap entry.
  Four broken Wikipedia links were replaced (Castle Town, Kendall, Giltedge,
  Independence); Glendale now links to its own regional visitor page, Nevada City
  to its museum page, and Garnet to local `/visit`. History references are labeled
  as history/Wikipedia rather than implying every town has an official visitor site.
- **Accessibility:** current local changes add the wheelchair shortcut in desktop
  and mobile navigation, accessible visitor guidance on `/visit` and `/faq`, and
  the `#accessibility` target with parking/drop-off/ramp/toilet guidance on `/events`.
  This is visitor information, not a certification that every historic building
  or trail is accessible.
- **Other local presentation work:** homepage arrival-heading letter spacing is
  adjusted; the footer is grouped into Visit, Explore, Get Involved, and Official,
  includes the additional Travel + Leisure feature link, and displays “Powered by
  TruePath Digital.” Association navigation now points to local `/association`.

### Verification recorded today

- All four download endpoints returned HTTP 200 from the local preview with the
  expected MIME types and bytes matching the Library-supplied files. `/events`
  and `/license-plate` each rendered the intended pair of download links.
- Local `/cabin-rentals` and `/explore/dahl-cabin` returned HTTP 200 and rendered
  the official booking link. BLM and Recreation.gov destinations returned HTTP 200.
  No `cabin-rentals.php` references remain in `app/`, `components/`, or `lib/`.
- Ghost-town directory: all 19 external destinations and local Garnet `/visit`
  returned HTTP 200. Headless Chrome checks at **1440 × 1000** and **390 × 844**
  found all 20 entries/links, a loaded hero, no broken images on this page, and no
  horizontal overflow. Desktop and mobile navigation passed; mobile selection
  closed the menu. Screenshots were visually inspected. This does not verify
  images on every other route or every historical claim.
- Targeted ESLint checks on the changed TSX/TypeScript files,
  `tsc --noEmit --incremental false`, and `git diff --check` passed.
  `npm run build` passed and included `/montana-ghost-towns`; the existing events
  feed logged WordPress fetch failures and used its fallback. The static directory
  itself does not depend on WordPress. Full reliability/hero test suites were not
  rerun as part of this handoff; run the release checks below when preparing release.
- Supporting local reports, link results, original CSV/image, screenshots, and
  archived pre-change cabin text are in
  `/Users/trevorriggs/Documents/Codex/2026-11-04/task-3/`:
  `garnet-downloads-verification.md`, `garnet-cabin-verification.md`, and
  `garnet-ghost-towns-verification.md`. These are outside this repository and are
  not automatically included in a future commit or deployment.

### Remaining content and client dependencies

- [ ] Collect the remaining Education & Events materials and decisions listed
  below. The current scavenger hunt brochure is live.
- [ ] Collect clear BLM and GPA logo files and confirm which board members
  opt into the roster. Zeffy remains tabled.
- [x] Confirm the license-plate grant application with GPA. On November 6, Jen
  confirmed the old site's application is current. Both local PDFs match the
  old site's extracted wording and page counts, although the file bytes differ.
  Both downloads work locally and on the deployed review site. Keep the PDFs
  and list the two submission options printed on the application: email the
  completed form or mail it to the GPA Grant Committee.
- [ ] Review the ghost-town descriptions before launch. The supplied historical
  summaries have **not been comprehensively fact-checked**. Bannack's superlative
  was softened and Independence's unsupported naming/access account was replaced
  with conservative copy; the original CSV is preserved in the supporting workspace.
- [ ] Review the supplied **generated map** as artwork: labels include errors and
  duplicates, and geography/markers have not been verified. It is explicitly
  decorative, noninteractive, and not a navigation map. If the client wants an
  accurate map, obtain a corrected replacement. No additional third-party map or
  photo assets were copied; no specific rights concern was identified, but no
  independent rights documentation was supplied or established.
- [x] November 13 — Preserved the association credit on About and Things to Do and removed the two legacy PHP citation links. Legacy visitors have permanent redirects to the corresponding new pages.
- [ ] Connect/migrate hosted WordPress and required plugins, revalidation, galleries,
  and stories before launch; Local WP is not published by pushing Next.js code.
  Preserve client story copy and the snapshot/editor guidance below. Verify real
  publish/edit/unpublish/expiration behavior against the hosted endpoint.
- [ ] Audit and remove/unpublish demo events and updates before launch, obtain
  approved current visitor notices, and recheck changing access/fees with BLM.
  Board roster and meetings/minutes remain paused pending the association's
  explicit decision; do not re-enable or delete the retained CMS data by default.
- [ ] After review, separately verify GitHub branch/remote and Vercel deployment
  configuration/commit, then prepare only the intended changes for an authorized
  release. Nothing in this README authorizes a commit, push, or deployment.

### Next session: start in this order

1. Run `git status --short`, `git branch --show-current`, and `git log -1`.
   Review the latest checkpoint and preserve uncommitted or untracked work.
2. Start the local preview and review `/montana-ghost-towns`, `/cabin-rentals`,
   `/events`, `/license-plate`, and the shared navigation/footer with Trevor.
   Collect the outstanding Education & Events files and client content decisions.
3. Address approved content/image corrections; connect and verify hosted WordPress
   and remove demo content. Keep the paused roster/meeting decisions intact.
4. Before release, run `npm run lint`,
   `npx tsc --noEmit --incremental false`, `npm run test:reliability`,
   `npm run test:hero-streaming`, and `npm run build`; check affected routes,
   downloads, and external destinations on desktop and phone. Inspect the precise
   diff, verify deployment targets, and obtain release authorization separately.

## To-do: Education & Events customer follow-up — October 26, 2026

Collect the following from the customer for the updated `/events` page:

- [ ] Get the Warren Park photo from the old website, including any caption or
  photo credit to retain.
- [ ] Get the Self-Guided Interpretive Trail brochure and confirm its official title.
- [ ] Get the Town Map pamphlet and confirm its official title.
- [x] Publish the current scavenger hunt brochure. A revised version for home printing may follow if Gloria and Nick settle on one.
- [ ] Confirm the genealogy committee details: whether it researches former
  residents and updates *The People of Garnet*, whether the book is sold at the
  Visitor Center, and whether a current version is available online for free.
  Request the correct link and approved wording, or confirmation to omit the
  paragraph. It is currently omitted from the page pending confirmation.
- [ ] After Trevor supplies the updated files, add the Warren Park photo and
  working download links to the Education & Events page. Add the genealogy copy
  and any book link once the customer confirms them.

## Customer story review snapshot: October 21, 2026

The customer site includes the 13 published local stories and five referenced photo
files as a portable snapshot. Local WordPress edits still appear immediately locally;
refresh and deploy the snapshot to share later edits. See
[the snapshot guide](docs/story-snapshot.md). Hosted WordPress migration remains pending.

## Local gallery checkpoint: October 21, 2026

The local `/gallery` page now reads **Photo Galleries** albums from `garnet-cms.local`.
Editors can upload/select photos in the native Gallery block, reorder and caption them,
and use ACF fields for the cover, description, order, sample flag, and photo credit.
The gallery supports the installed **free ACF** plugin. Six labeled sample albums are
installed locally. WordPress editor saves, pagination, and publish/unpublish behavior
were verified. Hosted WordPress migration and deployment remain pending.

See [the editor guide](docs/gallery-editor-guide.md) and
[the integration handoff](docs/gallery-preview.md). The development server was stopped at the end of the October 21 session;
restart it with `npm run dev`. The homepage now uses the selected option 3, **The travel journal**.
Four saved concepts are available at `/hero-review`; switching instructions are
in `components/home-hero.tsx`. Gallery, editor guidance, navigation, and Explore
photo-map updates are included in this checkpoint. The MU plugin requires its
`garnet-gallery-assets` companion directory when installed on hosted WordPress.

## Work checkpoint: October 14, 2026

Historical checkpoint; the November 4 handoff above is the current starting point.
At this October checkpoint, work continued on `main`.
`wp-data-layer` was fast-forwarded into `main`; subsequent photo updates are on
`main` only. Do not resume from the older branch without checking its state.

- Repository: https://github.com/triggsmt67-cmd/Garnet-ghosttown
- Client preview: https://garnet-ghosttown-gdro.vercel.app/
- Local preview: http://localhost:3000/
- Latest verified GitHub code commit: `5b40174a` — Add supplied site photos and
  improve loading performance. Earlier checkpoints: `e4dea6a2` (Home/Explore
  photos) and `2383e52d` (navigation and paused meeting content).
- GitHub `main` matched the local commit after the push. Vercel deployment
  completion and the deployed site's new images have **not** been verified.
  Confirm the Vercel production branch and deployed commit; do not assume the
  earlier `wp-data-layer` deployment configuration now tracks `main`.

### Where we stopped

- Main navigation order: Plan Your Visit → Explore → Education & Events →
  About Garnet → Get Involved → Get Directions. Desktop/mobile visitor links
  use Visitor information → Current updates → Common questions → Winter cabin
  rentals. Get Involved contains Ways to Help → License Plate & Grants → About
  the Association. The history link reads History & Stories.
- Meetings and minutes are commented out, with their code preserved, on both
  `/association` and `/updates`. The updates shortcut and meeting references in
  page descriptions were removed. Meeting records remain in WordPress; do not
  delete them or restore public display without the association's decision.
- The board roster remains omitted at the committee's request. `/board`
  redirects to `/association`; the underlying board integration is retained.
- Local WordPress supplies “Step Back In Time Mock Event” in the events calendar.
  The calendar marks that title as sample content and displays a preview notice.
  Its current description is “Event Test Fields”; its date and price are demo
  data. This is not a confirmed announcement. CMS content is separate from Git;
  verify the homepage's sample presentation and remove demo content before launch.
- Installed the supplied Home/Explore images, followed by 16 images for About
  Garnet, History, Events, Preserve, Cabin Rentals, and Explore. Both Early Mining
  photos appear in the first About chapter. Captions/alt text were updated to
  match pictured subjects without carrying over unrelated archive credits.
- Home uses `Home-Main-Street2.webp`; the alternate `Home-Main-Street.webp` is
  available. The Explore nearby filenames are reversed in subject: “Winter View”
  shows the mountain vista and “Mountain Setting” shows snowmobilers. Placement
  follows the pictured subject. `AAbout-Community-LIfe.webp` retains its supplied
  spelling. Some historical files retain screenshot borders/source labels.
- The Boom Years cabin image is `History-family-cabin.webp`. Its resized-image
  path stalled in the local browser; direct WebP delivery (`unoptimized`) with
  eager loading was verified working. Do not remove that workaround without
  verifying the image in the browser.
- Performance pass reduced 35 photos from about 23.5 MB to 7.7 MB combined;
  larger assets were bounded to 1920 pixels and compressed at WebP quality 82.
  Hero text renders immediately, homepage reads run concurrently, visitor updates
  are deduplicated per render with React cache, and responsive image output uses
  WebP. Content freshness/revalidation windows were preserved. Common Questions
  now uses the supplied Historic Street photo instead of a locally missing image.

- Added three more supplied photos to `/preserve`: Kelly’s Saloon bar and table
  photos beneath the donation section, plus a diary directly under the history
  contribution heading (beside the explanatory text on desktop). Full-size WebP
  copies remain in the source folder; website copies use the optimized settings.

### Image locations

- Website files: `public/images/`, with new named photos directly in that folder.
  Older assets also live in `historic/`, `support/`, and other subfolders.
- Supplied originals: `/Users/trevorriggs/Desktop/Get Involved Garnet photos/`.
- Full-size converted copies: that folder's `WebP/` subfolder. These are separate
  from the smaller optimized website copies. Preserve the originals.
- Additional pre-optimization backups were saved to
  `/tmp/garnet-performance-originals/`; temporary storage is not a durable archive.
- Replace a website image using its existing filename, or update the relevant
  page/component reference when changing names. Verify crops and refresh the page.

### Historical image status — October 14 only

This paragraph records the October 14 state, not the current checkout. See the
November 4 handoff for the 33 currently missing tracked images and preservation
instructions. At the October checkpoint, eight tracked image deletions were
recorded: the two boardwalk files and six University archive images. They were
excluded from that session’s commits. `public/images/Warm Garage Packing Scene.webp`
was then untracked and was also excluded. This records history rather than
establishing the intent of today’s missing files; inspect the current checkout.

### Historical next steps — October 14

Use the prioritized November 4 starting steps above; the items here preserve the
earlier integration context.

1. Check `git status`, branch, and remote state. Continue on `main`. Start Garnet
   CMS in Local for WordPress content, then run `npm run dev` and open the printed
   local URL. Dependencies were repaired with `npm ci`; a stale `.next` cache
   also had to be moved aside. Reinstall or clear cache only if needed.
2. Verify Vercel's production branch/deployed commit and the new images on the
   client preview. Today's successful push does not prove a completed deployment.
3. Collect any image/crop corrections. Preserve the client's WordPress story copy.
   The real-photo interactive town map remains deferred pending a suitable image.
4. Connect a public hosted WordPress GraphQL endpoint for launch. Install the
   required ACF/WPGraphQL and MU plugins from `wordpress/mu-plugins/`. Configure
   revalidation and test publish/edit/unpublish/expiration flows. Local WordPress
   and plugins are not uploaded by Git pushes.
5. Remove/unpublish demo events and updates before launch, obtain approved
   visitor notices, and confirm cabin procedures, fees, access, and school-tour
   details with BLM. Keep meetings/minutes and the board roster paused.
6. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` before releases.
   Latest lint/build/TypeScript checks passed; 13 production-build routes returned
   HTTP 200, and representative desktop/mobile images were inspected. Real-world
   performance and live deployment remain unmeasured. The October 21 reliability
   update removed the legacy `garnetVisitorStatus` query; Current Updates supplies
   road reports with a seven-day confirmation safeguard and BLM fallback.

Further integration details are below and in `docs/HANDOFF.md`. This checkpoint
supersedes older branch/roster instructions in earlier handoff notes.

## Local development

```bash
npm install
npm run dev
```

Use the port printed by Next.js. The November 4 preview used `http://localhost:3001/`;
port 3000 can be occupied by another project.

Validation commands:

```bash
npm run lint
npm run build
npm audit --omit=dev
```

## WordPress and ACF integration

WordPress is a headless content-management system. Next.js controls every
layout and visual decision; WordPress editors only fill in forms.

### How content flows

- All WordPress reads go through `lib/content/` (server-only). Components never
  see raw WordPress data.
- **With `WORDPRESS_GRAPHQL_URL` unset, the site runs on built-in sample content**
  (`lib/content/mock.ts`). No WordPress install is needed to develop the frontend.
- Queries live in `lib/content/queries.ts`; mapping and validation live in
  `lib/content/wordpress.ts`. If a GraphQL field name changes in ACF, change it
  in `queries.ts` and the matching type in `wordpress.ts` only.
- Copy `.env.example` to `.env.local` to connect a WordPress install.

### Required WordPress plugins

- ACF Pro
- WPGraphQL
- WPGraphQL for ACF (the official ACF-maintained plugin)

Set the WordPress site timezone to **America/Denver** before creating date fields.

**Fast setup:** ACF → Tools → Import → choose `wordpress/acf-import.json`. It creates
the Events and Stories post types, the Road Report options page, and their field
groups with the GraphQL names below. Then Tools → Import → WordPress →
`wordpress/garnet-stories-import.xml` adds the first seven stories. Then copy
`wordpress/mu-plugins/garnet-revalidate.php` into `wp-content/mu-plugins/`.

If building by hand instead, turn on **Show in GraphQL** in every ACF item and use
the GraphQL names listed.

---

## Event custom post type

Create a custom post type with:

- Post type label: `Events`
- Post type key: `event`
- Public: Yes
- Has archive: Optional
- Show in GraphQL: Yes · GraphQL single name `event` · plural `events`
- Supports: Title, editor, featured image, revisions

Use the WordPress title for the event name, the editor for the complete event
description, and the featured image for event photography.

### ACF field group: Event Details

Display this field group when **Post Type is equal to Event**.
GraphQL field name: `eventDetails`. Each field's GraphQL name is its field name
in camelCase (for example, `event_start` → `eventStart`).

| Field label | Field name | ACF type | Required | Notes or example |
|---|---|---:|:---:|---|
| Start date and time | `event_start` | Date Time Picker | Yes | Store in the WordPress site timezone |
| End date and time | `event_end` | Date Time Picker | No | Leave empty for an event with no published ending time |
| Homepage summary | `event_homepage_summary` | Textarea | Yes | Concise description; target 160–240 characters |
| Admission price | `event_price` | Number | No | Numeric value only, such as `20`; use `0` for a free event |
| Admission note | `event_price_note` | Text | No | Example: `Ages 12 and younger are free` |
| Event details URL | `event_details_url` | URL | No | Registration page or authoritative external event page |
| Parking or access advisory | `event_access_advisory` | Textarea | No | Only include current, event-specific guidance |
| Feature on homepage | `event_feature_on_homepage` | True / False | Yes | Default to false |
| Event status | `event_status` | Select | Yes | Choices listed below |
| Registration required | `event_registration_required` | True / False | No | Default to false |

Recommended `event_status` choices:

```text
scheduled : Scheduled
postponed : Postponed
cancelled : Cancelled
sold_out : Sold out
```

### Homepage event-selection rules

- Only published events are eligible.
- Prefer events with `event_feature_on_homepage` enabled.
- If several events are featured, display the earliest future event.
- Never continue showing a past event because the next event is unavailable.
- Show a quiet “No upcoming events currently scheduled” state when necessary.
- Display postponed, cancelled, or sold-out status visibly rather than silently
  removing an event visitors may already know about.
- Format dates in `America/Denver`.

The visible event section and its Schema.org `Event` structured data must be
generated from the same WordPress event record. Do not maintain a separate
hardcoded schema object.

The frontend model is `GarnetEvent` in `lib/content/types.ts`. Selection rules
are implemented in `lib/content/index.ts` (`pickHomepageEvent`, `splitEvents`).
An event counts as upcoming until its end time, or 12 hours after its start
when no end time is entered.

---

## Road-status editor: Current Updates

Use **Current Updates → Add Update → Road status**. Only published, unexpired,
non-sample records feed the hero. A missing report shows **Confirm access before
leaving** and the BLM number. A missing, invalid, future, or more-than-seven-day-old
verification date shows **Not recently confirmed** and the BLM number. Saving a
report does not automatically claim it was rechecked; editors enter the actual
confirmation date. The legacy options-page query is no longer used.

### Archived ACF Pro options-page design (not used by the current frontend)

This information represents one current site-wide status, so it is better suited
to an **ACF Options Page** than a post type.

Options page shown to editors as **Road Report** (menu slug
`garnet-visitor-status`, capability `edit_posts` so Editors can use it) · GraphQL
type name `GarnetVisitorStatus` (queried as `garnetVisitorStatus`).
`road_last_verified` is stamped automatically on save by the mu-plugin.

### ACF field group: Road and Winter Access

Display this field group on the Garnet Visitor Status options page.
GraphQL field name: `roadAndWinterAccess`.

#### Fields required by the current hero

| Field label | Field name | ACF type | Required | Notes or example |
|---|---|---:|:---:|---|
| Road status | `road_status` | Text | Yes | Example: `Wheeled access open` |
| Short road note | `road_note` | Text | Yes | Example: `Highway 200 route recommended` |
| Last verified | `road_last_verified` | Date Time Picker | Yes | Frontend formats this into the update label |
| Status tone | `road_tone` | Select | Yes | Choices: `open`, `caution`, or `closed` |
| Road report URL | `road_report_url` | URL | No | Use an official report URL; otherwise link to `#conditions` |

Recommended `road_tone` choices:

```text
open : Open / Normal access
caution : Caution / Verify before travel
closed : Closed / Winter-only access
```

These fields map to the current `HeroRoadReport` component contract:

| ACF field | Hero property |
|---|---|
| `road_status` | `status` |
| `road_note` | `note` |
| Formatted `road_last_verified` | `updatedLabel` |
| `road_report_url` or `#conditions` | `href` |
| `road_tone` | `tone` |

The current TypeScript contract lives in
`components/hero-conditions.tsx`. Mock values currently live in `app/page.tsx`.

### Recommended supporting fields

These fields are not required by the compact hero display, but they will support
the detailed visitor-planning section and source transparency.

| Field label | Field name | ACF type | Notes or example |
|---|---|---:|---|
| Travel method | `road_travel_method` | Select | `wheeled_vehicle`, `snowmobile`, `ski_or_snowshoe`, `closed` |
| Full access advisory | `road_full_advisory` | WYSIWYG or Textarea | Detailed current guidance |
| Information source | `road_source_name` | Text | Example: `BLM Missoula Field Office` |
| Source URL | `road_source_url` | URL | Official BLM or MDT source |
| Source phone | `road_source_phone` | Text | Example: `406-329-3914` |
| Montana 511 URL | `road_511_url` | URL | `https://www.511mt.net/` |
| Winter trail note | `winter_trail_note` | Textarea | Current snowmobile, ski, or snowshoe guidance |
| Last grooming date | `winter_last_groomed` | Date Time Picker | Leave empty when not reported |
| Groomer tracker URL | `winter_groomer_tracker_url` | URL | Public Missoula Snowgoers Garmin MapShare link |

### Road-status safeguards

- Always show a visible last-verified date.
- Never calculate or infer “road open” from weather or snowfall data.
- If the WordPress response is missing, use the existing cautious fallback:
  `Confirm access before leaving`.
- A closure or winter-only status should visually outrank ordinary weather.
- Montana 511 covers I-90, Highway 200, and some secondary highways, but it
  should not be represented as a live report for Garnet Range Road.
- Keep the BLM Missoula Field Office phone number available for same-day
  confirmation.

### Stale-report safeguard (implemented)

`toRoadReport()` in `lib/content/index.ts` applies the current safeguards described
above to the selected Current Updates record. The legacy field names in this
archived section are retained as historical reference only.

---

## Stories of Garnet

Long-form stories about places, families, and people (for example, Kelly's
Saloon, or Samuel and Jennie Adams). Each story gets its own page at
`/stories/<slug>`, appears on the History page, and can link to a building on the
Explore map.

- Post type: `Stories` · key `garnet_story` · GraphQL `garnetStory` / `garnetStories`
- Field group: `Story Details` · GraphQL `storyDetails` (lead-in, time frame,
  starting year, story type, main photo and credit, "Voice from Garnet" quote,
  speaker and source, map building, source name and link)
- The editor holds the story text. It is sanitized in `lib/content/sanitize.ts`
  (paragraphs, emphasis, links, quotes, lists, images only).
- **The History timeline is built entirely from stories**, each placed at its
  "Year on the timeline" (`startYear`). There is no separate timeline post type.
- The timeline is grouped into five eras defined in `lib/content/timeline.ts`
  (Early Claims, The Boom, Lean Years, The Last Residents, Preservation).
- Quoted source material: editors use the editor's Quote button, then a line
  starting with `--` for the citation (styled via `.excerpt-cite`).
- `story_related_stories` (GraphQL `relatedStories`) links up to 3 stories.
- Story types: place, family, person, community, organization.
- `wordpress/story-paste-sheet.md` has the first two stories ready to paste.
- Free ACF: import `wordpress/acf-import-free.json` (no Road Report page).

## Content refresh strategy (implemented)

- WordPress is read on the server and cached with tags (`events`,
  `visitor-status`, `stories`). Visitors never request WordPress directly.
- Background refresh: road status every 2 minutes, other content every 5.
- On save, `wordpress/mu-plugins/garnet-revalidate.php` POSTs to
  `/api/revalidate` with the `x-revalidate-secret` header, so edits appear on
  the next page load.
- If WordPress is down at runtime, Next.js keeps serving the last good page.
  If it is down during a build, pages build with cautious fallbacks.

Environment variables (see `.env.example`):

```text
WORDPRESS_GRAPHQL_URL=https://cms.garnetghosttown.org/graphql
REVALIDATE_SECRET=<openssl rand -hex 32>
```

Never commit secrets or expose them in client-side JavaScript.

## Content that should remain outside WordPress

- Live weather should continue to come from the weather API.
- Fire restrictions come from Montana DNRC's restrictions layer, fetched on
  the server every 15 minutes (`lib/fire.ts`). The query point is inside
  **Missoula County**, the jurisdiction confirmed to govern Garnet visitors, and
  the UI names that jurisdiction.
- Layout, typography, spacing, component behavior, and routine interface labels
  should remain in Next.js.
- Avoid turning every heading or button into an ACF field; expose only content
  administrators genuinely need to maintain.

## Image specifications and asset guide

### Quick reference cheat sheet

| Page | Section | File path | Recommended size |
|---|---|---|---|
| **Home** (`/`) | Hero Background | `public/images/garnet-town.JPG` | `1920 × 1080` (16:9) |
| **Home** (`/`) | Daily Life Card | `public/images/garnet-interior.png` | `1200 × 1500` (4:5) |
| **Home** (`/`) | Walking Tour Feature | `public/images/Garnet_Boardwalk1.webp` | `1200 × 1500` (4:5) |
| **Home** (`/`) | Winter Tab (Guide) | `public/images/garnet-winter-cabin.png` | `1600 × 800` (2:1) |
| **Visit** (`/visit`) | Hero Banner | `public/images/garnet-town.JPG` | `1920 × 1080` (16:9) |
| **Explore** (`/explore`) | Hero Banner | `public/images/garnet-hero.png` | `1920 × 1080` (16:9) |
| **Explore** (`/explore`) | Split Photo | `public/images/garnet-fog.webp` | `1200 × 1500` (4:5) |
| **Preserve** (`/preserve`) | Hero Banner | `public/images/preserve/garnet-preservation-team.jpg` | `1920 × 1080` (16:9) |
| **Preserve** (`/preserve`) | Middle Banner | `public/images/garnet-interior.png` | `1920 × 1080` (16:9) |
| **History** (`/history`) | Hero Banner | `public/images/historic/...mining-camp...webp` | `1920 × 1080` (16:9) |
| **History** (`/history`) | Boom Years Card | `public/images/historic/...family-in-cabin...webp` | `1200 × 900` (4:3) |
| **Events** (`/events`) | Hero Banner | `public/images/historic/...school-class...webp` | `1920 × 1080` (16:9) |
| **Events** (`/events`) | Education Banner | `public/images/garnet-fog.webp` | `1200 × 1500` (4:5) |

---

### Page-by-page specs & notes

#### 1. Home Page (`/`)
- **Hero Background:** `public/images/garnet-town.JPG`
  - **Recommended size:** `1920 × 1080 px` (16:9) or `2560 × 1440 px`
  - **Aspect ratio:** Full-bleed viewport (`100vw`, `min-h-[92vh]`)
  - **Notes:** Uses an interactive sepia-to-color crossfade on scroll. Keep the focal subject in the right-center so headline text on the left stays legible.
- **"Daily Life" Interior Card:** `public/images/garnet-interior.png`
  - **Recommended size:** `1200 × 1500 px` (4:5 portrait)
  - **Notes:** Displays the preserved wooden interior of the Wells Hotel.
- **Walking Tour Section:** `public/images/Garnet_Boardwalk1.webp`
  - **Recommended size:** `1200 × 1500 px` (4:5 portrait)
  - **Notes:** Vertical editorial photo beside the "Spend the first hour on Main Street" copy.
- **Seasonal Guide (Winter Tab):** `public/images/garnet-winter-cabin.png`
  - **Recommended size:** `1600 × 800 px` (2:1 landscape)
  - **Notes:** Displays inside the interactive season tab card (`aspect-[16/8]`).
  - *(Note: Summer, Autumn, and Spring currently fall back to `garnet-hero.png`. If you want unique photography for every season, supply 1600 × 800 px images for each tab in `components/seasonal-field-guide.tsx`.)*

#### 2. Plan Your Visit Page (`/visit`)
- **Route Hero Banner:** `public/images/garnet-town.JPG`
  - **Recommended size:** `1920 × 1080 px` (16:9 landscape)
  - **Notes:** Full-width header banner (`min-h-[52svh]` to `62svh`).

#### 3. Explore Page (`/explore`)
- **Route Hero Banner:** `public/images/garnet-hero.png`
  - **Recommended size:** `1920 × 1080 px` (16:9 landscape)
  - **Notes:** Wide panoramic landscape of the town and mountains. Also used as the site's default social share preview (`og:image`).
- **Arrested Decay Split Photo:** `public/images/garnet-fog.webp`
  - **Recommended size:** `1200 × 1500 px` (4:5 portrait)
  - **Notes:** Vertical documentary image in the two-column split section.

#### 4. Preserve Page (`/preserve`)
- **Route Hero Banner:** `public/images/preserve/garnet-preservation-team.jpg`
  - **Recommended size:** `1920 × 1080 px` (16:9) or `2000 × 1125 px`
  - **Notes:** Documentary photo of preservation team and restoration work.
- **"Original Buildings" Feature Banner:** `public/images/garnet-interior.png`
  - **Recommended size:** `1920 × 1080 px` (16:9 landscape)
  - **Notes:** Horizontal wide banner across the middle of the page.

#### 5. History Page (`/history`)
- **Route Hero Banner:** `public/images/historic/university-archive/garnet-ghost-town-mining-camp-and-mill-77-0022.webp`
  - **Recommended size:** `1920 × 1080 px` (16:9) or `1600 × 1200 px` (4:3)
- **"Boom Years" Sidebar Card:** `public/images/historic/university-archive/garnet-ghost-town-family-in-cabin-doorway-77-0003.webp`
  - **Recommended size:** `1200 × 900 px` (4:3 landscape)

#### 6. Events & Education Page (`/events`)
- **Route Hero Banner:** `public/images/historic/university-archive/garnet-ghost-town-school-class-portrait-72-0570.webp`
  - **Recommended size:** `1920 × 1080 px` (16:9) or `1600 × 1200 px` (4:3)
- **Education Section Banner:** `public/images/garnet-fog.webp`
  - **Recommended size:** `1200 × 1500 px` (4:5 portrait) or `1600 × 800 px` (2:1)
  - **Notes:** Suggests student/classroom or ranger-led activity photo.

---

### Historic archive collection (`public/images/historic/university-archive/`)

Archive scans from the university collection available for historical stories and timeline items:

| File name | Placement / Purpose | Recommended scan size |
|---|---|---|
| `garnet-ghost-town-mining-camp-and-mill-77-0022.webp` | History Hero Banner | `1920 × 1080` (16:9) |
| `garnet-ghost-town-family-in-cabin-doorway-77-0003.webp` | History "Boom Years" Card | `1200 × 900` (4:3) |
| `garnet-ghost-town-school-class-portrait-72-0570.webp` | Events Hero Banner | `1920 × 1080` (16:9) |
| `garnet-ghost-town-abandoned-cabins-meadow-81-0371.webp` | Archive collection / Stories | `1200 × 900` (4:3) |
| `garnet-ghost-town-children-on-schoolhouse-steps-72-0569.webp` | Archive collection / Stories | `1200 × 1500` (4:5) |
| `garnet-ghost-town-false-front-building-with-old-doors-72-0594.webp` | Archive collection / Stories | `1000 × 1500` (2:3) |
| `garnet-ghost-town-hillside-buildings-in-winter-77-0004.webp` | Archive collection / Stories | `1600 × 1000` (16:10) |
| `garnet-ghost-town-horse-teams-and-wagons-77-0023.webp` | Archive collection / Stories | `1600 × 1000` (16:10) |
| `garnet-ghost-town-leaning-abandoned-building-81-0373.webp` | Archive collection / Stories | `1200 × 1200` (1:1) |
| `garnet-ghost-town-men-on-porch-of-false-front-building-72-0021.webp` | Archive collection / Stories | `1200 × 1600` (3:4) |
| `garnet-ghost-town-storefront-under-restoration-72-0593.webp` | Archive collection / Stories | `1500 × 1000` (3:2) |
| `garnet-ghost-town-street-view-cabins-and-road-72-0597.webp` | Archive collection / Stories | `1500 × 1000` (3:2) |
| `garnet-ghost-town-weathered-two-story-building-72-0592.webp` | Archive collection / Stories | `1500 × 1000` (3:2) |

---

### Dynamic content images (WordPress / CMS)

- **Story Main Photo (`mainPhoto` on `/stories/[slug]` and History timeline):**
  - **Size:** `1920 × 1080 px` (16:9 landscape)
  - Displayed in a full-width header banner on each story page, and automatically thumbnailed on the History page.
  - The timeline reads `storyDetails.mainPhoto.node` through WPGraphQL (URL, alt text, and dimensions); editors assign the existing **Main Photo** field on the story. No separate thumbnail field is needed.
  - Timeline thumbnails use a centered square crop (64 px on mobile, 96 px on desktop). Choose a photo whose subject remains clear in the center. Stories without a Main Photo display as text rows without an empty image placeholder.
- **Event Featured Image (`featuredImage` on `/events`):**
  - **Size:** `1600 × 900 px` (16:9 landscape)

---

### Optimization guidelines

1. **Format:** Use **WebP** or optimized **JPEG**. Avoid uncompressed PNGs for photographs.
2. **File Size Target:** Under **350 KB** for hero images; under **200 KB** for cards and split sections.
3. **Browser Cache:** After replacing files with the same filename, do a hard refresh (`Cmd + Shift + R` on Mac, `Ctrl + F5` on Windows).




## About the Association

`/association` presents GPA’s mission, funding, and contact information from the
committee’s Get Involved document. Public meeting content is paused; its code is
preserved pending the association’s decision. Navigation and footer
links use “About the Association.” The former `/board` route permanently
redirects to `/association`.

The board roster is intentionally omitted at the committee’s request. The
existing WordPress board-member plugin and data adapter remain available for
future approved use, but this page does not fetch or display board profiles.
Meeting-minute files have not been supplied; add real file links only after the
association approves resuming their public display.

`/license-plate` contains the supplied plate illustration, donation split, and
county treasurer purchase guidance. Fees link to the official Montana MVD page.
The future clickable map using a supplied real town image remains deferred.

## Client-maintained information center

`/updates` reads the Current Updates post type through WPGraphQL. Install
`wordpress/mu-plugins/garnet-updates.php` on hosted WordPress; it is installed locally.
Requires ACF, WPGraphQL, and WPGraphQL for ACF. Use **Current Updates → Add Update**.
Choose a category, enter a title and short summary, and enter the date the facts
were last confirmed in Mountain Time. Full copy, expiration, source/map/minutes URL,
meeting date, and home-page feature are optional. Upload documents in Media and
paste their URLs. Publish when ready; drafts stay private. Local preview samples are clearly labeled; see below.

Expired records stay in WordPress but disappear publicly. Unconfirmed or more than
seven-day-old road/snow/grooming/access/fire reports display a confirmation notice.
The most recent non-sample road update feeds the existing home hero road report;
missing or stale information uses the cautious BLM confirmation fallback. The newest fresh home-featured visitor update appears
in the home-page strip. Official fire status remains independently sourced.
Install the updated frontend-sync plugin for save/unpublish cache invalidation;
normal update refresh is 60 seconds. Include a board-approved response for the
land-sale scam before publishing that category. Meeting minutes are public only
when linked in a published update; avoid private records.

### Information center preview samples

Five labeled sample updates are published in local WordPress. `is_sample` is an
editor field: sample road reports never feed the home hero's road status.
`lib/content/sample-updates.json` is a snapshot exported from those WordPress
records. It is used when no WordPress endpoint is configured, or in production
when the configured hostname ends in `.local` (Vercel cannot reach Local WP).
A public configured CMS always uses its published records; no snapshot replaces
an unavailable public CMS. Before launch, connect the hosted CMS, install the
updated plugin, and unpublish the sample records. Local edits appear locally;
refresh the snapshot if you want those edits in a Vercel preview without a hosted CMS.

## Reliability checks

Run `npm run test:reliability`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
The optional `tests/gallery-wordpress-check.php` runs with WP-CLI `eval-file` on
`garnet-cms.local` only: it creates and removes its own temporary album, reuses
existing attachments without editing them, and tests image metadata through
request-only filters. Do not run it against hosted WordPress.
