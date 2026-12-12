# Nedlasting — arbeidsnotater (kun Vibe Final Offline)
Spec: uploads/VIBE_nedlasting_design_prompt (1).md (masterprompt, del 0–10, tekster i del 9). Mappen vibe-final-offline/ er prototypens egne kopier (trygt å endre).

## Vibe Final Offline.html
- script-liste 1187–1303; final-settings.jsx (1302), final-access.jsx (1303); inline App-script fra 1304.
- TWEAK_DEFAULTS slutter med `"laasGratis": "smakebiter"\n    }/*EDITMODE-END*/;` (~1406).
- App(): `window.FAC_TW = {...}` (~1430). `window.__fac = { push: rawPush, top, tw, setTweak }; window.__facScreen = ...` (~1663).
- `const push = (name, params) => { if (window.facIntercept && facIntercept(name, params)) return; rawPush(name, params); };`
- renderTab(): home FiHomeScreen, explore FiExploreScreen, live FiLiveScreen, profile FutureProfile(nav=push, member...).
- renderStack: `case 'library': return <Library onBack={back} onOpen={() => push('session', {})} nav={push} />;` `case 'settings': return <FiSettings mode={mode} onSetMode={switchMode} onBack={back} />;`
- skjermcontainer: `<div ref={screenRef} key={current + stack.length} data-fi-screen=... className={'fx-in-' + navDir.current} style={{ position: 'absolute', inset: 0, zIndex: 1 }}>{top ? renderStack(top) : renderTab()}</div>`
- himmel: `{booted && (top || tab !== 'home' || skelCover) && <React.Fragment>...`
- `{booted && window.FacHost && <FacHost />}` — FdHost legges ved siden av.
- `<TweaksPanel>\n<TweakSection label="Innholdslås" />` (~1788). TweakRadio/TweakSelect/TweakButton/TweakToggle finnes.
- state: stack/setStack, tab/setTab, changeTab, back, goPaywall, member, mode, DARK-sett (spillere).
- PhoneFrame: skjerm 356×776, statuslinje top 16, dynamic island top 12 h30. Skjermer har paddingTop ~54–56.

## final-access.jsx
- FAC store, facEmit, useFac, facUser() → guest|registered|lapsed|member, facRM(), FAC_EASE, FAC_ARR, FAC_V.
- facOf(s) → {kind: session|course|lesson|breath|sound, title (oversatt), ref (norsk tittel), id, course, n, instr, dur, scene}.
- FacSheet({g, onNo, children, foot}) bruker FiSheetShell leaving/onScrim/maxH. facTitle, facBody, facPill, facGhost.
- FacMemberGate({g}) tittel «En del av medlemskapet»; join → `window.__fac.push('paywall')`. FAC.gate = {type:'account'|'member', it, id}; facCloseGate(then); facNo.
- shared.jsx: FacM(p) wrapper rundt play-symbolet på alle kort, `facIt(s,e)` gir null når låsen er av.

## Steder knappen skal inn
- final-sound.jsx: `const [dl, setDl]` (l.40) og knappen l.107–108 (fisBtn(dl, accent), 42px, m = lyd-objekt, m.id, m.name, meta).
- final-breath.jsx: `const [dl, setDl]` l.356, knapp l.390–391 → fjernes. FlSafety har right: 122 (to knapper) → 70.
- final-listen-player.jsx l.371–376: topplinje [minimer][flex][hjerte flpGlass(42)][mer]. it = s.item (title, series, epNum, instr, scene, dur, min).
- final-course.jsx FiCourseDetail: topplinje l.194–197 (BackBtn + del, pearlTop 42). CTA-knapp l.251 (fcoCta), deretter FacLine/FlSafety. Leksjonsrader l.259–268 (button-rad med e.t, e.d, FacMark). c.title, c.n, eps[{t,d}], okt (enkeltøkt), lyt (lyttekurs), c.instr, c.role, c.scene, c.cat, c.dur.
- final-course.jsx FiVpDetails: tre knapper [fav, dl, share] l.336–355, props dl/dling/startDl fra video.jsx l.56–58, 294. v.title, v.series, epNum, v.n, v.dur, v.instr, v.scene.
- screens2.jsx Library l.658–757: tab-state, data{Favoritter,Nedlastet,Historikk} rader [t, sc, meta, cat, instr, role], rad-div onClick={onOpen}, ChevronRight sist.
- FiListenSession (final-listen.jsx): hjerte/del — må leses.
- Profil: FutureProfile (future2.jsx) — rad «Nedlastinger» + logg ut må leses.
