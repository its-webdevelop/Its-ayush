# ITS AYUSH V8.5 — Flat Hosting Edition

This edition contains **no folders**. Every HTML, CSS, JavaScript, logo, favicon, and SVG fallback file is in the same directory.

## Install on folder-restricted hosting

1. Extract `ITS-AYUSH-V8.5-FLAT-NO-FOLDERS.zip` on your computer.
2. Upload **all files** from the extracted ZIP directly to the same public web-root directory on your hosting account.
3. Do not upload an enclosing project folder and do not create `assets/` or `visuals/` folders.
4. Make sure `index.html`, all CSS/JS files, the logo, favicon, and SVG files sit next to one another.
5. Open `IMAGE-PREVIEW.html` on your live domain to test the ten supplied image links.
6. Hard-refresh the homepage with Ctrl+Shift+R.

## Image sources

The About portrait, official logo, and the seven project/gallery images use the direct ImgBB image URLs supplied by the site owner. All eight project/profile SVG fallbacks are included as root-level files. The preview test page reports which hosted images load in the live visitor's browser.

## Main pages and functions

- `index.html` — main website
- `terms.html`, `privacy.html`, `404.html` — supporting pages
- `style.css`, `premium-ui.css`, `its-ayush-v7.css`, `image-fixes.css` — styles
- `app-enhancements.js`, `its-ayush-v7.js`, `script.js`, `firebase.js` — scripts and integration
- `favicon.png`, `favicon.svg`, `manifest.webmanifest` — site icons and PWA metadata

## Important

This is a multi-file static website, not a single HTML file. A host must allow multiple files in the same directory even if it does not support folders. External ImgBB images require visitors to have internet access and the host/browser must permit requests to `i.ibb.co`.

Local package checks passed, but this archive has not been uploaded to your hosting account. Test your live site and Firebase contact form after upload.
