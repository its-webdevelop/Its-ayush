# Upload ITS AYUSH V11 to GitHub and Vercel

## 1. Extract the ZIP

Extract `ITS-AYUSH-V11-INDIA-TABS.zip` on Windows. Open the extracted `Its-ayush-main` folder.

## 2. Put the website files in the repository root

If you use GitHub Desktop:

1. Clone `https://github.com/its-webdevelop/Its-ayush` to your PC.
2. In GitHub Desktop choose **Repository → Show in Explorer**.
3. Back up the current repository folder first.
4. Copy the *contents* of the extracted `Its-ayush-main` folder into the cloned repository folder. Do not create an extra nested `Its-ayush-main/Its-ayush-main/` folder.
5. Confirm `index.html`, `vercel.json`, `privacy.html`, and `terms.html` are directly in the repository root.
6. In GitHub Desktop enter a summary such as `ITS AYUSH V11 India tabs and form update`, click **Commit to main**, then **Push origin**.

You can also upload through GitHub website using **Add file → Upload files**, but GitHub Desktop is more reliable for a complete project with many assets.

## 3. Vercel

If the GitHub repository is already connected to Vercel, pushing to the connected branch should start a deployment automatically. In Vercel, check:

- Framework Preset: **Other**
- Root Directory: repository root (`./`)
- Build Command: leave empty
- Output Directory: leave empty/default for this static HTML project

Keep `vercel.json` in the repository root.

## 4. Publish Firestore rules before live form testing

V11 includes `clientLocation` and `country` in new lead documents. Publish the updated `firestore.rules` from Firebase Console → Firestore Database → Rules, then click **Publish**. The rules intentionally deny public reads, updates, and deletes.

## 5. Verify after deployment

Open the live website and manually check navigation tabs, portfolio filters, gallery filters, contact validation, WhatsApp links, privacy/terms pages, and the form submission. Confirm a test enquiry appears in the intended Firestore `leads` collection before advertising the form as live.
