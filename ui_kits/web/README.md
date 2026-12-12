# VIBE — Web UI Kit

A high-fidelity recreation of the **VIBE marketing website** (desktop), reconstructed from the landing-page render. Open `index.html` to see the full page; hover the category cards for the soft lift.

## Sections / components
- **SiteHeader** — frosted, pill-shaped sticky header: logo lockup, nav (Hjem / Utforsk / AI Veiviser / Om VIBE / Priser), "Logg inn" + gradient "Kom i gang".
- **Hero** — serif headline *"din energi. din hverdag."* (accent word), sub-copy, primary + ghost CTAs, trust row, and a **DashboardMock** product shot.
- **DashboardMock** — compact recreation of the in-app dashboard (greeting, mood chips, energy rings, "Dagens anbefaling" card, energi sparkline). Reusable on its own.
- **CategoryGrid** — "Utforsk det som gir deg balanse": the six content pillars as cards with tinted icon badges.
- **StatsBand** — split panel: "Din fremgang" (stat tiles + line chart) and "Derfor elsker våre brukere VIBE" (five value props).
- **CTABand** — "Små valg. Stor forskjell." conversion band on the soft brand gradient.
- **SiteFooter** — link columns, social icons, App Store / Google Play badges, legal row.

## Files
- `index.html` — loads React + Babel + Lucide + tokens, assembles the page.
- `parts.jsx` — `Icon`, `Wordmark`, `SiteHeader`, `Hero`, `DashboardMock`, `SiteFooter` (exported to `window`).
- `blocks.jsx` — `CategoryGrid`, `StatsBand`, `CTABand`, `SectionTitle` (exported to `window`).

## Notes
- All tokens come from `../../colors_and_type.css`; icons are **Lucide** (flagged substitute).
- Hero photography (the real laptop+phone product shot and botanical garnish) is represented by the live `DashboardMock` + soft radial **glow** accents, since the real imagery wasn't available from the repo.
- Avoid top-level `const` name collisions across `parts.jsx` / `blocks.jsx` (shared Babel scope) — reference shared components via the `window` globals.

⚠️ Faithful reconstruction from a render, not production code. Connect GitHub to align exact structure, copy real imagery, and confirm the type/icon sets.
