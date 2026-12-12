/* VIBE Final Offline — innholdslås: bruker først, så medlemskap (tweak «Innholdslås»).
   Låst betyr aldri skjult: alt vises som før, låsen sitter bare på avspillingen.
   - Tilstand: window.FAC_TW = { on, user: guest|registered|lapsed|member, free } settes av App under render.
   - Regel: facAccess(it) → open | needs_account (afterAccount) | needs_membership. Brukes av kort, innholdssider og avspilling.
   - Avspilling: App.push går gjennom facIntercept. Låst → innholdssiden i forhåndsvisning der den finnes, ellers porten.
   - Porter: FacAccountGate (gjest) og FacMemberGate (registrert / tidligere medlem). FAC.intent husker hva brukeren ville ha.
   - Bevegelse: låsmerket står stille. Ett mykt drag over synlige låser når en skjerm åpnes (maks 6), kort svar ved trykk,
     lås → avspillingsknapp ved opplåsing, én bølge når medlemskapet starter (maks 12). Redusert bevegelse: bare overtoning.
   Med tweaken av returnerer alt her uendret innhold. */
const FAC_EASE = 'cubic-bezier(.42,0,.18,1)', FAC_ARR = 'cubic-bezier(.3,1.25,.5,1)', FAC_V = '#8E6FD0';
const FAC = { subs: new Set(), intent: null, gate: null, unlockKey: null, unlockAt: 0, overlay: null, demoAt: 0, joined: false, homeOff: false,
  waveAt: 0, waveFrom: 'guest', waveKey: null, waveN: 0, sweepKey: null, sweepN: 0, sweepAt: 0, demoN: 0 };
