# Garnet review release preparation — December 8, 2026

Status: Trevor authorized committing and pushing this prepared release to main on December 8, 2026. Branch `codex/garnet-dec8-review` starts at `6c4990be4794101abec0f60271adb24242d6a4f9`; origin/main was rechecked at that exact commit immediately before release. Deployment success still requires the post-push checks below.

## Candidate release

- Add Passes and Payment and route the three homepage general-pass links there. Retain separate cabin booking, all five membership tiers, mail-in information and the free-land notice.
- Retain Vonnie's four frontend corrections already present in origin/main.
- Retain the newer upstream Garnet Day components, images, event layout and both additional review stories. Keep all 15 snapshot stories. Correct only Sam Ritchey's two approved snapshot strings; do not bulk-export local WordPress.
- Add the early Ways to Help license-plate link and the approved general BLM phone cleanup, preserving school-tour and cabin contacts.
- Include the content reliability tests and sample road-report visitor-page link updates.
- Preserve upstream committed PDFs and photos. Exclude the original checkout's local asset deletions, unrelated documentation changes and development-only Sierra brochure preview/API. The original checkout remains untouched.

## Hosting and backend

Vercel inspection confirmed `garnet-ghosttown` (`prj_vVDZxB0XVgltT1wlI1cRzhkEkhsS`) and `garnet-ghosttown-gdro` (`prj_NFqp0bGUb16mkr7P7I0J6eKUlbzo`) both have READY production-target review deployments. The client review project is `https://garnet-ghosttown.vercel.app/`, last built from `6c4990be`. The inspected client review project has no configured environment variables. A main-branch Git push is intended to trigger the existing integration; no standalone deployment was initiated.

With no WordPress URL configured, stories use the bundled snapshot, visitor updates use labeled sample data, and the gallery uses the existing preview collections. Board placeholders remain placeholders. This is a review site; it is not connected to local WordPress and later local CMS edits will not sync automatically. Hosted CMS setup remains separate.

## Validation

- Clean npm install; lint, TypeScript, seven reliability tests, five hero-streaming tests and production build passed without WordPress configuration.
- Production build running for review at `http://localhost:3011/`. Original dev preview remains on port 3000.
- Browser: clicked homepage brown payment button; confirmed all five membership rows. Confirmed Sam's corrected grammar and readable apostrophe from the bundled snapshot. History retains Frank Davey and Mitchell/Mussigbrod. Homepage retains the June 12, 2027 Garnet Day notice.
- At 390px, clicked Highway 200 to `/visit#driving-route` and school grant to `/events#school-transportation-grant`. Payment layout has no horizontal overflow.
- HTTP checks: 11 relevant pages and 43 local image/download requests succeeded, including retained winter map, boardwalk images, Fitzgerald photo and grant forms.
- `git diff --check` passed. No file deletions in the candidate.

## Next step

On authorization to release, commit the prepared changes, recheck `origin/main` for intervening changes, push the candidate as a fast-forward update to main, monitor both Git-triggered Vercel builds, and verify the client review domain. Do not send Gloria a message without explicit instruction.
