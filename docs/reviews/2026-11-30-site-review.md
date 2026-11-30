# Local site review — November 30, 2026

Checkout: Garnet Ghost Town Website Mockup Number Two. Preview: http://localhost:3000. No push or deployment.

## Changes made for this review

- Moved local WordPress event 28, “Step Back In Time Mock Event,” from Published to Draft. Confirmed after reloading its editor and by the public GraphQL events query, which returns no published events. Its original fields were retained.
- Added a development-only Garnet Days preview for June 2027 at `/events#garnet-days-mockup`. No day, time, price or program is invented. It is outside the real event feed and excluded from the production build.
- Updated the hero-streaming test’s dependency fixture for the photo-gallery imports and supplied its isolated production environment. The streaming assertions were retained.

## Passed checks

- Crawled 39 HTML pages and 130 internal URLs, including 76 image URLs. No broken HTML page routes were found.
- Checked 176 internal fragment references; no missing anchors. Every crawled HTML page has one H1 and a non-empty title.
- Checked 16 main/revised pages at desktop width and 390 pixels without horizontal overflow. Checked desktop navigation at 1440 pixels, mobile navigation opening and following Plan Your Visit, and the mockup at 320 pixels.
- All five map pins and list controls open matching numbered panels. Dahl remains at its existing coordinates.
- The corrected Chinese, Newman and Fitzgerald stories remain at their original URLs. The timeline has Chinese residents at 1900 and Newman at 1923.
- The seven new member photos and their larger-image URLs responded successfully in the crawl. Captions and map photo links remain in place.
- Winter map, walking tour and scavenger-hunt PDFs returned HTTP 200 with application/pdf and bytes identical to local assets. pdfinfo opens them as one, two and two pages respectively. The winter PDF also matches Gloria’s original file.
- 46 of 49 external destinations responded successfully after GET fallback for servers that reject HEAD. Three block automated requests; see below.
- Full ESLint, TypeScript, six reliability tests and four hero-streaming tests passed.
- An isolated production build passed using `npm run build -- --webpack`; the running dev server was not disrupted. The preview-only mockup is absent from the generated production Events HTML.

## Remaining findings

### Five broken local WordPress image references

The following source URLs return 404 directly, and their Next.js image responses also fail. These were not changed or restored during the review. They affect the John Leshou and Sam Ritchey story pages and their History thumbnails. The corresponding checked-in snapshot images are separate from these current WordPress upload references.

- `http://garnet-cms.local/wp-content/uploads/2026/09/John-Leshou-and-granddaughter-Dora-768x1024.jpg` — /stories/john-leshou
- `http://garnet-cms.local/wp-content/uploads/2026/09/John-and-Dora-Leshou-768x1024.jpg` — /stories/john-leshou
- `http://garnet-cms.local/wp-content/uploads/2026/09/Leshou-landscape.jpg` — /history, /stories/john-leshou
- `http://garnet-cms.local/wp-content/uploads/2026/10/Ritchey-family-home-1024x768.jpg` — /stories/sam-ritchey
- `http://garnet-cms.local/wp-content/uploads/2026/10/Ritcheys.jpg` — /history, /stories/sam-ritchey

### Existing deleted files preserved

All five pre-existing deleted files remain missing and unstaged. The three grant PDFs produce local download 404s:
- `public/downloads/License-plate-grant-application-2024.pdf`
- `public/downloads/Updated_GPA-Transportation-Grant-Form.pdf`
- `public/downloads/grant-application-cover-ltr-2024.pdf`
- `public/images/Garnet_Boardwalk1.webp`
- `public/images/garnet-boardwalk.webp`

### External links needing a human check

These returned HTTP 403 to automated requests; that does not establish that the links are broken:
- https://mvdmt.gov/county-treasurer-locations/
- https://mvdmt.gov/portfolio-item/garnet-preservation-association-inc/
- https://www.smithsonianmag.com/travel/americas-coolest-ghost-towns-180952954/#:~:text=Garnet%2C%20Montana

### Verification limits

- Offline reopening of the winter PDF on a real phone remains unverified. Browser viewport checks are not a substitute for that hardware test.
- Contact links were checked for their targets; no emails, calls, form submissions, purchases or bookings were made.
- This is a local review, not a production release or a claim that all missing assets are resolved.
- Before release, decide the five original deletions, repair/relink the five missing local CMS images, and check the three protected external destinations. The temporary build/test artifacts live under `/tmp/`.

## Follow-up: five WordPress images repaired

At Trevor’s request, restored all five exact image copies from the checked-in snapshot to the missing local WordPress upload paths listed above. This resolves the five image findings without changing media records, metadata or story content. Both source files and Next.js optimized images returned HTTP 200; desktop and phone previews loaded all five photos, and the two History thumbnails loaded. The original five deleted assets remain untouched. No push or deployment.

## Follow-up: grant PDFs restored

At Trevor’s request, restored only the three grant PDFs from the current Git HEAD: `License-plate-grant-application-2024.pdf`, `Updated_GPA-Transportation-Grant-Form.pdf`, and `grant-application-cover-ltr-2024.pdf`. Their local download URLs return HTTP 200 with application/pdf, match the Git originals byte for byte, and open with pdfinfo as four, one and one pages respectively. Application/cover-letter page links were checked in the browser; the attempted in-app browser download-event check timed out, so click completion was not established through that tool. Direct HTTP download and PDF integrity checks passed for all three.

The two deleted boardwalk images remain untouched. No push or deployment.

## Git audit handoff

Trevor approved pushing the reviewed changes to the existing GitHub repository and deferred the two Montana MVD links and the Smithsonian link. Following the repairs, the local crawl checked 39 HTML pages, 130 internal URLs, 76 image URLs and 176 fragment links with no broken links, missing fragments or heading issues. The two local boardwalk deletions are excluded from the commit, preserving the committed assets. Existing automatic Vercel builds may run on the push; no separate deployment or hosted WordPress edit is requested. Real-phone offline PDF reopening remains unverified.
