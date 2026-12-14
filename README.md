# Penaqure website (Next.js)

Animated, dark "energy" homepage for Penaqure, built with Next.js 15 (App Router), React 19 and TypeScript.
No UI libraries: all animation is plain CSS plus two small client components.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## Deploy

Easiest: push to GitHub and import the repo on [Vercel](https://vercel.com/new). No settings needed.
Any Node host works too (`npm run build && npm start`).

## Pages

| URL | File |
| --- | --- |
| `/` Home | `app/page.tsx` |
| `/services` All services | `app/services/page.tsx` |
| `/services/[slug]` One page per service (6, built automatically from `lib/data.ts`) | `app/services/[slug]/page.tsx` |
| `/about` About us | `app/about/page.tsx` |
| `/contact` Contact form, offices, WhatsApp | `app/contact/page.tsx` |
| `/privacy`, `/terms` Legal templates | `app/privacy/page.tsx`, `app/terms/page.tsx` |
| 404 page | `app/not-found.tsx` |

`sitemap.xml` and `robots.txt` are generated automatically for search engines.

## Where to edit

| What | File |
| --- | --- |
| Services (title, intro, what's included, stack), stats, steps, values, phone numbers, email, WhatsApp number | `lib/data.ts` |
| Menu links | `nav` in `lib/data.ts` |
| Site-wide SEO title and description | `app/layout.tsx` (each page also sets its own) |
| Colours (brand green `--accent: #18d26e`, background `--bg`) and all animations | `app/globals.css` |

Adding a service: add one entry to `services` in `lib/data.ts`. Its card, detail page, footer link, contact-form option and sitemap entry all appear automatically.

## Contact form

The form has no server yet: **Send** opens the visitor's email app with the message filled in, addressed to info@penaqure.com.
To receive messages directly, connect a form service (e.g. Formspree or Resend) in `components/ContactForm.tsx`.

## Notes

- Motion is switched off automatically for visitors who set "reduce motion" on their device.
- Logos live in `public/` (`logo-white.png` used on the dark site, `logo-black.png` for light backgrounds). The favicon is `app/icon.png`.
- The privacy and terms pages are **templates** with [placeholders]; have them reviewed before going live.