const facEmit = () => FAC.subs.forEach(f => f());
function useFac() { const [, f] = React.useState(0); React.useEffect(() => { const fn = () => f(n => n + 1); FAC.subs.add(fn); return () => FAC.subs.delete(fn); }, []); return FAC; }
const facTw = () => (typeof window !== 'undefined' && window.FAC_TW) || { on: false, user: 'member', free: true };
const facOn = () => !!facTw().on;
const facUser = () => facTw().user;
const facRM = () => !!(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
(() => {
  if (typeof document === 'undefined' || document.getElementById('fac-kf')) return;
  const st = document.createElement('style'); st.id = 'fac-kf';
  st.textContent = '@keyframes facLockOut{0%{opacity:1;transform:scale(1);filter:blur(0)}26%{opacity:1;transform:scale(1.08)}50%{opacity:1;transform:scale(1.03);filter:blur(0)}64%{opacity:0;transform:scale(.6);filter:blur(2px)}100%{opacity:0;transform:scale(.6);filter:blur(2px)}}'
    + '@keyframes facShackle{0%,10%{transform:none}34%{transform:translateY(-3.2px)}52%,100%{transform:translateY(-3.2px) rotate(-34deg)}}'
    + '@keyframes facPlayIn{0%,60%{opacity:0;transform:scale(.38)}82%{opacity:1;transform:scale(1.12)}100%{opacity:1;transform:scale(1)}}'
    + '@keyframes facRing{0%,54%{opacity:0;transform:scale(.86)}64%{opacity:1}100%{opacity:0;transform:scale(1.9)}}'
    + '@keyframes facHalo{0%,52%{opacity:0;transform:scale(.6)}74%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.3)}}'
    + '@keyframes facFadeOut{from{opacity:1}to{opacity:0}}@keyframes facFadeIn{from{opacity:0}to{opacity:1}}'
    + '@keyframes facUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}'
    + '@keyframes facPop{0%{opacity:0;transform:scale(.86)}60%{opacity:1;transform:scale(1.04)}100%{opacity:1;transform:scale(1)}}'
    + '@keyframes facWLand{0%{opacity:0;transform:translateY(14px) scale(.72)}62%{opacity:1;transform:translateY(-2px) scale(1.05)}100%{opacity:1;transform:none}}'
    + '@keyframes facWBloom{0%{opacity:0;transform:scale(.5)}45%{opacity:.95}100%{opacity:0;transform:scale(1.7)}}'
    + '@keyframes facWGlow{0%{opacity:0;transform:scale(.7)}100%{opacity:1;transform:scale(1)}}'
    + '@keyframes facWRise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}'
    + '@keyframes facWOut{from{opacity:1;transform:none}to{opacity:0;transform:scale(1.04)}}'
    + '@keyframes facSheen{0%{transform:translateX(-140%) skewX(-16deg)}100%{transform:translateX(340%) skewX(-16deg)}}'
    + '.fac-open .fac-l{animation:facLockOut 1s ' + 'cubic-bezier(.33,0,.2,1)' + ' var(--fd,0ms) both}.fac-open .fac-sh{animation:facShackle 1s ' + 'cubic-bezier(.33,0,.2,1)' + ' var(--fd,0ms) both}'
    + '.fac-open .fac-p{animation:facPlayIn 1s ' + 'cubic-bezier(.33,0,.2,1)' + ' var(--fd,0ms) both}.fac-open .fac-ring{animation:facRing 1.15s ' + FAC_EASE + ' var(--fd,0ms) both}.fac-open .fac-halo{animation:facHalo 1.2s ' + FAC_EASE + ' var(--fd,0ms) both}'
    + '.fac-sh{transform-box:view-box;transform-origin:16px 10.5px}'
    + '@keyframes fiWelFrost{0%,58%{opacity:1}86%,100%{opacity:0}}'
    + '@keyframes fiWelBloom{0%{opacity:0;transform:scale(.6)}30%{opacity:1;transform:scale(1)}70%,100%{opacity:0;transform:scale(1.25)}}'
    + '@keyframes fiWelMark{0%,6%{opacity:0;transform:translateY(10px) scale(.92)}22%{opacity:1;transform:translateY(-1px) scale(1.02)}30%,48%{opacity:1;transform:none}64%,100%{opacity:0;transform:translateY(-12px)}}'
    + '@keyframes facArc{from{stroke-dashoffset:302}to{stroke-dashoffset:0}}'
    + '@keyframes facCfBody{0%,100%{transform:none}35%{transform:translateY(1.5px) scale(.97)}70%{transform:translateY(-1px) scale(1.03)}}'
    + '@keyframes facCfDone{0%{opacity:0;transform:scale(.6)}60%{opacity:1;transform:scale(1.15)}100%{opacity:1;transform:scale(1)}}'
    + '@media (prefers-reduced-motion: no-preference){.fac-cf .fac-arc{animation:facArc 1.15s cubic-bezier(.45,.05,.25,1) .25s both}'
    + '.fac-cf .fac-sh{animation:facShOpen .55s cubic-bezier(.3,1.25,.5,1) 1.45s both}.fac-cf .fac-cf-body{animation:facCfBody .6s cubic-bezier(.42,0,.18,1) 1.4s both}'
    + '.fac-cf .fac-cf-glow{animation:facHalo 1.3s cubic-bezier(.42,0,.18,1) .9s both}.fac-cf .fac-ring{animation:facRing 1.2s cubic-bezier(.42,0,.18,1) 1.05s both}.fac-cf .fac-cf-arcdone{animation:facCfDone .5s cubic-bezier(.3,1.25,.5,1) 1.4s both}}'
    + '@media (prefers-reduced-motion: reduce){.fac-cf .fac-arc{stroke-dashoffset:0}.fac-cf .fac-ring,.fac-cf .fac-cf-glow{display:none}.fac-cf .fac-sh{transform:translateY(-3.2px) rotate(-34deg);transition:transform .4s ease .6s}}'
    + '@media (prefers-reduced-motion: reduce){.fac-open .fac-halo{display:none}.fac-open .fac-l{animation:facFadeOut .4s ease var(--fd,0ms) both}.fac-open .fac-p{animation:facFadeIn .4s ease var(--fd,0ms) both}.fac-open .fac-sh{animation:none}.fac-open .fac-ring{display:none}.fac-rise{animation:none !important}}';
  document.head.appendChild(st);
})();

/* ---------- innholdet: hva er gratis med bruker (samme utvalg overalt) ---------- */
const FAC_FREE = {
  course: ['grunnkurs 7 dager'],                                                              // grunnkurset på Hjem
  session: ['ett punkt', 'one point', 'landing etter dagen', 'landing after the day', 'bøy og gøy'],   // én under hver av Fokus · Ro · Energi
  breath: ['koherent'], sound: ['birds'],                                                     // én pusteteknikk, ett lydlandskap
  lesson1: ['ro i en travel hverdag'],                                                        // første leksjon i ett kurs
};
const facN = (s) => String(s == null ? '' : s).trim().toLowerCase();
function facInstr(x) { if (!x) return ''; const I = typeof FU_INSTRUCTORS !== 'undefined' && FU_INSTRUCTORS.find(i => i.id === x); return I ? I.name : x; }
/* bygger et innholdsobjekt fra det kortene har: { t:[no,en] | t | title, dest, id, who | instr, min | dur, scene } */
function facOf(s, extra) {
  if (!s) return null;
  if (['session', 'course', 'lesson', 'breath', 'sound', 'live', 'other'].includes(s.kind) && (s.id || s.title != null || s.course)) return s;
  const title = Array.isArray(s.t) ? s.t[0] : (s.t || s.title || s.name || '');
  const dur = s.dur || (s.min ? s.min + ' min' : '');
  const base = { title: Array.isArray(s.t) ? tr(s.t[0], s.t[1]) : (s.te ? tr(s.t, s.te) : title), ref: title, instr: facInstr(s.instr || s.who), dur, scene: s.scene, ...(extra || {}) };
  if (s.dest === 'breathplay') return { kind: 'breath', id: s.id || 'koherent', ...base };
  if (s.dest === 'soundplayer') return { kind: 'sound', id: s.id, ...base };
  if (s.dest) return null;                                   // åpner en liste/hub, ikke en avspilling
  if (s.series || s.course) return { kind: 'lesson', course: s.series || (s.course && s.course.title), n: s.epNum || s.n || 1, ...base };
  if (s.eps || (s.n && !s.dur && !s.min)) return { kind: 'course', ...base };
  return { kind: 'session', ...base };
}
const facSound = (id) => { const S = typeof SND_FIND === 'function' ? SND_FIND(id) : null; return { kind: 'sound', id, title: S ? tr(S.name, S.name_en) : '', scene: S && S.scene, sub: tr('Lydlandskap', 'Soundscape') }; };
const facBreath = (id) => { const B = typeof BRTH_TECH !== 'undefined' ? BRTH_TECH.find(x => x.id === id) : null; return { kind: 'breath', id, title: B ? tr(B.name, B.name_en) : '', scene: B && B.scene, sub: tr('Pusteteknikk', 'Breathing technique') + (B && B.dur ? ' · ' + B.dur : '') }; };
const facLesson = (course, n, e) => ({ kind: 'lesson', course, n, ...(e || {}) });
function facKey(it) { return !it ? '' : facN(it.kind + ':' + (it.id || (it.kind === 'lesson' ? it.course + '#' + it.n : (it.ref || it.title)))); }
function facIsFree(it) {
  if (!it) return false;
  if (it.kind === 'breath' || it.kind === 'sound') return FAC_FREE[it.kind].includes(facN(it.id));
  if (it.kind === 'course') return FAC_FREE.course.includes(facN(it.ref || it.title));
  if (it.kind === 'lesson') { const c = facN(it.course); return FAC_FREE.course.includes(c) || (FAC_FREE.lesson1.includes(c) && +it.n === 1); }
  if (it.kind === 'session') return FAC_FREE.session.includes(facN(it.ref)) || FAC_FREE.session.includes(facN(it.title));
  return false;
}
/* tilgangsregelen (samme som utviklerspecen, del 3) */
function facAccess(it, as) {
  const T = facTw(); const u = as || T.user;
  if (!T.on || !it || u === 'member' || it.open) return { state: 'open', free: false };
  const free = !!T.free && facIsFree(it);
  if (u === 'guest') return { state: 'needs_account', afterAccount: free ? 'open' : 'needs_membership', free };
  return free ? { state: 'open', free: true } : { state: 'needs_membership', free: false };
}
const facLocked = (it) => facAccess(it).state !== 'open';
function facFreeLabel(it) { const a = facAccess(it); if (!a.free) return null; return facUser() === 'guest' ? tr('Gratis med bruker', 'Free with an account') : tr('Gratis', 'Free'); }
/* innholdssiden: hva hovedknappen heter, og linjen ved siden av */
function facCta(it) {
  const a = facAccess(it); if (a.state === 'open') return null;
  const u = facUser();
  return { key: facKey(it), state: a.state,
    label: u === 'guest' ? tr('Opprett bruker', 'Create account') : u === 'lapsed' ? tr('Bli medlem igjen', 'Become a member again') : tr('Bli medlem', 'Become a member'),
    line: a.afterAccount === 'open' ? tr('Denne er gratis med bruker.', 'This one is free with an account.') : tr('Denne er en del av medlemskapet.', 'This one is part of the membership.') };
}
function facCounts() {
  let n = 15;                                                                                  // grunnkurset (7) + ett standardkurs (8)
  const L = (typeof window !== 'undefined' && window.LN_NEEDS) || {}; Object.keys(L).forEach(k => { n += (L[k].sug || []).length; });
  n += (typeof FT_TODAY !== 'undefined' ? FT_TODAY.length : 0) + (typeof SND_NATUR !== 'undefined' ? SND_NATUR.length : 0) + (typeof SND_MUSIKK !== 'undefined' ? SND_MUSIKK.length : 0)
    + (typeof BRTH_TECH !== 'undefined' ? BRTH_TECH.length : 0) + (typeof FU_LIVE !== 'undefined' ? FU_LIVE.length : 0);
  const I = typeof FU_INSTRUCTORS !== 'undefined' ? FU_INSTRUCTORS : []; I.forEach(i => { n += (i.videos || []).length; });
  return { n: Math.floor(n / 10) * 10, m: I.length };
}

/* ---------- avspilling: hva er dette, og er det låst? ---------- */
function facFromRoute(name, p, top) {
  p = p || {};
  switch (name) {
    case 'video': case 'session':
      if (typeof fliIs === 'function' && fliIs(p)) return null;                               // lytteøkt: dette er innholdssiden, ikke avspillingen
      return p.title ? facOf(p) : { kind: 'session', title: '' };
    case 'breathplay': return p.gift || p.together ? null : facBreath(p.id || 'koherent');
    case 'soundplayer': return facSound(p.id);
    case 'liveroom': return { kind: 'live', title: p.title || '', instr: facInstr(p.instr), dur: p.dur, scene: p.scene };
    default: return null;
  }
}
const FAC_STAY = new Set(['videodetail', 'course', 'video', 'session', 'listenplay', 'livecourse']);
function facIntercept(name, p) {
  if (!facOn()) return false;
  const F = window.__fac; if (!F) return false;
  const it = facFromRoute(name, p, F.top); if (!it) return false;
  if (facAccess(it).state === 'open') return false;
  const intent = { it, route: name, params: p || {}, listen: it.listen, at: Date.now() };
  /* fra en liste: innholdssiden i forhåndsvisning der den finnes */
  if ((name === 'video' || name === 'session') && it.title && !(F.top && FAC_STAY.has(F.top.name))) { F.push('videodetail', p); return true; }
  facOpenGate(it, intent);
  return true;
}
/* innholdssider som starter avspillingen selv (lytteøkten): spør før start */
function facTry(it, intent) {
  if (!facOn() || facAccess(it).state === 'open') return false;
  facOpenGate(it, { it, route: null, ...(intent || {}), at: Date.now() });
  return true;
}
/* «Bli medlem»-knappene som finnes fra før (live, eventer, fellesskap): gjest må ha bruker først */
function facGateJoin() {
  if (!facOn()) return false;
  const F = window.__fac, u = facUser(); if (!F || u === 'member') return false;
  const top = F.top;
  if (u !== 'guest' && top && ['membership', 'subscription', 'paywall'].includes(top.name)) return false;
  const tp = top && top.params; const lv = tp && tp.id && typeof FU_LIVE !== 'undefined' ? FU_LIVE.find(x => x.id === tp.id) : null; const src = lv || tp;
  const it = src && src.title ? { kind: 'other', title: typeof fuLiveTitle === 'function' && lv ? fuLiveTitle(lv) : src.title, instr: facInstr(src.instr), dur: src.dur, scene: src.scene } : null;
  facOpenGate(it, { it, route: null, chain: true, at: Date.now() });
  return true;
}
function facNudge(key) {
  try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
  if (facRM() || !key) return;
  document.querySelectorAll('[data-fac-key="' + key.replace(/["\\]/g, '\\$&') + '"] .fac-in').forEach(el => {
    if (el.animate) el.animate([{ transform: 'translateX(0) scale(1)' }, { transform: 'translateX(-3px) scale(.94)', offset: .22 }, { transform: 'translateX(2.5px) scale(.94)', offset: .48 }, { transform: 'translateX(-1.5px) scale(.98)', offset: .74 }, { transform: 'translateX(0) scale(1)' }], { duration: 280, easing: 'ease-out' });
  });
}
function facOpenGate(it, intent) {
  FAC.intent = intent || { it, route: null, at: Date.now() };
  facNudge(facKey(it));
  setTimeout(() => { FAC.gate = { type: facUser() === 'guest' ? 'account' : 'member', it, id: Date.now() }; facEmit(); }, facRM() || !it ? 0 : 240);
}
function facCloseGate(then) {
  if (!FAC.gate) { then && then(); return; }
  FAC.gate = { ...FAC.gate, leaving: true }; facEmit();
  setTimeout(() => { FAC.gate = null; facEmit(); then && then(); }, 320);
}
/* innlogging fra porten: ny bruker godkjenner vilkårene som i dag, og det de trykket på huskes gjennom steget */
function facLoginDone() {
  const F = window.__fac; if (!F) return;
  const cont = () => { FAC.waveFrom = 'guest'; F.setTweak('laasBruker', 'registrert'); facCloseGate(() => facWelcome(facAfterLogin)); };
  if (F.tw.termsAccepted !== 'Ja') { facCloseGate(() => { window.__facAfterTerms = cont; F.push('legal', { start: 'consent' }); }); return; }
  cont();
}
/* «Velkommen til VIBE»: merket lander, lyset blomstrer én gang, linjen stiger, så oppløses det og brukeren står på innholdet */
function facWelcome(then) {
  const rm = facRM(); const id = Date.now();
  try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
  FAC.overlay = { type: 'welcome', id }; facEmit();
  setTimeout(() => { if (!FAC.overlay || FAC.overlay.id !== id) return; FAC.overlay = { ...FAC.overlay, leaving: true }; facEmit();
    setTimeout(() => { if (FAC.overlay && FAC.overlay.id === id) FAC.overlay = null; facEmit(); then && then(); }, rm ? 300 : 560); }, rm ? 1500 : 2500);
}
function facAfterLogin() {
  const I = FAC.intent;
  if (!I || (!I.it && !I.chain)) { FAC.intent = null; facCloseGate(); return; }
  if (I.it && facAccess(I.it).state === 'open') { FAC.intent = null; facCloseGate(() => { if (I.route) facUnlock(I); }); return; }
  FAC.gate = { type: 'member', it: I.it, id: Date.now() }; facEmit();                          // medlemsporten med en gang, samme innhold
}
/* etter «Start medlemskap»: ett kort øyeblikk mens medlemskapet bekreftes */
function facOnJoin(cb) {
  if (!facOn()) return false;
  FAC.waveFrom = facUser() === 'member' ? 'registered' : facUser();
  const id = Date.now(); FAC.overlay = { type: 'confirm', id }; facEmit();
  setTimeout(() => { try { if (navigator.vibrate) navigator.vibrate(18); } catch (e) {} }, facRM() ? 600 : 1450);
  setTimeout(() => {
    FAC.joined = !!FAC.intent; FAC.waveAt = Date.now(); FAC.waveKey = null;
    FAC.overlay = { type: 'confirm', id, leaving: true }; facEmit();
    setTimeout(() => { if (FAC.overlay && FAC.overlay.id === id) { FAC.overlay = null; facEmit(); } cb && cb(); }, facRM() ? 300 : 460);
  }, facRM() ? 1400 : 2450);
  return true;
}
function facResume() {
  const I = FAC.intent; if (!I) return;
  if (Date.now() - I.at > 30 * 60 * 1000) { FAC.intent = null; return; }
  if (I.it && facAccess(I.it).state !== 'open') { facOpenGate(I.it, I); return; }
  FAC.intent = null;
  if (I.it && I.route) facUnlock(I);
}
/* opplåsingen: låsen åpner seg og blir til avspillingsknappen, så starter innholdet */
function facUnlock(I) {
  const key = facKey(I.it); const F = window.__fac;
  const q = key ? document.querySelector('[data-fac-key="' + key.replace(/["\\]/g, '\\$&') + '"]') : null;
  try { if (navigator.vibrate) navigator.vibrate(18); } catch (e) {}
  FAC.unlockKey = key; FAC.unlockAt = Date.now();
  if (!q || !facVisible(q)) FAC.overlay = { type: 'unlock', id: Date.now() };
  facEmit();
  setTimeout(() => {
    FAC.unlockKey = null; facOverlayOut();
    if (!I.route || !F) return;
    if (I.listen && typeof fliStart === 'function' && typeof fliItem === 'function') fliStart(fliItem(I.listen), typeof fliVariantDefault === 'function' ? fliVariantDefault() : 'musikk');
    window.__fac.push(I.route, I.params);
  }, facRM() ? 450 : 1250);
}
function facOverlayOut() {
  const o = FAC.overlay; if (!o || o.type !== 'unlock') { facEmit(); return; }
  FAC.overlay = { ...o, leaving: true }; facEmit();
  setTimeout(() => { if (FAC.overlay && FAC.overlay.id === o.id) { FAC.overlay = null; facEmit(); } }, 440);
}
/* tweak-knappen «Vis opplåsingen» */
function facDemo() {
  FAC.demoAt = Date.now(); FAC.demoN = 0;
  const any = [...document.querySelectorAll('.fac-mark')].some(facVisible);
  if (!any) { FAC.overlay = { type: 'unlock', id: Date.now() }; setTimeout(facOverlayOut, 1450); }
  facEmit();
}
function facVisible(el) {
  if (!el || !el.getBoundingClientRect) return false;
  const t = el.firstElementChild && getComputedStyle(el).display === 'contents' ? el.firstElementChild : el;
  const r = t.getBoundingClientRect(); if (!r.width && !r.height) return false;
  const scr = t.closest('[data-phone-screen]'); const b = scr ? scr.getBoundingClientRect() : { left: 0, top: 0, right: innerWidth, bottom: innerHeight };
  return r.bottom > b.top + 4 && r.top < b.bottom - 4 && r.right > b.left + 4 && r.left < b.right - 4;
}
function facSweep(el) {
  if (!el || facRM() || !el.animate) return;
  const sk = window.__facScreen;
  if (FAC.sweepKey !== sk) { FAC.sweepKey = sk; FAC.sweepN = 0; FAC.sweepAt = performance.now(); }
  if (performance.now() - FAC.sweepAt > 900 || FAC.sweepN >= 6 || !facVisible(el)) return;
  const d = 520 + (FAC.sweepN++) * 120; const inn = el.querySelector('.fac-in'), g = el.querySelector('.fac-glint');
  if (inn) inn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.1)', offset: .45 }, { transform: 'scale(1)' }], { duration: 900, delay: d, easing: FAC_EASE });
  if (g) g.animate([{ opacity: 0 }, { opacity: .85, offset: .45 }, { opacity: 0 }], { duration: 900, delay: d, easing: FAC_EASE });
}
function facWaveSlot(el, it) {
  if (!FAC.waveAt || facRM()) return -1;
  if (Date.now() - FAC.waveAt > 5 * 60 * 1000) { FAC.waveAt = 0; return -1; }
  if (facAccess(it, FAC.waveFrom).state === 'open') return -1;
  const sk = window.__facScreen;
  if (FAC.waveKey && FAC.waveKey !== sk) return -1;
  if (!FAC.waveKey) { FAC.waveKey = sk; FAC.waveN = 0; setTimeout(() => { FAC.waveAt = 0; FAC.waveKey = null; }, 1400); }
  if (FAC.waveN >= 12 || !facVisible(el)) return -1;
  return 420 + (FAC.waveN++) * 90;
}

/* ---------- låsmerket ---------- */
/* tynn ring i aurorafargene som blomstrer ut én gang når låsen åpner seg */
const facRingSt = (inset, extra) => ({ position: 'absolute', inset, borderRadius: '50%', pointerEvents: 'none', opacity: 0,
  background: 'conic-gradient(from 210deg, #96E8D2, #B6D4F4, #C0B0F5, #E6B7E0, #F6B17A, #96E8D2)',
  WebkitMaskImage: 'radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 2px))', maskImage: 'radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 2px))', ...(extra || {}) });
function FacLockG({ size = 14, color = FAC_V, sw = 2 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ display: 'block', overflow: 'visible' }}>
      <path className="fac-sh" d="M8 10.5V7.7a4 4 0 0 1 8 0v2.8" />
      <rect x="5.2" y="10.5" width="13.6" height="9.7" rx="2.7" />
      <circle cx="12" cy="15.3" r="1.15" fill={color} stroke="none" />
    </svg>
  );
}
/* Der avspillingssymbolet ellers står. Åpent innhold (og tweaken av): barna vises uendret.
   tone: pearl (lys puck) · glass (på foto) · bare (bare ikonet, i knapper og rader). quiet: uten drag og bølge (leksjonsrader). */
