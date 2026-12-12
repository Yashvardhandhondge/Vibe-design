/* VIBE Final — SPLASH + LANDING.
   Splash: et rent perlehvitt rom. 3D-merket (indigo/grønn) monteres med lenkene som virvler ut, får en myk skygge, og ordmerket samles under. Ingenting annet.
   Merket er ekte 3D (final-mark3d.jsx): løkkene virvler ut mens det svinger inn mot deg. Mørket åpner seg, og merket svever i himmelen, følger fingeren og snurrer ved trykk.
   Inn i appen krymper det inn i glassorben — nøyaktig der den bor på hjemmen. FsMark (2D) er reserve uten WebGL.
   Landing: Vipps · Apple | Google · Se deg rundt. Inn i appen: innholdet synker, hjemmen kryssfades inn under orben. */
(() => {
  if (typeof document === 'undefined' || document.getElementById('fs-kf')) return;
  const st = document.createElement('style'); st.id = 'fs-kf';
  st.textContent =
    '@property --fsr{syntax:"<length>";inherits:false;initial-value:0px}' +
    '@keyframes fsIgnite{0%{opacity:0;transform:scale(.1)}35%{opacity:1;transform:scale(1.25)}100%{opacity:0;transform:scale(.5)}}' +
    '@keyframes fsPetal{0%{opacity:0;transform:translate(var(--lx),var(--ly)) rotate(-140deg) scale(.1)}35%{opacity:1}100%{opacity:1;transform:none}}' +
    '@keyframes fsDraw{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}' +
    '@keyframes fsCore{0%{opacity:0;transform:scale(.2)}60%{opacity:1;transform:scale(1.15)}100%{opacity:1;transform:scale(1)}}' +
    '@keyframes fsGlow{0%{opacity:0}45%{opacity:1}100%{opacity:.6}}' +
    '@keyframes fsWave{0%{opacity:0;transform:scale(.3)}10%{opacity:.9}100%{opacity:0;transform:scale(3.6)}}' +
    '@keyframes fsFlash{0%{opacity:0;transform:scale(.4)}25%{opacity:1}100%{opacity:0;transform:scale(1.6)}}' +
    '@keyframes fsBloom{0%{opacity:0;transform:scale(.6)}100%{opacity:1;transform:scale(1)}}' +
    '@keyframes fsDrift{0%,100%{transform:translate(0,0)}50%{transform:translate(14px,-10px)}}' +
    '@keyframes fsMote{0%{opacity:0;transform:translateY(0)}20%,80%{opacity:var(--o)}100%{opacity:0;transform:translateY(-70px)}}' +
    '@keyframes fsLetter{0%{opacity:0;filter:blur(8px);transform:translateX(var(--dx))}100%{opacity:1;filter:blur(0);transform:none}}' +
    '@keyframes fsRise{0%{opacity:0;transform:translateY(24px);filter:blur(6px)}100%{opacity:1;transform:none;filter:blur(0)}}' +
    '@keyframes fsUp{0%{opacity:0;transform:translateY(28px)}100%{opacity:1;transform:none}}' +
    '@keyframes fsSink{to{opacity:0;transform:translateY(16px)}}' +
    '@keyframes fsLine{0%{opacity:0;transform:translateY(12px)}70%{transform:translateY(-1px)}100%{opacity:1;transform:none}}' +
    '@keyframes fsSheen{0%{transform:translateX(-140%) skewX(-18deg)}100%{transform:translateX(320%) skewX(-18deg)}}' +
    '@keyframes fsFade{from{opacity:0}to{opacity:1}}' +
    '@keyframes fsDock{0%{opacity:0;transform:translateY(64px) scale(.96)}100%{opacity:1;transform:none}}' +
    '@keyframes fsDockOut{to{opacity:0;transform:translateY(48px) scale(.97)}}';
  document.head.appendChild(st);
})();

