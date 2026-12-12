/* ============================================================
   VIBE Final — låst skjerm med «Spilles nå» (kun iPhone)
   Widgeten tegnes av systemet. VIBE leverer bare bilde, tittel,
   linje to og hvilke knapper som finnes — alt annet er iOS.
   ============================================================ */
const FIL_FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", system-ui, sans-serif';
const FIL_OUT = 'cubic-bezier(.32,.72,0,1)';
const FIL_RM = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FIL_SKIP = 10; /* samme hopp som appens egen spiller */

if (typeof document !== 'undefined' && !document.getElementById('fil-css')) {
  const st = document.createElement('style'); st.id = 'fil-css';
  st.textContent = `.fil-btn{position:relative;display:grid;place-items:center;background:none;border:0;padding:0;margin:0;cursor:pointer;color:#fff;-webkit-tap-highlight-color:transparent;outline:none}
.fil-btn::before{content:'';position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.17);opacity:0;transform:scale(.6);transition:opacity .3s ease,transform .35s ${FIL_OUT};pointer-events:none}
.fil-btn:active::before{opacity:1;transform:scale(1);transition-duration:.08s}
.fil-btn svg{position:relative;transition:transform .25s ${FIL_OUT}}.fil-btn:active svg{transform:scale(.88)}
@media (prefers-reduced-motion: reduce){.fil-btn::before,.fil-btn svg{transition:none}}`;
  document.head.appendChild(st);
}

/* innhold fra prototypen — det appen sender til systemet */
function filItem(kind) {
  const ttl = (s) => (typeof s2title === 'function' ? s2title(s) : s);
  const img = (sc) => (sc && typeof photoURL === 'function' ? photoURL(sc) : null);
  if (kind === 'lyd') {
    const m = (typeof SND_FIND === 'function' && SND_FIND('birds')) || (typeof SND_NATUR !== 'undefined' && SND_NATUR[0]) || { id: 'birds', name: 'Fuglekvitter', name_en: 'Birdsong', kind: 'natur' };
    return { kind, id: m.id, ctx: tr('Spiller til du stopper', 'Plays until you stop'), title: tr(m.name, m.name_en || m.name), sub: m.kind === 'musikk' ? tr('Musikk', 'Music') : tr('Naturlyder', 'Nature sounds'), img: img(m.scene), total: 0 };
  }
  if (kind === 'guidet' && typeof fliItem === 'function') {
    const it = fliItem(null); const after = (window.FLI_TW || {}).phase === 'etter veiledningen'; const total = it.min * 60;
    return { kind, route: 'listenplay', params: fliDemo(it.series ? 'kurs' : 'enkel'), title: ttl(it.title), sub: tr('Med ', 'With ') + it.instr, img: img(it.scene),
      total: after ? 0 : total, start: after ? 0 : Math.round(total * .34), session: fliSess(it), minutes: it.min,
      ctx: after ? tr('Lyttetid · 42 min igjen', 'Listening time · 42 min left') : it.typeName + ' · ' + it.min + ' min' };
  }
  const p = kind === 'video'
    ? { title: 'Mykne skuldrene', series: 'Yoga for nybegynnere', instr: 'Henrik Dahl', role: 'yogainstruktør', scene: 'forest', dur: '10 min', epNum: 5, n: 12, fmt: 'video' }
    : { title: 'Guidet innsovning', instr: 'Sofie Birkeland', role: 'søvnveileder', scene: 'rest', dur: '20 min', cat: 'Søvn' };
  const total = (parseInt(p.dur, 10) || 10) * 60;
  return {
    kind, route: kind === 'video' ? 'video' : 'session', params: p,
    title: ttl(p.title), sub: tr('Med ', 'With ') + p.instr, img: img(p.scene),
    total, start: kind === 'video' ? 198 : 384,
    session: { kind: 'video', id: p.title, name: ttl(p.title), name_en: ttl(p.title), scene: p.scene, icon: 'circle-play', accent: '#8E88DE' },
    minutes: Math.round(total / 60),
    ctx: kind === 'video' ? p.series + tr(' · leksjon ', ' · lesson ') + p.epNum + tr(' av ', ' of ') + p.n : tr('Søvn · ', 'Sleep · ') + p.dur,
  };
}
const filFmt = (s) => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

