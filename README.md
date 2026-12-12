# VIBE — Design System

> **din energi. din hverdag.** — *your energy. your everyday.*

VIBE is a Norwegian **mindfulness app** — a calm, intelligent space for focus (*fokus*), calm (*ro*) and energy (*energi*). It brings together **breathing exercises** (pusteøvelser), **yoga**, **mindfulness**, and **course videos** led by recognised Norwegian voices. The product spans a **marketing website** and a **mobile app**, with an AI companion ("VIBE AI" / "AI Veiviser") that personalises the experience to how you feel each day.

The design goal, in the founder's words: the background is **cream-coloured** and the whole experience should be **relaxing to look at**, while the **elements of the logo are reflected in the details** of the design.

---

## Sources

This system was reconstructed from the materials the founder provided. None are assumed to be accessible to the reader — they are recorded here so they can be explored further if you have access.

| Source | What it is | Notes |
|---|---|---|
| `Yashvardhandhondge/Vibe-project` (GitHub, public) — `Vibe-frontend` folder | The product frontend codebase (React Native / Expo) | **Read directly via GitHub.** The design tokens below are lifted verbatim from `src/constants/colors.ts`, `typography.ts`, `layout.ts` and the component source. Explore it further to match production exactly. |
| Google Drive — `VID_20260602_153408_314.mp4`, `VID_20260602_153401_630.mp4` | Screen-recording walkthroughs of the app/flow | Video; frames not machine-extractable here. Open in Drive to review motion + flow. |
| `uploads/WhatsApp Image 2026-06-02 at 11.54.10.jpeg` | The VIBE logo (mark + wordmark) | Primary brand reference. |
| `uploads/WhatsApp Image 2026-06-02 at 11.54.37.jpeg` | Marketing website render (desktop) | Source of the web UI kit. |
| `uploads/WhatsApp Image 2026-06-02 at 11.54.37 (1).jpeg` | App-screen showcase (5 mobile screens + laptop) | Source of the app UI kit. |

> **Palette note (important):** the **official VIBE brand**, per `uploads/Brand_Guidelines.pdf` and the delivered logo files, is a **soft pastel system** — periwinkle `#9AA1DB` → lavender `#C0B0F5` → blush `#E6B7E0`, over a deep slate ink `#3B3C51`, on the warm cream canvas. The earlier teal→blue→indigo treatment (reconstructed from the prototype repo before the brand files arrived) was a placeholder and has been **replaced everywhere** by this official palette.

> **Explore the repository further:** the GitHub project above (`Vibe-frontend`) is the canonical source of truth. It is an Expo React Native app with a light (cream `#F5F0EA`) and dark (`#0C1020`) theme, a custom hand-drawn SVG icon set, the 4-petal `VibeLogo`, and an animated `RainbowRing` player.

---

## What's in this system (index)

Root files:
- **`VIBE Prototype.html`** — ⭐ the full **clickable app prototype** (open this first). Onboarding → home, plus utforsk, din veiviser, fremgang, profil, and pushed sections: **3D session detail** (floating glass pills over real Nordic photos), **breathing player**, **audio player**, **kurs/course detail** (with instructors), **søvn** (soundscapes), **bibliotek**, and **søk**. Real Nordic photography (forest/fjord/aurora) with Ken-Burns drift, drifting motes, pointer parallax/tilt, and a breathing orb — all gated for reduced-motion.
- **`README.md`** — this file. Brand context, content + visual foundations, iconography, manifest.
- **`colors_and_type.css`** — the single source of truth for color + type tokens (CSS custom properties + semantic type classes). Import this everywhere.
- **`SKILL.md`** — makes this folder usable as a portable Agent Skill (`vibe-design`).
- **`assets/`** — brand assets: `vibe-mark.svg` (the four-petal logo mark), `vibe-lockup.svg` (mark + wordmark).
- **`preview/`** — small HTML specimen cards that populate the Design System tab (type, color, spacing, components, brand).
- **`ui_kits/app/`** — high-fidelity recreation of the **mobile app** (home, explore, player, AI guide, progress) as reusable JSX components + an interactive `index.html`.
- **`ui_kits/web/`** — high-fidelity recreation of the **marketing website** (header, hero, category grid, stats, footer).
- **`scraps/`** — throwaway working files (safe to ignore/delete).