/* merket etter den offisielle tegningen (assets/vibe-logo.png, målt): fire lange løkker som når forbi midten og danner den myke firkanten rundt kjernen */
const FS_O = 17.9, FS_RX = 31.35, FS_RY = 14.08, FS_SW = 3;
const FS_PETALS = [[50 - FS_O, 50 - FS_O, 45], [50 + FS_O, 50 - FS_O, -45], [50 - FS_O, 50 + FS_O, -45], [50 + FS_O, 50 + FS_O, 45]];
/* offisiell indigo/grønn (målt fra logoen) og en lys variant for mørket */
const FS_INDIGO = [[0, '#5CBACD'], [.36, '#3A84B6'], [.6, '#2B64A8'], [1, '#2B379B']];
const FS_LIGHT = [[0, '#9AF0E0'], [.45, '#8CC2F4'], [1, '#B4B2F7']];
const FS_AUR = ['#96E8D2', '#B6D4F4', '#C0B0F5', '#E6B7E0'];
const FS_MOTES = Array.from({ length: 16 }, (_, i) => ({ x: (i * 37 + 11) % 100, y: 28 + (i * 53) % 64, s: 1.6 + (i % 3) * .7, d: (i * .53) % 5, dur: 6 + (i % 4) * 1.4, o: .35 + (i % 3) * .2, c: FS_AUR[i % 4] }));