/* ---- systemets glyfer ---- */
function FilStatus() {
  return (
    <div style={{ position: 'absolute', top: 18, left: 0, right: 0, padding: '0 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600, fontSize: 14, color: '#fff', letterSpacing: '-.01em', pointerEvents: 'none' }}>
      <span>Telenor</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        <svg width="17" height="11" viewBox="0 0 17 11" fill="#fff"><rect x="0" y="7" width="3" height="4" rx=".8" /><rect x="4.6" y="5" width="3" height="6" rx=".8" /><rect x="9.2" y="2.6" width="3" height="8.4" rx=".8" /><rect x="13.8" y="0" width="3" height="11" rx=".8" /></svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="#fff"><path d="M7.5 2.3c2.1 0 4 .8 5.5 2.1l1.2-1.2A9.4 9.4 0 0 0 7.5.6 9.4 9.4 0 0 0 .8 3.2L2 4.4a7.7 7.7 0 0 1 5.5-2.1z" /><path d="M7.5 5.6c1.2 0 2.3.4 3.1 1.2l1.2-1.2A6.2 6.2 0 0 0 7.5 3.9a6.2 6.2 0 0 0-4.3 1.7l1.2 1.2c.8-.8 1.9-1.2 3.1-1.2z" /><path d="M7.5 8.9 9.3 7.1a2.6 2.6 0 0 0-3.6 0z" /></svg>
        <svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3.2" fill="none" stroke="rgba(255,255,255,.4)" /><rect x="2" y="2" width="15" height="8" rx="1.8" fill="#fff" /><path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4z" fill="rgba(255,255,255,.4)" /></svg>
      </span>
    </div>
  );
}
function FilPadlock({ open }) {
  return (
    <svg width="16" height="22" viewBox="0 0 16 22" fill="none" style={{ overflow: 'visible' }} aria-hidden>
      <g style={{ transformBox: 'fill-box', transformOrigin: '0% 100%', transform: open ? 'translateY(-2.6px) rotate(-16deg)' : 'none', transition: FIL_RM ? 'none' : 'transform .6s cubic-bezier(.34,1.4,.5,1)' }}>
        <path d="M3.6 10V6.4a4.4 4.4 0 0 1 8.8 0V10" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" />
      </g>
      <rect x="1" y="9.5" width="14" height="11" rx="2.6" fill="#fff" />
    </svg>
  );
}
function FilSkip({ fwd }) {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden>
      <g transform={fwd ? 'translate(32 0) scale(-1 1)' : undefined}>
        <path d="M16 6.2A10.8 10.8 0 1 1 6.65 11.6" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M17.2 2.5 12.6 6.2l4.6 3.7z" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
      </g>
      <text x="16" y="20.6" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#fff" fontFamily={FIL_FONT}>{FIL_SKIP}</text>
    </svg>
  );
}
function FilPlayPause({ playing, ink = '#fff' }) {
  const g = (on) => ({ position: 'absolute', inset: 0, opacity: on ? 1 : 0, transform: on ? 'scale(1)' : 'scale(.5)', transition: FIL_RM ? 'none' : `opacity .2s ease, transform .35s ${FIL_OUT}` });
  return (
    <span style={{ position: 'relative', width: ink === '#fff' ? 34 : 22, height: ink === '#fff' ? 34 : 22, display: 'block', marginLeft: playing || ink === '#fff' ? 0 : 2 }}>
      <svg viewBox="0 0 24 24" fill={ink} style={g(!playing)} aria-hidden><path d="M6.8 4.3v15.4c0 .95 1.04 1.53 1.85 1.03l12.3-7.7a1.2 1.2 0 0 0 0-2.06L8.65 3.27C7.84 2.77 6.8 3.35 6.8 4.3z" /></svg>
      <svg viewBox="0 0 24 24" fill={ink} style={g(playing)} aria-hidden><rect x="5.6" y="4" width="4.4" height="16" rx="1.3" /><rect x="14" y="4" width="4.4" height="16" rx="1.3" /></svg>
    </span>
  );
}
function FilSkip10({ fwd }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ transform: fwd ? 'scaleX(-1)' : 'none' }}>
      <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" /><path d="M3.5 4v4.4h4.4" />
      <text x="12.3" y="15.2" textAnchor="middle" fontSize="7" fontWeight="700" fill="#ffffff" stroke="none" fontFamily="var(--font-ui)" style={{ transform: fwd ? 'scaleX(-1)' : 'none', transformOrigin: '12.3px 12px' }}>{FIL_SKIP}</text>
    </svg>
  );
}
if (typeof document !== 'undefined' && !document.getElementById('fil-css2')) {
  const st = document.createElement('style'); st.id = 'fil-css2';
  st.textContent = `@keyframes filBreath{0%{transform:scale(.9);animation-timing-function:cubic-bezier(.42,0,.18,1)}43%{transform:scale(1.1);animation-timing-function:cubic-bezier(.42,0,.18,1)}100%{transform:scale(.9)}}
@keyframes filAur{0%,100%{transform:translate3d(0,0,0) rotate(0deg)}50%{transform:translate3d(4%,-3%,0) rotate(8deg)}}
@keyframes filLive{0%,100%{box-shadow:0 0 0 0 #96E8D299}60%{box-shadow:0 0 0 6px #96E8D200}}
@keyframes filEq{0%,100%{transform:scaleY(.25)}30%{transform:scaleY(.9)}55%{transform:scaleY(.45)}80%{transform:scaleY(.75)}}
.fil-orb{animation:filBreath 7s infinite}.fil-aur{animation:filAur 18s ease-in-out infinite}.fil-live{animation:filLive 2.4s ease-out infinite}.fil-eq{animation:filEq 1.8s ease-in-out infinite}
@media (prefers-reduced-motion: reduce){.fil-orb,.fil-aur,.fil-live,.fil-eq{animation:none}}`;
  document.head.appendChild(st);
}
const FilAirPlay = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M6.2 16.2a8 8 0 1 1 11.6 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /><path d="M8.9 13.6a4.3 4.3 0 1 1 6.2 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /><path d="M12 14.3l4.3 5.6H7.7z" fill="currentColor" /></svg>
);
const FilSpk = ({ loud }) => (
  <svg width={loud ? 18 : 14} height="14" viewBox={loud ? '0 0 26 24' : '0 0 18 24'} fill="currentColor" aria-hidden><path d="M3 9h3.2L11 5v14l-4.8-4H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" />{loud && <path d="M14.5 9a4 4 0 0 1 0 6M17.6 6.3a7.8 7.8 0 0 1 0 11.4" stroke="currentColor" strokeWidth="1.9" fill="none" strokeLinecap="round" />}</svg>
);
const FilTorch = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" aria-hidden><path d="M7.5 2.5h9a.8.8 0 0 1 .8.8v2.4L15 9.4v11a1.6 1.6 0 0 1-1.6 1.6h-2.8A1.6 1.6 0 0 1 9 20.4v-11L6.7 5.7V3.3a.8.8 0 0 1 .8-.8z" /><circle cx="12" cy="13.4" r="1.3" fill="rgba(20,22,28,.55)" /></svg>
);
const FilCamera = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden><path d="M8.6 5.5 9.8 3.8h4.4l1.2 1.7H19a2.2 2.2 0 0 1 2.2 2.2v10a2.2 2.2 0 0 1-2.2 2.2H5a2.2 2.2 0 0 1-2.2-2.2v-10A2.2 2.2 0 0 1 5 5.5z" fill="#fff" /><circle cx="12" cy="12.6" r="3.7" fill="rgba(20,22,28,.6)" /><circle cx="12" cy="12.6" r="2.3" fill="#fff" /></svg>
);

