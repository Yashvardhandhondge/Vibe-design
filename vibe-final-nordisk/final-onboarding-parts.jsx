/* VIBE Final — onboarding-byggesteiner.
   FoMark3D: VIBE-merket bygget av fire løkker som flyr inn i 3D og samles i en glassorb.
   FoMotes: lyspartikler i dybden. FoAurora: sakte nordlysbånd bak orben.
   FoLine: Veiviserens linje, ord for ord. FoChip: valgkort som vipper inn i 3D.
   Ingen backdrop-filter under 3D-transformer (hakker) — glasset tegnes med gradienter. */
(function () {
  if (typeof document === 'undefined' || document.getElementById('fo-kf')) return;
  const st = document.createElement('style'); st.id = 'fo-kf';
  st.textContent =
    '@keyframes foLoopIn{0%{opacity:0;transform:translate3d(var(--x),var(--y),-520px) rotateX(var(--rx)) rotateY(var(--ry)) scale(.5)}35%{opacity:1}100%{opacity:1;transform:none}}' +
    '@keyframes foLoopFloat{0%,100%{transform:translateZ(0)}50%{transform:translateZ(var(--z))}}' +
    '@keyframes foCoreIn{0%{opacity:0;transform:scale(.2)}100%{opacity:1;transform:none}}' +
    '@keyframes foOrbIn{0%{opacity:0;transform:scale(.55)}60%{opacity:1;transform:scale(1.04)}100%{opacity:1;transform:none}}' +
    '@keyframes foSway{0%,100%{transform:rotateY(-14deg) rotateX(8deg)}50%{transform:rotateY(14deg) rotateX(-6deg)}}' +
    '@keyframes foGlint{0%{transform:translateX(-140%) rotate(24deg);opacity:0}30%{opacity:.9}100%{transform:translateX(160%) rotate(24deg);opacity:0}}' +
    '@keyframes foMote{0%{transform:translate3d(0,0,var(--z));opacity:0}15%{opacity:var(--o)}85%{opacity:var(--o)}100%{transform:translate3d(var(--dx),-240px,var(--z));opacity:0}}' +
    '@keyframes foAurora{0%,100%{transform:translate(-50%,-50%) rotate(-8deg) scale(1)}50%{transform:translate(-50%,-50%) rotate(10deg) scale(1.12)}}' +
    '@keyframes foWord{0%{opacity:0;transform:translate3d(0,10px,0)}100%{opacity:1;transform:none}}' +
    '@keyframes foGlow{0%,100%{opacity:.8;transform:scale(.94)}50%{opacity:1;transform:scale(1.06)}}' +
    '@keyframes foChipIn{0%{opacity:0;transform:perspective(700px) translate3d(0,34px,-90px) rotateX(-58deg)}100%{opacity:1;transform:none}}' +
    '@keyframes foChipOut{0%{opacity:1;transform:none}100%{opacity:0;transform:perspective(700px) translate3d(0,-10px,-120px) rotateX(24deg)}}' +
    '@keyframes foChipPick{0%{transform:scale(1)}35%{transform:scale(.94,1.06)}70%{transform:scale(1.04,.97)}100%{transform:scale(1)}}' +
    '@keyframes foFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}' +
    '@keyframes foThread{0%{transform:translateY(-100%);opacity:0}30%{opacity:1}100%{transform:translateY(100%);opacity:0}}' +
    '@keyframes foBurst{0%{opacity:.9;transform:translate(-50%,-50%) scale(.2)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.6)}}' +
    '@keyframes foRise{0%{opacity:0;transform:translateY(18px)}100%{opacity:1;transform:none}}' +
    '@keyframes foFade{0%{opacity:0}100%{opacity:1}}' +
    '@keyframes foCardIn{0%{opacity:0;transform:translate3d(0,-190px,-260px) rotateY(0deg) scale(.3)}100%{opacity:1}}' +
    '@keyframes foRing{0%{opacity:.7;transform:translate(-50%,-50%) scale(.8)}100%{opacity:0;transform:translate(-50%,-50%) scale(2.1)}}' +
    '@keyframes foShimmer{0%{background-position:-160% 0}100%{background-position:260% 0}}' +
    '@keyframes foSweep{0%{transform:translate3d(-120%,0,0) skewX(-12deg)}45%,100%{transform:translate3d(260%,0,0) skewX(-12deg)}}' +
    '@media (prefers-reduced-motion: reduce){.fo-anim,.fo-anim *{animation:none !important;transition:none !important}}';
  document.head.appendChild(st);
})();

