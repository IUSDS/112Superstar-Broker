# M/Y Superstar — Broker Sales Website

React 19 + Vite 8 + Tailwind CSS 4. Every page is **prerendered to static HTML at build
time** (full content on first byte, then React hydrates), with code-split pages,
self-hosted fonts and AVIF/WebP/JPEG responsive images.

## Commands

| Command          | What it does                                                                 |
| ---------------- | ---------------------------------------------------------------------------- |
| `npm run dev`    | Dev server with hot reload (client-rendered).                                |
| `npm run build`  | Production build → `dist/` (client build, SSR build, prerender + SEO checks).|
| `npm run preview`| Serves `dist/` locally, as production would.                                 |
| `npm run lint`   | ESLint (incl. React Compiler rules).                                         |
| `npm run images` | Imports photos from the handover folder and generates AVIF (see below).      |
| `npm run og`     | Regenerates the social share images (needs Chrome or Edge installed).        |
| `npm run icons`  | Regenerates the favicon set from `scripts/brand/favicon.svg`.                |

## Pages

| URL                   | Page                | Source                             |
| --------------------- | ------------------- | ---------------------------------- |
| `/`                   | Overview (home)     | `src/pages/HomePage.jsx`           |
| `/yacht`              | The Yacht           | `src/pages/YachtPage.jsx`          |
| `/itineraries`        | Sample Itineraries  | `src/pages/ItinerariesPage.jsx`    |
| `/gallery`            | Gallery (filters)   | `src/pages/GalleryPage.jsx`        |
| `/rates`              | Rates               | `src/pages/RatesPage.jsx`          |
| `/terms`, `/accessibility`, `/privacy-policy`, `/cookie-preferences` | Legal | `src/pages/*Page.jsx` |

## Where things are

```
src/
  config/site.js          Contact details (charter line), rates, notes, GTM ID, hero film, SEO domain
  routes.js               Route table + code-split page loading
  pages/                  One component per page
  components/             layout/ (Header, Footer) · sections/ · media/Picture · ui/ (CallLink…) · shell/
  features/contact/       Inquiry form + mobile sticky call button
  data/                   Gallery photos, image catalog (image-manifest.json is generated)
  router/                 Small History-API router (clean URLs, scroll restore, prefetch on hover)
  seo/                    pages.js (titles, descriptions, share copy) · head.js · og-manifest.json
  styles/                 app.css (Tailwind entry) · design.css + design-fixes.css (handover CSS) · fonts.css
scripts/
  prerender.mjs           Writes dist/<page>.html, sitemap.xml, robots.txt; runs the SEO/CTA checks
  optimize-images.mjs     Image pipeline
  generate-og.mjs         Social share images → public/og/
  generate-icons.mjs      Favicon / app icons → public/
public/                   images/ (photos) · og/ (share images) · favicon + app icons + site.webmanifest
```

## Inquiries: form, call and email

The overview and rates pages end with an inquiry form (`#broker-inquiry`) that posts to
the Vercel function `api/lead.js`. Header, hero, offer cards, rates, closing banners and
the mobile sticky button remain `<CallLink>`s (`src/components/ui/CallLink.jsx`) that dial
`SITE_CONFIG.phoneTel`. Change the number once in `src/config/site.js` (`phoneDisplay` /
`phoneTel`), then run `npm run og` (the share images show it). Each call click fires
`click_call` (kept for continuity) and `click_to_call`. Mailto clicks fire `email_click`.
A successful form send fires `generate_lead`.

`/api/lead` sends with Resend when `RESEND_API_KEY` and `LEAD_FROM_EMAIL` are set in
Vercel (Production and Preview). Until those exist, the API returns a friendly
"Please call 941-202-5093." message and does **not** report success, so `generate_lead`
does not fire. Recipient defaults to `LEAD_TO_EMAIL` or `brian@kokomoyachts.com`.

## SEO & social sharing

- **Copy:** every page's Google title (≤ 60 chars), meta description (≤ 160 chars) and
  social title/description live in `src/seo/pages.js`.