function FacMark({ it, size = 32, tone = 'pearl', c = FAC_V, quiet, children, style }) {
  useFac();
  const on = facOn() && !!it;
  const key = on ? facKey(it) : '';
  const a = facAccess(it); const locked = a.state !== 'open';
  const ref = React.useRef(null);
  const [m, setM] = React.useState(null);
  const uk = on && key && FAC.unlockKey === key ? FAC.unlockAt : 0;
  const dk = on ? FAC.demoAt : 0;
  React.useEffect(() => { if (!uk) return; setM({ d: 0 }); const t = setTimeout(() => setM(null), 1320); return () => clearTimeout(t); }, [uk]);
  React.useEffect(() => { if (!dk || !locked || Date.now() - dk > 600 || FAC.demoN >= 12 || !facVisible(ref.current)) return; const d = (FAC.demoN++) * 90; setM({ d }); const t = setTimeout(() => setM(null), d + 1900); return () => clearTimeout(t); }, [dk]);
  React.useEffect(() => {
    if (!on || quiet) return;
    if (locked) { facSweep(ref.current); return; }
    const d = facWaveSlot(ref.current, it); if (d < 0) return;
    setM({ d }); const t = setTimeout(() => setM(null), d + 1320); return () => clearTimeout(t);
  }, []);
  if (!on) return children || null;
  if (!locked && !m) return <span ref={ref} data-fac-key={key} style={{ display: 'contents' }}>{children}</span>;
  const bare = tone === 'bare'; const ic = tone === 'glass' ? '#fff' : c; const g = Math.round(size * (bare ? 1 : .46));
  const T = tone === 'pearl' ? { background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
      boxShadow: `0 8px 16px -6px color-mix(in srgb, ${c} 55%, transparent), inset 0 1px 0 rgba(255,255,255,.95), inset 0 -2px 4px color-mix(in srgb, ${c} 18%, transparent)` }
    : tone === 'glass' ? { background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,.45)', boxShadow: '0 10px 30px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.4)' } : {};
  return (
    <span ref={ref} data-fac-key={key} role="img" aria-label={a.state === 'needs_account' ? tr('Låst. Krever bruker.', 'Locked. Requires an account.') : tr('Låst. Krever medlemskap.', 'Locked. Requires membership.')}
      className={'fac-mark' + (m ? ' fac-open' : '')} style={{ position: 'relative', width: size, height: size, flex: '0 0 auto', display: 'inline-block', verticalAlign: 'middle', '--fd': (m ? m.d : 0) + 'ms', ...style }}>
      <span className="fac-in" style={{ position: 'absolute', inset: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', boxSizing: 'border-box', ...T }}>
        {!bare && <span aria-hidden className="fac-glint" style={{ position: 'absolute', inset: 0, borderRadius: '50%', opacity: 0, pointerEvents: 'none', background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,.95), rgba(255,255,255,0) 70%)' }} />}
        <span className="fac-l" style={{ display: 'grid', position: 'relative' }}><FacLockG size={g} color={ic} /></span>
        {m && <span className="fac-p" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
          <svg viewBox="0 0 24 24" width={bare ? size : size * .42} height={bare ? size : size * .42} fill={ic} aria-hidden style={{ marginLeft: bare ? 0 : 2 }}><path d="M8 5v14l11-7z" /></svg></span>}
      </span>
      {m && !bare && <span aria-hidden className="fac-ring" style={facRingSt(-4)} />}
    </span>
  );
}
/* «Gratis» / «Gratis med bruker» */
function FacFree({ it, light, style }) {
  useFac();
  const l = facFreeLabel(it); if (!l) return null;
  return <span style={{ display: 'inline-flex', alignItems: 'center', height: 22, padding: '0 9px', borderRadius: 999, whiteSpace: 'nowrap', flex: '0 0 auto', fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.02em',
    ...(light ? { color: '#fff', background: 'rgba(10,14,26,.46)', border: '1px solid rgba(255,255,255,.3)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }
      : { color: 'var(--ink)', background: 'color-mix(in srgb, #96E8D2 32%, var(--surface))', border: '1px solid color-mix(in srgb, #3FA88F 34%, transparent)' }), ...style }}>{l}</span>;
}
/* linjen ved portknappen på innholdssiden */
function FacLine({ it, light, style }) {
  useFac();
  const f = facCta(it); if (!f) return null;
  return <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, lineHeight: 1.4, textAlign: 'center', color: light ? '#fff' : 'var(--ink-2)', marginTop: 10, ...style }}>{f.line}</div>;
}

/* ---------- portene ---------- */
function FacItemRow({ it, delay = 0 }) {
  if (!it || !it.title) return null;
  const sub = it.instr ? tr('Med ', 'With ') + it.instr + (it.dur ? ' · ' + it.dur : '') : (it.sub || it.dur || '');
  return (
    <div className="fac-rise" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 8, borderRadius: 22, textAlign: 'left', background: 'color-mix(in srgb, var(--surface) 72%, transparent)', border: '1px solid var(--fi-rim)',
      boxShadow: '0 14px 26px -18px rgba(70,90,160,.55), inset 0 1.5px 0 var(--fi-hi)', animation: `facUp .6s ${FAC_EASE} ${delay}s both` }}>
      <span style={{ position: 'relative', width: 56, height: 56, borderRadius: 15, overflow: 'hidden', flex: '0 0 auto', boxShadow: '0 8px 16px -8px rgba(8,14,30,.55)' }}><Photo scene={it.scene || 'forest'} style={{ position: 'absolute', inset: 0 }} /></span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.25, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{typeof s2title === 'function' ? s2title(it.title) : it.title}</div>
        {sub && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-2)', marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{sub}</div>}
      </div>
    </div>
  );
}
const facTitle = { fontFamily: 'var(--font-display)', fontSize: 23, lineHeight: 1.14, color: 'var(--ink)', letterSpacing: '-.01em', textWrap: 'balance', margin: '12px 0 0' };
const facBody = { fontFamily: 'var(--font-ui)', fontSize: 13.5, lineHeight: 1.45, color: 'var(--ink-2)', textWrap: 'pretty' };
const facPill = { width: '100%', height: 52, border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, whiteSpace: 'nowrap',
  background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15.5,
  boxShadow: `0 20px 34px -14px ${FAC_V}, 0 6px 14px -6px rgba(43,42,106,.35), inset 0 1.5px 0 rgba(255,255,255,.5), inset 0 -3px 6px rgba(60,40,120,.18)` };
