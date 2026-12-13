# Cre8TechIN — Immersive 3D Website Experience

A 12-chapter, scroll-driven 3D storytelling website built in pure HTML5, CSS3, and vanilla JavaScript ES modules, following the **Cre8TechIN — Website Project Report**.

## Narrative Architecture

The experience guides visitors sequentially through **12 distinct chapters** across five narrative stages:

1. **Curiosity**: Chapter 01 (*The Arrival*), Chapter 02 (*The Spark*)
2. **Creation**: Chapter 03 (*Break the Ordinary*), Chapter 04 (*The Creative Process*), Chapter 05 (*From Concept to Creation*), Chapter 06 (*The Workshop*)
3. **Belonging**: Chapter 07 (*Find Your People*), Chapter 08 (*Your Creative Identity*)
4. **Proof**: Chapter 09 (*Work That Speaks*), Chapter 10 (*The Impact*)
5. **Enrollment**: Chapter 11 (*Your Next Chapter*), Chapter 12 (*Begin Creating*)

## Technology Stack (Bundled Locally in `dist/vendor/`)

- **Three.js `0.184.0`** — Single persistent `WebGLRenderer`, shared materials/geometries, 12 coordinated chapter scene groups, continuous camera interpolation.
- **GSAP `3.15.0` + ScrollTrigger + ScrollToPlugin** — Native scroll orchestration, cached section bounds, scrubbed 3D assembly/reconfiguration, reverse-safe section reveals.
- **Anime.js `4.5.0`** — Supplementary staggered keyword reveals and dialog entrance sequencing.
- **Self-hosted Variable Fonts (`WOFF2`)** — `Bricolage Grotesque` and `Manrope` with `font-display: swap` and SIL Open Font License 1.1 notices in `dist/assets/fonts/`.

## Project Structure

```text
Cre8TechIN/
├── dist/                      # Self-contained static deployment folder
│   ├── index.html             # Semantic 12-chapter HTML structure & native <dialog>s
│   ├── style.css              # Exact palette tokens, responsive layout & CSS 3D depth
│   ├── app.js                 # Three.js engine, GSAP ScrollTrigger & Anime.js orchestration
│   ├── assets/
│   │   ├── fonts/             # Self-hosted Bricolage Grotesque & Manrope WOFF2 + OFL licenses
│   │   ├── icons/             # Favicon SVG
│   │   └── images/            # Geometric SVG sample showcase plates
│   └── vendor/                # Locally hosted Three.js 0.184.0, GSAP 3.15.0, Anime.js 4.5.0
├── server.mjs                 # Zero-dependency Node.js local static dev server
├── README.md
└── .gitignore
```

## Running Locally

Requires Node.js (v18+ recommended; tested on Node v24.18.0). No `npm install` or build step is required.

```bash
node server.mjs
```

Then open `http://127.0.0.1:3000` in your browser.

To run on a custom port:

```bash
PORT=8080 node server.mjs
```

## Static Deployment

No compilation or backend is needed. Deploy the entire contents of the `dist/` directory directly to any static host:

- **GitHub Pages**: Publish the `dist/` directory.
- **Netlify / Cloudflare Pages / Vercel Static**: Set publish/output directory to `dist` with no build command.

## Accessibility & Performance Notes

- **Semantic HTML & Native Dialogs**: Uses `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<button>`, and native `<dialog>` elements with Escape/backdrop dismissal and focus restoration.
- **Keyboard Navigation**: Full Tab navigation, visible focus rings, Arrow Up/Down support inside the 12-chapter index dialog, and Enter/Space activation across all interactive cards.
- **Reduced Motion**: Respects `@media (prefers-reduced-motion: reduce)` in CSS and dynamically simplifies 3D motion, disables scroll scrubbing/parallax, and bypasses Anime.js/GSAP transitions in JavaScript.
- **WebGL Fallback**: If WebGL fails to initialize, `html.no-webgl` activates a pure CSS architectural backdrop so all 12 chapters remain legible and navigable.
- **Single Renderer & Visibility Safeguarding**: Reuses one WebGL context across all 12 chapters, caps device pixel ratio (`<= 2` desktop, `<= 1.5` mobile), reduces particle count on small viewports, caches section bounds outside `requestAnimationFrame`, and pauses rendering when the tab is hidden.

## Editable Placeholders (Require Official Cre8TechIN Content)

No unverified company claims, metrics, or external URLs were fabricated. Update the following placeholders when official information is available:

1. **Enrollment CTA URL**: Set `CRE8TECHIN_CONFIG.enrollmentUrl` in `dist/app.js` for the Chapter 12 *"Explore Opportunities"* button.
2. **Chapter 04 Process Copy**: Conceptual storytelling stages (*Discover → Experiment → Build → Refine*) in `dist/index.html`.
3. **Chapter 05 Concept Artifacts**: Fictional demo studies (*Kinetic Wayfinder*, *Harmonic Lattice*, *Chronicle Engine*) in `dist/index.html` and `CRE8TECHIN_CONFIG.artifacts` in `dist/app.js`.
4. **Chapter 08 Creative Identity Themes**: Illustrative mindsets (*Explorer*, *Builder*, *Designer*, *Innovator*) in `dist/index.html` and `CRE8TECHIN_CONFIG.identities`.
5. **Chapter 09 Sample Showcase Entries**: Placeholder project slots & SVG illustrations in `dist/index.html`, `dist/assets/images/`, and `CRE8TECHIN_CONFIG.projects`.
6. **Chapter 10 Impact Themes & Footer Info**: Qualitative aspirations and organization info placeholder in `dist/index.html`.