---

## CONTENT FUNDAMENTALS — how VIBE writes

VIBE's voice is **calm, warm, personal and unmistakably Norwegian (bokmål)**. It speaks the way a thoughtful guide would — never clinical, never hype.

**Language.** All product copy is in **Norwegian**. Keep it that way. Examples seen in product:
- Headline: *"din energi. din hverdag."*
- Sub: *"Et intelligent rom for fokus, ro og energi – tilpasset deg."*
- Greeting: *"god morgen, Malin"* · *"Hvordan har du det i dag?"*
- Section: *"Utforsk det som gir deg balanse"* · *"Derfor elsker våre brukere VIBE"*
- Closing line: *"Små valg. Stor forskjell."*
- Course title: *"pust & tilstedeværelse"* · *"Kom hjem til deg selv."*

**Person.** Second person, informal — **du / deg / din** ("you / your"). It addresses one person, intimately. The brand rarely says "we"; when it does it's quiet ("Utviklet for velvære").

**Casing.** This is the signature move:
- **Emotional / headline copy is lowercase** — *din energi. din hverdag.*, *god morgen, Malin*, *pust & tilstedeværelse*, the tab labels (*hjem, utforsk, din veiviser, fremgang, profil*), category names on screens (*tilstedeværelse, restitusjon, bevegelse, lyd*). Lowercase reads as soft, exhaled, unhurried.
- **Sentence case** for body copy and supporting sentences.
- **UPPERCASE, letter-spaced** only for tiny eyebrows/labels (*DAGENS ANBEFALING*, *DIN BALANSE I DAG*, *FORTSETT HVOR DU SLAPP*) and the **VIBE** wordmark.

**Tone & rhythm.** Short. Breathing room. Often two beats separated by a period — *"din energi. din hverdag."*, *"Små valg. Stor forskjell."* Uses the en-dash for a soft pause: *"…for ro og energi – tilpasset deg."* Numbers stay human (*10 000+ brukere*, *7t 24m*, *79/100*).

**Vocabulary.** A consistent lexicon of calm: *ro, balanse, tilstedeværelse, fokus, energi, restitusjon, pust, velvære, helhetlig*. Value words shown as proof points: **personlig, intelligent, vitenskapelig, helhetlig, trygg & privat**. Mood words used as quick check-ins: *rolig, nøytral, stresset, bra*.

**Emoji.** Effectively **none**. The only glyph-like flourish is an occasional hairline ☀-style sun next to a greeting. Don't add emoji — warmth comes from typography and imagery, not symbols.

**Buttons / CTAs.** Inviting, low-pressure, sentence-style: *"Kom i gang gratis"*, *"Se hvordan VIBE fungerer"*, *"Utforsk →"*, *"Logg inn"*. Reassurance sits beside the CTA: *"Ingen bindingstid. Avslutt når du vil."*

---

## VISUAL FOUNDATIONS

### Overall feel
Quiet, spa-like, editorial. A **warm cream canvas** (`--cream #F5EFE6`) carries everything; nothing is stark white except the cards that float on top. The palette is desaturated and cool-leaning (periwinkle, lavender, soft violet) set against the warm cream — that warm/cool tension is the whole mood. Lots of negative space; generous padding; soft, rounded forms. It should feel like exhaling.

