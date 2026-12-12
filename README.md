# ITS AYUSH Website — V9 Repair Build

Existing ITS AYUSH static website, repaired while preserving the original design, pages, branding, assets, Firebase integration, and Vercel setup.

## Run locally
1. Extract the ZIP.
2. Open the project folder in VS Code.
3. For best results, run a local static server (for example, the VS Code Live Server extension) from this folder.
4. Open `http://localhost:5500` (or the URL shown by your server).

The site uses Firebase's browser CDN SDK and external font/icon/Three.js CDNs; an internet connection is needed for those services. The page remains usable without its optional WebGL hero background.

## Deploy to Vercel
1. Push the contents of this folder to your existing GitHub repository.
2. In Vercel, import/select that repository.
3. Set the project root to the folder containing `index.html` and `vercel.json` (usually the repository root).
4. Framework Preset: **Other**. Build Command: leave blank. Output Directory: `.`.
5. Deploy. Vercel serves the static HTML/CSS/JS and applies the included response headers.

## Contact form / Firebase
The homepage writes enquiries to the Firebase Cloud Firestore collection `leads`. The included `firestore.rules` documents the expected create-only validation rules. Publish the rules to the Firebase project `its-ayush` in Firebase Console → Firestore Database → Rules. Do not make the collection publicly readable. A successful form submission requires the correct Firebase project, an enabled Firestore database, network access, and published rules.

## Files
- `index.html` — homepage and main interactions
- `privacy.html`, `terms.html`, `404.html` — supporting pages
- `style.css`, `premium-ui.css`, `its-ayush-v7.css`, `image-fixes.css` — styling
- `cursor.js` — unified custom cursor
- `app-enhancements.js`, `its-ayush-v7.js` — interaction layers
- `firebase.js`, `firestore.rules` — existing Firebase integration and rules
- `vercel.json` — Vercel security/cache headers
- `REPAIR-REPORT.md` — changes and verification boundaries

See `TESTING-CHECKLIST.md` for a manual live-site test list.

## Backend note
This ZIP preserves the Firebase Firestore backend present in the uploaded source. It does not silently migrate the contact form to Supabase. To use your separate Supabase `public.leads` setup instead, the exact Supabase publishable key and confirmed table column mapping must be supplied/configured; never put a Supabase secret/service-role key in browser code.


## Folder structure

- `assets/images/` — all logos, photographs, portfolio images and favicon images.
- `assets/css/` — all stylesheets.
- `assets/js/` — all JavaScript files.
- `docs/` — audit notes, repair report, deployment notes and checklists.
- Root — website pages (`index.html`, `404.html`, legal pages) and hosting/backend configuration (`vercel.json`, Firebase files, sitemap and robots).

## Upload to GitHub and deploy on Vercel

1. Extract this ZIP on your computer. Open the `Its-ayush-main` folder.
2. Open your GitHub repository and choose **Add file → Upload files**.
3. Drag the *contents* of `Its-ayush-main` into the upload area. Do not upload only the ZIP file. GitHub keeps folders when their files are uploaded.
4. Wait for upload, enter a commit message such as `Organize website assets`, and click **Commit changes**.
5. In Vercel, open your project → **Settings → Git** and confirm it is connected to the same GitHub repository.
6. In **Settings → General**, set **Root Directory** to `./` if the website files (`index.html` and `vercel.json`) are at the repository root.
7. Set Framework Preset to **Other** and leave Build Command and Output Directory empty/default for this static HTML site.
8. Open **Deployments** and wait for the latest Git commit to deploy.

**Important:** Keep `index.html`, `404.html`, `vercel.json`, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, and Firebase configuration files at the repository root. Do not move them into `docs/`. Do not upload a nested `Its-ayush-main/Its-ayush-main/` folder.


## V11 — India-ready single-page website

- Main section navigation tabs now include Pricing and FAQ.
- Added a horizontal section-jump tab strip for quick navigation.
- Portfolio and concept gallery filters use accessible tabs with keyboard arrow navigation.
- Contact examples are localized for Indian customers (Indian names, +91 mobile examples, INR budgets, and Indian city/state examples).
- The enquiry form includes an optional City & State field and stores the country as India.
- Enquiry date/time metadata is formatted for Asia/Kolkata.
- New styles are in `assets/css/v11-india-tabs.css`.

### Deploy
Upload the contents of this folder to the root of the connected GitHub repository. Keep `index.html`, `vercel.json`, `privacy.html`, and `terms.html` at the repository root. Vercel can deploy this static HTML project using Framework Preset **Other** and no build command.

### Important configuration
The enquiry form continues to use the Firebase Firestore project configured in `index.html`. Verify Firestore security rules and the deployed Firebase project before accepting live enquiries. No backend credentials or service settings were changed in this update.

### Publish the updated Firestore rules

V11 adds `clientLocation` and `country` to each lead record. The matching allow-list and validation are updated in `firestore.rules`. If you already deployed older Firestore rules, publish the updated rules before testing the enquiry form:

1. Open Firebase Console → Firestore Database → Rules.
2. Replace the current rules with the contents of this project's `firestore.rules` file.
3. Click **Publish**.

Alternatively, from a terminal in the project root, run `firebase deploy --only firestore:rules` after confirming the Firebase CLI is connected to the `its-ayush` project. Never make the leads collection publicly readable; the supplied rules keep reads, updates, and deletes denied.

For Windows/GitHub Desktop upload steps and the matching Vercel settings, see `docs/GITHUB-VERCEL-DEPLOY-V11.md`.
