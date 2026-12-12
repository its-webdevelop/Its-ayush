# ITS AYUSH V8.5 — FLAT HOSTING EDITION

This package is designed for hosting that accepts files in one directory but does not support folders. **Every file is in the ZIP root. There are no nested directories.**

## Upload instructions

1. Extract this ZIP.
2. Upload every extracted file together into the same hosting directory (the public web root).
3. Do not create an `assets` folder or an `Its-ayush-main` folder.
4. Confirm `index.html` is in that directory and open your domain.
5. If images or styles appear cached, hard-refresh with Ctrl+Shift+R.

## Image setup

- Your portrait uses the exact direct URL `https://i.ibb.co/LjtWTvR/image.jpg`.
- The supplied ITS AYUSH logo uses `https://i.ibb.co/8nGHQqzV/logo.png`.
- Project and gallery images use the direct `i.ibb.co` URLs listed in `IMAGE-LINKS.md` and `image-sources.json`.
- The original SVG illustrations are included as root-level fallback files (`business-website.svg`, `dashboard.svg`, etc.).
- Local logo, favicon and portrait fallback files are also in the root.
- Project preview images use `object-fit: contain` so the full artwork can be seen.

## Main files

`index.html`, `style.css`, `premium-ui.css`, `its-ayush-v7.css`, `image-fixes.css`, `app-enhancements.js`, `its-ayush-v7.js`, `script.js`, `firebase.js`, `terms.html`, `privacy.html`, `404.html`, `favicon.png`, `favicon.svg`, and `manifest.webmanifest`.

## Important hosting note

All local files must remain siblings in the same directory. The external image URLs require internet access from the visitor's browser. If your host blocks external image domains, allow `i.ibb.co` or replace these source URLs with images hosted by your provider.

This ZIP has not been deployed to your live hosting account. Test the live site after upload, including the contact form and Firebase rules.
