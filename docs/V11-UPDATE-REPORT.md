# ITS AYUSH V11 Update Report

## Implemented
- Preserved the existing one-page website, branding, pages, image assets, Firebase integration, and Vercel configuration.
- Added Pricing and FAQ to desktop and mobile navigation.
- Added a responsive section-jump tab strip covering About, Services, Projects, Gallery, Skills, Process, Pricing, FAQ, and Contact.
- Converted project and gallery filters to accessible tab controls with selected state, focus management, and arrow-key navigation.
- Replaced generic international contact examples with Indian examples (Rahul Sharma, Gmail example, +91 mobile format, Patna/Bihar business example).
- Added optional City & State to the enquiry form and included India in submitted lead data.
- Added client-side validation for Indian mobile numbers when supplied.
- Expanded the budget slider to ₹5,000–₹2,00,000+, formatted with Indian digit grouping.
- Changed lead date/time metadata to Asia/Kolkata.
- Added `assets/css/v11-india-tabs.css` for the tab strip and responsive tab controls.

## Preserved
- Existing project URLs and concept-gallery imagery.
- Existing Firebase Firestore submission path and project configuration.
- Existing privacy/terms pages, assets, CSS/JS, and Vercel settings.

## Verification performed
- Static source inspection and targeted code edits.
- HTML asset paths and internal anchor targets checked after edits.
- JavaScript syntax checks and ZIP integrity check are performed before packaging.

## Not claimed as tested
- Live Firestore writes, production domain deployment, cross-browser visual testing, and real-device interaction testing require access to the live service/browser environment and have not been represented as passed.
- Updated both `firestore.rules` and `firestore.rules.example` to explicitly allow and validate the two new India-localization fields (`clientLocation`, `country`) while keeping public reads, updates, and deletes denied.
- Existing Firebase rules must be republished for the added form fields to be accepted; the README now explains this step.
