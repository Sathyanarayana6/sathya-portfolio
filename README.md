# Sathya Balla — Portfolio

A single-page React portfolio (Vite, no external UI framework — hand-written CSS with
design tokens in `src/index.css`). Dark, minimal, monospace/sans pairing, with a
rotating JSON "verdict" terminal in the hero that echoes the real structured output
your AML and fraud-detection systems return in production.

## Before you deploy — fill these in

Open `src/data/content.js` and update:

- `profile.linkedin` — currently a placeholder (`linkedin.com/in/your-handle`). Replace
  with your real LinkedIn URL.
- Anything in `experience`, `projects`, or `skillGroups` you want to tweak, add, or trim.
- Your phone number was intentionally left off the public site — add it back in
  `Footer.jsx` / `Hero.jsx` only if you actually want it public.

Everything else on the site pulls from this one file, so you can update copy without
touching any component.

## Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`.

## Deploy (pick one)

**Vercel / Netlify (easiest):**
Push this folder to a GitHub repo, then import it in Vercel or Netlify. Both
auto-detect Vite — build command `npm run build`, output directory `dist`.

**GitHub Pages:**
```bash
npm install --save-dev gh-pages
# add "homepage": "https://<you>.github.io/<repo>" to package.json
# add to scripts: "predeploy": "npm run build", "deploy": "gh-pages -d dist"
npm run deploy
```

## Instant preview without installing anything

Open `preview.html` directly in a browser — it's a static, self-contained mirror
of the same design (no build step, no dependencies). Useful for a quick look, but
`src/` is the real, maintainable source — edit that, not `preview.html`.

## Structure

```
src/
  data/content.js       ← all copy: profile, experience, projects, skills, etc.
  components/           ← one component + one CSS file per section
  index.css             ← design tokens (colors, type, spacing) + global styles
  App.jsx                ← composes all sections
```
