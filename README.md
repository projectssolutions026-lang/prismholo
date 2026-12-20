# PrismHolo Website (`prismholo.co.ke`)

A responsive, mobile-first static website for PrismHolo, a digital marketing and AI consulting agency in Kenya.

## Brand System
- Royal Purple: `#5B21B6`
- Crisp White: `#FFFFFF`
- Jet Black: `#111111`
- Metallic Gold: `#B8860B`
- Typography: Inter (`400`/`500`/`600`/`700`) + JetBrains Mono (`500` for pSEO slugs)

## Files Included
- `index.html` — Homepage structure, navigation, hero, service pillars, AI consulting spotlight, selected work, pSEO directory preview, Instagram CTA (`@prism.holo`), approach, 4-step process, consultation form, footer, Open Graph tags, canonical link, and JSON-LD (`ProfessionalService`, `Service`, `FAQPage`) schema.
- `styles.css` — Responsive styles, glass navigation, card states, focus/accessibility styles, and reduced-motion support.
- `script.js` — pSEO region filtering, accessible preview modal (`Escape`-key support), mobile menu auto-close, copyright year helper, and consultation form feedback.
- `robots.txt` — Search crawler rules pointing to `sitemap.xml`.
- `sitemap.xml` — XML sitemap for `prismholo.co.ke`.

## Preview Locally
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Handover Checklist & CMS Training Note

### 1. Adding New pSEO Rows
When deploying to a CMS (or static generator), use the brief's recommended URL patterns:
- `/services/[service]-[city]/`
- `/industries/[industry]-marketing/`
- `/guides/[topic]/`

For every new pSEO record, fill in:
- **Meta Title & Meta Description** (unique, keyword-targeted, 50–60 char title / 140–160 char description)
- **H1 & Local Intro** (unique to the town, industry, or topic)
- **Target Keywords & Internal Cross-Links** (link back to `/services`, `/work`, and `#contact`)
- **Schema Markup** (`Service` and `FAQPage` JSON-LD)
- **Sitemap Update** (add the new live URL to `sitemap.xml` after publishing)

In this static preview, pSEO cards are managed in the `pseoLocations` array inside `script.js`.

### 2. Editing AI Consulting Offers
- Homepage spotlight copy, deliverables, and CTA live in the `#ai-consulting` section of `index.html`.
- Update the bulleted deliverables and sub-cards (`AI Readiness Audit`, `Lead & DM Automation`) directly in the CMS rich-text block or `index.html`.

### 3. Updating Case Studies / Selected Work
- Replace the three capability cards inside `#work` (`index.html`) with approved client case studies as projects are completed.
- Include **problem**, **strategy**, and **verified outcome metrics** (do not publish unverified numbers).

### 4. Pre-Launch Remaining Items
- Connect `#consultation-form` to a live form endpoint (e.g., Formspree, Netlify Forms, or PHP mailer) before going live as lead capture.
- Verify responsive touch targets on narrow Android screens and run a final Lighthouse check after deployment.
- Logo & favicon: `https://raw.githubusercontent.com/projectssolutions026-lang/prismholo/refs/heads/main/prism-hollow-favicon-512.png`
