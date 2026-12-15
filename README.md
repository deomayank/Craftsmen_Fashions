# Craftsmen Fashions — website

A responsive, single-page B2B apparel-manufacturing website built with semantic HTML, CSS and dependency-free JavaScript. Native page scrolling drives the pinned collection and six-stage process scenes; the site does not hijack wheel or touch input.

## Run locally

No build step or package installation is required.

```bash
python -m http.server 4173
```

Open <http://localhost:4173> from the project folder.

## Deploy to Cloudflare Pages

1. Put the contents of this folder in a Git repository.
2. In Cloudflare Pages, create a project and connect the repository.
3. Choose **None** for the framework preset.
4. Leave the build command empty.
5. Set the build output directory to `/` (the repository root).
6. Deploy. The site is static and requires no environment variables.

## Key files

- `index.html` — page structure, SEO metadata, official map embed, and accessible enquiry form.
- `styles.css` — responsive dark industrial/editorial design system and scroll scene styling.
- `app.js` — five-category runway data, six-stage process data, scroll scrubbing, map markers, navigation, and the email-draft form.
- `assets/` — generated editorial imagery, local fallbacks, and six T-shirt turntable frames.
- `ASSET_REGISTER.md` — image provenance, limitations, and further production requirements.

## What the interactions do

- The pinned collection scene moves through T-shirts, Track pants, Joggers, Jackets and Hoodies in that order.
- The T-shirt model has six consistent generated angle frames (front, three-quarter, side, back, opposite side and front three-quarter) that are scrubbed by scroll position.
- Track pants, joggers, jackets and hoodies use distinct photographic/editorial model stills with a subtle scroll-controlled camera pan and push. These four are **not** represented as 360-degree turns; their proper turntables still need category-specific multi-angle footage or 3D characters.
- The pinned process scene progresses through Brief, Develop, Approve, Produce, Inspect and Deliver. It uses two photographic layers and a scroll-controlled horizontal scene wipe, push/pull camera movement, lighting and grain. Pexels video stills provide the photographic frames; they are not embedded video clips and do not constitute continuous recorded VFX.
- Process visuals are illustrative stock / generated visuals, not documentation of Craftsmen Fashions' own Delhi facility.
- The map embeds the Survey of India 1:16M state / Union Territory map, including the northern J&K / Ladakh extent shown in that official reference. The five labelled markers are city-centre reference points only. Dotted links communicate network relationships, not transport routes. The official PDF is linked as a fallback if a browser cannot display embedded PDFs.
- The enquiry form validates fields and creates a `mailto:` draft. It does not submit to a server or store visitor data.
- Phone, WhatsApp, email and Google Maps directions links are live.

## External visual dependencies

The process-section photographic keyframes are loaded from Pexels image CDN URLs and have local generated-image fallbacks. They load only as each process stage becomes active. See the asset register for source pages and photographers.

The map PDF is served by Survey of India. It requires an internet connection; the page includes a direct PDF link as a fallback.

## Scope still required for the full cinematic brief

A true orbit for each of the five categories requires five consistent multi-angle captures or five identity-locked 3D model/garment assets. Four categories currently use still-photo camera moves rather than full turntables. A fully continuous manufacturing film also requires purpose-shot fabric, design, approval, facility, QC, packing and dispatch footage or a complete 3D/VFX sequence. No source footage of the company's own facility was supplied, so stock and generated visuals are clearly identified as illustrative.
