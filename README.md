# ITS AYUSH Studio

A responsive static portfolio and web studio website. The site includes a black-and-gold dark default and matching light theme, dedicated project and concept pages, a filterable design gallery, services, process, pricing, FAQ and an inquiry form.

## Preview locally

From the extracted folder, run `python -m http.server 8000` and open `http://localhost:8000`.

## Deploy to Vercel

Upload the contents of this folder to your repository root. Choose the Other framework preset, use the root directory, leave the build command empty and set the output directory to `.`. The supplied `vercel.json` sets response headers. No build step is required.

## Inquiry form

The form uses the existing Firebase project `its-ayush` and writes to the `leads` collection. It loads the Firebase SDK on submission. Review and publish `firestore.rules` to the intended Firebase project before launch. Test a real submission in the Firebase console after deployment. Success is displayed after Firestore confirms the write. Email, phone and WhatsApp links provide direct contact options.

## Updating content

Edit `index.html` for the homepage, the `project-*.html` and `concept-*.html` files for detail pages, `studio.css` for styles and `studio.js` for interactions. Artwork in `art-*.svg` is illustrative. Published website links and contact information come from the supplied site. Review them before launch.

The site includes privacy and terms pages, a sitemap, canonical URLs and a social sharing image. Update the domain in the HTML metadata and sitemap if your domain changes. Review the legal text against your actual data practices before publishing.

## Motion effects

The homepage includes a moving gold particle background, a floating interactive studio code card with pointer parallax, and a rotating typewriter phrase. Visitors can pause the effects. The site respects the operating system's reduced-motion preference and pauses animation when the hero is off screen or the tab is hidden. Edit the phrases in `motion.js` and styles in `motion.css`. No external animation library is required.

## Studio tools

The featured-project showcase advances automatically while visible and supports manual navigation and pause. Search opens from the header or Ctrl/Command+K. The project brief builder adds selected details to the inquiry form without submitting it. Edit the behavior in `experience.js` and styles in `experience.css`.

## Studio code card

The homepage card cycles through Studio, Process and Launch examples. Visitors can select tabs, copy the displayed code and pause motion. Project and concept pages include a copy-link button. Edit `studio-card.css` and `card-interaction.js` to customize the card.
