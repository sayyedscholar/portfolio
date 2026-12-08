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
| `RAZORPAY_KEY_ID`                 | Razorpay key ID — switches the pay tab to automatic checkout |
| `RAZORPAY_KEY_SECRET`             | Razorpay key secret — verifies the payment signature server-side |
| `RESUME_ACCESS_SECRET`            | Optional secret for access cookies and emailed links (defaults to the Razorpay secret) |
| `EMAILJS_RESUME_TEMPLATE_ID`      | EmailJS template that delivers the access link (To Email `{{to_email}}`) |
| `EMAILJS_PRIVATE_KEY`             | Optional EmailJS private key for server-side sending       |
| `EMAILJS_SERVICE_ID` / `EMAILJS_PUBLIC_KEY` | Optional server-side copies; the `NEXT_PUBLIC_` values are reused |
| `SMTP_HOST` / `SMTP_PORT`         | Optional fallback mail server (defaults to Gmail, port 465) |
| `SMTP_USER` / `SMTP_PASS`         | SMTP login — for Gmail, an App Password |
| `RESUME_EMAIL_FROM`               | From address on the SMTP access email (defaults to `SMTP_USER`) |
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
  resume/page.tsx         locked résumé: gate + document, reads the paid cookie
  resume/ResumeGate.tsx   3D book cover, password form, Razorpay / UPI options
  resume/payments.ts      server-only: signature checks and access-cookie tokens
  resume/mailer.ts        server-only: SMTP delivery of the access link
  resume/unlock/route.ts  payment callback + emailed links → access cookie
  api/resume/checkout     creates a ₹100 Razorpay payment link
  api/qr/route.ts         server-generated UPI QR code
  work/[slug]/            one case study per project, statically generated
  playground/             interactive tools, kept off the home page
  lib/projects.ts         project slugs, platform groups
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
password, pays ₹100 through Razorpay, or sends a UPI transfer. It is `noindex`
either way.

**The password is yours alone.** Only a SHA-256 hash ships to the browser, so
the password itself is never in the bundle, and it is never emailed to a buyer.
Generate your own and paste it into `app/resume/access.ts`, or set
`NEXT_PUBLIC_RESUME_PASSWORD_HASH` in Vercel:

```bash
npm run password:hash -- "your new password"
```

**Buyers get a temporary link, not the password.** There are two ways to pay:

1. **Razorpay (automatic).** With `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`
   set, the pay tab creates a ₹100 payment link
   (`POST /api/resume/checkout`) and redirects to it. Razorpay returns the
   visitor to `/resume/unlock`, where the server verifies
   `HMAC-SHA256(link_id|reference_id|status|payment_id, key_secret)` before
   setting a signed, `HttpOnly` cookie (`resume_paid`, seven days). With
   EmailJS or SMTP configured, the payer's address from the payment is also
   sent a signed link that works on any device. No database and no manual step:
   the signature is the proof.

   The pay tab asks for an email before checkout and the server prefills it as
   `customer.email` on the payment link, with `notify.email` on. Razorpay does
   not prompt for an address by itself, so without this the payment arrives
   with an empty email and there is nowhere to send the link.
2. **UPI (manual, the fallback).** Without those keys the pay tab opens a UPI
   intent for ₹100 (or shows a QR) plus an "email the receipt" link. After the
   money arrives, generate a link and send it to the buyer:

   ```bash
   npm run access:link -- 7   # days of access
   ```

   The link expires by itself and reveals nothing about your password.

Both options stay available: the manual UPI block is collapsed under "Pay by UPI
instead" when the gateway is live. A `pending` or `invalid` return from Razorpay
shows a notice instead of opening the document.

To go live, create a Razorpay account, complete KYC (PAN, Aadhaar, bank
account), then add the two keys above in Vercel — test keys work end to end
before KYC clears. Keep `RESUME_ACCESS_SECRET` set if you want paid cookies and
emailed links to survive a key rotation.

**Sending the access email.** The site already sends the contact form through
EmailJS, and the access link reuses that account. Create one more template in
the EmailJS dashboard:

1. **To Email:** `{{to_email}}` (EmailJS starter templates often use
   `{{email}}` — both are sent, so either works)
2. **Subject:** for example `Your résumé access link`
3. **Body:** a short message with `{{access_link}}` (or `{{link}}` in the
   starter template); `{{days}}` and `{{site_name}}` are available too.

Then set `EMAILJS_RESUME_TEMPLATE_ID` in Vercel. The service ID and public key
from the contact form are reused.

Three dashboard settings are required, all under Account → Security:

1. **Domains** — add the site's origin, e.g.
   `https://portfolio-amaanullah.vercel.app`. Browser calls from an origin that
   is not listed are rejected, which breaks the contact form.
2. **API Settings → Hybrid** — the only mode that accepts both browser calls
   (contact form, public key) and server calls (access email). **Server-side**
   rejects every unauthenticated request, so it breaks the contact form.
3. **Require Private Key for server-side requests** — keep it checked and set
   `EMAILJS_PRIVATE_KEY` (Account → API Keys) in Vercel. It is sent as
   `accessToken` and never reaches the browser bundle.

A dedicated template is required because the contact-form template delivers to
you, not to the visitor. Keep its **To Email** fixed unless you intend to email
buyers: a variable recipient can be aimed at any address by anyone holding the
public key. If you would rather not expose that, SMTP (`SMTP_USER`,
`SMTP_PASS`) is supported as a fallback and EmailJS stays optional.

Without either channel, payments still unlock the paying browser and the manual
link flow above still works.

The password unlocks for the browser tab (`sessionStorage`, key
`resume:unlocked`); a verified payment unlocks for a week in that browser, and
the emailed link can be opened elsewhere within its seven days. These are
presentation gates, not real security — the résumé is built from
`data/portfolio.json`, which is public in this repo. They keep casual visitors,
crawlers and link previews out, nothing more.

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
npm run access:link -- 7                  # send a buyer a 7-day access link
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
