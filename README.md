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

The inquiry form sends submissions to `gyanendra.me09@gmail.com` through
FormSubmit. The recipient must complete FormSubmit's one-time activation email
before submissions can be delivered.

## Development

```sh
npm install
npm run dev
```

Run `npm run lint` and `npm run build` to validate the project.

Replace the configurable WhatsApp phone placeholder and message in
`src/data/siteConfig.js` when the final contact details are available.
