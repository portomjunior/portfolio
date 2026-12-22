# Marcelo Porto Jr · Portfolio

The source of [marcelo-porto.vercel.app](https://marcelo-porto.vercel.app), my portfolio as a Senior Product Designer in fintech and crypto.

I designed it and built it myself, working with Claude Code as a pair. It's a static site with no framework and no runtime dependencies: one Node script turns content files into the whole site.

## What's inside
- **Content as data.** Each case is a structured object (context, process, decision log, outcomes, metrics) in `src/cases.mjs` and `src/depth.mjs`, so the layout stays consistent and every case answers the same questions.
- **4 languages.** English, Portuguese, Spanish and French in `src/i18n/`. Translations are localized rather than literal, following `src/i18n/STYLE.md`, and the build stops if a translated list falls out of sync with English.
- **SEO and AI discoverability.** `seo.mjs` writes a page per case, JSON-LD (Person, WebSite, CreativeWork), `sitemap.xml`, `robots.txt` and `llms.txt`.
- **Private cases.** Client work under NDA is encrypted at build time with AES-GCM (key derived from a password with PBKDF2), so it isn't readable in the page source. Those cases are not included in this public copy.
- **Craft.** Motion on scroll and hover, a light theme built on a JWST nebula image, responsive down to 320px, and images in WebP with tiny blurred placeholders (`tools/images.py`).

## Build
    node build.mjs

The site is written to `dist/`. To build locked cases, set `CASE_PASSWORD` first.

## Deploy
`vercel.json` runs `node build.mjs` and serves `dist/`.

## Note
This public copy leaves out locked client cases, client prototypes and my CV. Logos and screens belong to their owners and are shown here only as part of my portfolio.
