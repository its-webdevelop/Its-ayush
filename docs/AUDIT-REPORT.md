# ITS AYUSH V8.5 Flat Hosting Audit

- Archive contains root-level files only; no nested folders are included.
- All runnable HTML, CSS, JavaScript, and manifest paths point to same-directory resources or direct HTTPS image URLs.
- About portrait uses the supplied direct image URL and a root-level SVG fallback.
- Navbar/hero/loader/footer logo uses the direct logo image URL with the root-level `assets-logo.webp` fallback.
- Portfolio/gallery preview images use direct `i.ibb.co` URLs and root-level SVG fallbacks.
- Portfolio and gallery images use `object-fit: contain` to preserve the full artwork.
- The PWA manifest declares the PNG favicon with the correct MIME type and dimensions.
- `IMAGE-PREVIEW.html` tests the direct image URLs when opened on the live host.

## Not verified

No live deployment, production-domain browser session, Firebase write, form submission, or hosting-provider image policy test was possible from the local archive. The owner should run the included image preview page after upload.
