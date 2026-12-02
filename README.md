# Amaanullah Sayyed — Portfolio

Personal portfolio for Amaanullah Sayyed, a full stack developer working in
Java, PHP, .NET and modern JavaScript. Live at
[portfolio-amaanullah.vercel.app](https://portfolio-amaanullah.vercel.app/).

![Portfolio preview](public/og.jpg)

## Stack

| Layer      | Choice                                              |
| ---------- | --------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack)                  |
| Language   | TypeScript (strict)                                 |
| Styling    | Tailwind CSS 4 with a small custom design layer     |
| Motion     | Framer Motion, gated by `prefers-reduced-motion`    |
| Icons      | React Icons                                         |
| Forms      | React Hook Form + EmailJS (optional)                |
| QR codes   | `qrcode` served from `/api/qr`                      |

## Getting started

```bash
npm install
cp .env.local.example .env.local   # optional, see below
npm run dev
```

Open <http://localhost:3000>.

### Environment variables

All of these are optional; the site degrades gracefully without them.

| Variable                          | Purpose                                                   |
| --------------------------------- | --------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`            | Canonical URL for metadata, Open Graph, robots and sitemap |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID`  | EmailJS service — enables direct contact-form sending      |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS template with `from_name`, `from_email`, `subject`, `message`, `to_name` |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`  | EmailJS public key                                        |

Without the EmailJS trio the contact form falls back to opening the visitor's
mail client with the message pre-filled — it never shows a broken state.

## Project structure

```
app/
  site.ts                 single source of truth: identity, contact, SEO
  layout.tsx              metadata, JSON-LD, theme bootstrap, chrome
  page.tsx                section composition
  resume/page.tsx         printable résumé built from data/portfolio.json
  api/qr/route.ts         server-generated UPI QR code
  robots.ts, sitemap.ts, manifest.ts, not-found.tsx
  sections/               Hero, About, Journey, Projects, Skills,
                          Testimonials, Tools, Contact, Payment
  components/             Header, Footer, theme, language, shared UI
  i18n/                   en, hi, ur, ar dictionaries
data/portfolio.json       all content (profile, journey, skills, projects)
docs/archive/             older upgrade notes, kept for reference
scripts/build-assets.ps1  regenerates public/og.jpg and PWA icons
```

### Editing content

Almost every visible string lives in `data/portfolio.json`, with translated
copies in `app/i18n/*.ts`. Identity, phone, email, social URLs and the canonical
site URL live only in `app/site.ts` so they cannot drift out of sync.

The résumé page and `public/og.jpg` both derive from that data:
`/resume` is generated at build time, and `scripts/build-assets.ps1` redraws the
social card.

## Scripts

```bash
npm run dev        # development server
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
```

## Accessibility & performance notes

- Server-rendered content never depends on client-side i18n initialisation.
- Every animation respects `prefers-reduced-motion`.
- Single `<h1>`, ordered headings, labelled controls and a skip link.
- Print stylesheet on `/resume` produces a clean PDF via the browser.
- Images are served through `next/image` with AVIF/WebP.

## Deployment

Any host that supports Next.js works; the repo is set up for Vercel.

1. Import the repository into Vercel.
2. Add the environment variables above (Production and Preview).
3. Deploy — `robots.txt`, `sitemap.xml` and the web manifest are generated
   automatically from the App Router routes.

## License

Content and photographs are © Amaanullah Sayyed. The code is available for
reference; please don't republish the site wholesale as your own.
