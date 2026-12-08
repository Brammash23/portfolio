# Portfolio data TODOs

Do not invent values. Replace `TODO` markers in JSON when confirmed.

## Still needed from Brammash

| Field | Status | Notes |
|---|---|---|
| Confirmed city | Missing | `profile.json` → `location.city` |
| Resume PDF | Missing | Drop file in `public/resume.pdf` and set `profile.links.resumePdf` to `/resume.pdf` |
| Portfolio / canonical site URL | Missing | `profile.seo.siteUrl` (needed for SEO/OG in Phase 7) |
| Official designation confirmation | Provided as Junior Backend Software Developer | Reconfirm if HR title differs |
| Screenshots | Future | Sync architecture / analyzer UI — optional, later |

## Confirmed (no longer TODO)

- Email: brammashm2004@gmail.com
- LinkedIn: https://linkedin.com/in/brammash-m/
- GitHub: https://github.com/Brammash23
- Open to: Remote, Hybrid, Relocation
- Employer: Elroi Software Solutions
- Title: Junior Backend Software Developer
- Dates: April 2025 – Present
- Query Analyzer repo: https://github.com/Brammash23/postgresql-query-analyzer
- Export metric scope: **end-to-end** (processing through transfer)
- Client-side idempotent apply: **confirmed**
- New machine: **own cursor + initial snapshot** (background job on auth)
- Request idempotency: fingerprint + hash-key generation (client and server), implemented by author

## Content notes baked into JSON

- C#/.NET work is qualitative only (no invented metrics).
- Laravel locking / fingerprinting not attributed to the .NET LAN system.
- Sync delivery described as at-least-once, not exactly-once.
- CRM initialization has after (~600 ms) only — no before value.
- All published timings are self-reported on Abacux data.