- **Per page `<head>`:** canonical, robots, Open Graph (incl. image size/type/alt), X/Twitter
  card, and JSON-LD (Organization with logo and phone, WebSite, BreadcrumbList, Service with
  rates). Kept in sync on client-side navigation.
- **Share images:** branded 1200×630 JPEGs per page in `public/og/` (content-hashed names,
  so Facebook/LinkedIn/WhatsApp fetch the new image after a change). Edit the card
  (photo, crop, eyebrow, headline) in `src/seo/pages.js`, then `npm run og`.
- **Favicon:** yacht mark (`scripts/brand/favicon.svg`) → `favicon.svg`, `favicon.ico`,
  Apple touch icon, Android/PWA icons (incl. maskable) and `site.webmanifest`.
- **Build checks** (`npm run build` fails on errors): every `<img>` has alt text in the
  brand format, the inquiry form is present on the overview and rates pages, no page
  links to the unpublished specification-sheet PDF, every page has a share image;
  over-long titles/descriptions are reported as warnings.
- After launch, re-scrape share previews with the
  [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) and the
  [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/), and submit
  `/sitemap.xml` in Google Search Console.

## Styling

The handover CSS is ported **1:1** into `src/styles/design.css` and `design-fixes.css`
(verified rule-for-rule against the handover). It is a cascade in which later rules
deliberately override earlier ones, so rewriting it as utilities could not guarantee an
identical result. Tailwind provides the design tokens (`bg-navy`, `text-muted`,
`border-line`, …) and utilities for new UI such as the loading shells. Tailwind's
Preflight reset is intentionally not loaded, because the design ships its own reset.

**Do not reorder** `design.css`. Put new styles in Tailwind classes or in `app.css`.

## Images & alt text

- `<Picture image="superstar-official-6" alt="Main salon …" />` renders AVIF → WebP → JPEG
  with `srcset`/`sizes`, intrinsic dimensions (no layout shift) and lazy loading.
- `alt` is the plain description; the component outputs the brand format
  **`112 Westport - Superstar - {description}`** automatically.
- Hero images use `priority` (eager, high fetch priority, preloaded in `<head>`).
- New photo: add its id to `USED` in `scripts/optimize-images.mjs`, run `npm run images`.
- The handover's `destination-st-petersburg` and `destination-boca-grande` files show each
  other's subject. They are imported as `destination-boca-grande-lighthouse` (the
  lighthouse) and `destination-st-petersburg-marina` (the marina). The handover's page
  placement is kept, so the St. Petersburg-route cards show the Boca Grande lighthouse.

## Deployment

The static site is `dist/`. Pages are flat files (`dist/yacht.html` → `/yacht`), which
Netlify, Cloudflare Pages and GitHub Pages serve at clean URLs automatically. On Vercel
set `"cleanUrls": true`; the inquiry API lives in `api/lead.js` and is served at
`/api/lead`. On nginx use `try_files $uri $uri.html =404;` and `error_page 404 /404.html;`.
Serve `dist/assets/*`, `dist/images/*` and `dist/og/*` with long-lived cache headers
(all are content-hashed or immutable).

## Before launch

- **`SEO.siteUrl`** in `src/config/site.js` must be the live domain: canonical URLs, the
  sitemap and the share-image URLs that social platforms fetch are built from it. Set
  `SEO.indexable` to `false` on staging deployments.
- `gtmId`: leave empty. Tracking uses gtag (GA4 + Google Ads) and the Meta pixel in `index.html`, not GTM.
- Vercel env: `RESEND_API_KEY` and `LEAD_FROM_EMAIL` (and optionally `LEAD_TO_EMAIL`) before the form can deliver.
- `heroFilmUrl`: the overview hero film (MP4 in `public/videos/`).
- Approved legal copy for the Terms, Privacy, Accessibility and Cookie pages (the
  placeholder Privacy/Accessibility copy still mentions inquiry forms).
