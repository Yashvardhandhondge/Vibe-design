/* ============================================================
   VIBE Final — lytteformatet (1/2): innhold, avspillingstilstand, øktside og minispiller.
   Guidet lyd (meditasjon, hypnose, guidet pust, søvnreiser) får egen øktside og egen spiller.
   Video og lydlandskap i Lyd-seksjonen er uendret.
   ============================================================ */
const FLI_E = 'cubic-bezier(.42,0,.18,1)';
const FLI_ARR = 'cubic-bezier(.34,1.3,.5,1)';
const FLI_RM = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FLI_MOVE = ['hverdagsbevegelse', 'styrke', 'somatisk'];
const FLI_VARIANTS = [
  { id: 'musikk', icon: 'music', no: 'Med musikk', en: 'With music' },
  { id: 'natur', icon: 'leaf', no: 'Med naturlyd', en: 'With nature sound' },
  { id: 'stemme', icon: 'mic', no: 'Kun stemme', en: 'Voice only' },
];
const FLI_MUSIC = [['fokus', 'Fokus', 'Focus'], ['ro', 'Ro', 'Calm'], ['energi', 'Energi', 'Energy']];
const FLI_NATURE = [['hav', 'Hav', 'Sea', 'waves'], ['regn', 'Regn', 'Rain', 'cloud-rain'], ['skog', 'Skog', 'Forest', 'trees'], ['bekk', 'Bekk', 'Stream', 'droplets'], ['fuglesang', 'Fuglesang', 'Birdsong', 'bird']];
const FLI_LT_MIN = [5, 10, 15, 30, 45, 60, 90, 120];
const FLI_PREF_KEY = 'vibe_fli_prefs';
const FLI = { s: null, subs: new Set(), timer: 0 };
const FLI_POS = {};   /* lagret posisjon i veiledningen, per økt */
const FLI_DONE = {};  /* fullført — settes i det veiledningen slutter */

if (typeof document !== 'undefined' && !document.getElementById('fli-css')) {
  const st = document.createElement('style'); st.id = 'fli-css';
  st.textContent = `.stage{--fli-solid:#F4F5FB;--fli-glass:linear-gradient(180deg,rgba(255,255,255,.8),rgba(245,241,253,.86));--fli-glass-bf:blur(40px) saturate(1.9) brightness(1.6);--fli-pane:linear-gradient(160deg,rgba(255,255,255,.66),rgba(255,255,255,.3));--fli-tile:linear-gradient(180deg,rgba(255,255,255,.82),rgba(255,255,255,.48));--fli-rim:rgba(255,255,255,.62)}
.stage[data-vibe-mode="night"]{--fli-solid:#171A2E;--fli-glass:linear-gradient(180deg,rgba(30,32,62,.74),rgba(16,18,38,.82));--fli-glass-bf:blur(40px) saturate(1.6) brightness(.9);--fli-pane:linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.04));--fli-tile:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.06));--fli-rim:rgba(255,255,255,.13)}
@keyframes fliRise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes fliLand{0%{opacity:0;transform:scale(.3)}100%{opacity:1;transform:none}}
@keyframes flpBreath{0%{transform:scale(.86);animation-timing-function:cubic-bezier(.42,0,.18,1)}43%{transform:scale(1.14);animation-timing-function:cubic-bezier(.42,0,.18,1)}100%{transform:scale(.86)}}
@keyframes flpRing{0%{transform:scale(1);opacity:0}20%{opacity:.45}100%{transform:scale(1.5);opacity:0}}
@keyframes flpEq{0%,100%{transform:scaleY(.3)}35%{transform:scaleY(1)}65%{transform:scaleY(.55)}}
.flp-breath{animation:flpBreath 7s infinite}.flp-ring{animation:flpRing 3.5s cubic-bezier(.3,.6,.4,1) infinite}.flp-eq{animation:flpEq 1.5s ease-in-out infinite;transform-origin:50% 100%}
@media (prefers-reduced-motion: reduce){.flp-breath,.flp-ring,.flp-eq{animation:none}}`;
  document.head.appendChild(st);
}

