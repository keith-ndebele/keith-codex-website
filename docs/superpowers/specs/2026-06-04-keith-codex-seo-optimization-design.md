# Keith Codex - One-Pager SEO & Conversion Optimisation

**Date:** 2026-06-04
**Status:** Approved
**Site:** Keith Codex marketing one-pager (`public/index.html` + `public/css/styles.css`)
**Live:** https://keith-codex.pages.dev (custom domain `keithcodex.co.za` pending)

## Goal

Turn the existing one-page Keith Codex site into a page that ranks for local Johannesburg web-design searches and converts visitors into WhatsApp enquiries, without adding new pages.

## Constraints / decisions (from brainstorm)

- **Audience:** Johannesburg local small businesses → local SEO focus.
- **Scope:** single page only - optimise and polish, no new pages, no blog.
- **Proof available:** real work (live links / screenshots) ONLY. No real testimonials, no photo of Keith, no hard metrics → must stay honest: no fabricated quotes, no invented numbers.
- **Lead capture:** WhatsApp-first. Remove the placeholder brief form. WhatsApp + email are the CTAs.
- **Hosting:** Cloudflare Pages, deploy `public/` via Wrangler.

## Changes

### 1. Local SEO (on-page)
- Title → `Web Design Johannesburg | Websites & Automation — Keith Codex` (keyword front-loaded, <60 chars).
- Meta description rewritten with Johannesburg + value + intent (~155 chars).
- Target terms woven naturally: `web design Johannesburg`, `web designer Johannesburg`, `small business websites Johannesburg`, plus `automation` / `chatbots`.
  - Eyebrow → "Web Design & Automation · Johannesburg".
  - Hero lede leads with "Johannesburg small businesses".
  - Section H2s carry keyword variants (e.g. Services → "Web design & automation services").
- Keep H1 hook "Websites that win you customers" for conversion; keywords live in eyebrow, first paragraph, H2s.
- Descriptive `alt` text on all meaningful images; explicit `<meta name="robots" content="index, follow">`.

### 2. Technical SEO
- Add `public/sitemap.xml` (single URL, the homepage) and `public/robots.txt` (allow all + sitemap reference).
- Enrich JSON-LD `ProfessionalService` schema: geo coordinates (Johannesburg), `areaServed`, `hasOfferCatalog` of services, `logo`/`image`. Keep valid.
- Canonical stays the final domain `https://keithcodex.co.za`. Do NOT submit to Google Search Console / Google Business Profile until the domain is live (avoid indexing pages.dev).

### 3. Performance (Core Web Vitals)
- Compress + generate WebP for the 3 background JPGs (~310KB → target <~80KB total).
  - `bg-trust.jpg` (hero, LCP-critical): hardest compression + `<link rel="preload">` / prioritised.
  - `bg-workspace.jpg`, `bg-code.jpg` (below fold): compress; lazy where feasible.
- Use `<picture>`/CSS `image-set()` to serve WebP with JPG fallback.
- Fonts already use `display=swap` + preconnect - no change.

### 4. Content & conversion (honest)
- Remove the fabricated Testimonials section entirely - both HTML and its now-unused CSS (styles.css ~212-239).
- Strengthen the Work section as the real proof: CleanWave Kicks (live link), Trashy Steez, ACID DRIP.
- Replace the dead "Start a project" form placeholder with a WhatsApp-first CTA block (headline + large WhatsApp button + email fallback).
- About: keep text-only (no photo); add a "Johannesburg-based" trust line.
- Keep the FAQ (honest, converts).
- Consistent WhatsApp CTA in header, hero, and closing block.

### 5. Share & brand assets
- Generate OG image `public/assets/og-image.jpg` (1200×630, logo + "Web Design & Automation · Johannesburg" on dark bg). Wire into `og:image` / `twitter:image`.
- Generate `public/assets/apple-touch-icon.png` (180×180) from the logo; wire into `<link rel="apple-touch-icon">`.

### 6. Measurement
- Add Cloudflare Web Analytics (free, privacy-first, no cookie banner → POPIA-friendly). Remove the Google Analytics TODO.

## Out of scope
- New pages, blog, real testimonials, photo of Keith, on-site data-collection form, custom-domain wiring (separate task, post-purchase).

## Success criteria
- Valid enriched structured data; clean Lighthouse SEO/best-practices; faster LCP from optimised hero image; honest content (no fabricated proof); working WhatsApp CTAs; correct social share preview; analytics collecting.

## Asset tooling
- Use `sharp` (Node) via a `scripts/optimize-assets.mjs` build script to compress/convert images and render the OG image + apple-touch-icon from SVG. `node_modules` git-ignored; generated assets committed into `public/assets/`. Deploy remains `wrangler pages deploy public`.
