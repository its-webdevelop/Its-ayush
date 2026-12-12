# ITS AYUSH — Live Deployment Test Checklist

## Local/static checks completed
- [x] Archive extracted and inspected.
- [x] JavaScript syntax checks.
- [x] Local image/script/style path and internal anchor audit.
- [x] Cursor logic consolidated into one controller.

## Verify after deployment
- [ ] Open homepage and supporting pages over HTTPS.
- [ ] Check browser console and Network panel for failed requests.
- [ ] Move mouse across text, buttons, links, images, inputs, and page edges; confirm the gold dot tracks accurately and the ring follows smoothly.
- [ ] Scroll, switch tabs, return to the page, and verify cursor resumes without a jump.
- [ ] Confirm native cursor remains available on touch devices and when reduced motion is enabled.
- [ ] Test mobile menu, anchor navigation, portfolio filters, project modal, carousel, FAQ, gallery/lightbox, and back-to-top.
- [ ] Submit a test enquiry using a real email and consent checkbox; verify exactly one document appears in Firestore `leads`.
- [ ] Confirm Firestore rejects reads/updates/deletes from public visitors.
- [ ] Test at 360px, 768px, 1024px, and desktop widths.
- [ ] Confirm Vercel production deployment and custom domain.