const FO_EASE = 'cubic-bezier(.16,1,.3,1)';
const FO_BREATH = 'cubic-bezier(.42,0,.18,1)';
/* løkkenes plass i merket (samme geometri som NhOrbMark) + hvor de kommer fra i rommet */
const FO_LOOPS = [
  { cx: 33, cy: 33, rot: 45,  x: '-170px', y: '-210px', rx: '70deg',  ry: '-80deg', z: '14px' },
  { cx: 67, cy: 33, rot: -45, x: '180px',  y: '-190px', rx: '-60deg', ry: '90deg',  z: '-12px' },
  { cx: 33, cy: 67, rot: -45, x: '-190px', y: '200px',  rx: '-75deg', ry: '70deg',  z: '-16px' },
  { cx: 67, cy: 67, rot: 45,  x: '170px',  y: '220px',  rx: '65deg',  ry: '-70deg', z: '12px' },
];

/* VIBE-merket i 3D, tegnet som vektor på canvas i full oppløsning (skarpt i alle størrelser).
   Fire løkker flyr inn fra rommet, samles, kjernen tennes, og merket svaier rolig. size = orbens diameter. */
const foEaseOut = (t) => 1 - Math.pow(1 - t, 4);
function FoMark3D({ size = 150, tint = '#8E6FD0', assembled = true, delay = 0, sway = true, pulseKey }) {
  const ref = React.useRef(null);
  const PAD = 150, W = size + PAD * 2;
  React.useEffect(() => {
    const c = ref.current; if (!c) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const k = Math.min(3, (window.devicePixelRatio || 1) * 1.35);
    c.width = Math.round(W * k); c.height = Math.round(W * k);
    const ctx = c.getContext('2d');
    const unit = size * .56 / 100, P = 900, C = W / 2;
    const N = 72, pts = new Float32Array((N + 1) * 3);
    const start = performance.now();
    let raf = 0;
    const draw = (now) => {
      const T = reduce ? 99 : (now - start) / 1000;
      ctx.setTransform(k, 0, 0, k, 0, 0); ctx.clearRect(0, 0, W, W);
      const st = Math.max(0, T - (delay + 2.8));
      const sw = sway && !reduce ? Math.min(1, st / 2) : 0, ph = 2 * Math.PI * st / 11;
      const gy = (-14 * Math.cos(ph)) * sw * Math.PI / 180, gx = (1 + 7 * Math.cos(ph)) * sw * Math.PI / 180;
      const cgy = Math.cos(gy), sgy = Math.sin(gy), cgx = Math.cos(gx), sgx = Math.sin(gx);
      const loops = FO_LOOPS.map((L, i) => {
        const lt = assembled ? Math.max(0, Math.min(1, (T - (delay + .15 + i * .14)) / 2.4)) : 1, e = foEaseOut(lt), r = 1 - e;
        const alpha = assembled ? Math.min(1, lt / .35) : 1;
        const ox = parseFloat(L.x) * r, oy = parseFloat(L.y) * r, oz = -520 * r, sc = .5 + .5 * e;
        const rx = parseFloat(L.rx) * r * Math.PI / 180, ry = parseFloat(L.ry) * r * Math.PI / 180;
        const ft = T - (delay + 2.6 + i * .4), fz = ft > 0 && !reduce ? parseFloat(L.z) * (1 - Math.cos(2 * Math.PI * ft / 7)) / 2 : 0;
        const crx = Math.cos(rx), srx = Math.sin(rx), cry = Math.cos(ry), sry = Math.sin(ry);
        const rot = L.rot * Math.PI / 180, cr = Math.cos(rot), sr = Math.sin(rot);
        let zs = 0;
        const out = new Float32Array((N + 1) * 3);
        for (let j = 0; j <= N; j++) {
          const a = j / N * 2 * Math.PI, ex = 27 * Math.cos(a), ey = 12.5 * Math.sin(a);
          let x = ((L.cx - 50) + ex * cr - ey * sr) * unit * sc, y = ((L.cy - 50) + ex * sr + ey * cr) * unit * sc, z = 0;
          let y1 = y * crx - z * srx, z1 = y * srx + z * crx; y = y1; z = z1;
          let x1 = x * cry + z * sry; z1 = -x * sry + z * cry; x = x1; z = z1;
          x += ox; y += oy; z += oz + fz;
          y1 = y * cgx - z * sgx; z1 = y * sgx + z * cgx; y = y1; z = z1;
          x1 = x * cgy + z * sgy; z1 = -x * sgy + z * cgy; x = x1; z = z1;
          out[j * 3] = x; out[j * 3 + 1] = y; out[j * 3 + 2] = z; zs += z;
        }
        return { out, alpha, z: zs / (N + 1) };
      }).sort((p, q) => p.z - q.z);
      const g = ctx.createLinearGradient(C - 28 * unit * 1.8, C - 50 * unit, C + 28 * unit * 1.8, C + 50 * unit);
      g.addColorStop(0, '#3FB6B0'); g.addColorStop(.45, '#2E6FB8'); g.addColorStop(1, '#1E3F96');
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      for (const L of loops) {
        if (L.alpha <= 0) continue;
        const d = P / (P - L.z);
        ctx.beginPath();
        for (let j = 0; j <= N; j++) { const q = P / (P - L.out[j * 3 + 2]); const X = C + L.out[j * 3] * q, Y = C + L.out[j * 3 + 1] * q; j ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
        ctx.closePath();
        ctx.globalAlpha = L.alpha * .7; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 5.6 * unit * d; ctx.stroke();
        ctx.globalAlpha = L.alpha; ctx.strokeStyle = g; ctx.lineWidth = 3.4 * unit * d;
        ctx.shadowColor = 'rgba(46,111,184,.35)'; ctx.shadowBlur = 4 * d; ctx.stroke(); ctx.shadowBlur = 0;
      }
      const ct = 0;
      if (ct > 0) {
        const e = foEaseOut(ct); ctx.globalAlpha = ct;
        ctx.beginPath(); ctx.arc(C, C, 6 * unit * (.2 + .8 * e), 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 5.6 * unit; ctx.stroke();
        ctx.strokeStyle = '#2E6FB8'; ctx.lineWidth = 3.4 * unit; ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [size, assembled, delay, sway]);
  return (
    <div className="fo-anim" style={{ position: 'relative', width: size, height: size }}>
      {/* glassorben — gradienter, ingen backdrop-filter */}
      <div key={pulseKey} style={{ position: 'absolute', inset: 0, borderRadius: '50%',
        background: `radial-gradient(120% 120% at 30% 22%, rgba(255,255,255,.95) 0%, rgba(255,255,255,.42) 36%, transparent 60%), radial-gradient(90% 90% at 70% 86%, ${tint}99, transparent 70%), radial-gradient(circle at 50% 50%, rgba(240,245,253,.62), rgba(204,218,242,.34))`,
        boxShadow: `0 30px 60px -20px ${tint}cc, 0 10px 24px rgba(16,44,88,.2), inset 0 2px 0 rgba(255,255,255,.95), inset 0 -10px 22px ${tint}55, inset 0 0 0 1px rgba(255,255,255,.5)`,
        transition: 'background 1.4s ease, box-shadow 1.4s ease', animation: assembled ? `foOrbIn 1.6s ${FO_EASE} ${delay + 1.7}s both` : 'none', overflow: 'hidden' }}>
        <span aria-hidden style={{ position: 'absolute', left: '16%', top: '9%', width: '40%', height: '19%', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,255,255,.85), rgba(255,255,255,0))', transform: 'rotate(-18deg)' }} />
        <span aria-hidden style={{ position: 'absolute', top: '-20%', bottom: '-20%', width: '30%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.7), transparent)', animation: `foGlint 5.5s ease-in-out ${delay + 3.2}s infinite` }} />
      </div>
      <canvas ref={ref} aria-hidden style={{ position: 'absolute', left: -PAD, top: -PAD, width: W, height: W, pointerEvents: 'none' }} />
    </div>
  );
}

/* lyspartikler i dybden — nære er store og myke, fjerne små og skarpe */
function FoMotes({ n = 26 }) {
  const motes = React.useMemo(() => Array.from({ length: n }, (_, i) => {
    const z = -300 + Math.random() * 380;
    return { left: Math.random() * 100, top: 40 + Math.random() * 70, s: 2 + Math.random() * 5, z, o: .35 + Math.random() * .5,
      dx: (Math.random() * 60 - 30) + 'px', d: 12 + Math.random() * 14, del: -Math.random() * 20, blur: z > 0 ? 1.5 : 0 };
  }), [n]);
  return (
    <div aria-hidden className="fo-anim" style={{ position: 'absolute', inset: 0, perspective: 600, overflow: 'hidden', pointerEvents: 'none' }}>
      {motes.map((m, i) => <span key={i} style={{ position: 'absolute', left: m.left + '%', top: m.top + '%', width: m.s, height: m.s, borderRadius: '50%',
        background: 'radial-gradient(circle, #fff, rgba(192,176,245,.6) 60%, transparent)', filter: m.blur ? `blur(${m.blur}px)` : 'none',
        '--z': m.z + 'px', '--dx': m.dx, '--o': m.o, animation: `foMote ${m.d}s linear ${m.del}s infinite` }} />)}
    </div>
  );
}

/* myk lysglød bak orben — ingen blur-filter, bare gradient (glatt på mobil) */
function FoAurora({ top = '34%', tint }) {
  return (
    <div aria-hidden className="fo-anim" style={{ position: 'absolute', left: '50%', top, width: 480, height: 480, marginLeft: -240, marginTop: -240, pointerEvents: 'none',
      transition: `top 1.4s ${FO_EASE}` }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', animation: 'foGlow 10s ease-in-out infinite',
        background: `radial-gradient(closest-side, ${tint || '#C0B0F5'}66, rgba(192,176,245,.32) 42%, rgba(150,232,210,.14) 64%, transparent)`, transition: 'background 1.4s ease' }} />
    </div>
  );
}

/* Veiviserens linje: ord for ord, myk fokus */
function FoLine({ text, size = 22, delay = 0, color = '#fff', shadow, italic, style }) {
  const words = String(text || '').split(' ');
  return (
    <div className="fo-anim" style={{ fontFamily: 'var(--font-display)', fontStyle: italic ? 'normal' : 'normal', fontWeight: 400, fontSize: (size >= 25 ? 30 : size >= 18 ? 20 : size >= 14 ? 16 : 13), lineHeight: (size >= 25 ? '38px' : size >= 18 ? '28px' : size >= 14 ? '24px' : '20px'), color, textAlign: 'center', textWrap: 'balance', textShadow: shadow || '0 1px 2px rgba(10,20,50,.55), 0 2px 22px rgba(10,20,50,.5)', ...style }}>
      {words.map((w, i) => <span key={text + i} style={{ display: 'inline-block', whiteSpace: 'pre', animation: `foWord .7s ${FO_EASE} ${delay + i * .06}s both` }}>{w + (i < words.length - 1 ? ' ' : '')}</span>)}
    </div>
  );
}

/* valgkort: vipper inn i 3D, svever rolig, klemmes mykt ved valg og sender en lysring.
   variant 'card' = 2×2-kort med puck, tittel og undertekst · 'tile' = høy flis med tidsring */
function FoChip({ icon, label, sub, c = '#8E6FD0', on, out, i = 0, onClick, variant = 'card', arc = .5 }) {
  const tile = variant === 'tile';
  return (
    <button onClick={onClick} className="fo-anim" style={{ position: 'relative', border: 'none', cursor: 'pointer', padding: 0, background: 'none', textAlign: 'left', WebkitTapHighlightColor: 'transparent',
      animation: out ? (on ? `foChipPick .6s ${FO_EASE} both` : `foChipOut .5s ${FO_BREATH} ${i * .04}s both`) : `foChipIn .9s ${FO_EASE} ${.3 + i * .09}s both` }}>
      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 24, padding: tile ? '16px 10px 14px' : '14px 14px 13px', minHeight: tile ? 150 : 112,
        display: 'flex', flexDirection: 'column', alignItems: tile ? 'center' : 'flex-start', justifyContent: 'space-between', gap: 10,
        background: `radial-gradient(110% 90% at 100% 110%, ${c}${on ? '55' : '2e'}, transparent 62%), linear-gradient(180deg, rgba(255,255,255,.96), rgba(244,246,252,.86))`,
        boxShadow: `0 26px 40px -20px ${c}${on ? 'ff' : 'aa'}, 0 10px 18px -10px rgba(10,20,50,.4), inset 0 1.5px 0 #fff, inset 0 -3px 8px ${c}1c, inset 0 0 0 ${on ? 2 : 1}px ${on ? c : 'rgba(255,255,255,.95)'}`,
        transition: 'box-shadow .45s ease, background .45s ease', animation: out ? 'none' : `foFloat 6.5s ease-in-out ${1.4 + i * .8}s infinite` }}>
        <span aria-hidden style={{ position: 'absolute', left: 12, right: 12, top: 0, height: '38%', borderRadius: '0 0 50% 50%', background: 'linear-gradient(180deg, rgba(255,255,255,.9), transparent)', pointerEvents: 'none' }} />
        {on && <span aria-hidden style={{ position: 'absolute', left: tile ? '50%' : 36, top: tile ? 56 : 34, width: 120, height: 120, borderRadius: '50%', border: `2px solid ${c}`, animation: `foBurst .9s ${FO_EASE} both`, pointerEvents: 'none' }} />}
        {!tile && <span style={{ position: 'absolute', top: 12, right: 12, width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center',
          background: on ? c : 'transparent', border: on ? 'none' : '1.5px solid rgba(20,35,63,.18)', transform: on ? 'scale(1)' : 'scale(.9)', transition: `all .4s ${FO_EASE}` }}>
          {on && <Icon name="check" size={13} color="#fff" />}</span>}
        {tile ? (
          <span style={{ position: 'relative', width: 64, height: 64, display: 'grid', placeItems: 'center' }}>
            <svg width="64" height="64" viewBox="0 0 64 64" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
              <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(20,35,63,.08)" strokeWidth="4" />
              <circle cx="32" cy="32" r="28" fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" strokeDasharray={2 * Math.PI * 28} strokeDashoffset={2 * Math.PI * 28 * (1 - arc)}
                style={{ transition: `stroke-dashoffset 1.4s ${FO_EASE} ${.5 + i * .12}s`, filter: `drop-shadow(0 0 4px ${c}88)` }} />
            </svg>
            {window.FPuck ? <FPuck icon={icon} c={c} size={44} iconSize={19} /> : null}
          </span>
        ) : (window.FPuck ? <span style={{ position: 'relative' }}><FPuck icon={icon} c={c} size={44} iconSize={19} /></span> : null)}
        <span style={{ position: 'relative', display: 'block', textAlign: tile ? 'center' : 'left' }}>
          <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: tile ? 16 : 16, lineHeight: '24px', fontWeight: 500, color: '#14233F', whiteSpace: 'nowrap' }}>{label}</span>
          {sub && <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: '#4A5873', marginTop: 2, whiteSpace: 'nowrap' }}>{sub}</span>}
        </span>
      </div>
    </button>
  );
}

Object.assign(window, { FoMark3D, FoMotes, FoAurora, FoLine, FoChip, FO_EASE, FO_BREATH });