/* ---------- tweaks, valg som huskes ---------- */
function fliTw() { return (typeof window !== 'undefined' && window.FLI_TW) || {}; }
function fliPremixed() { return fliTw().master === 'ferdig mikset'; }
function fliPrefs() { try { return JSON.parse(localStorage.getItem(FLI_PREF_KEY)) || {}; } catch (e) { return {}; } }
function fliPrefsSave(p) { try { localStorage.setItem(FLI_PREF_KEY, JSON.stringify({ ...fliPrefs(), ...p })); } catch (e) {} }
function fliVariantDefault() { const v = fliPrefs().variant; return FLI_VARIANTS.some(x => x.id === v) ? v : 'musikk'; }
function fliLists() { return { variants: FLI_VARIANTS, music: FLI_MUSIC, nature: FLI_NATURE }; }
function fliT(s) { return typeof s2title === 'function' ? s2title(s) : s; }
function fliFmt(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

/* ---------- hvilket innhold får lytteformatet ---------- */
function fliIs(p) {
  p = p || {};
  if (p.fmt) return p.fmt === 'listen';
  if (typeof ftTypes !== 'function') return false;
  const k = p.series ? ftTypes({ title: p.series, cat: p.scat })[0] : ftTypes({ title: p.title, cat: p.cat })[0];
  return k !== 'lyd' && !FLI_MOVE.includes(k);
}
function fliCourseLabel(c) {
  const k = typeof ftTypes === 'function' ? ftTypes({ title: (c && c.title) || '', cat: c && c.cat })[0] : 'meditasjon';
  return FLI_MOVE.includes(k) || k === 'lyd' ? { key: 'video', label: tr('Videokurs', 'Video course') } : { key: 'listen', label: tr('Lyttekurs', 'Listening course') };
}
function fliDemo(kind) {
  if (kind === 'kurs' && typeof window.fiBasicsCourse === 'function') {
    const c = window.fiBasicsCourse(); const e = c.eps[0];
    return { title: tr(e[0][0], e[0][1]), series: c.title, scat: c.cat, instr: c.instr, role: c.role, scene: c.scene, dur: e[1], epNum: 1, n: c.n, fmt: 'listen', course: c };
  }
  return { title: 'Bli kjent med pusten', instr: 'Malin R. Olsen', role: 'mindfulness-veileder', scene: 'forest', dur: '10 min', cat: 'Meditasjon', ftypes: ['meditasjon'], fmt: 'listen', mood: 'ro',
    desc: ['En guidet øvelse for å finne ro, senke tempoet og lande i kroppen – med pusten som anker.', 'A guided practice to find calm, slow down and land in the body – with the breath as your anchor.'] };
}
function fliEps(b) {
  if (!b.series) return null;
  if (b.course && b.course.eps) return b.course.eps.map(([t, d]) => ({ t: tr(t[0], t[1]), d }));
  if (window.__fcoEps && window.__fcoEps[b.series]) return window.__fcoEps[b.series];
  const T = typeof VP_EP_TITLES !== 'undefined' ? VP_EP_TITLES : ['Komme til ro', 'Pusten som anker', 'Kroppsskanning'];
  return Array.from({ length: b.n || T.length }, (_, i) => ({ t: T[i % T.length], d: i + 1 === (b.epNum || 1) ? b.dur : '10 min' }));
}
function fliItem(p) {
  const b = p && p.title ? p : fliDemo(fliTw().content === 'leksjon i lyttekurs' ? 'kurs' : 'enkel');
  const min = parseInt(b.dur, 10) || 10; const lead = min >= 8 ? 2 : 1;
  const type = typeof ftType === 'function' ? ftType(b.ftypes ? b : { title: b.title, cat: b.series ? b.scat : b.cat }) : 'meditasjon';
  const typeName = (typeof ftName === 'function' && ftName(type)) || tr('Meditasjon', 'Meditation');
  return { ...b, key: b.series ? b.series + '#' + (b.epNum || 1) : b.title, type, typeName, min, voiceMin: Math.max(1, min - lead), eps: fliEps(b) };
}
function fliDesc(it) {
  const first = it.instr.split(' ')[0];
  return it.desc ? tr(it.desc[0], it.desc[1]) : tr('Finn en behagelig posisjon, og la ' + first + ' lede deg gjennom.', 'Find a comfortable position, and let ' + first + ' guide you through.');
}
function fliSess(it) { return { kind: 'video', id: it.title, name: fliT(it.title), name_en: fliT(it.title), scene: it.scene, icon: 'headphones', accent: '#8E88DE' }; }
function fliPos(key) { return FLI_POS[key] || 0; }
function fliDoneHas(series, k) { return !!FLI_DONE[k ? series + '#' + k : series]; }

/* ---------- avspillingen: én tilstand, lever videre når spilleren minimeres ---------- */
function fliGet() { return FLI.s; }
function fliEmit() { FLI.subs.forEach(f => f()); }
function useFli() {
  const [, f] = React.useState(0);
  React.useEffect(() => { const fn = () => f(n => n + 1); FLI.subs.add(fn); return () => FLI.subs.delete(fn); }, []);
  return FLI.s;
}
function fliSet(p) { if (!FLI.s) return; FLI.s = { ...FLI.s, ...p }; fliEmit(); }
function fliTick() {
  clearInterval(FLI.timer); let prev = performance.now();
  FLI.timer = setInterval(() => {
    const s = FLI.s; const n = performance.now(); const dt = (n - prev) / 1000; prev = n;
    if (!s) { clearInterval(FLI.timer); return; }
    if (!s.playing || s.ending) return;
    const lt = s.lt.mode === 'min' ? { ...s.lt, left: Math.max(0, s.lt.left - dt) } : s.lt;
    if (s.phase === 'guide') {
      const t = Math.min(s.total, s.t + dt);
      if (t >= s.total) fliGuideEnd({ ...s, t, lt }); else fliSet({ t, lt });
    } else if (s.lt.mode === 'min') {
      if (lt.left <= 0) { FLI.s = { ...s, lt }; fliEnd(); } else fliSet({ lt });
    }
  }, 250);
}
function fliStart(item, variant, o) {
  o = o || {}; if (FLI.s) fliStop();
  if (typeof sndNowSet === 'function') sndNowSet(null);
  const pm = fliPremixed(); const pr = fliPrefs(); const v = pm ? 'mix' : variant;
  const total = (v === 'stemme' ? item.voiceMin : item.min) * 60;
  const at = o.at != null ? o.at : fliPos(item.key); delete FLI_POS[item.key];
  FLI.s = { item, variant: v, total, t: Math.min(Math.max(0, at), total - 1), playing: !o.paused, phase: 'guide', ending: false, lt: { mode: 'session' },
    music: v === 'musikk' ? (pr.lastMusic || item.mood || 'ro') : null, nature: v === 'natur' ? (pr.lastNature || 'hav') : null,
    musicVol: pr.musicVol != null ? pr.musicVol : .35, natureVol: pr.natureVol != null ? pr.natureVol : .3 };
  if (!pm) fliPrefsSave({ variant: v });
  fliTick(); fliEmit();
  if (fliTw().phase === 'etter veiledningen') fliPhase(true);
}
function fliStop() {
  const s = FLI.s; if (!s) return;
  if (s.phase === 'guide' && s.t > 5) FLI_POS[s.item.key] = s.t;
  clearInterval(FLI.timer); FLI.s = null; fliEmit();
}
function fliSeek(t) { const s = FLI.s; if (!s || s.phase !== 'guide') return; fliSet({ t: Math.min(s.total - .3, Math.max(0, t)) }); }
/* veiledningen er ferdig: økten er fullført. Går lyttetiden fortsatt, fortsetter bakgrunnslydene alene */
function fliGuideEnd(s) {
  FLI_DONE[s.item.key] = true; delete FLI_POS[s.item.key];
  const bg = !!(s.music || s.nature);
  FLI.s = { ...s, t: s.total };
  if (s.lt.mode === 'session' || !bg || (s.lt.mode === 'min' && s.lt.left <= 0)) { fliEnd(); return; }
  FLI.s = { ...FLI.s, phase: 'after' }; fliEmit();
}
/* lyden toner rolig ut, så vises prototypens avslutning for en fullført økt */
function fliEnd() {
  const s = FLI.s; if (!s || s.ending) return;
  FLI.s = { ...s, ending: true }; fliEmit();
  setTimeout(() => {
    const e = FLI.s; if (!e || !e.ending) return;
    clearInterval(FLI.timer); FLI.s = null; fliEmit();
    if (fliTw().phase === 'etter veiledningen' && window.__ftSetTweak) window.__ftSetTweak('lytteFase', 'veiledning');
    if (window.__fliDone) window.__fliDone(fliSess(e.item), Math.max(1, Math.round(e.total / 60)));
  }, FLI_RM ? 300 : 2200);
}
/* musikk og naturlyd: kan være på samtidig, hver med sitt volum. Valg og volum huskes */
function fliBg(p) {
  const s = FLI.s; if (!s) return;
  const n = { ...s, ...p }; const save = {};
  if (p.music) save.lastMusic = p.music; if (p.nature) save.lastNature = p.nature;
  if (p.musicVol != null) save.musicVol = p.musicVol; if (p.natureVol != null) save.natureVol = p.natureVol;
  fliPrefsSave(save);
  if (!n.music && !n.nature) { if (n.phase === 'after') { FLI.s = n; fliEmit(); fliEnd(); return; } n.lt = { mode: 'session' }; }
  FLI.s = n; fliEmit();
}
/* varianten er et startpunkt for bakgrunnslydene */
function fliVariant(id) {
  const s = FLI.s; if (!s || s.variant === 'mix') return; const pr = fliPrefs(); fliPrefsSave({ variant: id });
  fliBg({ variant: id, music: id === 'musikk' ? (s.music || pr.lastMusic || s.item.mood || 'ro') : null, nature: id === 'natur' ? (s.nature || pr.lastNature || 'hav') : null });
}
function fliLt(sel) {
  if (sel === 'session' || sel === 'until') fliSet({ lt: { mode: sel } }); else fliSet({ lt: { mode: 'min', min: sel, left: sel * 60 } });
  const s = FLI.s; if (s && s.phase === 'after' && s.lt.mode === 'session') fliEnd();
}
function fliLtOptions(s) {
  const after = s.phase === 'after'; const rem = after ? 0 : s.total - s.t;
  return [...(after ? [] : [{ id: 'session', label: tr('Øktens lengde · ', 'Session length · ') + Math.round(s.total / 60) + ' min' }]), { id: 'until', label: tr('Til jeg stopper den', 'Until I stop it') },
    ...FLI_LT_MIN.filter(m => m * 60 > rem).map(m => ({ id: m, min: m, label: m + tr(' minutter', ' minutes') }))];
}
function fliLtLabel(s) {
  if (s.lt.mode === 'until') return tr('Til jeg stopper', 'Until I stop');
  return tr('Lyttetid · ', 'Listen · ') + (s.lt.mode === 'min' ? s.lt.min : Math.round(s.total / 60)) + ' min';
}
function fliAfterLine(s) {
  return s.lt.mode === 'min' ? tr('Lyttetid · ', 'Listening time · ') + Math.max(1, Math.ceil(s.lt.left / 60)) + tr(' min igjen', ' min left') : tr('Lyttetid · til du stopper den', 'Listening time · until you stop it');
}
/* tweaken «Fase»: hopp til etter veiledningen (lyttetiden går fortsatt), eller tilbake */
function fliPhase(after) {
  if (after) {
    if (!FLI.s) { const tw = window.FLI_TW; window.FLI_TW = { ...tw, phase: 'veiledning' }; fliStart(fliItem(null), fliVariantDefault()); window.FLI_TW = tw; }
    const s = FLI.s; const pm = fliPremixed();
    FLI_DONE[s.item.key] = true;
    FLI.s = { ...s, music: s.music || (!pm && !s.nature ? 'ro' : null), nature: s.nature || (pm ? 'hav' : null), t: s.total, phase: 'after', playing: true, ending: false, lt: { mode: 'min', min: 60, left: 42 * 60 } };
  } else if (FLI.s && FLI.s.phase === 'after') {
    const s = FLI.s; FLI.s = { ...s, t: Math.round(s.total * .34), phase: 'guide', ending: false, lt: { mode: 'session' } };
  }
  if (FLI.s) fliTick(); fliEmit();
}

/* ---------- felles form ---------- */
const fliMix = (c, p) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
const fliRise = (d) => ({ animation: FLI_RM ? 'none' : `fliRise .75s ${FLI_E} ${d}s both` });
const fliCard = (c = '#8E6FD0') => ({ position: 'relative', borderRadius: 24, background: 'color-mix(in srgb, var(--surface) 70%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
  boxShadow: `0 24px 40px -20px ${fliMix(c, 62)}, 0 10px 20px -12px rgba(16,28,60,.32), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` });
const fliPuck = (s, c = '#8E6FD0') => ({ position: 'relative', boxSizing: 'border-box', width: s, height: s, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', cursor: 'pointer', padding: 0,
  border: 'none', outline: 'none', appearance: 'none', WebkitAppearance: 'none', background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
  boxShadow: `0 10px 18px -8px ${fliMix(c, 70)}, 0 2px 5px rgba(16,28,60,.14), inset 0 1.5px 0 #fff, inset 0 -3px 6px ${fliMix(c, 20)}` });
const fliPearl = (on) => on
  ? { background: 'var(--grad-brand)', boxShadow: '0 8px 18px -6px rgba(110,90,200,.7), inset 0 1.5px 0 rgba(255,255,255,.7), inset 0 -3px 6px rgba(43,42,106,.25)' }
  : { background: 'radial-gradient(120% 120% at 32% 22%, #FFFFFF 0%, #F6F3FB 50%, #E4DEF2 100%)', boxShadow: '0 8px 16px -6px rgba(8,12,24,.45), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(120,100,180,.2)' };
const fliPearlTop = { width: 42, height: 42, borderRadius: '50%', border: 'none', padding: 0, cursor: 'pointer', display: 'grid', placeItems: 'center', flex: '0 0 auto', color: 'var(--fi-back-ink, var(--ink))',
  background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, var(--brand-violet) 8%, #fff) 56%, color-mix(in srgb, var(--brand-violet) 22%, #fff) 100%)',
  boxShadow: '0 12px 24px -8px rgba(8,14,30,.42), 0 2px 5px rgba(20,28,48,.14), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, var(--brand-violet) 18%, transparent)' };
const fliEyb = { fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', whiteSpace: 'nowrap' };
const fliCta = { width: '100%', height: 54, border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
  background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15.5, whiteSpace: 'nowrap',
  boxShadow: '0 20px 34px -14px #8E6FD0, 0 6px 14px -6px rgba(43,42,106,.35), inset 0 1.5px 0 rgba(255,255,255,.5), inset 0 -3px 6px rgba(60,40,120,.18)' };
const fliCur = { background: 'linear-gradient(120deg, color-mix(in srgb, var(--brand-violet) 16%, var(--surface)), color-mix(in srgb, var(--surface) 74%, transparent))', border: '1px solid color-mix(in srgb, var(--brand-violet) 38%, var(--fi-rim))' };
const fliPlayG = (on, s = 13, ink = '#2B2A6A') => <svg viewBox="0 0 24 24" width={s} height={s} fill={on ? '#fff' : ink} aria-hidden style={{ marginLeft: on ? 0 : 1.5 }}>{on
  ? <g><rect x="6.5" y="5.5" width="3.6" height="13" rx="1.8" /><rect x="13.9" y="5.5" width="3.6" height="13" rx="1.8" /></g>
  : <path d="M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.4 0-1.8l-10-6.4C8.9 4.3 8 4.8 8 5.6z" />}</svg>;

/* ett hjerte per økt — den eksisterende favoritten */
function useFliFav(it) {
  const has = () => !!(window.vibeFavHas && vibeFavHas(it.title));
  const [fav, setFav] = React.useState(has);
  React.useEffect(() => { const h = () => setFav(has()); h(); window.addEventListener('vibefav', h); return () => window.removeEventListener('vibefav', h); }, [it.title]);
  const toggle = () => { if (!window.vibeFavToggle) return setFav(f => !f);
    vibeFavToggle(it.title, { title: it.title, scene: it.scene, dur: it.dur || '', cat: it.series ? 'Kurs' : (it.cat || 'Meditasjon'), instr: it.instr, role: it.role || 'instruktør' }); };
  return [fav, toggle];
}
function FliHeart({ on, color = 'currentColor', size = 19 }) {
  return <svg key={on ? 'on' : 'off'} viewBox="0 0 24 24" width={size} height={size} fill={on ? '#E86A8E' : 'none'} stroke={on ? '#E86A8E' : color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden
    style={{ animation: on && !FLI_RM ? `fliLand .5s ${FLI_ARR} both` : 'none' }}><path d="M12 20.3s-7.4-4.4-9-9.2C1.9 7.6 4 4.6 7.2 4.6c1.9 0 3.6 1 4.8 2.7 1.2-1.7 2.9-2.7 4.8-2.7 3.2 0 5.3 3 4.2 6.5-1.6 4.8-9 9.2-9 9.2z" /></svg>;
}

function FliDots() { return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden><circle cx="5" cy="12" r="1.9" /><circle cx="12" cy="12" r="1.9" /><circle cx="19" cy="12" r="1.9" /></svg>; }

/* ============================================================
   Øktsiden — bilde, typeetikett, tittel, beskrivelse, veileder, «Lytt nå», varianter
   ============================================================ */
function FiListenSession({ params, nav, onBack }) {
  const content = fliTw().content;
  const it = React.useMemo(() => fliItem(params), [params, content]);
  const s = useFli();
  const pm = fliPremixed();
  const live = !!s && s.item.key === it.key && !s.ending;
  const saved = !live && fliPos(it.key) > 0;
  const [variant, setVariant] = React.useState(() => (live && s.variant !== 'mix' ? s.variant : fliVariantDefault()));
  const [share, setShare] = React.useState(false);
  const [fav, toggleFav] = useFliFav(it);
  const syR = React.useRef(0); const sy = syR.current; const heroR = React.useRef(null); const raf = React.useRef(0);
  const onScroll = (e) => { syR.current = e.currentTarget.scrollTop; if (!raf.current) raf.current = requestAnimationFrame(() => { raf.current = 0; if (heroR.current) heroR.current.style.transform = `translate3d(0, ${-Math.max(0, syR.current) * .3}px, 0)`; }); };
  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const vi = Math.max(0, FLI_VARIANTS.findIndex(v => v.id === variant));
  const pick = (id) => { setVariant(id); if (live) fliVariant(id); };
  /* innholdslås: «Lytt nå» blir portknappen når økten er låst. Uten låsen er faIt tom og alt står som før */
  const faIt = window.facOf && window.facOn && facOn() ? facOf(it) : null; const fa = faIt ? facCta(faIt) : null;
  const start = () => { if (faIt && facTry(faIt, { route: 'listenplay', params: {}, listen: params })) return; if (!live) fliStart(it, variant); nav('listenplay', {}); };
  const course = it.series ? (it.course || { title: it.series, instr: it.instr, role: it.role, scene: it.scene, n: it.n, cat: it.scat }) : null;
  const epNum = it.epNum || 1;
  const openEp = (k) => { const e = it.eps[k - 1]; nav('video', { title: e.t, series: it.series, scat: it.scat, instr: it.instr, role: it.role, scene: it.scene, dur: e.d, epNum: k, n: it.n, course: it.course, fmt: 'listen' }); };
  const eq = <span aria-hidden style={{ display: 'flex', alignItems: 'flex-end', gap: 2.5, height: 15, marginRight: 10, flex: '0 0 auto' }}>
    {[0, 1, 2].map(b => <span key={b} className="vibe-eq" style={{ width: 3, height: '100%', borderRadius: 2, background: '#8E6FD0', transformOrigin: 'bottom', animationDelay: (b * 0.18) + 's' }} />)}</span>;
  return (
    <div data-fli="" data-screen-label="Lytteøkt" style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div ref={heroR} aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 420, overflow: 'hidden', transform: `translate3d(0, ${-Math.max(0, sy) * .3}px, 0)` }}>
        <Photo scene={it.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
        <div aria-hidden style={{ position: 'absolute', left: 0, right: 0, top: 90, height: 330, overflow: 'hidden', pointerEvents: 'none', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 42%)', maskImage: 'linear-gradient(to bottom, transparent 0%, #000 42%)' }}>
          {window.FiBlurPhoto ? <div style={{ position: 'absolute', inset: '-14%' }}><FiBlurPhoto scene={it.scene} blur={26} filter="saturate(1.1) brightness(.62)" /></div>
            : <div style={{ position: 'absolute', inset: '-14%', filter: 'blur(26px) saturate(1.1) brightness(.62)' }}><Photo scene={it.scene} style={{ position: 'absolute', inset: 0 }} /></div>}
        </div>
        <div data-fi-keep="" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, #080c1873 0%, #080c1833 26%, #080c1899 58%, #080c18d1 100%)' }} />
      </div>
      <div style={{ position: 'absolute', top: 54, left: 20, right: 20, zIndex: 4, display: 'flex', alignItems: 'center', gap: 10, ...fliRise(.06) }}>
        <BackBtn onClick={onBack} />
        <span style={{ flex: 1 }} />
        <button onClick={toggleFav} aria-pressed={fav} aria-label={fav ? tr('Fjern fra favoritter', 'Remove from favourites') : tr('Legg til i favoritter', 'Add to favourites')} className="vibe-press" style={fliPearlTop}><FliHeart on={fav} /></button>
        <button onClick={() => setShare(true)} aria-label={tr('Mer', 'More')} className="vibe-press" style={fliPearlTop}><FliDots /></button>
      </div>

      <div className="vibe-scroll" onScroll={onScroll} style={{ position: 'absolute', inset: 0, overflowY: 'auto', zIndex: 2 }}>
        <div style={{ minHeight: 326, boxSizing: 'border-box', padding: '150px 26px 30px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ ...fliEyb, letterSpacing: '.2em', color: '#ffffff', textShadow: '0 1px 10px #080c18b3', ...fliRise(.08) }}>{it.typeName}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: 1.1, color: '#ffffff', marginTop: 8, textWrap: 'balance', textShadow: '0 2px 4px #080c1880, 0 4px 26px #080c18cc', ...fliRise(.12) }}>{fliT(it.title)}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 500, color: '#ffffff', marginTop: 7, whiteSpace: 'nowrap', textShadow: '0 1px 10px #080c18b3', ...fliRise(.16) }}>{tr('Med ', 'With ')}{it.instr}</div>
          {course && <button onClick={() => nav('course', course)} className="vibe-press" data-fi-keep="" style={{ marginTop: 13, display: 'inline-flex', alignItems: 'center', gap: 6, maxWidth: '100%', height: 34, padding: '0 8px 0 14px', borderRadius: 'var(--r-pill)', border: 'none', cursor: 'pointer',
            background: '#ffffff2e', backdropFilter: 'blur(14px) saturate(1.3)', WebkitBackdropFilter: 'blur(14px) saturate(1.3)', boxShadow: 'inset 0 1px 0 #ffffff59, 0 10px 22px -14px #080c18',
            fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: '#ffffff', whiteSpace: 'nowrap', ...fliRise(.2) }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>{fliT(it.series)}</span>
            <span style={{ flex: '0 0 auto' }}>· {tr('Økt ', 'Session ')}{epNum}{tr(' av ', ' of ')}{it.n}</span>
            <Icon name="chevron-right" size={14} color="#ffffff" /></button>}
        </div>

        <div style={{ position: 'relative', minHeight: 'calc(100% - 326px)', boxSizing: 'border-box', borderRadius: '34px 34px 0 0', background: 'var(--cream)', padding: '26px 20px 112px', boxShadow: '0 -22px 44px -24px #080c1899, inset 0 1.5px 0 var(--fi-hi)' }}>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 15, lineHeight: 1.6, color: 'var(--ink-2)', margin: '0 4px', textWrap: 'pretty', ...fliRise(.2) }}>{fliDesc(it)}</p>
          <div style={{ marginTop: 32, ...fliRise(.24) }}><FcoGuide name={it.instr} role={it.role} scene={it.scene} nav={nav} /></div>
          <button onClick={start} className="vibe-press" style={{ ...fliCta, marginTop: 18, ...fliRise(.28) }}>
            {faIt ? <FacMark it={faIt} tone="bare" size={16} c="var(--on-brand)" quiet><svg viewBox="0 0 24 24" width={16} height={16} fill="var(--on-brand)" aria-hidden><path d="M8 5v14l11-7z" /></svg></FacMark>
              : <svg viewBox="0 0 24 24" width={16} height={16} fill="var(--on-brand)" aria-hidden><path d="M8 5v14l11-7z" /></svg>}{fa ? fa.label : live || saved ? tr('Fortsett å lytte', 'Continue listening') : tr('Lytt nå', 'Listen now')}</button>
          {faIt && <FacLine it={faIt} />}
          {typeof FlSafety !== 'undefined' && <div style={fliRise(.3)}><FlSafety style={{ marginTop: 12 }} /></div>}

          {!pm && <div style={fliRise(.32)}>
            <div style={{ ...fliEyb, color: 'var(--ink-3)', margin: '28px 4px 10px' }}>{tr('Velg variant', 'Choose a variant')}</div>
            <div role="radiogroup" aria-label={tr('Velg variant', 'Choose a variant')} style={{ ...fliCard(), padding: 6 }}>
              <span aria-hidden style={{ position: 'absolute', left: 6, right: 6, top: 6, height: 62, boxSizing: 'border-box', borderRadius: 19, ...fliCur, transform: `translateY(${vi * 62}px)`, transition: FLI_RM ? 'none' : `transform .55s ${FLI_ARR}` }} />
              {FLI_VARIANTS.map(v => { const on = v.id === variant; return (
                <button key={v.id} role="radio" aria-checked={on} onClick={() => pick(v.id)} className="vibe-press" style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 13, width: '100%', height: 62, padding: '0 12px 0 9px', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left' }}>
                  <span style={{ ...fliPuck(44), cursor: 'inherit' }}><Icon name={v.icon} size={19} color="#8E6FD0" /></span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 16.5, lineHeight: 1.15, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr(v.no, v.en)}</span>
                    <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-2)', marginTop: 3, whiteSpace: 'nowrap' }}>{(v.id === 'stemme' ? it.voiceMin : it.min)} min</span>
                  </span>
                  <span aria-hidden style={{ width: 24, height: 24, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: on ? 'var(--grad-brand)' : 'transparent',
                    boxShadow: on ? '0 8px 16px -6px #8E6FD0, inset 0 1.5px 0 rgba(255,255,255,.6)' : 'inset 0 0 0 1.5px color-mix(in srgb, var(--ink-3) 55%, transparent)', transition: `background .4s ${FLI_E}, box-shadow .4s ${FLI_E}` }}>
                    {on && <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: FLI_RM ? 'none' : `fliLand .5s ${FLI_ARR} both` }}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>}
                  </span>
                </button>); })}
            </div>
          </div>}

          {it.eps && <React.Fragment>
            <div style={{ ...fliEyb, color: 'var(--ink-3)', margin: '30px 4px 0' }}>{tr('Neste i serien', 'Next in the series')}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
              {it.eps.map((e, i) => { const k = i + 1; const cur = k === epNum; const now = cur && live; const done = fliDoneHas(it.series, k); return (
                <div key={k} onClick={cur ? start : () => openEp(k)} onKeyDown={(ev) => { if (ev.key === 'Enter') (cur ? start() : openEp(k)); }} className="vibe-press" role="button" tabIndex={0}
                  style={{ ...fliCard(), ...(cur ? fliCur : {}), display: 'flex', alignItems: 'center', gap: 14, padding: 7, marginTop: 8, cursor: 'pointer' }}>
                  <FcoPop scene={it.scene} w={84} h={70} c="#8E6FD0" radius={18}>
                    <span style={{ position: 'absolute', inset: 0, margin: 'auto', width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', ...fliPearl(now && s.playing) }}>{fliPlayG(now && s.playing, 12)}</span>
                  </FcoPop>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 16.5, lineHeight: 1.15, color: cur ? '#8E6FD0' : 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{k}. {fliT(e.t)}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', marginTop: 4, whiteSpace: 'nowrap' }}>
                      {now ? <React.Fragment><Icon name="circle-play" size={12} color="#8E6FD0" />{tr('Spilles nå', 'Now playing')}</React.Fragment>
                        : typeof FtMeta !== 'undefined' ? <FtMeta of={{ title: e.t, cat: it.scat }} dur={e.d} size={12} /> : e.d}</div>
                  </div>
                  {now && s.playing ? eq : <span style={{ ...fliPuck(30), marginRight: 4 }}><Icon name={done ? 'check' : 'chevron-right'} size={15} color={done ? '#8E6FD0' : 'var(--ink-2)'} /></span>}
                </div>); })}
            </div>
          </React.Fragment>}
        </div>
      </div>
      {share && typeof FiShareSheet !== 'undefined' && <FiShareSheet item={{ kind: 'okt', title: it.title, instr: it.instr, scene: it.scene, meta: it.min + ' min' + tr(' · lytteøkt', ' · listening session') }} onClose={() => setShare(false)} />}
    </div>
  );
}

/* ---------- minispilleren: avspillingen fortsetter når spilleren minimeres ---------- */
function FiListenMini({ hide, raised, onOpen }) {
  const s = useFli();
  if (!s || hide) return null;
  const it = s.item;
  const sub = s.phase === 'after' ? fliAfterLine(s) : tr('Med ', 'With ') + it.instr.split(' ')[0] + ' · ' + fliFmt(s.t);
  const pk = { ...fliPuck(36), boxShadow: '0 8px 14px -7px rgba(142,111,208,.75), 0 2px 4px rgba(16,28,60,.12), inset 0 1.5px 0 #fff, inset 0 -2px 4px rgba(142,111,208,.2)' };
  return (
    <div data-fli="" style={{ position: 'absolute', left: 14, right: 14, bottom: raised ? 98 : 22, zIndex: 19, pointerEvents: 'none', opacity: s.ending ? 0 : 1, transition: `opacity 1.8s ${FLI_E}`, animation: FLI_RM ? 'none' : `fliRise .6s ${FLI_ARR} both` }}>
      <div onClick={onOpen} onKeyDown={(e) => { if (e.key === 'Enter') onOpen(); }} role="button" tabIndex={0} className="vibe-press" aria-label={tr('Åpne ', 'Open ') + fliT(it.title)}
        style={{ pointerEvents: 'auto', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', padding: '7px 8px 7px 7px', borderRadius: 26,
          background: 'linear-gradient(var(--surface), var(--surface)), var(--fli-solid, #F4F5FB)', backdropFilter: 'blur(30px) saturate(1.5)', WebkitBackdropFilter: 'blur(30px) saturate(1.5)', border: '1px solid var(--fi-rim)',
          boxShadow: '0 24px 40px -18px rgba(142,111,208,.7), 0 10px 22px -12px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' }}>
        <span style={{ position: 'relative', width: 46, height: 46, flex: '0 0 auto' }}>
          <span aria-hidden className="flp-breath" style={{ position: 'absolute', inset: -4, borderRadius: '50%', background: 'radial-gradient(circle, rgba(142,111,208,.42), transparent 70%)', animationPlayState: s.playing ? 'running' : 'paused' }} />
          <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden', boxShadow: '0 8px 16px -8px rgba(16,28,60,.5), inset 0 0 0 1.5px rgba(255,255,255,.7)' }}><Photo scene={it.scene} style={{ position: 'absolute', inset: 0 }} /></span>
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: 1.15, color: 'var(--ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{fliT(it.title)}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontVariantNumeric: 'tabular-nums' }}>{sub}</div>
        </div>
        <button onClick={(e) => { e.stopPropagation(); fliSet({ playing: !s.playing }); }} aria-label={s.playing ? tr('Pause', 'Pause') : tr('Spill av', 'Play')} className="vibe-press" style={pk}>{s.playing ? <svg viewBox="0 0 24 24" width="14" height="14" fill="#2B2A6A" aria-hidden><rect x="6.5" y="5.5" width="3.6" height="13" rx="1.8" /><rect x="13.9" y="5.5" width="3.6" height="13" rx="1.8" /></svg> : fliPlayG(false, 14)}</button>
        <button onClick={(e) => { e.stopPropagation(); fliStop(); }} aria-label={tr('Avslutt', 'Stop')} className="vibe-press" style={pk}><Icon name="x" size={15} color="var(--ink-2)" /></button>
      </div>
    </div>
  );
}

Object.assign(window, { FiListenSession, FiListenMini, FliHeart, FliDots, useFliFav, useFli, fliTw, fliPremixed, fliPrefs, fliVariantDefault, fliLists, fliT, fliFmt, fliDesc, fliPos, fliSet, fliSeek, fliBg, fliVariant, fliLt, fliLtOptions, fliLtLabel, fliAfterLine, fliEnd, fliIs, fliItem, fliDemo, fliCourseLabel, fliDoneHas, fliStart, fliStop, fliPhase, fliGet, fliSess });
