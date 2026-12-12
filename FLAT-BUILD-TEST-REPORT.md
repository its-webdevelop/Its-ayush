# ITS AYUSH Flat Build — Validation Report

## Package layout
- All files are stored directly at the ZIP root.
- No subdirectories are present in the ZIP.
- The build includes the supplied V11 HTML pages, CSS, JavaScript, image assets, favicon files, Firebase/Vercel configuration, robots file, sitemap, and deployment notes.

## Automated checks performed
- 67 local HTML resource references checked across the HTML pages: **0 missing files**.
- CSS local `url()` and `@import` references checked: **0 missing files**.
- Five standalone JavaScript files passed Node.js syntax checks.
- Inline JavaScript blocks in the HTML pages passed Node.js syntax checks.
- Five CSS files parsed without parser errors.
- `manifest.webmanifest` parsed as valid JSON.
- `sitemap.xml` parsed as valid XML.
- Local HTTP smoke test: key HTML, CSS, image, favicon, manifest, robots, and sitemap URLs returned HTTP 200.

## Not verified in this build environment
- A full visual browser run could not be completed because the available headless browser was blocked from opening local files and localhost by the execution environment.
- The Firebase enquiry form has not been submitted to the live database; that requires the live Firebase project and its published Firestore rules.
- Third-party CDN availability and the live Vercel deployment/domain connection must be checked after publishing.

## Important backend note
The supplied V11 website uses Firebase Firestore. This flat package preserves that backend and does not migrate the enquiry form to Supabase. Review `firestore.rules` before publishing any rules to Firebase; do not enable public reads, updates, or deletes for enquiry records.
