# Prana Villas — website

Static marketing site for **Prana Villas by Cadence Living** (Mansanpalle, Hyderabad), built with
**Next.js (App Router) + Tailwind CSS v4**. There is no server code: `npm run build` exports plain
HTML, CSS, JS, fonts and images into `dist/`, which can be uploaded to any static host
(Netlify, Vercel static, S3/CloudFront, cPanel `public_html`, GitHub Pages, …).

## Commands

```bash
npm install        # once
npm run dev        # local development at http://localhost:3000
npm run build      # production build → ./dist
npm run preview    # serve ./dist locally at http://localhost:4173
```

## Structure

```
app/
  layout.tsx       fonts (Cormorant Garamond + Jost, self-hosted at build), metadata
  page.tsx         section order
  globals.css      Tailwind theme tokens (colours, fonts, animations) + shared primitives
components/        one file per section (Header, Hero, Ribbon, Overview, Numbers, Villas,
                   FloorPlans, ZeroWaste, Clubhouse, Sports, Gallery, Location, Enquire,
                   Footer, FloatingCta) + Lightbox and Reveal helpers
public/assets/     images (img = renders/crops, deck = brochure photos, plans = floor plans)
```

## Before launch

- **Enquiry form** (`components/Enquire.tsx`) validates and shows a thank-you but does not send
  anywhere yet. Connect it to your CRM, a form service (Formspree, Getform, Web3Forms) or a
  WhatsApp link — see the `TODO` in that file.
- **RERA number** and contact details are placeholders in `components/Footer.tsx`.
- Images marked as artist's impressions / stock in the deck: confirm usage rights.
- The site assumes it is served from the domain root (`/`). To host under a sub-path, set
  `basePath` in `next.config.mjs`.
