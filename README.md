# Pretty Hair & Beauty Salon

Website for Pretty Hair & Beauty Salon (प्रीटी हेयर & ब्यूटी सैलून), a ladies-only salon in Jogeshwari East, Mumbai.

Plain HTML, CSS and JavaScript. There is no build step, so Vercel serves the repository root as it is.

## Files

- `index.html` holds all the content: services, reviews, gallery, address and hours.
- `styles.css` holds the design.
- `main.js` runs the menu, the open-now badge, the review and photo sliders, the photo viewer and the WhatsApp booking form.
- `images/` holds the optimized photos. `fonts/` holds the self-hosted fonts.

## Common edits

- **Opening hours:** change the `SALON` block at the top of `main.js` (used for the open-now badge and the Monday check), then search `index.html` for `10:30 AM` and update the text and the structured data.
- **Phone number:** search for `7021129353` in `index.html` and `main.js`.
- **Reviews:** copy a `<figure class="quote">` block in `index.html`.
- **Photos:** replace the files in `images/` using the same names, or add a new `<figure class="shot">` in the gallery.

## Deploy

Connect the repository to Vercel with the framework preset set to "Other". Every push to `main` redeploys the site.
