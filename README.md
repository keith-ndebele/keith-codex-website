# Keith Codex

Marketing site for **Keith Codex** - web design, development & automation for South African small businesses, based in Johannesburg.

Live: https://keithcodex.co.za

## Stack

Hand-coded, no build step:

- HTML5 (single page, `index.html`)
- CSS3 (`css/styles.css`) - custom properties, responsive, mobile-first
- Vanilla JavaScript (inline) for the mobile nav toggle
- Google Fonts: Sora, IBM Plex Sans, IBM Plex Mono
- Local Business structured data (JSON-LD) for SEO

Deployed as a static site on **Vercel**.

## Structure

```
.
├── index.html          # the whole site (one page, anchored sections)
├── css/
│   └── styles.css       # all styling
└── assets/
    ├── logo-full.svg
    ├── logo-mark.svg
    ├── bg-code.jpg
    ├── bg-trust.jpg
    └── bg-workspace.jpg
```

Sections: Hero · Pricing · Start a project · Services · Work · About · Testimonials · FAQ.

## Local development

No tooling required - open `index.html` directly, or serve the folder:

```bash
npx serve .
```

## Deployment

Pushed to GitHub and deployed on Vercel. Every push to `main` triggers an automatic deploy. No build command (static site) - output directory is the repo root.
