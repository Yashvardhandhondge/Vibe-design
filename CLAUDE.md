# VIBE — prosjektkontekst

## Omfang
- Aktiv prototype: **Vibe Launch.html**. Alt arbeid skjer her med mindre brukeren sier noe annet.
- **Urørte**: Vibe New.html, VIBE Prototype (MVP), VIBE Future.html, Admin panel.html. Mange .jsx-filer deles mellom prototypene. Endringer som bare gjelder Launch skal ligge i `launch-*.jsx` eller bak Launch-spesifikke props/klasser, så de andre prototypene ikke endres.
- Språk: brukeren skriver norsk. Svar kort og direkte på norsk. All UI-tekst går gjennom `tr('norsk', 'english')` (i18n.jsx).

## Vibe Final.html
- Kopi av Launch med ny struktur (Hjem · Utforsk · Live · Min praksis · Min profil). Alt Final-spesifikt ligger i `final-*.jsx`: `final-home.jsx` (FiHomeScreen, FiTabBar, FiRow/FiHead/FiPlay), `final-need.jsx` (FiNeedScreen → FiNeedList, steg 2–3), `final-explore.jsx` (FiExploreScreen, FiInstructors), `final-live.jsx` (FiLiveScreen, FiLiveAll). Gjenbruker LN_NEEDS, LhSeasonBanner, FU_LIVE/FU_INSTRUCTORS, LiveCourseDetail, VideoPlayer, BreathDone. Veiviseren (GuideScreen) åpnes fra orben/Veiviser-raden på hjem; gamle Discover ligger på `discover`.

## Filer (ui_kits/app/)
- `launch-onboarding-parts.jsx` + `launch-onboarding.jsx`: onboardingen «Finn din VIBE». Sommerfugl → orb (`LoMark`, flap/morph), beats: breath (3 s inn / 4 s ut) → hold → phrase → morph (3 s) → login → email → member → welcome/guest → hjem. Tweaks: `skipOnboarding`, `obRing` (fallback med pusteringer).
- `launch-home.jsx`: hjemskjermen (himmel, orb, smarte ringer, domer, `LhSeasonBanner` = Sesongfokus-kortet med levende øye og ukesti).
- `launch-sky.jsx`: himmel/aurora etter tid på døgnet og vær (`LhSky`).
- `launch-need.jsx`: behovsskjermene Fokus/Ro/Energi. `LnGlyph` (animerte behovsikoner), `LnChip` (gnister ved trykk), tidsfilter `LN_TIMES` (1–5, 5–10, 10–15, 15+ min), kortstokk.
- `launch-season-parts.jsx` + `launch-season.jsx`: Sesongfokus «Det indre øyet» (8 uker). `LsEye` (øye med 5 nøkkelrammer: blunker, blikket driver, lys i bane rundt), `LsWheel` (årshjul: dreies med fingeren, lander på perioden under merket), faselinje som lyser så langt brukeren har kommet (måles mot DOM), intro-kort.
- `new-home.jsx`: «Dagens utvalg» (Innblikk-kortstokk). Deles med Vibe New, så pass på.
- `glass.jsx`: glass-primitiver (`glass()`, `glDome()`, `glNight()`). `atmosphere.jsx`: stemningsmotoren. `shared.jsx`: Icon, Photo osv. `sound.jsx`, `breath.jsx`, `video.jsx`, `screens2.jsx`, `future2.jsx`: spillere og øvrige skjermer.
- Hovedfilen `Vibe Launch.html` inneholder App-staten (tabs, stack-navigasjon `go(name, params)`, `booted`/onboarding, tweaks i EDITMODE-blokken og Veiviser-demoer `vvScreen`).

## Designspråk (Launch)
- Aurora-palett: #96E8D2, #B6D4F4, #C0B0F5, #E6B7E0, #F6B17A. Lilla aksent #8E6FD0. `var(--grad-brand)` til primærhandlinger.
- Frostet glass, myke og brede skygger (ingen harde linjer), puck-/dome-knapper, monoline-ikoner, pebble-tabs med merkegradient.
- Dark mode: `data-theme` settes synkront på `.stage`. Glass leser `glNight()` under render.
- Bevegelse: fire verb, **lande, oppløse, stige, stilne**. Pustetempo-easing `cubic-bezier(.42,0,.18,1)`, ankomst med lett overshoot. Alle animasjoner respekterer `prefers-reduced-motion`.
- Ytelse: unngå `perspective`/3D-rotasjon oppå backdrop-filter (det hakker). Loopende keyframes skal starte og slutte i samme tilstand. Scroll-drevne oppdateringer throttles med rAF.
- Fremgang vises som lys og form, aldri som poeng eller badges.
- Veiviseren (VIBE-orben med lagdelt logo) er én tilstedeværelse gjennom hele appen og snakker én rolig linje om gangen.

## Arbeidsmåte brukeren forventer
- Innhold og høyder skal ikke flytte seg når noe gjøres mer levende. Behovsskjermene skal passe uten scrolling.
- Små, målrettede endringer. Ikke redesign ting brukeren ikke har bedt om.
- Tekst skal ikke brytes uønsket. Bruk `whiteSpace: 'nowrap'` på piller og metalinjer.
