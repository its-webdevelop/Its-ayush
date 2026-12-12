# Upload the ITS AYUSH flat package to GitHub and Vercel

## 1. Extract the ZIP

Extract `ITS-AYUSH-FLAT-ALL-FILES-ROOT.zip` on Windows. Open the extracted `ITS-AYUSH-FLAT` folder. All files are directly inside this folder; there are no subfolders.

## 2. Replace the repository contents

Recommended method: GitHub Desktop.

1. Clone `https://github.com/its-webdevelop/Its-ayush` to your PC if it is not already cloned.
2. In GitHub Desktop choose **Repository → Show in Explorer**.
3. Back up the current repository folder before changing it.
4. Open the extracted `ITS-AYUSH-FLAT` folder in another Explorer window.
5. Select all files inside the extracted folder and copy them into the cloned repository folder. Do not copy the enclosing folder itself.
6. Allow Windows to replace files with the same names.
7. After confirming the new root-level files are present, remove the old `assets` and `docs` folders from the repository. The flat build does not use them.
8. Confirm `index.html`, `style.css`, `logo-mark.png`, `cursor.js`, and `vercel.json` are directly in the repository root.
9. In GitHub Desktop enter a summary such as `Replace ITS AYUSH with flat root build`, click **Commit to main**, then **Push origin**.

Do not upload only the ZIP file to GitHub. Upload/extract the individual files into the repository root.

## 3. Vercel

If the GitHub repository is already connected to Vercel, pushing to the connected branch should start a deployment automatically. Check:

- Framework Preset: **Other**
- Root Directory: repository root (`./`)
- Build Command: empty
- Output Directory: `.` (or the existing default for this static HTML project)

Keep `vercel.json` beside `index.html` in the repository root.

## 4. Verify after deployment

Open the live website and check the homepage, logo, navigation tabs, portfolio/gallery filters, contact validation, WhatsApp links, privacy/terms pages, and image loading. Test the enquiry form only after verifying the Firebase project and its published Firestore rules. Confirm a test enquiry appears in the intended Firestore collection before accepting real customer enquiries.

## 5. Backend note

This flat build preserves the Firebase Firestore setup from the supplied V11 website. It does not migrate the form to Supabase. Review the rules in `firestore.rules` before publishing them; do not enable public reads, updates, or deletes for enquiry records.
