# ITS AYUSH — Flat Website Package

This is the single-folder version of the ITS AYUSH static website. All HTML, CSS, JavaScript, image, favicon, configuration, and documentation files are in the same directory. There are no asset subfolders.

## Deploy to GitHub and Vercel

1. Download and extract this ZIP.
2. Open the extracted `ITS-AYUSH-FLAT` folder.
3. Back up your existing GitHub repository locally before replacing files.
4. Copy **all contents** of this folder directly into the root of your cloned repository. Do not create an additional project folder or any subfolders.
5. Confirm that `index.html`, `style.css`, `logo-mark.png`, `cursor.js`, and `vercel.json` all appear together at the repository root.
6. Commit and push the changes to the branch connected to Vercel (usually `main`).
7. In Vercel, use Framework Preset `Other`, Root Directory `./`, no build command, and Output Directory `.`. Keep `vercel.json` beside `index.html`.

## Local preview

Run a static web server from this folder (for example VS Code Live Server). Do not open the page using `file://` when testing Firebase or ES modules.

## Firebase contact form

The homepage's lead form currently uses the Firebase Firestore project configured in `index.html`. The included `firestore.rules` is an example of the expected create-only validation rules. Review and publish rules in Firebase Console only after confirming they match your Firestore collection and data fields. Never enable public reads, updates, or deletes for enquiry records.

This package does not migrate the contact form to Supabase. It retains the Firebase integration from the supplied V11 source. A real live enquiry test still requires checking Firebase configuration, Firestore availability, and published security rules.

## Important files

- `index.html` — main website and inline interactions
- `style.css`, `premium-ui.css`, `its-ayush-v7.css`, `image-fixes.css`, `v11-india-tabs.css` — stylesheets
- `firebase.js`, `script.js`, `cursor.js`, `app-enhancements.js`, `its-ayush-v7.js` — JavaScript files
- `logo-mark.png`, `portrait-ayush.jpg`, `preview-*.jpg` — image assets
- `privacy.html`, `terms.html`, `404.html` — supporting pages
- `vercel.json`, `firebase.json`, `firestore.rules` — deployment/backend configuration

See `TESTING-CHECKLIST.md` and `GITHUB-VERCEL-DEPLOY-V11.md` for additional checks.