const facGhost = { width: '100%', height: 52, cursor: 'pointer', borderRadius: 'var(--r-pill)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, whiteSpace: 'nowrap',
  background: 'color-mix(in srgb, var(--surface) 82%, transparent)', border: '1px solid var(--fi-rim)', color: 'var(--ink)', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15,
  boxShadow: '0 14px 26px -18px rgba(70,90,160,.55), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' };
function FacSheet({ g, onNo, children, foot }) {
  return (
    <FiSheetShell leaving={!!g.leaving} onScrim={onNo} maxH="90%">
      <div className="vibe-scroll" style={{ position: 'relative', flex: '1 1 auto', minHeight: 0, overflowY: 'auto', padding: '14px 20px 4px', textAlign: 'center' }}>
        <span style={{ display: 'inline-grid', animation: facRM() ? 'none' : `facPop .7s ${FAC_ARR} .1s both` }}><FacMarkStill size={46} /></span>
        {children}
      </div>
      <div style={{ position: 'relative', flex: '0 0 auto', padding: '12px 20px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>{foot}</div>
    </FiSheetShell>
  );
}
function FacMarkStill({ size = 46, c = FAC_V }) {
  return <span aria-hidden style={{ width: size, height: size, borderRadius: '50%', display: 'grid', placeItems: 'center', position: 'relative',
    background: `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, ${c} 8%, #fff) 52%, color-mix(in srgb, ${c} 24%, #fff) 100%)`,
    boxShadow: `0 14px 26px -10px color-mix(in srgb, ${c} 75%, transparent), 0 3px 7px rgba(20,28,48,.12), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, ${c} 18%, transparent)` }}><FacLockG size={Math.round(size * .44)} color={c} /></span>;
}
function facNo() { facCloseGate(() => { FAC.intent = null; }); }
/* gjest: «Opprett bruker» */
function FacAccountGate({ g }) {
  const it = g.it; const a = it ? facAccess(it, 'guest') : { afterAccount: FAC.intent && FAC.intent.chain ? 'needs_membership' : 'open' };
  const member = a.afterAccount !== 'open'; const free = !!facTw().free;
  const [busy, setBusy] = React.useState(null);
  const login = (via) => { if (busy) return; setBusy(via); setTimeout(facLoginDone, 850); };
  const night = (() => { const s = document.querySelector('.stage'); return !!s && s.getAttribute('data-vibe-mode') === 'night'; })();
  const dim = (k) => ({ opacity: busy && busy !== k ? .45 : 1, transition: `opacity .4s ${FAC_EASE}` });
  const step = (n, t) => <div style={{ display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left' }}>
    <span style={{ width: 24, height: 24, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 700, color: n === 1 ? 'var(--on-brand)' : 'var(--ink-2)', background: n === 1 ? 'var(--grad-brand)' : 'color-mix(in srgb, var(--surface) 80%, transparent)', border: n === 1 ? 'none' : '1px solid var(--fi-rim)' }}>{n}</span>
    <span style={{ fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{t}</span></div>;
  return (
    <FacSheet g={g} onNo={busy ? undefined : facNo} foot={<React.Fragment>
      <button onClick={() => login('vipps')} className="vibe-press" style={{ ...facPill, background: 'linear-gradient(180deg, #FF7B47 0%, #FF6532 52%, #F5561F 100%)', color: '#fff', boxShadow: '0 18px 34px -16px rgba(255,91,36,.75), inset 0 1.5px 0 rgba(255,255,255,.45), inset 0 -3px 8px rgba(160,40,0,.22)', gap: 0, ...dim('vipps') }}>
        {busy === 'vipps' ? tr('Åpner', 'Opening') : tr('Fortsett med', 'Continue with')}<img src="vibe-final-offline/vipps-wordmark-white.png" alt="Vipps" style={{ height: 19, width: 'auto', marginLeft: 6, transform: 'translateY(1px)' }} /></button>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <button onClick={() => login('apple')} className="vibe-press" aria-label={tr('Fortsett med Apple', 'Continue with Apple')} style={{ ...facGhost, height: 48, border: 'none', background: night ? '#fff' : '#000', color: night ? '#000' : '#fff', boxShadow: '0 16px 28px -20px rgba(0,0,0,.6)', ...dim('apple') }}>
          <span data-fi-keep="" style={{ display: 'grid', filter: night ? 'invert(1)' : 'none' }}>{typeof LoLogo !== 'undefined' ? <LoLogo kind="apple" /> : null}</span>Apple</button>
        <button onClick={() => login('google')} className="vibe-press" aria-label={tr('Fortsett med Google', 'Continue with Google')} style={{ ...facGhost, height: 48, ...dim('google') }}>{typeof LoLogo !== 'undefined' ? <LoLogo kind="google" /> : null}Google</button>
      </div>
      <button onClick={() => login('epost')} className="vibe-press" style={{ ...facGhost, height: 48, ...dim('epost') }}><Icon name="mail" size={16} color="var(--ink-2)" />{tr('Fortsett med e-post', 'Continue with e-mail')}</button>
      <button onClick={facNo} disabled={!!busy} className="vibe-press" style={{ ...facGhost, height: 48, background: 'none', boxShadow: 'none', border: '1px solid var(--fi-rim)' }}>{tr('Ikke nå', 'Not now')}</button>
    </React.Fragment>}>
      <div style={{ ...facTitle, animation: `facUp .6s ${FAC_EASE} .12s both` }} className="fac-rise">{tr('Opprett bruker for å fortsette', 'Create an account to continue')}</div>
      <div style={{ marginTop: 14 }}><FacItemRow it={it} delay={.18} /></div>
      <div className="fac-rise" style={{ marginTop: 14, animation: `facUp .6s ${FAC_EASE} .24s both` }}>
        {!member ? ((it || free) && <div style={{ ...facBody, fontWeight: 600, color: 'var(--ink)' }}>{it ? tr('Denne er gratis med bruker.', 'This one is free with an account.') : tr('Med bruker får du grunnkurset og et utvalg økter gratis.', 'With an account you get the foundation course and a selection of sessions for free.')}</div>)
          : <React.Fragment>
            {it && <div style={{ ...facBody, fontWeight: 600, color: 'var(--ink)' }}>{tr('Denne er en del av medlemskapet.', 'This one is part of the membership.')}</div>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, margin: '12px auto 0', width: 'fit-content' }}>
              {step(1, tr('Opprett bruker · gratis', 'Create account · free'))}{step(2, tr('Velg medlemskap', 'Choose membership'))}</div>
            {free && <div style={{ ...facBody, fontSize: 12.5, marginTop: 12 }}>{tr('Med bruker får du grunnkurset og et utvalg økter gratis.', 'With an account you get the foundation course and a selection of sessions for free.')}</div>}
          </React.Fragment>}
      </div>
    </FacSheet>
  );
}
/* registrert / tidligere medlem: «Bli medlem» */
function FacMemberGate({ g }) {
  const it = g.it; const lapsed = facUser() === 'lapsed';
  const P = typeof FU_PRICING !== 'undefined' ? FU_PRICING : null; const left = typeof FU_FOUNDING_LEFT !== 'undefined' ? FU_FOUNDING_LEFT : 0;
  const perMonth = P ? (left > 0 ? Math.round(P.founding.aar / 12) : P.standard.perMonthAnnual) : null; const C = facCounts();
  const join = () => facCloseGate(() => { FAC.intent = FAC.intent || { it, route: null, at: Date.now() }; window.__fac && window.__fac.push('paywall'); });
  const lines = [
    perMonth ? tr(`Fra kr ${perMonth} per måned ved årlig betaling`, `From kr ${perMonth} per month, billed yearly`) : null,
    left > 0 ? tr(`${left} Founding-plasser igjen`, `${left} Founding places left`) : null,
    C.n >= 10 ? tr(`Over ${C.n} økter fra ${C.m} fagpersoner`, `More than ${C.n} sessions from ${C.m} professionals`) : null,
    tr('Avslutt når du vil · 14 dagers angrerett', 'Cancel anytime · 14-day right of withdrawal'),
  ].filter(Boolean);
  const ben = typeof fuBenefits === 'function' ? fuBenefits() : [];
  return (
    <FacSheet g={g} onNo={facNo} foot={<React.Fragment>
      <button onClick={join} className="vibe-press" style={facPill}><Icon name="sparkles" size={17} color="var(--on-brand)" />{lapsed ? tr('Bli medlem igjen', 'Become a member again') : tr('Bli medlem', 'Become a member')}</button>
      <button onClick={facNo} className="vibe-press" style={facGhost}>{tr('Ikke nå', 'Not now')}</button>
    </React.Fragment>}>
      <div className="fac-rise" style={{ ...facTitle, animation: `facUp .6s ${FAC_EASE} .12s both` }}>{lapsed ? tr('Velkommen tilbake. Medlemskapet ditt er avsluttet.', 'Welcome back. Your membership has ended.') : tr('En del av medlemskapet', 'Part of the membership')}</div>
      {lapsed && <div className="fac-rise" style={{ ...facBody, marginTop: 8, animation: `facUp .6s ${FAC_EASE} .16s both` }}>{tr('Alt du har gjort, er tatt vare på.', 'Everything you have done is kept.')}</div>}
      <div style={{ marginTop: 14 }}><FacItemRow it={it} delay={.18} /></div>
      <div className="fac-rise" style={{ marginTop: 16, textAlign: 'left', animation: `facUp .6s ${FAC_EASE} .24s both` }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ink-3)', margin: '0 4px 8px' }}>{tr('Medlemskapet gir deg', 'The membership gives you')}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7, margin: '0 4px' }}>
          {ben.map(([ic, t]) => <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <span style={{ width: 20, height: 20, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--grad-brand)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.5)' }}><Icon name="check" size={11} color="#fff" /></span>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: 1.3, color: 'var(--ink)' }}>{t}</span></div>)}
        </div>
      </div>
      <div className="fac-rise" style={{ marginTop: 14, padding: '11px 14px', borderRadius: 18, textAlign: 'left', background: 'color-mix(in srgb, var(--surface) 62%, transparent)', border: '1px solid var(--fi-rim)', animation: `facUp .6s ${FAC_EASE} .3s both` }}>
        {lines.map((l, k) => <div key={k} style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, lineHeight: 1.3, fontWeight: k === 0 ? 600 : 500, color: k === 0 ? 'var(--ink)' : 'var(--ink-2)', marginTop: k ? 5 : 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{l}</div>)}
      </div>
    </FacSheet>
  );
}
function FacOverlay({ o }) {
  const rm = facRM();
  if (o.type === 'welcome') {
    const night = (() => { const s = document.querySelector('.stage'); return !!s && s.getAttribute('data-vibe-mode') === 'night'; })();
    const ink = night ? '#F4F2FA' : '#1B2652';
    const an = (v) => rm ? 'facFadeIn .45s ease both' : v;
    return (
      <div role="status" aria-live="polite" style={{ position: 'absolute', inset: 0, zIndex: 97, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, pointerEvents: 'none',
        background: night ? 'rgba(10,14,30,.58)' : 'rgba(246,243,250,.62)', backdropFilter: 'blur(18px) saturate(1.3)', WebkitBackdropFilter: 'blur(18px) saturate(1.3)',
        animation: o.leaving ? `facWOut .56s ${FAC_EASE} both` : 'facFadeIn .5s ease both' }}>
        <span aria-hidden style={{ position: 'absolute', left: '50%', top: '50%', width: 420, height: 420, margin: '-250px 0 0 -210px', borderRadius: '50%', pointerEvents: 'none',
          background: 'radial-gradient(closest-side, rgba(192,176,245,.55), rgba(150,232,210,.28) 45%, rgba(230,183,224,.14) 70%, transparent)', animation: an(`facWGlow 1.4s ${FAC_EASE} both`) }} />
        <span style={{ position: 'relative', width: 112, height: 112, display: 'grid', placeItems: 'center' }}>
          {!rm && <span aria-hidden style={{ position: 'absolute', inset: -10, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,.85)', boxShadow: `0 0 26px ${FAC_V}`, opacity: 0, animation: `facWBloom 1.3s ${FAC_EASE} .55s both` }} />}
          <span data-fi-keep="" style={{ position: 'absolute', inset: 0, borderRadius: '50%', display: 'grid', placeItems: 'center',
            background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, #8E6FD0 8%, #fff) 54%, color-mix(in srgb, #8E6FD0 22%, #fff) 100%)',
            boxShadow: `0 30px 60px -22px ${FAC_V}, 0 12px 26px -14px rgba(16,28,60,.45), inset 0 1.5px 0 #fff, inset 0 -4px 10px color-mix(in srgb, #8E6FD0 20%, transparent)`,
            animation: an(`facWLand 1s ${FAC_ARR} .1s both`) }}>
            <img src={window.VIBE_MARK_LIGHT || window.VIBE_MARK || 'assets/vibe-logo.png'} alt="VIBE" style={{ width: 62, height: 62, objectFit: 'contain' }} />
          </span>
        </span>
        <div style={{ position: 'relative', fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: 1.1, letterSpacing: '-.01em', color: ink, whiteSpace: 'nowrap',
          textShadow: night ? '0 2px 18px rgba(8,12,24,.55)' : '0 1px 14px rgba(255,255,255,.6)', animation: an(`facWRise .9s ${FAC_EASE} .5s both`) }}>{tr('Velkommen til VIBE', 'Welcome to VIBE')}</div>
      </div>);
  }
  /* «Bekrefter medlemskapet …»: et glasskort med låsen i en ring. Ringen fylles i aurorafargene mens medlemskapet bekreftes,
     så løfter bøylen seg og vrir seg opp, lyset blomstrer og en ring vokser ut. Deretter oppløses kortet og velkomsten tar over. */
  if (o.type === 'confirm') {
    const night = (() => { const s = document.querySelector('.stage'); return !!s && s.getAttribute('data-vibe-mode') === 'night'; })();
    return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 97, display: 'grid', placeItems: 'center',
      background: night ? 'rgba(10,14,30,.5)' : 'rgba(246,243,250,.52)', backdropFilter: 'blur(16px) saturate(1.25)', WebkitBackdropFilter: 'blur(16px) saturate(1.25)',
      animation: o.leaving ? `facWOut .46s ${FAC_EASE} both` : 'facFadeIn .35s ease both' }}>
      <span aria-hidden style={{ position: 'absolute', left: '50%', top: '50%', width: 380, height: 380, margin: '-215px 0 0 -190px', borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(closest-side, rgba(192,176,245,.5), rgba(150,232,210,.22) 52%, rgba(246,177,122,.08) 74%, transparent)', animation: rm ? 'none' : `facWGlow 1.2s ${FAC_EASE} both` }} />
      <div role="status" aria-live="polite" className="fac-cf" style={{ position: 'relative', width: 292, maxWidth: 'calc(100% - 40px)', padding: '28px 22px 24px', borderRadius: 34, textAlign: 'center', boxSizing: 'border-box',
        background: 'color-mix(in srgb, var(--surface) 84%, transparent)', backdropFilter: 'blur(28px) saturate(1.5)', WebkitBackdropFilter: 'blur(28px) saturate(1.5)', border: '1px solid var(--fi-rim)',
        boxShadow: `0 40px 80px -28px color-mix(in srgb, ${FAC_V} 60%, transparent), 0 18px 40px -20px rgba(16,28,60,.42), inset 0 1.5px 0 rgba(255,255,255,.9), inset 0 -2px 6px rgba(120,110,170,.12)`,
        animation: rm ? 'none' : `facPop .65s ${FAC_ARR} both` }}>
        <span aria-hidden style={{ position: 'relative', width: 112, height: 112, margin: '0 auto', display: 'grid', placeItems: 'center' }}>
          <span className="fac-cf-glow" style={{ position: 'absolute', inset: -14, borderRadius: '50%', opacity: 0, pointerEvents: 'none', background: `radial-gradient(closest-side, ${FAC_V}5c, rgba(150,232,210,.3) 60%, transparent)` }} />
          <svg viewBox="0 0 112 112" width="112" height="112" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)', overflow: 'visible' }}>
            <defs><linearGradient id="facArcG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#96E8D2" /><stop offset=".35" stopColor="#B6D4F4" /><stop offset=".65" stopColor="#C0B0F5" /><stop offset="1" stopColor="#E6B7E0" /></linearGradient></defs>
            <circle cx="56" cy="56" r="48" fill="none" stroke={night ? 'rgba(255,255,255,.14)' : 'rgba(120,110,170,.16)'} strokeWidth="3" />
            <circle className="fac-arc" cx="56" cy="56" r="48" fill="none" stroke="url(#facArcG)" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="302" strokeDashoffset="0" style={{ filter: 'drop-shadow(0 0 4px rgba(192,176,245,.7))' }} />
          </svg>
          <span className="fac-ring" style={facRingSt(4)} />
          <span data-fi-keep="" style={{ position: 'relative', width: 78, height: 78, borderRadius: '50%', display: 'grid', placeItems: 'center', overflow: 'hidden',
            background: `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, ${FAC_V} 7%, #fff) 54%, color-mix(in srgb, ${FAC_V} 20%, #fff) 100%)`,
            boxShadow: `0 18px 32px -14px color-mix(in srgb, ${FAC_V} 80%, transparent), 0 4px 10px -4px rgba(20,28,48,.2), inset 0 1.5px 0 #fff, inset 0 -4px 8px color-mix(in srgb, ${FAC_V} 18%, transparent)` }}>
            <span aria-hidden="true" data-fi-keep="" style={{ position: 'absolute', left: 14, top: 8, width: 36, height: 14, borderRadius: '50%', background: 'rgba(255,255,255,.9)', filter: 'blur(4px)', pointerEvents: 'none' }} />
            <span className="fac-cf-body" style={{ position: 'relative', display: 'grid' }}><FacLockG size={34} color={FAC_V} sw={1.8} /></span>
          </span>
          <span className="fac-cf-arcdone" style={{ position: 'absolute', right: 6, bottom: 6, width: 26, height: 26, borderRadius: '50%', display: 'grid', placeItems: 'center', opacity: rm ? 1 : 0,
            background: 'var(--grad-brand)', boxShadow: `0 8px 16px -6px ${FAC_V}, inset 0 1.5px 0 rgba(255,255,255,.55)`, border: '2px solid color-mix(in srgb, var(--surface) 90%, #fff)' }}><Icon name="check" size={13} color="#fff" /></span>
        </span>
        <div style={{ marginTop: 18, fontFamily: 'var(--font-display)', fontSize: 18, lineHeight: 1.2, letterSpacing: '-.005em', color: 'var(--ink)', textWrap: 'balance' }}>{tr('Bekrefter medlemskapet …', 'Confirming your membership…')}</div>
      </div>
    </div>);
  }
  /* opplåsing uten et synlig låsmerke: skjermen bak toner ned, pucken lander, låsbøylen løfter seg og vrir seg opp,
     låsen oppløses, avspillingsknappen lander med et lite overslag og ringen blomstrer i aurorafargene. Så oppløses alt. */
  const night = (() => { const s = document.querySelector('.stage'); return !!s && s.getAttribute('data-vibe-mode') === 'night'; })();
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 97, display: 'grid', placeItems: 'center', pointerEvents: 'none',
      background: night ? 'rgba(10,14,30,.46)' : 'rgba(246,243,250,.5)', backdropFilter: 'blur(14px) saturate(1.2)', WebkitBackdropFilter: 'blur(14px) saturate(1.2)',
      animation: o.leaving ? `facWOut .44s ${FAC_EASE} both` : 'facFadeIn .32s ease both' }}>
      <span style={{ position: 'absolute', left: '50%', top: '50%', width: 360, height: 360, margin: '-180px 0 0 -180px', borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(closest-side, rgba(192,176,245,.58), rgba(150,232,210,.24) 52%, rgba(230,183,224,.1) 72%, transparent)', animation: rm ? 'facFadeIn .3s ease both' : `facWGlow 1s ${FAC_EASE} both` }} />
      <span className="fac-mark fac-open" style={{ position: 'relative', width: 96, height: 96, '--fd': rm ? '0ms' : '200ms', animation: rm ? 'facFadeIn .3s ease both' : `facWLand .72s ${FAC_ARR} both` }}>
        <span className="fac-halo" style={{ position: 'absolute', inset: -26, borderRadius: '50%', pointerEvents: 'none', opacity: 0, background: `radial-gradient(closest-side, ${FAC_V}66, rgba(150,232,210,.3) 60%, transparent)` }} />
        <span className="fac-in" data-fi-keep="" style={{ position: 'absolute', inset: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', overflow: 'hidden',
          background: 'radial-gradient(120% 120% at 32% 22%, #FFFFFF 0%, #F6F3FB 50%, #E4DEF2 100%)',
          boxShadow: `0 30px 56px -18px ${FAC_V}, 0 12px 24px -12px rgba(6,10,22,.5), inset 0 1.5px 0 #fff, inset 0 -5px 10px rgba(120,100,180,.2)` }}>
          <span aria-hidden style={{ position: 'absolute', left: 18, top: 10, width: 44, height: 18, borderRadius: '50%', background: 'rgba(255,255,255,.9)', filter: 'blur(5px)', pointerEvents: 'none' }} />
          <span className="fac-l" style={{ position: 'relative', display: 'grid' }}><FacLockG size={40} color={FAC_V} sw={1.8} /></span>
          <span className="fac-p" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
            <svg viewBox="0 0 24 24" width={36} height={36} aria-hidden style={{ marginLeft: 4, overflow: 'visible' }}>
              <defs><linearGradient id="facPlayG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7E8CE0" /><stop offset=".55" stopColor="#8E6FD0" /><stop offset="1" stopColor="#B477C8" /></linearGradient></defs>
              <path d="M8 5.2v13.6c0 .9 1 1.4 1.7.9l10.1-6.8c.6-.4.6-1.4 0-1.8L9.7 4.3C9 3.8 8 4.3 8 5.2z" fill="url(#facPlayG)" /></svg></span>
        </span>
        <span className="fac-ring" style={facRingSt(-8)} />
        <span className="fac-ring" style={facRingSt(-8, { '--fd': rm ? '0ms' : '360ms' })} />
      </span>
    </div>);
}
/* ligger i App: portene, bekreftelsen og veien tilbake til innholdet */
function FacHost() {
  useFac();
  const sk = typeof window !== 'undefined' ? window.__facScreen : '';
  React.useEffect(() => {
    if (!FAC.joined || !FAC.intent) return;
    const top = window.__fac && window.__fac.top; if (top && ['membership', 'paywall', 'legal'].includes(top.name)) return;
    const t = setTimeout(() => { if (!FAC.joined) return; FAC.joined = false; facResume(); }, facRM() ? 250 : 640);
    return () => clearTimeout(t);
  }, [sk]);
  const g = FAC.gate, o = FAC.overlay;
  return (
    <React.Fragment>
      {g && (g.type === 'account' ? <FacAccountGate key={g.id} g={g} /> : <FacMemberGate key={g.id} g={g} />)}
      {o && <FacOverlay key={o.id} o={o} />}
    </React.Fragment>
  );
}

/* ---------- rolige påminnelser ---------- */
(() => {
  if (typeof document === 'undefined' || document.getElementById('fac-hc-kf')) return;
  const st = document.createElement('style'); st.id = 'fac-hc-kf';
  st.textContent = '@keyframes facShHint{0%,52%{transform:none}62%,80%{transform:translateY(-2.2px) rotate(-22deg)}90%,100%{transform:none}}'
    + '@keyframes facShOpen{0%{transform:none}100%{transform:translateY(-3.2px) rotate(-34deg)}}'
    + '@keyframes facHcGlow{0%,100%{opacity:0;transform:scale(.7)}40%{opacity:1;transform:scale(1)}}'
    + '@keyframes facHcPulse{0%,52%{opacity:0;transform:scale(.8)}66%,78%{opacity:.75;transform:scale(1)}92%,100%{opacity:0;transform:scale(.8)}}'
    + '@media (prefers-reduced-motion: no-preference){.fac-hc .fac-sh{animation:facShHint 6s cubic-bezier(.42,0,.18,1) .6s infinite both}'
    + '.fac-hc .fac-hc-glow{animation:facHcPulse 6s cubic-bezier(.42,0,.18,1) .6s infinite both}'
    + '.fac-hc.fac-go .fac-sh{animation:facShOpen .42s cubic-bezier(.3,1.25,.5,1) both}.fac-hc.fac-go .fac-hc-glow{animation:facHcGlow .9s cubic-bezier(.42,0,.18,1) both}}';
  document.head.appendChild(st);
})();
/* Hjem: ett kort under hilsenen og Fokus · Ro · Energi. Kan lukkes. Medlemmer ser det ikke.
   Låsen i kortet åpner seg rolig og lukker seg igjen hvert sjette sekund (starter og slutter lukket, pauses under scrolling). Trykk på knappen: låsen åpner seg helt, så går vi videre. */
function FacHomeCard({ go }) {
  useFac();
  const [going, setGoing] = React.useState(false);
  const u = facUser(); if (!facOn() || u === 'member' || FAC.homeOff) return null;
  const guest = u === 'guest'; const free = !!facTw().free;
  const text = guest && free ? tr('Grunnkurset er gratis med bruker.', 'The foundation course is free with an account.') : tr('Lås opp hele VIBE', 'Unlock all of VIBE');
  const label = guest ? tr('Opprett bruker', 'Create account') : u === 'lapsed' ? tr('Bli medlem igjen', 'Become a member again') : tr('Bli medlem', 'Become a member');
  const act = () => {
    if (!guest) { window.__fac && window.__fac.push('paywall'); return; }
    const c = free && typeof fiBasicsCourse === 'function' ? fiBasicsCourse() : null;
    const it = c ? facOf(c) : null;
    facOpenGate(it, c ? { it, route: 'course', params: c, at: Date.now() } : { it: null, route: null, chain: true, at: Date.now() });
  };
  const press = () => { if (going) return; try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {} setGoing(true); setTimeout(() => { setGoing(false); act(); }, facRM() ? 0 : 420); };
  return (
    <div className={'lh-rise fac-hc' + (going ? ' fac-go' : '')} style={{ animationDelay: '.26s', position: 'relative', marginTop: 12, display: 'flex', alignItems: 'center', gap: 12, padding: 10, borderRadius: 24,
      background: 'radial-gradient(120% 150% at 0% 50%, color-mix(in srgb, #C0B0F5 30%, transparent), transparent 52%), radial-gradient(80% 130% at 100% 0%, color-mix(in srgb, #96E8D2 20%, transparent), transparent 62%), color-mix(in srgb, var(--surface) 88%, transparent)',
      border: '1px solid var(--fi-rim)', boxShadow: '0 26px 42px -22px rgba(110,100,190,.66), 0 10px 20px -12px rgba(16,28,60,.26), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' }}>
      <span aria-hidden style={{ position: 'relative', width: 48, height: 48, flex: '0 0 auto', display: 'grid', placeItems: 'center' }}>
        <span className="fac-hc-glow" style={{ position: 'absolute', inset: -12, borderRadius: '50%', opacity: 0, pointerEvents: 'none', background: `radial-gradient(closest-side, ${FAC_V}55, rgba(150,232,210,.28) 60%, transparent)` }} />
        <span style={facRingSt(-3, { opacity: .9 })} />
        <span style={{ position: 'relative', width: 44, height: 44, borderRadius: '50%', overflow: 'hidden', display: 'grid', placeItems: 'center',
          background: `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, ${FAC_V} 7%, #fff) 54%, color-mix(in srgb, ${FAC_V} 20%, #fff) 100%)`,
          boxShadow: `0 12px 22px -10px color-mix(in srgb, ${FAC_V} 75%, transparent), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, ${FAC_V} 18%, transparent)` }}>
          <span style={{ position: 'relative', display: 'grid' }}><FacLockG size={20} color={FAC_V} sw={1.9} /></span>
        </span>
      </span>
      <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontSize: 16.5, lineHeight: 1.18, letterSpacing: '-.005em', color: 'var(--ink)', textWrap: 'balance' }}>{text}</span>
      <button onClick={press} className="vibe-press" style={{ position: 'relative', overflow: 'hidden', flex: '0 0 auto', height: 42, padding: '0 17px', border: 'none', cursor: 'pointer', borderRadius: 999, whiteSpace: 'nowrap',
        background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontSize: 13.5, fontWeight: 600,
        boxShadow: `0 14px 24px -12px ${FAC_V}, 0 4px 10px -6px rgba(43,42,106,.35), inset 0 1.5px 0 rgba(255,255,255,.55), inset 0 -3px 6px rgba(60,40,120,.16)` }}>
        <span aria-hidden style={{ position: 'absolute', left: 10, right: 10, top: 0, height: '46%', borderRadius: '0 0 50% 50%', background: 'linear-gradient(180deg, rgba(255,255,255,.4), transparent)', pointerEvents: 'none' }} />
        <span style={{ position: 'relative' }}>{label}</span></button>
      <button onClick={() => { FAC.homeOff = true; facEmit(); }} aria-label={tr('Lukk', 'Close')} className="vibe-press" style={{ position: 'absolute', top: -17, right: -17, width: 44, height: 44, border: 'none', background: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', padding: 0 }}>
        <span style={{ width: 24, height: 24, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F4F2F9 55%, #E6E1F1 100%)', border: '1px solid var(--fi-rim)',
          boxShadow: '0 6px 12px -6px rgba(40,50,110,.5), inset 0 1px 0 #fff' }}><Icon name="x" size={12} color="#5B5F7A" /></span></button>
    </div>
  );
}
/* «Økten er fullført» etter en gratis økt: ett beslektet, låst innhold (samme serie, ellers samme fagperson) */
function facRelated(title, kind, id) {
  const done = kind === 'sound' ? { kind: 'sound', id } : kind === 'breath' ? { kind: 'breath', id } : { kind: 'session', title, ref: title };
  const B = typeof fiBasicsCourse === 'function' ? fiBasicsCourse() : null;
  const inBasics = !!B && (B.eps || []).some(e => facN(e[0][0]) === facN(title) || facN(e[0][1]) === facN(title));
  if (!inBasics && !facIsFree(done)) {
    const eps = window.__fcoEps && window.__fcoEps['Ro i en travel hverdag'];
    if (!(eps && eps[0] && facN(eps[0].t) === facN(title))) return null;
    const c = { title: 'Ro i en travel hverdag', instr: 'Marit Lien', role: 'mindfulness-veileder', scene: 'fjord', n: 8 };
    return { it: facOf({ ...c, eps: [] }), page: { name: 'course', params: c }, sub: tr('Med ', 'With ') + c.instr + ' · ' + c.n + ' ' + tr('episoder', 'episodes') };
  }
  const cat = []; const L = window.LN_NEEDS || {};
  Object.keys(L).forEach(nd => (L[nd].sug || []).forEach(s => { if (!s.dest) cat.push({ ...s, need: nd }); }));
  const me = cat.find(s => facN(s.t[0]) === facN(title) || facN(s.t[1]) === facN(title)); const who = me ? me.who : 'Malin';
  const lockedOnes = cat.filter(s => facN(s.t[0]) !== facN(title) && facLocked(facOf(s)));
  const s = lockedOnes.find(x => x.who === who) || lockedOnes[0]; if (!s) return null;
  const G = typeof ftGuide === 'function' ? ftGuide(s.who) : { name: s.who, role: 'veileder' };
  return { it: facOf(s), sub: tr('Med ', 'With ') + s.who + ' · ' + s.min + ' min',
    page: { name: 'videodetail', params: { title: tr(s.t[0], s.t[1]), instr: G.name, role: G.role, scene: s.scene || 'forest', dur: s.min + ' min', cat: tr(L[s.need].t[0], L[s.need].t[1]), need: s.need } } };
}
function FacNextStep({ session, title, close, nav, head, rise }) {
  useFac();
  const u = facUser(); if (!facOn() || u === 'member' || u === 'guest') return null;
  const R = facRelated(title || (session && session.title), session && session.kind, session && session.id); if (!R) return null;
  return (
    <div style={{ marginTop: 26, ...(rise || {}) }}>
      <div style={head}>{tr('Neste steg', 'Next step')}</div>
      <FiRow scene={R.it.scene || 'forest'} thumb={58} title={R.it.title} sub={R.sub} onClick={() => close(() => nav && nav(R.page.name, R.page.params))} right={<span style={{ marginRight: 4 }}><FacMark it={R.it} size={32} /></span>} />
    </div>
  );
}

Object.assign(window, { FAC, useFac, facTw, facOn, facUser, facOf, facSound, facBreath, facLesson, facKey, facAccess, facLocked, facIsFree, facFreeLabel, facCta, facIntercept, facTry, facGateJoin, facOpenGate, facOnJoin, facDemo,
  FacMark, FacFree, FacLine, FacLockG, FacHost, FacHomeCard, FacNextStep });
