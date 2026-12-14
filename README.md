# Trinethra — Official Website

Corporate website for **Trinethra Global Healthcare Technology Solutions Pvt Ltd**
(*Trinethra — Global Healthcare Technology Solutions*).

A single static page (`index.html`) with no build step. Open it in a browser or host it on any static host (GitHub Pages, Netlify, S3, etc.).

## Logo

Final logo, approved 2026-12-12: a vilvam (bael) leaf with three leaflets (dark green `#2A5918`, orange `#FF9310` and lime `#61D933`) with fine white veins, next to the "Trinethra" wordmark. The wordmark has a slanted capital "T", an orange "e", and three rudraksha beads in the leaf colours over the "i" and the "t". The tagline "GLOBAL HEALTHCARE TECHNOLOGY SOLUTIONS" runs underneath, and the ™ mark sits at the top right of the name. Text is converted to outlines, so the files look the same everywhere.

| File | Use |
| --- | --- |
| `assets/logo/trinethra-logo.svg` | Main logo, for white or light backgrounds (site header) |
| `assets/logo/trinethra-logo-reversed.svg` | For dark backgrounds (site footer): full-colour logo on a white rounded bar |
| `assets/logo/trinethra-icon.svg` | Vilvam leaf only: favicon, app icon, social profile picture |
| `assets/logo/trinethra-icon-512.png` / `apple-touch-icon.png` | PNG icons for browsers and phones |
| `assets/logo/trinethra-social.png` | 1200×630 preview image for links shared on social media |
| `assets/logo/trinethra-logo-final-2026-12-12.svg` / `.png` | Archived master copy of the approved logo (high-resolution PNG) |

The logo carries ™ (trademark claimed, not yet registered). Switch to ® only after the trademark registration certificate is issued.

## Brand colors

| Role | Hex | Used for |
| --- | --- | --- |
| Primary | `#3F752B` | Headings, dark sections, buttons, footer (Tailwind `navy-*` scale) |
| Secondary | `#FF8C00` | Highlights, icons, primary call-to-action (Tailwind `brand-*` scale) |
| Tertiary | `#7AC44B` | Small accents (Tailwind `saffron-*` scale) |

The color scales are defined once, in the `tailwind.config` block at the top of `index.html`.

## Before going live

All contact details are set in one place: the `SITE` object near the bottom of `index.html`.

| Setting | Current value | Action |
| --- | --- | --- |
| `email.contact` | `contact@trinethra.com` | Replace with the real business inbox (placeholder: confirm you own the domain) |
| `email.careers` | `careers@trinethra.com` | Replace with the real HR inbox |
| `phone` | empty (hidden) | Add a number to show it |
| `address` | `India` | Add the full registered office address |
| `social.*` | empty (hidden) | Add LinkedIn / X / YouTube URLs to show the icons |
| `leadership` | empty | Add real people (name, role, bio, LinkedIn) to replace the leadership-area cards with profile cards |

Also review these items:

- **Claims:** the "95%+ accuracy benchmark", "24–48 hrs turnaround" and the AAPC/AHIMA team credentials should match what the company can contractually support. Security wording says controls are *aligned with* ISO 27001 / SOC 2. Change it to "certified" only once audits are complete.
- **Forms:** the contact form and job "Apply" links open the visitor's email app (`mailto:`). To collect submissions on a server, connect a form service such as Formspree or a backend.
- **Legal pages:** add a Privacy Policy and Terms of Use before launch.
- **Production CSS:** the page uses the Tailwind Play CDN. For production, consider compiling Tailwind to a static CSS file.

## Sections

Hero · Commitments · About (with corporate overview) · Services (7) · Who we serve · Technology · Software development process · Global delivery · Quality & people · Security & compliance · Leadership & advisory board · Engagement process · Free tools (7 calculators) · Case studies & news room · Careers · Contact · Footer

Navigation keeps the original site's menus: **Company** (Who We Are, Corporate Overview, Global Delivery Model, Trust & Quality, Leadership Team, News Room), **Solutions**, **Technology**, **Tools** (all 7 calculators) and **Connect** (Careers, Contact, Case Studies & Insights).

The news room and case studies contain example content. Replace them with real announcements and client stories (with permission) before launch.

## Styles (Tailwind)

The page uses a prebuilt Tailwind stylesheet at `assets/css/tailwind.css` (no Tailwind CDN script).
After adding or changing Tailwind classes in `index.html`, rebuild it:

```bash
npm install
npm run build:css
```

## SEO files

- `robots.txt` and `sitemap.xml` point to `https://www.trinethrahealth.com/`. Update `<lastmod>` in the sitemap when the page changes.
- The canonical address, social tags and structured data (JSON-LD) are in the `<head>` of `index.html`.
