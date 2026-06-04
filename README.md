# Keith Codex

Marketing site for **Keith Codex** - web design, development & automation for South African small businesses, based in Johannesburg.

- Live (temporary): https://keith-codex.pages.dev
- Production domain (pending): https://keithcodex.co.za

## Stack

Hand-coded, no build step:

- HTML5 (single page, `public/index.html`)
- CSS3 (`public/css/styles.css`) - custom properties, responsive, mobile-first
- Vanilla JavaScript (inline) for the mobile nav toggle
- Google Fonts: Sora, IBM Plex Sans, IBM Plex Mono
- Local Business structured data (JSON-LD) for SEO

Deployed as a static site on **Cloudflare Pages**.

## Structure

The deployable site lives in `public/` - only that folder is published, so repo files (README, .gitignore) never go live.

```
.
├── public/              # <- this is what gets deployed
│   ├── index.html       # the whole site (one page, anchored sections)
│   ├── css/
│   │   └── styles.css   # all styling
│   └── assets/
│       ├── logo-full.svg
│       ├── logo-mark.svg
│       ├── bg-code.jpg
│       ├── bg-trust.jpg
│       └── bg-workspace.jpg
├── logo-preview.html    # dev reference only (not deployed)
└── README.md
```

Sections: Hero · Pricing · Start a project · Services · Work · About · Testimonials · FAQ.

## Local development

No tooling required - open `public/index.html` directly, or serve the folder:

```bash
npx serve public
```

## Deployment

Deployed to Cloudflare Pages with Wrangler. To publish the current state:

```bash
wrangler pages deploy public --project-name=keith-codex --branch=main
```

Project: `keith-codex` (Cloudflare account: keithcodex@gmail.com).
