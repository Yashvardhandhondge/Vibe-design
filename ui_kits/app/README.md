# VIBE — App UI Kit

A high-fidelity, interactive recreation of the **VIBE mobile app**, reconstructed from the design renders. Open `index.html` to use it: tap the bottom tab bar to move between screens, tap a session's play button to enter the immersive player, and tap the chevron to close it.

## Screens
- **HomeScreen** (`hjem`) — greeting, daily mood check-in chips, "Dagens anbefaling" hero session card, the three energy rings (fokus / ro / energi), and a "Fortsett hvor du slapp" row.
- **ExploreScreen** (`utforsk`) — the content pillars as full-bleed photo cards: tilstedeværelse, restitusjon, bevegelse, lyd.
- **GuideScreen** (`din veiviser`) — VIBE AI: the glowing logo orb, a mood check-in, and a recommended session.
- **ProgressScreen** (`fremgang`) — søvn bar chart, energi line chart, humør, with uke/mnd/år range toggle.
- **ProfileScreen** (`profil`) — account header + settings list (defined inline in `index.html`).
- **PlayerScreen** — the dark, immersive audio/breathing player (slate gradient, transport controls).

## Files
- `index.html` — loads React + Babel + Lucide + the design tokens, wires tab state and the player overlay, defines `ProfileScreen`.
- `shared.jsx` — primitives exported to `window`: `Icon`, `Photo`, `GradButton`, `Pill`, `PlayButton`, `EnergyRing`, `TabBar`, `PhoneFrame`, `ScreenBody`.
- `screens.jsx` — the five content screens, exported to `window`.

## Notes & conventions
- **Tokens:** every color, radius, shadow and font comes from `../../colors_and_type.css`. Don't hard-code hexes.
- **Icons:** Lucide via CDN (the flagged substitute for VIBE's real line set). The `Icon` wrapper renders Lucide into React-opaque markup so reconciliation stays clean.
- **Imagery:** nature photography is represented by warm/cool **gradient placeholders** (`SCENES` in `shared.jsx`) because the real photos weren't available from the repo. Swap in real images by replacing `Photo`'s background. Use the `image-slot` starter or `<img>` with the genuine assets when you have them.
- **Babel scope caveat:** these `<script type="text/babel">` files can share global scope — avoid top-level `const` name collisions across files (e.g. don't redeclare `useState` or a helper named `Serif`). Reference shared components through the `window` globals.
- **Motion:** entrance fades use `--ease-calm`. (Screenshot tools that clone the DOM may catch these mid-fade — in a real browser they settle to full opacity.)

⚠️ This is a faithful reconstruction from renders, **not** the production code. With GitHub access we can align component structure, copy the real photos/icons, and match exact spacing.