### Color
- **Canvas:** warm cream `--cream #F5F0EA` (light theme); recessed sections `--cream-deep #EDE8E0`; cards `--surface` (#FFF). A **dark theme** also exists in the app: background `--night #0C1020`, elevated `--night-2 #111830`.
- **Ink:** never pure black — the official brand slate **`--ink #3B3C51`**, stepping down through `--ink-2 #5B5C70`, `--ink-3 #8B8AA0`.
- **Brand gradient** (the four-petal logo + `Brand_Guidelines.pdf`): **periwinkle → lavender → blush**, `--grad-brand` = `#9AA1DB → #C0B0F5 → #E6B7E0`. On cream, the readable solid accent is `--brand-primary #6F69BE`; text/icons sitting **on** a pastel fill use `--on-brand #3B3C51` (slate). Used on the primary CTA, the active "din veiviser" orb, the player ring, focus accents, and the accent word in a headline.
- **Category gradients** (recolored into the pastel family): meditation `#9AA1DB→#C0B0F5`, sleep `#A8A4E3→#3B3C51`, yoga `#C0B0F5→#8E94D6`, breathwork `#D9C4ED→#9AA1DB`, relief `#C0B0F5→#E6B7E0`, soundscapes `#E6B7E0→#A8A4E3`. Each pillar also has a soft tinted icon-badge background.
- **Energy rings** — fokus (periwinkle `#6E73C0`), ro (orchid `#C49AD0`), energi (soft periwinkle `#9AA1DB`).
- **Dark islands** — the audio/breathing **player** sits on deep navy (`--night`, `--grad-night`) for immersion; the rest of the light theme stays cream.

### Type — the official system
- **Primary = Montserrat (geometric sans), lowercase.** Per `Brand_Guidelines.pdf`, Montserrat is the brand's primary typeface — thin (ExtraLight 200 / Light 300), wide-tracked. It carries the **VIBE wordmark** and every emotional headline, set lowercase, airy and calm. Its **italic** is reserved for soft emotional accents (*"klar for å finne din flyt."*).
- **Hierarchy / body = Poppins** — Light/Regular/Medium/Bold for Header · Subtitle · Title · Body. All interface + body text.
- **Wordmark = Montserrat ExtraLight (200)**, wide-tracked (`letter-spacing: 0.42em`), uppercase **VIBE**; tiny eyebrow labels in Poppins 600.
- Both families are **downloadable on Google Fonts**, loaded in `colors_and_type.css` exactly as specified in the brand guidelines.

### Backgrounds & texture
Solid cream — **no busy patterns or gradients on the base canvas**. Atmosphere comes from **Nordic-nature imagery**: misty fjords, pine forest, snow-dusted peaks, glacial lakes, blue-hour and aurora skies — all in cool, desaturated teal/blue/indigo tones with a calm grade. A faint **aurora-like glow** (blurred brand gradient) sits behind hero product shots and the AI orb. The **four-petal seed motif** from the logo recurs as a quiet detail. In the prototype, hero imagery uses drag-and-drop **image-slots** (`image-slot.js`) so real Nordic photos can be dropped in; everywhere else uses layered-gradient Nordic scene stand-ins.

### Cards
White (or `--surface-soft`) on cream, **radius 18–24px**, **very soft diffuse shadow** (`--sh-sm`/`--sh-md`, warm-tinted, low opacity), **no hard borders** (an optional 1px `--hairline` only when separation is needed). Image cards fill edge-to-edge with the photo, rounded, and a **bottom protection gradient** (dark→transparent) so white title text stays legible. Generous internal padding (20–24px).

### Buttons & controls
- **Primary:** pill (`--r-pill`), filled with `--grad-brand`, white text, soft lavender glow (`--sh-glow`). Press = scale 0.97 + slightly dimmed glow.
- **Secondary / "watch":** ghost — a circular outlined play icon + label, no fill.
- **Chips / pills:** rounded-full, hairline border on cream, often with a tiny leading dot; active state fills with a soft tint of the relevant accent.
- **Play / transport:** circular, white on the dark player; the main play button is a soft-filled circle.

### Shadows & elevation
A single warm, diffuse shadow family (`--sh-xs → --sh-lg`), low opacity, large blur — never harsh. The only "colored" shadow is the lavender **glow** under brand CTAs and under the active AI orb. No inner shadows; depth is by elevation + rounding, not strokes.

### Motion
**Gentle and breath-like.** Default easing `--ease-calm` (slow-out), durations 180–560ms. Fades and soft rises (translateY 8–12px + opacity) on entrance; **no bounces, no springy overshoot, nothing snappy**. The breathing player may use a slow 4-second scale "inhale/exhale" loop. Respect `prefers-reduced-motion`. Hover = subtle lift (+shadow) or 4–6% darken; never large transforms.

### Corner radii, transparency & blur
Radii are generous and consistent (8/12/18/24/32). Transparency/blur is used sparingly: frosted top-bars over scrolling content, the bottom protection gradient on image cards, and the soft glow blobs. Avoid heavy glassmorphism — it reads busy.

### Layout rules
Centered, breathable columns; the marketing site uses a fixed frosted header and a 6-up category grid. The app uses a **fixed bottom tab bar** (5 items) and a frosted top greeting bar. Safe, calm margins everywhere — when unsure, add space.

---

## ICONOGRAPHY

VIBE uses a **custom, hand-drawn SVG line-icon set** (in the repo's `CategoryChip.tsx`, `HomeScreen.tsx`, `PlayerScreen.tsx`) — single-weight strokes at **1.5px** on a 24px grid, rounded caps/joins, monochrome (inherit ink / muted, or reverse on dark). They read as quiet wayfinding, never decoration, and are **drawn inline as SVG paths, not from an icon font**.

- **Category glyphs (real, from `CategoryChip`):** all (star), meditation/mindfulness (head + shoulders), relief (droplet), walk (walking figure), sleep (moon), yoga (circle + cross), dailies (calendar), soundscapes (sound wave), breathwork (leaf/lung), plus duration glyphs (clocks).
- **Player:** back chevron, share (up-arrow tray), heart (like, fills teal), skip back/forward (±10s), play/pause.
- **Header:** sun / moon (the light→dark **theme toggle**), notification bell.
- **Emoji / unicode:** **not used** as icons. Stick to line SVGs.

**Implementation in this system:** the HTML kits link **[Lucide](https://lucide.dev)** from CDN as the closest match to VIBE's 1.5px rounded line style. ⚠️ **Substitution flagged** — the production app draws its *own* SVG paths (above), so for pixel-exact work, lift those paths from the repo rather than using Lucide. The brand **logo mark** — two interlocking ellipses + central seed — lives in `assets/vibe-mark.svg` in the **official periwinkle→lavender→blush gradient**, with a self-drawing animated version in `assets/vibe-mark-animated.svg` (petals trace in, then the seed) and the mark + wordmark lockup in `assets/vibe-lockup.svg`. The delivered source files sit in `uploads/` (`VIBE_1.svg`, `VIBE_versions_4.svg`, `apple-icon-120x120.png`, `Brand_Guidelines.pdf`).

---

## Quick start

```html
<link rel="stylesheet" href="colors_and_type.css">
<!-- icons -->
<script src="https://unpkg.com/lucide@latest"></script>
```
```html
<h1 class="vibe-display">din energi. <span class="vibe-accent">din hverdag.</span></h1>
<p class="vibe-body">Et intelligent rom for fokus, ro og energi – tilpasset deg.</p>
<button style="background:var(--grad-brand);color:#fff;border:none;
  padding:14px 28px;border-radius:var(--r-pill);box-shadow:var(--sh-glow);
  font-family:var(--font-ui);font-weight:600;">Kom i gang gratis</button>
```

Everything keys off the tokens in `colors_and_type.css`. Keep copy Norwegian, headlines lowercase, the canvas cream, and motion slow.
