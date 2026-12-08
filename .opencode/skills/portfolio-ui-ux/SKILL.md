---
name: portfolio-ui-ux
description: Design rules for Amaanullah Sayyed's portfolio — premium, minimal, enterprise-developer positioning. Use when changing layout, styling, components, motion or content presentation in this repo.
---

# Portfolio UI/UX

The site should read as the work of a **senior enterprise developer** — ERP, CRM,
backend and infrastructure — not as a creative agency site or an AI-generated
template. Calm, precise, spacious and fast.

## The 10-second test

A recruiter or CTO should answer these before scrolling twice:

1. Who is this? (name, role, portrait)
2. What do they build? (ERP/CRM, backend, databases, servers)
3. What is the proof? (named companies, shipped systems, years, live links)
4. How do I reach them? (email, résumé, GitHub, LinkedIn)

If a visual effect competes with those answers, remove the effect.

## Principles

- **Proof over decoration.** Prefer a shipped product, a client name or a
  measurable outcome to an icon, badge or gradient.
- **One idea per section.** One heading, one sentence of context, then the
  content. No stacked intros.
- **Whitespace is the design.** Generous gaps (`py-20 sm:py-24`, `gap-6` to
  `gap-10`), few borders, quiet surfaces.
- **Hairlines, not boxes.** Use the `--hairline` border and `card` surface
  instead of heavy shadows. Shadows are for elevation that means something.
- **No generic AI look.** No floating icon clouds, glass panels everywhere,
  rainbow gradients, blobs, particles, cursor followers or auto-playing motion.
- **Enterprise tone.** Sentence case, concrete verbs, real numbers with a
  source, no exclamation marks and no invented testimonials or metrics.

## Tokens

The palette lives in `app/globals.css` (`@theme`): indigo `primary-*`, cyan
`accent-*` (small areas only), zinc `ink-*`, page surfaces `--page` /
`--page-raised`.

| Role        | Light     | Dark      |
| ----------- | --------- | --------- |
| Page        | `#FAFAFA` | `#09090B` |
| Surface     | `#FFFFFF` | `#18181B` |
| Hairline    | `#E4E4E7` | `#27272A` |
| Accent      | `#4F46E5` | `#818CF8` |
| Secondary   | `#0891B2` | `#22D3EE` |
| Body text   | `#18181B` | `#F4F4F5` |

Never mix identities. A rebrand is a token change in `globals.css`, not
per-component overrides. Avoid `bg-gradient-to-*` on buttons and surfaces: use
solid `primary-600` with a hover shift. Gradient text (`.gradient-text`) is
reserved for section highlights and the hero name. `emerald`, `amber` and
`rose` stay semantic (available, warning, error).

**Type:** Inter or Geist for UI; JetBrains Mono only for metadata, metrics,
versions and code. Two families total. Headings `tracking-tight`, body
`leading-relaxed`, no text below `0.75rem` except legal print footnotes.

## Layout

- Container: `.shell` (72rem, 20/28/32px gutters). Do not invent new widths.
- Home: hero → about → journey → selected work (bento) → skills →
  testimonials → contact → payment. Tools live on `/playground`, case studies
  on `/work/[slug]`; neither interrupts the home narrative.
- **Bento** only when tiles carry different weights: a 2-span case study next to
  a 1-span stat, not a uniform grid of six identical cards. Maximum ~6 tiles per
  viewport; every tile must justify its size.
- **Projects are case studies**, not cards: context → problem → constraints →
  architecture/decisions → what I built → outcome → stack. If a case study has
  no real outcome, show the shipped scope instead of inventing one.
- Mobile: single column, order by importance, never hide unique content behind
  hover. Tables and code scroll inside their own container.
- Tools/games belong on a dedicated page, not between work and contact.

## Motion

- UI feedback: 120–200ms. Section reveals: 300–500ms, distance ≤ 16px.
- Animate `opacity` and `transform` only; never layout properties.
- No scroll-jacking, parallax on text, or animations that start on page load
  before content is readable.
- Every animation must degrade under `prefers-reduced-motion: reduce`
  (`useReducedMotion()` in React, the media query for CSS).
- The locked résumé is the one intentionally theatrical moment. Keep it that
  way; do not add competing effects elsewhere.

## Components

Use what exists before adding new patterns:

| Need            | Use                                        |
| --------------- | ------------------------------------------ |
| Section heading | `SectionHeader` + `kicker.*` keys          |
| Surface         | `.card`                                    |
| Button          | `.btn` + `.btn-primary` / `.btn-secondary`  |
| Input           | `.field`                                   |
| Small label     | `.eyebrow`                                 |
| Tag             | `.chip`                                    |
| Page width      | `.shell`                                   |

Server components by default; `"use client"` only for state, effects or browser
APIs. Keep motion inside small client leaves so the page stays static.

## Internationalization and RTL

- All visible text comes from `data/portfolio.json` (content) or
  `app/i18n/{en,hi,ur,ar}.ts` (UI). A new key goes into all four dictionaries.
- Use logical properties: `ms-*`/`me-*`, `ps-*`/`pe-*`, `start-*`/`end-*`,
  `text-start`/`text-end`. Avoid `left`/`right` unless the element is physical
  hardware (the book spine), and mirror those explicitly with `isRTL`.
- Test every change in `en`, `hi`, `ur` and `ar` at 390px and 1440px. Urdu and
  Arabic must not clip, overflow or reverse icon direction.
- Technology and brand names stay Latin on purpose. Do not transliterate them.

## Accessibility

- One `<h1>` per page; headings in order; skip link preserved.
- Every control has an accessible name; icon-only buttons need `aria-label`.
- Visible focus comes from the global `:focus-visible` ring. Never remove it.
- Text contrast ≥ 4.5:1; interactive targets ≥ 44×44px on touch.
- Motion, colour and position never carry meaning alone.
- Locked content must still explain itself: heading, purpose, how to unlock.

## Performance budget

| Metric | Target |
| ------ | ------ |
| LCP    | < 2.5s |
| CLS    | < 0.05 |
| INP    | < 200ms |
| JS     | no new animation or UI library without justification |

Images through `next/image` with explicit dimensions. CSS or Framer Motion only
— no GSAP, Three.js or Lottie added casually. The page must render readable HTML
before hydration (i18n defaults to English on the server).

## Section checklist

Before merging a visual change:

- [ ] `npx tsc --noEmit` and `npm run build` pass
- [ ] Checked light + dark, 390px + 1440px
- [ ] Checked `ur` (RTL) and `hi` (long strings) for overflow
- [ ] Keyboard: tab order, focus visible, Enter/Space work, Escape closes overlays
- [ ] `prefers-reduced-motion` still readable and complete
- [ ] No new English string outside the four dictionaries
- [ ] No fabricated metric, client or testimonial
- [ ] Lighthouse accessibility stays at 100 on the touched page
