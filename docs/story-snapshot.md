# Customer review story snapshot

The website includes a snapshot of the 13 published local WordPress stories and their five referenced image files, exported October 21, 2026. It preserves titles, story text, captions, alternative text, credits, related stories and image order. Drafts are excluded. Media lives in `public/images/story-snapshot/`; original WordPress files are untouched.

`lib/content/story-snapshot.json` contains the published GraphQL response with local media references replaced by website image paths. Existing mapping/sanitization remains in use. The snapshot supplies stories when no WordPress endpoint is configured, production points to a `.local` hostname, or the explicit development preview below is enabled. Local development otherwise continues reading current CMS content. A configured hosted CMS remains authoritative; its errors never silently replace current content with this snapshot.

To refresh from the running local `garnet-cms.local` site, run:

```sh
python3 scripts/export-story-snapshot.py
```

The exporter rejects an empty result, GraphQL errors, pagination beyond its 200-story limit, missing media and unresolved local URLs. It copies only referenced media from the local uploads folder. Review the resulting content/images before committing and deploying. WordPress edits made after export appear publicly only after refreshing and deploying another snapshot. Hosted CMS setup and migration remain pending.

## Local history review — November 30, 2026

The approved Newman and Fitzgerald corrections were applied directly to those two snapshot records and Newman’s related-story link labels without changing WordPress or re-exporting other stories or photos. The snapshot export timestamp above remains the date of the original export. Newman’s display name is Philip Newman, with “Died 1923” and timeline year 1923; his slug stays `philip-neuman`.

To preview these local story edits while retaining WordPress for other content, set `GARNET_STORY_SOURCE=snapshot` in `.env.local`, or start with:

```sh
GARNET_STORY_SOURCE=snapshot npm run dev
```

This option takes effect only in development and is ignored in production. Remove it and restart to resume normal local WordPress story reads. Do not run the exporter during this review: it would overwrite these approved snapshot-only edits with the unchanged CMS stories.

## Local WordPress synchronization — November 30, 2026

Trevor authorized backend edits after approving the local preview. Updated the existing local `garnet-cms.local` stories Philip Newman (9102) and Fitzgerald Family (9136), preserving both slugs. Newman’s title, lead, body, time frame, timeline year and source note now match the approved snapshot; Fitzgerald’s unsupported newspaper passage was replaced with the approved attributed paraphrase. Other story content was left unchanged. Newman’s related-story labels update automatically from WordPress.

Removed `GARNET_STORY_SOURCE=snapshot` from `.env.local` so development reads WordPress again. The opt-in snapshot preview remains available for future reviews. The checked-in snapshot keeps the approved corrections; no bulk export was run. Pre-edit and post-edit GraphQL backups were saved under `/tmp/garnet-wordpress-stories-{before,after}-2026-11-30.json` during this session. No hosted CMS, push or deployment was changed.

## Local WordPress image repair — November 30, 2026

Five local WordPress upload files referenced by John Leshou and Sam Ritchey were missing, while identical originals were preserved in `public/images/story-snapshot/`. Restored exactly those five files to their existing `garnet-cms.local/wp-content/uploads/2026/09` and `2026/10` paths. Existing attachment IDs, URLs, captions, credits and story text were preserved; no new media records or snapshot export were needed. Source bytes were verified against the snapshot, and direct and optimized image requests returned HTTP 200. Desktop and 390-pixel story previews and History thumbnails loaded successfully. The five pre-existing deleted grant/boardwalk assets were not restored or modified.

## December 4 board review

The review snapshot retains the 13 existing stories and adds the two requested review copies: Frank Davey and Armistead Mitchell and Charles Mussigbrod. The mill story includes the supplied mine photo; Davey is text-only. Frank Davey remains a draft in local WordPress. The standard exporter still excludes drafts, so a fresh export will omit that review copy until it is published in WordPress. No hosted CMS settings changed.