/* ============================================================ */
function FiLockScreen({ kind, dismiss, getApp, onPrepare, onCancel, onUnlocked }) {
  const c = React.useMemo(() => filItem(kind), [kind]);
  const bar = c.total > 0;
  const [t, setT] = React.useState(c.start || 0);
  const [playing, setPlaying] = React.useState(true);
  const [done, setDone] = React.useState(false);
  const [scrub, setScrub] = React.useState(false);
  const [vol, setVol] = React.useState(.62);
  const [vDrag, setVDrag] = React.useState(false);
  const [ph, setPh] = React.useState(0);   /* 0 slukker · 1 våkner · 2 Face ID */
  const [blk, setBlk] = React.useState(0); /* svart skjerm: 0 av · 1 på · 2 fjernet */
  const [now, setNow] = React.useState(() => new Date());
  const st = React.useRef({}); st.current = { kind, t, playing, done, item: c };
  const rootRef = React.useRef(null), mover = React.useRef(null), trackRef = React.useRef(null), volRef = React.useRef(null);
  const drag = React.useRef(null), prepared = React.useRef(false), leaving = React.useRef(false), snapT = React.useRef(0), lastP = React.useRef(0);

  /* låses midt i avspillingen: skjermen slukkes, så våkner låseskjermen */
  React.useEffect(() => {
    const r = requestAnimationFrame(() => setBlk(1));
    const a = setTimeout(() => setPh(1), FIL_RM ? 260 : 560);
    const b = setTimeout(() => setBlk(2), FIL_RM ? 700 : 1350);
    const f = setTimeout(() => setPh(2), FIL_RM ? 900 : 1900);
    const ck = setInterval(() => setNow(new Date()), 5000);
    return () => { cancelAnimationFrame(r); [a, b, f, snapT.current].forEach(clearTimeout); clearInterval(ck); };
  }, []);
  /* avspillingen går i sanntid, står stille i pause */
  React.useEffect(() => {
    if (!bar || !playing || scrub || done) return;
    let prev = performance.now();
    const id = setInterval(() => { const n = performance.now(); const dt = (n - prev) / 1000; prev = n; setT(x => Math.min(c.total, x + dt)); }, 250);
    return () => clearInterval(id);
  }, [bar, playing, scrub, done]);
  React.useEffect(() => { if (bar && !done && t >= c.total) { setPlaying(false); setDone(true); setScrub(false); } }, [t]);

  /* appen bak: zoomer fram når låseskjermen dras bort */
  const appEl = () => (getApp && getApp()) || null;
  const setApp = (p, trn) => {
    const el = appEl(); if (!el) return; lastP.current = p;
    el.style.transition = trn || 'none'; el.style.transformOrigin = '50% 50%'; el.style.borderRadius = '34px'; el.style.overflow = 'hidden';
    el.style.transform = FIL_RM ? 'none' : `scale(${(.9 + .1 * p).toFixed(4)})`; el.style.opacity = (.35 + .65 * p).toFixed(3);
  };
  const clearApp = () => { const el = appEl(); if (!el) return; ['transition', 'transform', 'opacity', 'borderRadius', 'overflow', 'transformOrigin'].forEach(k => { el.style[k] = ''; }); };
  const H = () => (rootRef.current ? rootRef.current.offsetHeight : 776);
  const moveSheet = (y, trn) => { const el = mover.current; if (!el) return; el.style.transition = trn || 'none'; el.style.transform = `translate3d(0, ${y}px, 0)`; };

  const finish = (open) => {
    if (leaving.current) return; leaving.current = true; clearTimeout(snapT.current); setBlk(2);
    if (open && !prepared.current) { prepared.current = true; onPrepare && onPrepare(st.current); }
    requestAnimationFrame(() => {
      if (open) setApp(lastP.current);
      requestAnimationFrame(() => {
        moveSheet(-H() - 24, `transform .52s ${FIL_OUT}`);
        if (open) setApp(1, `transform .58s ${FIL_OUT}, opacity .42s ease`);
        setTimeout(() => { clearApp(); onUnlocked && onUnlocked({ dismissed: !open }); }, 600);
      });
    });
  };
  const snap = () => {
    moveSheet(0, 'transform .55s cubic-bezier(.34,1.25,.5,1)');
    if (!prepared.current) return;
    setApp(0, `transform .45s ${FIL_OUT}, opacity .35s ease`);
    snapT.current = setTimeout(() => { if (leaving.current) return; clearApp(); prepared.current = false; lastP.current = 0; onCancel && onCancel(); }, 480);
  };
  React.useEffect(() => { if (dismiss) finish(false); }, [dismiss]);

  /* sveip opp fra bunnen */
  const down = (e) => {
    if (leaving.current || ph < 1) return;
    clearTimeout(snapT.current); setBlk(2);
    drag.current = { y0: e.clientY, ly: e.clientY, lt: performance.now(), v: 0, dy: 0 };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}
  };
  const move = (e) => {
    const d = drag.current; if (!d) return;
    const n = performance.now(); d.v = (e.clientY - d.ly) / Math.max(1, n - d.lt); d.ly = e.clientY; d.lt = n;
    let dy = e.clientY - d.y0; if (dy > 0) dy *= .2; d.dy = dy;
    if (dy < -6 && !prepared.current) { prepared.current = true; onPrepare && onPrepare(st.current); }
    moveSheet(dy);
    if (prepared.current) setApp(Math.min(1, Math.max(0, -dy / (H() * .7))));
  };
  const up = () => {
    const d = drag.current; drag.current = null; if (!d) return;
    if (d.dy < -H() * .2 || (d.v < -.5 && d.dy < -24)) finish(true); else snap();
  };

  /* fremdriftslinje og volum */
  const fracAt = (ref, x) => { const r = ref.current.getBoundingClientRect(); return Math.min(1, Math.max(0, (x - r.left) / r.width)); };
  const sDown = (e) => { setScrub(true); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {} setT(fracAt(trackRef, e.clientX) * c.total); };
  const sMove = (e) => { if (scrub) setT(fracAt(trackRef, e.clientX) * c.total); };
  const vDown = (e) => { setVDrag(true); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {} setVol(fracAt(volRef, e.clientX)); };
  const vMove = (e) => { if (vDrag) setVol(fracAt(volRef, e.clientX)); };
  const skip = (d) => setT(x => Math.min(c.total, Math.max(0, x + d)));

  const frac = bar ? Math.min(1, t / c.total) : 0;
  const wake = ph >= 1;
  const date = now.toLocaleDateString(tr('nb-NO', 'en-GB'), { weekday: 'long', day: 'numeric', month: 'long' });
  const clock = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  const endD = new Date(now.getTime() + Math.max(0, c.total - t) * 1000);
  const endAt = String(endD.getHours()).padStart(2, '0') + ':' + String(endD.getMinutes()).padStart(2, '0');
  const lineCut = { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };
  const glass = { backdropFilter: 'blur(36px) saturate(180%)', WebkitBackdropFilter: 'blur(36px) saturate(180%)' };

  return (
    <div ref={rootRef} data-screen-label="Låst skjerm" data-fi-keep="" style={{ position: 'absolute', inset: 0, zIndex: 45, overflow: 'hidden', borderRadius: 'inherit', fontFamily: FIL_FONT, WebkitFontSmoothing: 'antialiased', userSelect: 'none' }}>
      <div aria-hidden style={{ position: 'absolute', inset: 0, background: '#000', opacity: blk === 1 ? 1 : 0, transition: blk === 1 ? 'opacity .3s ease' : 'none', pointerEvents: 'none' }} />
      <div ref={mover} style={{ position: 'absolute', inset: 0, willChange: 'transform' }}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', opacity: wake ? 1 : 0, transition: 'opacity .7s cubic-bezier(.42,0,.18,1)', color: '#fff' }}>
          {/* brukerens egen bakgrunn — nøytral og rolig */}
          <div aria-hidden style={{ position: 'absolute', inset: -20, transform: wake || FIL_RM ? 'scale(1)' : 'scale(1.07)', transition: 'transform 1.2s cubic-bezier(.22,1,.36,1)',
            background: 'radial-gradient(90% 55% at 22% 6%, #6a7690 0%, rgba(106,118,144,0) 70%), radial-gradient(85% 50% at 88% 94%, #776d7c 0%, rgba(119,109,124,0) 72%), linear-gradient(180deg, #3a4354 0%, #2c3240 48%, #23262e 100%)' }} />
          <FilStatus />
          <div style={{ position: 'absolute', top: 50, left: 0, right: 0, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}><FilPadlock open={ph >= 2} /></div>
          <div style={{ position: 'absolute', top: 80, left: 0, right: 0, textAlign: 'center', pointerEvents: 'none', transform: wake || FIL_RM ? 'none' : 'translateY(8px)', transition: 'transform 1s cubic-bezier(.22,1,.36,1)' }}>
            <div style={{ fontSize: 18, fontWeight: 600, color: 'rgba(255,255,255,.86)', letterSpacing: '.005em' }}>{date}</div>
            <div style={{ fontSize: 86, fontWeight: 600, lineHeight: 1, letterSpacing: '-.025em', marginTop: 2, color: 'rgba(255,255,255,.95)' }}>{clock}</div>
          </div>

          {/* «Spilles nå» som VIBE-aktivitet på låst skjerm */}
          <div role="group" aria-label={tr('Spilles nå', 'Now playing')} data-fi-keep="" style={{ position: 'absolute', left: 10, right: 10, bottom: 112, zIndex: 2, borderRadius: 28, overflow: 'hidden',
            background: '#1a1838a8', backdropFilter: 'blur(30px) saturate(160%)', WebkitBackdropFilter: 'blur(30px) saturate(160%)',
            boxShadow: '0 26px 60px -26px #0a081ecc, inset 0 1px 0 #ffffff1c',
            opacity: done ? 0 : (wake ? 1 : 0), filter: done ? 'blur(6px)' : 'none',
            transform: done ? 'scale(.97)' : (wake || FIL_RM ? 'none' : 'translateY(16px)'),
            transition: done ? 'opacity .9s cubic-bezier(.42,0,.18,1), filter .9s ease, transform .9s ease' : 'opacity .8s ease .12s, transform 1.1s cubic-bezier(.34,1.3,.5,1) .12s', pointerEvents: done ? 'none' : 'auto', fontFamily: 'var(--font-ui)' }}>
            {/* nordlyset puster i kortet */}
            <div aria-hidden data-fi-keep="" className="fil-aur" style={{ position: 'absolute', inset: '-30%', pointerEvents: 'none', animationPlayState: playing ? 'running' : 'paused',
              background: 'radial-gradient(38% 34% at 22% 26%, #96E8D24d, #96E8D200 70%), radial-gradient(40% 36% at 82% 78%, #C0B0F552, #C0B0F500 70%), radial-gradient(30% 28% at 70% 18%, #E6B7E033, #E6B7E000 70%)' }} />
            <div style={{ position: 'relative', padding: '15px 18px 14px' }}>
              {/* app · type · status */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span data-fi-keep="" style={{ width: 28, height: 28, borderRadius: 8, background: 'radial-gradient(120% 120% at 30% 20%, #2a2556 0%, #14122e 100%)', display: 'grid', placeItems: 'center', flex: '0 0 auto', boxShadow: '0 0 12px #C0B0F54d, inset 0 1px 0 #ffffff1f' }}>
                  <img src={window.VIBE_MARK} alt="" style={{ width: 24, height: 24, objectFit: 'contain', filter: 'brightness(1.25) saturate(1.3)' }} /></span>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.18em', color: '#ffffff' }}>VIBE</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#ffffff80', whiteSpace: 'nowrap' }}>{c.kind === 'lyd' ? tr('Lydlandskap', 'Soundscape') : c.kind === 'video' ? tr('Kursleksjon', 'Course lesson') : tr('Guidet økt', 'Guided session')}</span>
                <span style={{ flex: 1 }} />
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700, letterSpacing: '.14em', whiteSpace: 'nowrap', color: playing ? '#96E8D2' : '#C0B0F5', transition: 'color .5s ease' }}>
                  <span data-fi-keep="" className={playing ? 'fil-live' : ''} style={{ width: 7, height: 7, borderRadius: '50%', background: playing ? '#96E8D2' : '#C0B0F5', transition: 'background .5s ease' }} />
                  {playing ? tr('SPILLER', 'PLAYING') : tr('PAUSE', 'PAUSED')}
                </span>
              </div>

              {/* tittel · gjenstående */}
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, marginTop: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ ...lineCut, fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1.12, color: '#ffffff', letterSpacing: '-.01em' }}>{c.title}</div>
                  <div style={{ ...lineCut, fontSize: 14, color: '#ffffffa6', marginTop: 4 }}>{c.sub}</div>
                </div>
                {bar
                  ? <div style={{ textAlign: 'right', flex: '0 0 auto' }}>
                      <div data-fi-keep="" style={{ fontFamily: 'var(--font-display)', fontSize: 26, lineHeight: 1, fontVariantNumeric: 'tabular-nums', background: 'linear-gradient(90deg,#96E8D2,#B6D4F4 55%,#C0B0F5)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{filFmt(c.total - t)}</div>
                      <div style={{ fontSize: 12, color: '#ffffff99', marginTop: 5, whiteSpace: 'nowrap' }}>{playing ? tr('ferdig ', 'ends ') + endAt : tr('satt på pause', 'paused')}</div>
                    </div>
                  : <div aria-hidden style={{ display: 'flex', alignItems: 'center', gap: 4, height: 34, flex: '0 0 auto', paddingBottom: 4 }}>
                      {[0, 1, 2, 3, 4].map(i => <span key={i} data-fi-keep="" className="fil-eq" style={{ width: 4, height: 30, borderRadius: 3, transformOrigin: '50% 100%', animationDelay: (i * -.37) + 's', animationDuration: (1.6 + (i % 3) * .35) + 's', animationPlayState: playing ? 'running' : 'paused', transform: playing ? undefined : 'scaleY(.18)', transition: 'transform .6s ease',
                        background: ['#96E8D2', '#B6D4F4', '#C0B0F5', '#E6B7E0', '#F6B17A'][i] }} />)}
                    </div>}
              </div>

              {/* fremdrift: orben puster på linjen og kan dras */}
              {bar && <div style={{ marginTop: 16 }}>
                <div ref={trackRef} onPointerDown={sDown} onPointerMove={sMove} onPointerUp={() => setScrub(false)} onPointerCancel={() => setScrub(false)}
                  style={{ position: 'relative', height: 30, cursor: 'pointer', touchAction: 'none' }}>
                  <div data-fi-keep="" style={{ position: 'absolute', left: 0, right: 0, top: 13, height: 4, borderRadius: 99, background: '#ffffff1f' }} />
                  <div data-fi-keep="" style={{ position: 'absolute', left: 0, top: 13, height: 4, borderRadius: 99, width: (frac * 100) + '%', background: 'linear-gradient(90deg,#96E8D2,#B6D4F4,#C0B0F5,#E6B7E0)', boxShadow: '0 0 12px #C0B0F566', transition: scrub ? 'none' : 'width .25s linear' }} />
                  <div style={{ position: 'absolute', top: 15, left: (frac * 100) + '%', width: 0, height: 0, transition: scrub ? 'none' : 'left .25s linear' }}>
                    <span data-fi-keep="" className="fil-orb" style={{ position: 'absolute', left: -15, top: -15, width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center',
                      background: 'radial-gradient(120% 120% at 30% 20%, #2a2556 0%, #14122e 100%)', boxShadow: '0 0 0 4px #C0B0F52e, 0 0 20px #C0B0F599, 0 6px 14px -6px #0a081e, inset 0 1px 0 #ffffff26',
                      animationPlayState: playing && !scrub ? 'running' : 'paused', transform: scrub ? 'scale(1.18)' : undefined }}>
                      <img src={window.VIBE_MARK} alt="" style={{ width: 23, height: 23, objectFit: 'contain', filter: 'brightness(1.25) saturate(1.3)' }} /></span>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: '#ffffff80', marginTop: 2 }}>
                  <span>{filFmt(t)}</span><span>{filFmt(c.total)}</span>
                </div>
              </div>}

              {/* kontroller */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, marginTop: bar ? 8 : 16 }}>
                {bar && <button className="fil-btn" onClick={() => skip(-FIL_SKIP)} aria-label={tr('Hopp tilbake', 'Skip back')} data-fi-keep="" style={{ width: 42, height: 42, borderRadius: '50%', background: '#ffffff14' }}><FilSkip10 /></button>}
                <button className="fil-btn" onClick={() => setPlaying(p => !p)} aria-label={playing ? tr('Pause', 'Pause') : tr('Spill av', 'Play')} data-fi-keep=""
                  style={{ width: 54, height: 54, borderRadius: '50%', background: 'linear-gradient(135deg,#96E8D2 0%,#B6D4F4 35%,#C0B0F5 65%,#E6B7E0 100%)', boxShadow: '0 12px 26px -12px #8E6FD0, inset 0 1px 0 #ffffff99' }}><FilPlayPause playing={playing} ink="#2B2A6A" /></button>
                {bar && <button className="fil-btn" onClick={() => skip(FIL_SKIP)} aria-label={tr('Hopp fram', 'Skip forward')} data-fi-keep="" style={{ width: 42, height: 42, borderRadius: '50%', background: '#ffffff14' }}><FilSkip10 fwd /></button>}
              </div>

              {/* kontekst · åpne */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}>
                <span style={{ ...lineCut, flex: 1, minWidth: 0, fontSize: 13, color: '#ffffff8c' }}>{c.ctx}</span>
                <button onClick={() => finish(true)} style={{ display: 'inline-flex', alignItems: 'center', gap: 3, background: 'none', border: 0, padding: '4px 0', cursor: 'pointer', color: '#ffffff', fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap' }}>
                  {tr('Åpne', 'Open')}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m9 6 6 6-6 6" /></svg></button>
              </div>
            </div>
          </div>

          {/* lommelykt · kamera · sveip opp */}
          <div onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 112, zIndex: 3, touchAction: 'none', cursor: wake ? 'grab' : 'default' }} />
          {[['left', <FilTorch />, tr('Lommelykt', 'Flashlight')], ['right', <FilCamera />, tr('Kamera', 'Camera')]].map(([side, ico, lbl]) => (
            <button key={side} className="fil-btn" aria-label={lbl} style={{ position: 'absolute', bottom: 42, [side]: 42, width: 50, height: 50, borderRadius: '50%', zIndex: 4, background: 'rgba(16,18,24,.34)', backdropFilter: 'blur(20px) saturate(160%)', WebkitBackdropFilter: 'blur(20px) saturate(160%)' }}>{ico}</button>
          ))}
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 30, textAlign: 'center', fontSize: 15, fontWeight: 500, color: '#fff', zIndex: 3, pointerEvents: 'none',
            opacity: ph >= 2 ? .92 : 0, transform: ph >= 2 || FIL_RM ? 'none' : 'translateY(4px)', transition: `opacity .5s ease, transform .7s ${FIL_OUT}` }}>{tr('Sveip opp for å åpne', 'Swipe up to open')}</div>
          <div aria-hidden style={{ position: 'absolute', bottom: 8, left: '50%', width: 128, height: 5, marginLeft: -64, borderRadius: 3, background: 'rgba(255,255,255,.92)', zIndex: 3, pointerEvents: 'none' }} />
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FiLockScreen });
