# Brammash Muthuramalingam — Portfolio

Junior Backend Developer portfolio built with **React + TypeScript + Vite + React Router**.

Dark engineering-workspace UI. All profile, experience, case-study, project, and journal content is JSON-driven and Zod-validated.

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local Vite dev server |
| `npm run validate:data` | Zod-validate `src/data/*.json` |
| `npm run test` | Vitest unit tests |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | Oxlint |
| `npm run build` | Validate → typecheck → sitemap → Vite build → prerender |
| `npm run preview` | Preview production `dist/` |
| `npm run test:e2e` | Playwright smoke tests (needs `npm run build` first, or uses preview server) |
| `npm run prerender` | Prerender routes into `dist/` (after `vite build`) |

## Content model

Edit JSON under `src/data/`:

- `profile.json` — identity, links, SEO defaults, open-to status
- `achievements.json` — impact metrics (`before`/`after`; % computed in code)
- `experience.json` — role + PAR achievements
- `caseStudies.json` — 11-section case studies + diagram keys
- `projects.json` — featured / professional projects
- `expertise.json` — depth-labeled skills + Ask-me-about
- `articles.json` — journal markdown posts

Then run:

```bash
npm run validate:data
```

### Add a case study

1. Append an item to `caseStudies.json` (all 11 section fields, or mark gaps `TODO`).
2. Optionally add a diagram key and component under `src/components/diagrams/`.
3. Validate + build.

### Add a project

1. Append to `projects.json`.
2. Keep `completedItems` and `plannedItems` strictly separate.
3. Set `repoUrl` only for real public repos.

### Add a journal article

1. Append to `articles.json` with markdown `content`.
2. Reading time is computed automatically from content.
3. Validate + build.

## SEO & prerender

- Per-route titles/descriptions, Open Graph, Twitter cards via `react-helmet-async`
- `Person` JSON-LD on home; `Article` JSON-LD on journal posts
- `public/robots.txt` + generated `public/sitemap.xml`
- Build-time Playwright prerender writes HTML for static routes, case studies, and articles into `dist/`

Set `profile.seo.siteUrl` before production so canonical URLs and absolute sitemap entries are correct. Until then, relative sitemap locs are used.

## Accessibility notes

- Skip link, semantic landmarks, visible `:focus-visible`
- Outbox stepper is keyboard operable (arrows / Home / End)
- `prefers-reduced-motion` disables non-essential motion / count-ups
- Diagrams include ordered-list fallbacks

## Deploy (your choice)

Static hosting is enough (GitHub Pages, Netlify, Cloudflare Pages, Vercel, etc.).

1. `npm run build`
2. Publish the `dist/` folder
3. Ensure SPA fallback to `index.html` for unknown paths (a `_redirects` file is included for Netlify-style hosts)
4. After you know the public URL, set `profile.seo.siteUrl` and rebuild

## Still TODO in data

See `TODO.md` (city, resume PDF, canonical site URL).

## Phases delivered

1. Scaffold, tokens, layout, JSON validation, Home
2. Engineering Impact + Experience
3. Case study framework + studies 1–3 diagrams
4. Outbox/Cursor interactive diagram + studies 5–7
5. Projects, Expertise, GitHub, Contact
6. Journal search/filters + article pages
7. SEO, prerender, Playwright smoke tests, README
