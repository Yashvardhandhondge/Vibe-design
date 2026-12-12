# fd-notes2 (etter kontekstkutt) — plan og fakta
## Fakta
- Medlem: `facUser()` ('member' når lås av). App: `tw.laas`, `tw.laasBruker` ('gjest'|'registrert'|'tidligere medlem'|'medlem').
- App: rawPush(name, params), push (facIntercept), back, changeTab(t), setStack, `window.__fac = { push: rawPush, top, tw, setTweak }` (HTML ~l.1663). member-state separat (`[member,setMember]`).
- renderStack: 'library' → `<Library onBack onOpen={() => push('session', {})} nav={push} />`; 'course' → FiCourseDetail course={s.params}; 'videodetail' → FiCourseDetail kind="okt" (eller FiListenSession når fliIs(params)); 'paywall' → `<FuturePaywall onBack currentPlan onSelect />`; 'settings' → FiSettings.
- DARK-sett (fullskjermspillere): session, player, breathplay, sleep, video, clip, soundplayer, giftlanding, breathdone, liveroom, vvthreshold, listenplay.
- Skjermcontainer: `<div ref={screenRef} key={current + stack.length} data-fi-screen=... className={'fx-in-' + navDir.current} style={{ position: 'absolute', inset: 0, zIndex: 1 }}>`; `{booted && window.FacHost && <FacHost />}`; TweaksPanel starter med `<TweakSection label="Innholdslås" />`.
- FiSheetShell({leaving,onScrim,maxH,solid,children}) (final-sheets.jsx), FacSheet-stil: facTitle, facBody, facPill, facGhost (final-access.jsx, globale const i eget babel-scope → IKKE tilgjengelig i andre filer; kopier stilene).
- Favoritter: vibeFavHas(id), vibeFavList(), vibeFavToggle(id, meta), event 'vibefav' {detail:{id}}; meta {title, scene, dur, cat, instr, role}.
- shared.jsx: FacM/facIt nederst; fiPop, fiPuck. FiTopBar({title,onBack}) brukes i FiSettings; FIS_TILE, FisHead, FisT er fil-lokale i final-settings.jsx.
- Library (screens2.jsx l.658–757): rader [t, sc, meta, cat, instr, role]; rad-div onClick={onOpen}; `<Icon name="chevron-right" .../>` sist i raden; TABS-veksler; data.Nedlastet eksempler; FtFilterRow; s2title/s2cat/s2role.
- Profil (future2.jsx l.872–880): rows [[icon, label, value, dest]] → `['bookmark', 'Bibliotek', '', 'library']`; go(dest). Ingen «Logg ut» finnes i prototypen.
- Paywall-hero: future-plans.jsx l.165–167 (FSerif «Lås opp hele VIBE» + p).
## Plan
- final-download.jsx: motor (FD store, kø, én om gangen), FdButton/FdStatus/FdBadge, ark (FdHost), offline-linje + FdOffline-panel.
- final-download-ui.jsx: FdLibTab (Nedlastet-fanen), FdSettings («Nedlastinger»).
- window.FD_TW = { net:'wifi'|'mobil'|'uten', storage:'god'|'full', lic:'gyldig'|'utlopt' } settes av App.
