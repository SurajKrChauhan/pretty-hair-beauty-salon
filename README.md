# Pretty Hair & Beauty Salon

<p align="center">
  <strong>A welcoming, ladies-only hair and beauty salon in Jogeshwari East, Mumbai.</strong><br>
  Hair care, skin care, grooming and occasion makeup — with a simple way to enquire and request an appointment on WhatsApp.
</p>

<p align="center">
  <a href="https://prettysalon.vercel.app"><strong>Visit the live website</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/SurajKrChauhan/pretty-hair-beauty-salon">GitHub repository</a>
</p>

---

## About the project

This repository contains the website for **Pretty Hair & Beauty Salon (प्रीटी हेयर & ब्यूटी सैलून)**, located in Jogeshwari East, Mumbai.

The site is designed to help visitors explore salon services, read customer reviews, view the salon gallery, find location and opening information, and send an appointment request through WhatsApp.

## Live website

The following Vercel addresses are connected to the same project:

| Link | Purpose |
| --- | --- |
| [prettysalon.vercel.app](https://prettysalon.vercel.app) | Short primary link |
| [prettyhairbeautysalon.vercel.app](https://prettyhairbeautysalon.vercel.app) | Full salon name |
| [prettyhairbeauty.vercel.app](https://prettyhairbeauty.vercel.app) | Short alternative |
| [prettyhairbooking.vercel.app](https://prettyhairbooking.vercel.app) | Booking-friendly alternative |
| [pretty-hair-beauty-salon.vercel.app](https://pretty-hair-beauty-salon.vercel.app) | Original project URL |

## Website features

- **Responsive layout** for mobile, tablet and desktop screens.
- **Salon services** covering hair, skin care, grooming and makeup.
- **WhatsApp appointment enquiry form** with name, phone, preferred service, date, time and notes.
- **Click-to-call and WhatsApp links** for quick contact.
- **Customer reviews** presented in a horizontally navigable slider.
- **Photo gallery** with image viewer and previous/next controls.
- **Live opening-status badge** based on the salon's local time.
- **Location and visit information** to help customers find the salon.
- **Accessibility details**, including keyboard-friendly controls, a skip link and reduced-motion support.
- **Search and social sharing metadata**, including structured salon information.

## Services featured

- **Hair:** haircuts and styling, head massage, hair spa, wash and blow-dry, hair colour.
- **Skin:** clean-up, facials, skin care, detan and bleach.
- **Makeup:** party, baby shower, bridal and engagement makeup, saree and dupatta draping.
- **Grooming:** waxing, threading and related salon services.

For current availability and service details, contact the salon directly.

## Contact and visit

- **Phone / WhatsApp:** [+91 70211 29353](https://wa.me/917021129353)
- **Location:** Shrishti Residency, MHB Colony Road, near Hema Industries, Sarvodaya Nagar, Meghwadi, Indira Nagar, Jogeshwari East, Mumbai, Maharashtra 400060.
- **Opening hours:** Tuesday–Sunday, 10:30 AM–8:30 PM.
- **Weekly closing:** Monday.
- **Google Maps:** [Get directions](https://maps.app.goo.gl/DiRvYLJYj1VeGTcw6)

Please confirm appointment availability with the salon before visiting.

## Tech stack

This is a lightweight, static website built with:

- **HTML5** for page structure and content.
- **CSS3** for styling, responsive layouts and motion effects.
- **Vanilla JavaScript** for interactive behaviour.
- **Vercel** for hosting and deployment.

There is no framework or build step. The repository is served as a static site.

## Project structure

```text
.
├── index.html       # Page content, SEO metadata and structured salon details
├── styles.css       # Design system, styling and responsive layouts
├── main.js          # Menu, opening status, sliders, gallery and WhatsApp form
├── images/          # Website photography and social preview image
├── fonts/           # Self-hosted font files
└── README.md        # Project documentation
```

## Local preview

Because the site is static, you can preview it without installing a framework:

1. Clone or download this repository.
2. Open `index.html` in a browser.

For a local web-server preview, run:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Deployment

The production website is hosted on [Vercel](https://vercel.com/).

To deploy:

1. Import this GitHub repository into Vercel.
2. Select **Other** as the framework preset (static site).
3. Leave the build command empty.
4. Set the output directory to the repository root (or leave the default for a static project).
5. Deploy.

When the repository is connected to Vercel, pushes to the production branch can trigger automatic deployments according to the project's Vercel Git settings.

---

<p align="center">
  <strong>Pretty Hair & Beauty Salon</strong><br>
  <em>Your beauty, our care.</em>
</p>
