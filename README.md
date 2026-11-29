# HECTO GRO® Website

Responsive React and Vite website for HECTO GRO®, styled to match the supplied
brand reference. The site uses React Router for page navigation, Tailwind CSS for
styling, and Motion for page and section transitions.

## Pages

- `/` — Home
- `/about` — About Us and founder profile
- `/services` — Services overview
- `/services/manufacturing-consulting` — Manufacturing Consulting details
- `/services/executive-search-placement` — Executive Search & Placement details
- `/industries` — Industries served
- `/why-choose-us` — Why Choose Us
- `/testimonials` — Client testimonials
- `/clients` — Valued clients
- `/contact` — Contact details and inquiry form
- `/privacy-policy` — Website privacy information
- `/terms-and-conditions` — Website terms of use

The inquiry form validates its fields and opens a pre-filled email in the
visitor's email application; it does not submit data to a backend.

## Development

```sh
npm install
npm run dev
```

Run `npm run lint` and `npm run build` to validate the project.

Replace the configurable WhatsApp phone placeholder and message in
`src/data/siteConfig.js` when the final contact details are available.
