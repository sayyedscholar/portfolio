# Amaanullah Sayyed — Portfolio

Personal portfolio for Amaanullah Sayyed, a full stack developer working in
Java, PHP, .NET and modern JavaScript. Live at
[portfolio-amaanullah.vercel.app](https://portfolio-amaanullah.vercel.app/).

The site is available in **English, Hindi, Urdu and Arabic**, with automatic
right-to-left layout for Urdu and Arabic.

![Portfolio preview](public/og.jpg)

## Stack

| Layer        | Choice                                              |
| ------------ | --------------------------------------------------- |
| Framework    | Next.js 16.4 (App Router, Turbopack)                |
| Language     | TypeScript (strict)                                 |
| Styling      | Tailwind CSS 4 with a small custom design layer     |
| Motion       | Framer Motion, gated by `prefers-reduced-motion`    |
| Icons        | React Icons                                         |
| Forms        | React Hook Form + EmailJS (optional)                |
| QR codes     | `qrcode` served from `/api/qr`                      |
| Localization | Localized JSON content + `app/i18n` dictionaries    |

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer (the project ships a `package-lock.json`)

## Getting started

```bash
npm ci       # or: npm install
npm run dev
```

Copy `.env.local.example` to `.env.local` if you want to enable the EmailJS
contact form; everything else works without configuration.

Open <http://localhost:3000>.

### Environment variables

All of these are optional; the site degrades gracefully without them.

| Variable                          | Purpose                                                   |
| --------------------------------- | --------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`            | Canonical URL for metadata, Open Graph, robots and sitemap |
| `NEXT_PUBLIC_RESUME_PASSWORD_HASH`| SHA-256 hash of the `/resume` password (see below)         |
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
  resume/page.tsx         locked résumé: gate + document
  resume/ResumeGate.tsx   3D book cover, password form, UPI option
  work/[slug]/            one case study per project, statically generated
  playground/             interactive tools, kept off the home page
  lib/projects.ts         project slugs, platform groups
  api/qr/route.ts         server-generated UPI QR code
  robots.ts, sitemap.ts, manifest.ts, not-found.tsx
  sections/               Hero, About, Journey, Projects, Skills,
                          Testimonials, Contact, Payment
  components/             Header, Footer, theme, language, shared UI
  i18n/                   en, hi, ur, ar dictionaries
data/portfolio.json       all content (profile, journey, skills, projects)
docs/archive/             older upgrade notes, kept for reference
scripts/build-assets.ps1  regenerates public/og.jpg and PWA icons
```

### Editing content

Almost every visible string lives in `data/portfolio.json`. Content that needs
translating is stored as a localized object:

```json
{ "en": "Full Stack Developer", "hi": "फुल स्टैक डेवलपर", "ur": "فل اسٹیک ڈویلپر", "ar": "مطور Full Stack" }
```

This covers the profile, stats, core qualities, journey entries, skill
categories, projects and testimonials. Plain strings are used only for things
that should not change between languages — technology names, company names and
URLs. `app/lib/data.ts` resolves each field against the active language and
falls back to English when a translation is missing.

UI chrome (navigation, buttons, form labels, accessibility text and the built-in
tools) lives in `app/i18n/en.ts`, `hi.ts`, `ur.ts` and `ar.ts`. Add a key to all
four files when introducing new interface text.

Identity, phone, email, social URLs and the canonical site URL live only in
`app/site.ts` so they cannot drift out of sync.

The résumé page and `public/og.jpg` both derive from that data:
`/resume` is assembled from the same JSON, and `scripts/build-assets.ps1`
redraws the social card.

## Locked résumé

`/resume` is presented as a book: the cover opens once the visitor enters the
password or pays ₹100 through UPI. It is `noindex` either way.

**Set your password.** Only a SHA-256 hash ships to the browser, so the
password itself is never in the bundle. Generate a hash and paste it into
`app/resume/access.ts`, or set `NEXT_PUBLIC_RESUME_PASSWORD_HASH` in Vercel:

```bash
npm run password:hash -- "your new password"
```

The repo ships with the temporary password `open-sesame` so the flow can be
tested. Change it before sharing the site.

**Paid access.** The pay tab opens a UPI intent for ₹100 (or shows a QR) and an
"email the receipt" link. Payments are verified by hand, then the password is
sent to the payer. There is no payment gateway and no automatic verification.

Unlocking lasts for the browser tab (`sessionStorage`, key `resume:unlocked`);
a new tab asks again. This is a presentation gate, not real security — the
résumé is built from `data/portfolio.json`, which is public in this repo. It
keeps casual visitors, crawlers and link previews out, nothing more.

## Localization

- Four locales: `en` (default), `hi`, `ur` and `ar`.
- The selected language is stored in `localStorage` under `language` and
  restored on the next visit. English is rendered first so crawlers and
  no-JS visitors always get readable content.
- `<html lang>` and `<html dir>` are updated on every switch; Urdu and Arabic
  render right-to-left.
- The theme follows the same pattern and is stored under `theme`.
- Every UI string has an English fallback, so a partial dictionary never breaks
  the page.

## Scripts

```bash
npm run dev        # development server
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
npm run password:hash -- "new password"   # hash for /resume access
```

## Continuous integration

`.github/workflows/ci.yml` runs `npm ci`, `npm run typecheck` and `npm run build`
on every push and pull request to `main`.

## Accessibility & performance notes

- Server-rendered content never depends on client-side i18n initialisation.
- The language switch updates `lang` and `dir`, and every control has a
  translated accessible name.
- Every animation respects `prefers-reduced-motion`.
- Single `<h1>`, ordered headings, labelled controls and a translated skip link.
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