/* glow: nordlysglød i mørket · halo: myk hvit løft mot himmelen · official: 1 = indigo/grønn, 0 = lys variant */
function FsMark({ glow = 1, halo = 0, official = 0, reduce }) {
  const ease = 'cubic-bezier(.16,1,.3,1)';
  const dash = (d) => ({ strokeDasharray: 100, strokeDashoffset: 0, animation: reduce ? 'none' : `fsDraw 1.5s cubic-bezier(.45,0,.2,1) ${d + .05}s both` });
  /* én gradient over hele merket: hver løkke får den inverse av sin egen plassering, så fargen ligger fast i merket */
  const grad = (id, stops, i) => { const p = i == null ? null : FS_PETALS[i];
    return <linearGradient key={id} id={id} gradientUnits="userSpaceOnUse" x1="8" y1="8" x2="92" y2="92" gradientTransform={p ? `rotate(${-p[2]}) translate(${-p[0]} ${-p[1]})` : undefined}>
      {stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>; };
  const petal = (i, inner) => { const [x, y, r] = FS_PETALS[i]; const d = .35 + i * .1; const a = -r * Math.PI / 180, vx = 50 - x, vy = 50 - y;
    const lx = vx * Math.cos(a) - vy * Math.sin(a), ly = vx * Math.sin(a) + vy * Math.cos(a);
    return <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><g style={{ '--lx': lx + 'px', '--ly': ly + 'px', animation: reduce ? 'none' : `fsPetal 1.6s ${ease} ${d}s both` }}>{inner(d, i)}</g></g>; };
  const core = { transformOrigin: '50px 50px', animation: reduce ? 'none' : 'fsCore 1.1s cubic-bezier(.34,1.3,.5,1) 1s both' };
  const layer = (stroke, sw, extra) => <React.Fragment>
    {FS_PETALS.map((_, i) => petal(i, (d) => <ellipse cx="0" cy="0" rx={FS_RX} ry={FS_RY} fill="none" stroke={stroke(i)} strokeWidth={sw} pathLength="100" style={dash(d)} />))}</React.Fragment>;
  const fade = (o, dl = 0) => ({ opacity: o, transition: `opacity 1.1s ease ${dl}s` });
  return (
    <svg viewBox="0 0 100 100" width="150" height="150" aria-hidden style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        {[0, 1, 2, 3, null].map(i => grad('fsI' + (i == null ? 'c' : i), FS_INDIGO, i))}
        {[0, 1, 2, 3, null].map(i => grad('fsL' + (i == null ? 'c' : i), FS_LIGHT, i))}
        <filter id="fsBlur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.6" /></filter>
        <filter id="fsHalo" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.8" /></filter>
      </defs>
      <g filter="url(#fsHalo)" style={fade(halo * .75, .3)}>{layer(() => '#fff', 6.5)}</g>
      <g style={fade(glow)}>
        <g filter="url(#fsBlur)" style={{ animation: reduce ? 'none' : 'fsGlow 2.6s ease-out .9s both' }}>{layer((i) => `url(#fsL${i == null ? 'c' : i})`, 6.5)}</g>
      </g>
      <g style={fade(1 - official, .2)}>{layer((i) => `url(#fsL${i == null ? 'c' : i})`, FS_SW)}</g>
      <g style={fade(official, .2)}>{layer((i) => `url(#fsI${i == null ? 'c' : i})`, FS_SW)}</g>
    </svg>
  );
}

function FiSplash({ mode = 'day', weather = 'Klar', timeSlot = 'Auto', weekday = 'Auto', onDone, onStage }) {
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const night = mode === 'night';
  const E = 'cubic-bezier(.42,0,.18,1)', OUT = 'cubic-bezier(.22,1,.36,1)', ARR = 'cubic-bezier(.34,1.18,.42,1)', LIFT = 'cubic-bezier(.65,0,.25,1)', SPRING = 'cubic-bezier(.3,1.32,.5,1)';
  const an = (a) => reduce ? 'fsFade .5s ease both' : a;
  const rootRef = React.useRef(null);
  const [H, setH] = React.useState(776);
  React.useLayoutEffect(() => { const h = rootRef.current && rootRef.current.clientHeight; if (h) setH(h); }, []);
  const [stage, setStage] = React.useState(reduce ? 'land' : 'splash');     // splash · land · auth · leave · out
  const [via, setVia] = React.useState(null);
  const [gl3d, setGl3d] = React.useState(typeof FiMark3D !== 'undefined');
  const timers = React.useRef([]);
  const later = (fn, ms) => { timers.current.push(setTimeout(fn, ms)); };
  React.useEffect(() => { if (!reduce) later(() => setStage(s => s === 'splash' ? 'land' : s), 3400); return () => timers.current.forEach(clearTimeout); }, []);
  const landed = stage !== 'splash';
  /* statuslinjen bytter til hvit når disen har passert toppen */
  React.useEffect(() => { if (!onStage) return; if (stage === 'land' && !reduce) { const t = setTimeout(() => onStage(stage), 1500); return () => clearTimeout(t); } onStage(stage); }, [stage]);
  const leaving = stage === 'leave' || stage === 'out';
  const pos = !landed ? 'splash' : leaving ? 'dome' : 'hero';      // merket: midt i mørket → svevende i himmelen → inn i orben
  const haptic = (ms) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
  const tiltRef = React.useRef({ x: 0, y: 0 }), api = React.useRef(null);

  /* samme orb-farge og himmel som hjemmen, så overleveringen ikke synes */
  const slot = typeof nhSlot === 'function' ? nhSlot(timeSlot, weekday) : { id: 'middag', mode: 'ro' };
  const needs = typeof FI_NEEDS !== 'undefined' ? FI_NEEDS : ['fokus', 'ro', 'energi'];
  const m = (typeof NH_SESSION !== 'undefined' && NH_SESSION.mode) || (needs.includes(slot.mode) ? slot.mode : 'ro');
  const c = (typeof LN_NEEDS !== 'undefined' && LN_NEEDS[m] && LN_NEEDS[m].c) || '#8E88DE';
  const skyShadow = night ? '0 1px 3px rgba(0,0,0,.45), 0 2px 14px rgba(0,0,0,.35)' : '0 1px 2px rgba(16,44,88,.28), 0 2px 12px rgba(16,44,88,.18)';

  /* geometri: 3D-merket er et 280 px lerret der selve merket fyller ~84 % */
  const S = 280, cy = H * .42, HERO = Math.round(H * .355);
  const markY = pos === 'splash' ? cy : pos === 'hero' ? HERO : 88;
  const markK = pos === 'splash' ? .72 : pos === 'hero' ? .8 : .13;
  const wordY = pos === 'splash' ? cy + 138 : pos === 'hero' ? HERO + 114 : 137;
  const wordK = pos === 'splash' ? 1.9 : pos === 'hero' ? 1.5 : 1;

  const out = (p) => { setStage('out'); onDone && onDone(p); };
  const login = (k) => { if (stage !== 'land') return; haptic(8); setVia(k); setStage('auth'); api.current && api.current.spin(); later(() => setStage('leave'), 1150); later(() => out({ name: 'Malin', via: k }), 1150 + 1800); };
  const guest = () => { if (stage !== 'land') return; haptic(6); setVia(null); setStage('leave'); later(() => out(null), 1150); };
  const onMove = (e) => { const r = rootRef.current && rootRef.current.getBoundingClientRect(); if (!r || !r.width) return; tiltRef.current = { x: Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)), y: Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)) }; };

  const sink = { animation: `fsSink .7s ${E} both`, pointerEvents: 'none' };
  /* knappene i appens eget språk: piller, frostet glass med lyskant øverst og myk innerskygge nederst, brede skygger i egen farge, ikoner i små dome-pucker */
  const btnBase = { position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, width: '100%', height: 54, borderRadius: 'var(--r-pill)', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15, whiteSpace: 'nowrap', transition: `opacity .5s ${E}` };
  const glassBtn = night
    ? { border: '1px solid rgba(255,255,255,.2)', background: 'rgba(255,255,255,.12)', color: '#F4F2FA', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
        boxShadow: '0 18px 30px -20px rgba(0,0,0,.6), inset 0 1.5px 0 rgba(255,255,255,.22), inset 0 -2px 4px rgba(0,0,0,.18)' }
    : { border: '1px solid rgba(255,255,255,.9)', background: 'rgba(255,255,255,.74)', color: 'var(--ink)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
        boxShadow: '0 18px 30px -20px rgba(70,90,160,.6), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 #fff, inset 0 -2px 4px rgba(120,150,200,.16)' };
  const puck = (bg, sh) => ({ width: 28, height: 28, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: bg, boxShadow: sh });
  /* Vipps-ordmerket (brukerens fil, hvitt på transparent) — grunnlinjen ligger 75 % ned i bildet, så det står på linje med teksten */
  const vippsMark = <img src="assets/vipps-wordmark-white.png" alt="Vipps" style={{ height: 19, width: 'auto', verticalAlign: -4.75, marginLeft: 6, display: 'inline-block' }} />;
  const BTN = {
    vipps: { name: 'Vipps', label: <React.Fragment>{tr('Fortsett med', 'Continue with')}{vippsMark}</React.Fragment>, busyLabel: <React.Fragment>{tr('Åpner', 'Opening')}{vippsMark}<span style={{ marginLeft: 4 }}>…</span></React.Fragment>, icon: null, sheen: 'rgba(255,255,255,.4)',
      st: { border: 'none', background: 'linear-gradient(180deg, #FF7B47 0%, #FF6532 52%, #F5561F 100%)', color: '#fff',
        boxShadow: '0 18px 34px -16px rgba(255,91,36,.75), 0 4px 10px -4px rgba(200,60,10,.3), inset 0 1.5px 0 rgba(255,255,255,.45), inset 0 -3px 8px rgba(160,40,0,.22)' } },
    apple: { name: 'Apple', label: 'Apple', sheen: night ? 'rgba(255,255,255,.2)' : 'rgba(142,111,208,.14)', st: glassBtn,
      icon: <span style={puck('radial-gradient(120% 120% at 32% 24%, #4A4F63 0%, #1A1D2A 55%, #0B0D16 100%)', '0 6px 12px -6px rgba(10,14,30,.7), inset 0 1px 0 rgba(255,255,255,.25)')}><span style={{ transform: 'scale(.78) translateY(-1px)', display: 'grid' }}><LoLogo kind="apple" /></span></span> },
    google: { name: 'Google', label: 'Google', sheen: night ? 'rgba(255,255,255,.2)' : 'rgba(142,111,208,.14)', st: glassBtn,
      icon: <span style={puck('radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F6F7FB 55%, #E4E8F2 100%)', '0 6px 12px -6px rgba(40,60,120,.45), inset 0 1.5px 0 #fff, inset 0 -2px 4px rgba(120,140,190,.18)')}><span style={{ transform: 'scale(.78)', display: 'grid' }}><LoLogo kind="google" /></span></span> },
  };
  const btn = (k, i) => { const b = BTN[k]; const busy = stage === 'auth' && via === k; return (
    <div key={k} style={{ minWidth: 0, animation: an(`fsUp .9s ${SPRING} ${1.2 + i * .08}s both`) }}>
      <button onClick={() => login(k)} className="vibe-press" style={{ ...btnBase, ...b.st, opacity: stage === 'auth' && !busy ? .3 : 1 }}>
        {b.icon}<span style={{ position: 'relative', whiteSpace: 'nowrap' }}>{busy ? (b.busyLabel || tr(`Åpner ${b.name} …`, `Opening ${b.name} …`)) : b.label}</span>
        {!reduce && busy && <span aria-hidden style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 'inherit', pointerEvents: 'none' }}>
          <span key={busy ? 'a' : 'l'} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '38%', background: `linear-gradient(90deg, transparent, ${b.sheen}, transparent)`, animation: `fsSheen 1.1s ${E} infinite` }} /></span>}
      </button>
    </div>); };

  return (
    <div ref={rootRef} onClick={stage === 'splash' ? () => setStage('land') : undefined} onPointerMove={onMove} onPointerLeave={() => { tiltRef.current = { x: 0, y: 0 }; }}
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)', opacity: stage === 'out' ? 0 : 1, transition: `opacity .9s ${E}`, pointerEvents: stage === 'out' ? 'none' : 'auto' }}>
      {/* dagens himmel — dyp mens merket svever, glir opp til hjemmens horisont på vei inn */}
      <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 0, transformOrigin: '50% 100%',
        transform: landed || reduce ? 'translateY(0) scale(1)' : 'translateY(12%) scale(1.1)',
        filter: landed || reduce ? (slot.night ? 'brightness(.84) saturate(.9)' : 'brightness(1) saturate(1)') : 'brightness(1.32) saturate(.25)',
        transition: `transform 2.8s cubic-bezier(.22,1,.36,1) .15s, filter 2.6s cubic-bezier(.4,0,.2,1) .35s` }}>
        {typeof FiSky !== 'undefined' && <FiSky mode={mode} fadeTop={pos === 'dome' ? 190 : 330} weather={weather} slotId={slot.id} />}
      </div>

      {/* lyset — et rent perlehvitt rom. Ved landing løfter det seg som morgendis: en myk, lysende kant (svakt nordlysfarget)
         stiger fra bunnen og over toppen, mens himmelen under reiser seg og fremkalles fra blek til full farge. Kun transform — jevnt. */}
      <div aria-hidden style={{ position: 'absolute', left: 0, right: 0, top: 0, height: H + 340, zIndex: 2, pointerEvents: 'none',
        transform: landed ? `translateY(${-(H + 340)}px)` : 'translateY(0)', transition: reduce ? 'none' : `transform 2.3s cubic-bezier(.6,0,.2,1)`, opacity: reduce && landed ? 0 : 1, willChange: 'transform' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: H, background: 'radial-gradient(120% 80% at 50% 42%, #FFFFFF 0%, #F7F8FC 58%, #EDF1F8 100%)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: H - 1, height: 341, background: 'linear-gradient(to bottom, #EDF1F8 0%, rgba(240,246,250,.92) 18%, rgba(214,240,236,.62) 42%, rgba(208,204,250,.3) 66%, rgba(255,255,255,0) 100%)' }} />
        {!reduce && <span style={{ position: 'absolute', left: '50%', top: cy, width: 380, height: 380, margin: '-190px 0 0 -190px', borderRadius: '50%',
          background: 'radial-gradient(closest-side, rgba(150,232,210,.22), rgba(182,212,244,.16) 45%, rgba(192,176,245,.08) 70%, transparent)', animation: `fsBloom 2.6s ${OUT} .5s both` }} />}
        <span style={{ position: 'absolute', left: '50%', top: cy + 80, width: 140, height: 20, marginLeft: -70, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(22,40,110,.2), transparent)', filter: 'blur(4px)', animation: an(`fsFade 1.4s ease 1.2s both`), opacity: landed ? 0 : 1, transition: 'opacity .5s ease' }} />
      </div>

      {/* myk kontaktskygge under det svevende merket */}
      <span aria-hidden style={{ position: 'absolute', left: '50%', top: HERO + 104, width: 150, height: 26, marginLeft: -75, borderRadius: '50%', zIndex: 2, pointerEvents: 'none',
        background: night ? 'radial-gradient(closest-side, rgba(0,0,0,.35), transparent)' : 'radial-gradient(closest-side, rgba(22,40,110,.26), transparent)', filter: 'blur(4px)',
        opacity: pos === 'hero' ? 1 : 0, transform: pos === 'hero' ? 'scale(1)' : 'scale(.6)', transition: `opacity .9s ${E} ${pos === 'hero' ? .9 : 0}s, transform 1.2s ${OUT} .9s` }} />

      {/* 3D-MERKET */}
      <div onClick={pos === 'hero' ? () => api.current && api.current.spin() : undefined}
        style={{ position: 'absolute', left: '50%', top: 0, width: S, height: S, marginLeft: -S / 2, zIndex: 3, transformOrigin: '50% 50%',
          transform: `translateY(${markY - S / 2}px) scale(${markK})`, opacity: pos === 'dome' ? 0 : 1,
          transition: `transform ${pos === 'dome' ? 1.1 : 1.9}s ${LIFT} ${pos === 'hero' ? .3 : 0}s, opacity .5s ${E} ${pos === 'dome' ? .55 : 0}s`, willChange: 'transform',
          cursor: pos === 'hero' ? 'pointer' : 'default', pointerEvents: pos === 'hero' ? 'auto' : 'none' }}>
        {gl3d ? <FiMark3D size={S} glow={pos === 'splash' ? 0 : night ? .5 : .3} light={night && pos !== 'splash' ? 1 : 0} night={night} tiltRef={tiltRef} apiRef={api} reduce={reduce} onFail={() => setGl3d(false)} />
          : <div style={{ width: S, height: S, display: 'grid', placeItems: 'center' }}><div style={{ transform: 'scale(1.7)' }}>
              <FsMark glow={0} halo={!night && pos === 'hero' ? 1 : 0} official={!night || pos === 'splash' ? 1 : 0} reduce={reduce} /></div></div>}
      </div>

      {/* orben — der merket lander når du går inn i appen (samme som hjemmen) */}
      <div aria-hidden style={{ position: 'absolute', left: '50%', top: 58, width: 60, height: 60, marginLeft: -30, zIndex: 3, pointerEvents: 'none', display: 'grid', placeItems: 'center' }}>
        <span style={{ position: 'absolute', width: 96, height: 96, borderRadius: '50%', background: `radial-gradient(circle, ${c}66, transparent 68%)`, opacity: pos === 'dome' ? 1 : 0, transition: `opacity 1s ${E} .5s` }} />
        <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden',
          background: `radial-gradient(120% 120% at 30% 22%, rgba(255,255,255,.75) 0%, rgba(255,255,255,.18) 42%, transparent 62%), radial-gradient(90% 90% at 70% 85%, ${c}88, transparent 70%), rgba(255,255,255,.16)`,
          backdropFilter: 'blur(14px) saturate(1.5)', WebkitBackdropFilter: 'blur(14px) saturate(1.5)',
          boxShadow: `0 16px 30px -12px ${c}cc, 0 4px 10px rgba(16,44,88,.18), inset 0 1.5px 0 rgba(255,255,255,.85), inset 0 -6px 12px ${c}55, inset 0 0 0 1px rgba(255,255,255,.4)`,
          opacity: pos === 'dome' ? 1 : 0, transform: pos === 'dome' ? 'scale(1)' : 'scale(.4)', transition: `opacity .7s ${E} .45s, transform 1s ${ARR} .4s` }}>
          <span style={{ position: 'absolute', left: 12, top: 7, width: 24, height: 11, borderRadius: '50%', background: 'rgba(255,255,255,.7)', filter: 'blur(3px)', transform: 'rotate(-18deg)' }} />
        </span>
        <span style={{ position: 'relative', display: 'grid', placeItems: 'center', opacity: pos === 'dome' ? 1 : 0, transition: `opacity .6s ${E} .6s` }}>
          {typeof NhOrbMark !== 'undefined' && <NhOrbMark size={32} night={night} />}</span>
      </div>

      {/* ordmerket — samme plass og stil som på hjemmen når det lander */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 58, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, zIndex: 3, pointerEvents: 'none' }}>
        <span style={{ display: 'block', width: 60, height: 60 }} />
        <span style={{ display: 'block', fontFamily: 'var(--font-mark)', letterSpacing: '.42em', paddingLeft: '.42em', textTransform: 'uppercase', fontSize: 15, color: landed ? '#fff' : '#1B2652', whiteSpace: 'nowrap',
          textShadow: landed ? skyShadow : '0 0 0 rgba(0,0,0,0)',
          transform: `translateY(${wordY - 137}px) scale(${wordK})`, transition: `transform ${pos === 'dome' ? 1.1 : 1.9}s ${LIFT} ${pos === 'hero' ? .36 : .05}s, text-shadow 1.2s ease .9s, color 1.4s ease .7s` }}>
          {'VIBE'.split('').map((ch, i) => <span key={i} style={{ display: 'inline-block', '--dx': ((i - 1.5) * 16) + 'px', animation: reduce ? 'none' : `fsLetter 1.1s ${OUT} ${1.7 + i * .08}s both` }}>{ch}</span>)}
        </span>
      </div>

      {/* LANDING */}
      {landed && <div style={{ position: 'absolute', left: 0, right: 0, top: HERO + 146, zIndex: 3, textAlign: 'center', pointerEvents: 'none', ...(leaving ? sink : {}) }}>
        <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 18, color: night ? 'rgba(255,255,255,.9)' : 'rgba(27,38,82,.8)', textShadow: night ? skyShadow : '0 1px 12px rgba(255,255,255,.45)', whiteSpace: 'nowrap', animation: an(`fsRise 1.2s ${OUT} 1s both`) }}>{tr('møtt der du er.', 'met where you are.')}</div>
      </div>}
      {/* innloggingsdokken — frostet glass som stiger opp fra bunnen, hjørner konsentriske med skjermen */}
      {landed && <div style={{ position: 'absolute', left: 12, right: 12, bottom: 12, zIndex: 4, padding: '16px 16px 6px', borderRadius: 34, display: 'flex', flexDirection: 'column', gap: 10,
        background: night ? 'rgba(18,20,40,.42)' : 'linear-gradient(to bottom, rgba(255,255,255,.42), rgba(255,255,255,.28))', backdropFilter: 'blur(28px) saturate(1.6)', WebkitBackdropFilter: 'blur(28px) saturate(1.6)',
        boxShadow: night ? 'inset 0 1px 0 rgba(255,255,255,.12), 0 30px 60px -30px rgba(0,0,0,.6)' : 'inset 0 1.5px 0 rgba(255,255,255,.9), inset 0 0 0 1px rgba(255,255,255,.35), 0 30px 60px -34px rgba(20,40,90,.35)',
        animation: leaving ? `fsDockOut .7s ${E} both` : an(`fsDock 1.1s ${SPRING} .95s both`), pointerEvents: leaving ? 'none' : 'auto' }}>
        {btn('vipps', 0)}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 10 }}>{btn('apple', 1)}{btn('google', 2)}</div>
        <div style={{ alignSelf: 'center', animation: an(`fsUp .9s ${SPRING} 1.46s both`) }}>
          <button onClick={guest} className="vibe-press" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, height: 48, padding: '0 8px 0 16px', border: 'none', background: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
            fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14.5, color: 'var(--ink)', opacity: stage === 'auth' ? .3 : 1, transition: `opacity .5s ${E}` }}>
            {tr('Se deg rundt', 'Look around')}
            <span style={puck(night ? 'rgba(255,255,255,.14)' : 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, #8E6FD0 8%, #fff) 52%, color-mix(in srgb, #8E6FD0 24%, #fff) 100%)',
              night ? 'inset 0 1px 0 rgba(255,255,255,.2)' : '0 8px 16px -8px color-mix(in srgb, #8E6FD0 75%, transparent), 0 2px 5px rgba(20,28,48,.1), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, #8E6FD0 18%, transparent)')}>
              <Icon name="arrow-right" size={14} color={night ? '#fff' : '#8E6FD0'} /></span></button>
        </div>
      </div>}

      {/* Veiviseren — én linje der hjemmen hilser */}
      {leaving && via && <div style={{ position: 'absolute', left: 22, right: 22, top: 207, zIndex: 4, textAlign: 'center', fontFamily: 'var(--font-display)', fontSize: 27, lineHeight: 1.12, whiteSpace: 'nowrap',
        color: night ? '#fff' : '#1B2652', textShadow: night ? skyShadow : '0 1px 14px rgba(255,255,255,.35)', animation: an(`fsLine 1s ${ARR} .35s both`) }}>{tr('Velkommen inn, Malin.', 'Welcome in, Malin.')}</div>}
    </div>
  );
}

Object.assign(window, { FiSplash, FsMark });
