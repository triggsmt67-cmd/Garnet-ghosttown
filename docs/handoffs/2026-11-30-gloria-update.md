# Gloria update checkpoint — November 30, 2026

All work remains local. No Git push or deployment was performed. Trevor authorized local WordPress changes after the snapshot review. The four unlabeled building photos remain on hold.

## Completed

- Winter trail PDF and nearby official BLM link, with the winter activity linking to Visit. Walking-tour and scavenger-hunt PDFs were preserved. Real-phone offline reopening is unverified.
- Mary Jane Adams Morin and Frank Fitzgerald university catalog links, without recordings or quotes.
- Source-checked Boom Years opening, Newman title/date/biography, and Fitzgerald fire paraphrase.
- Corrected photo-map labels: 1 Kelly’s, 2 Davey, 3 Wells, 4 Honeymoon, 5 Dahl. Dahl’s coordinates were preserved. The Schoolhouse page remains available.
- All seven member photos approved by Trevor: three Dahl, one Honeymoon, three Warren Park. Added optimized copies and captions locally; original packet files were not modified. These photos and building pages are implemented in the frontend; they were not uploaded to WordPress.
- Updated existing local WordPress records Newman (9102, `philip-neuman`) and Fitzgerald (9136, `fitzgerald-family`) through their editors. Verified GraphQL body text against the approved snapshot and checked other story content was unchanged. Related Newman labels update automatically.
- Removed the development snapshot override from `.env.local`. Preview now reads local WordPress. Keep the checked-in snapshot corrections; do not run a broad export merely to synchronize these two records.
- Removed the existing unverified geocaching card and promotional mentions from Things to Do until the proposed cache has an approved, tested public listing.
- Checked the publisher’s curriculum page: it still lists $29.95. Kept the direct curriculum URL and revised the price sentence to refer readers to the publisher for current price and availability, without promising Visitor Center stock or that this is the only cost.

## Still waiting

- Garnet Day 2027: the forwarded November 19 message still has no announcement attachment or confirmed event date/band. A focused Gmail search through November 30 found no newer matching material from Gloria.
- Sierra Mine Loop: obtain the physical guide, dimensions, sharing permission, and a readable two-sided scan. Do not repurpose the walking-tour or scavenger-hunt PDFs.
- Geocache: Gloria’s November 22 checklist describes the planned two-stop route, with locations still being worked out. Wait for placement approval, route testing and a public listing. Do not promise accessibility.
- Missing historical portraits and identification of the Kelly family photo remain unresolved. Do not use the mixed building photos, Mitchell–Mussigbrod lead or mislabeled lumber-mill image.
- Chinese-history review is completed as recorded below. Exact census sheets identifying named individuals remain a separate research task; the unverified name list was removed from the approved story.
- Photo storage and cleanup remain with Gloria. No outreach was sent.

## Sources checked

- [Gloria’s November 22 checklist](https://mail.google.com/mail/u/?authuser=trevor%40truepath406.com#all/1a205b638e7d251a)
- [Garnet Day announcement forward](https://mail.google.com/mail/u/?authuser=trevor%40truepath406.com#all/1a1f6916b7ac168e)
- [Chinese in Garnet forward](https://mail.google.com/mail/u/?authuser=trevor%40truepath406.com#all/1a1dc896463af0f4)
- [Project Archaeology curriculum](https://projectarchaeology.org/investigating-garnet-a-historic-mining-town/) and [shop](https://projectarchaeology.org/shop/)

## Verification

- WordPress showed Post updated for both records. Pre/post GraphQL backups: `/tmp/garnet-wordpress-stories-before-2026-11-30.json` and `/tmp/garnet-wordpress-stories-after-2026-11-30.json`.
- With local WordPress active, History and both story URLs passed HTTP/content/layout checks at 1440, 390 and 320 pixels.
- Revised curriculum note rendered correctly at phone width without horizontal overflow; Things to Do rendered without geocaching claims.
- Scoped ESLint, TypeScript and diff whitespace checks passed.
- Five original asset deletions remain untouched: three grant PDFs and two boardwalk images. Resolve their disposition separately before a release.

## Chinese story approved and synchronized

Trevor approved the dissertation-based replacement. Updated existing local WordPress story 9124 and its checked-in snapshot record: title “Chinese Residents of Garnet,” label “Recorded in 1900,” timeline year 1900, unchanged slug `chinese`. The approved body distinguishes Bear and Elk Creek miners from Garnet, attributes the four-resident census count, describes the laundry and celadon bowl, and supplies exclusion-law context with repeal in 1943. Removed the unsupported local name list, Beartown anecdotes, speculative segregation, and burial/gold account. No photographs were added.

Sources: Merritt’s 2010 dissertation, printed pages 232 and 376 (PDF pages 241 and 385), and the National Archives Chinese Exclusion Act page. Inline links point directly to those sections. The dissertation’s inconsistent assertion that Chinese residence ended before 1900 was not repeated.

Local WordPress save confirmed; CMS and snapshot body/metadata compared; page and timeline checked in the browser. No push, deployment or hosted WordPress changes. Original backups for this step are `/tmp/garnet-chinese-cms-before.json` and `/tmp/garnet-chinese-snapshot-before.json`.

## Final review and event cleanup

Trevor authorized moving the test event to Draft and using June 2027 in a Garnet Days mockup. Event 28 is saved as Draft and no longer appears in the published event query or local Recent Events. The month-only mockup is development-only and does not create a real scheduled event or a structured-data event.

See `docs/reviews/2026-11-30-site-review.md` for the crawl, responsive checks, download checks, external-link review and successful isolated production build. Review discovered five broken local WordPress image source URLs on Leshou/Ritchey; they remain unresolved. The five original deleted files were left untouched. No push or deployment.

## Five missing local CMS images restored

Restored the exact preserved snapshot copies for the five Leshou/Ritchey upload files. Original attachment IDs and metadata remain intact. Verified source and optimized-image responses, both story galleries at desktop and phone widths, and History thumbnails. Snapshot content was already valid and did not need modification. The review’s five broken CMS image findings are now resolved; the three intentionally missing grant downloads and three protected external-link checks remain. Five original deleted files were left untouched. No push or deployment.

## Three grant PDFs restored

Trevor authorized restoring the three deleted grant PDFs. Restored their committed versions from HEAD and verified HTTP downloads, application/pdf content types, identical bytes and valid PDF page counts. The two boardwalk images remain deleted. The earlier missing grant-download findings are resolved; external protected-link checks and real-phone offline reopening remain outstanding. No push or deployment.
