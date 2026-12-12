/* VIBE Launch — sesongfokus: deler. Øyet (fem nøkkelrammer), årshjulet, sesongscenen,
   skriverommet og seremonien. Kun Vibe Launch. */
(function () {
  if (typeof document === 'undefined' || document.getElementById('ls-kf')) return;
  const st = document.createElement('style'); st.id = 'ls-kf';
  st.textContent =
    '@keyframes lsLand{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}' +
    '@keyframes lsFade{from{opacity:0}to{opacity:1}}' +
    '@keyframes lsDissolve{to{opacity:0;filter:blur(6px);transform:scale(.97)}}' +
    '@keyframes lsBreathe{0%,100%{transform:scale(1)}40%{transform:scale(1.04)}}' +
    '@keyframes lsGlow{0%,100%{opacity:.55}40%{opacity:1}}' +
    '@keyframes lsPulse{0%{opacity:0;transform:translate(var(--x0),var(--y0)) scale(.6)}12%{opacity:1}88%{opacity:1}100%{opacity:0;transform:translate(var(--x1),var(--y1)) scale(1.4)}}' +
    '@keyframes lsWave{0%{transform:translateX(-110%) skewX(-8deg);opacity:0}20%{opacity:1}100%{transform:translateX(110%) skewX(-8deg);opacity:0}}' +
    '@keyframes lsSink{0%{transform:translate(0,0) scale(1)}100%{transform:translate(var(--tx),var(--ty)) scale(.22)}}' +
    '@keyframes lsRing{0%{transform:scale(.8);opacity:.9}100%{transform:scale(1.9);opacity:0}}' +
    '@keyframes lsFlow{0%{background-position:0 0}100%{background-position:0 200%}}' +
    '@keyframes lsTip{0%,100%{transform:translate(-50%,-50%) scale(1);opacity:.85}45%{transform:translate(-50%,-50%) scale(1.35);opacity:1}}' +
    '@keyframes lsLeafDrift{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(var(--dx),var(--dy)) rotate(var(--rot))}}' +
    '@keyframes lsBlink{0%,92%,100%{transform:scaleY(1)}95.5%{transform:scaleY(.06)}}' +
    '@keyframes lsGaze{0%,100%{transform:translate(0,0)}22%{transform:translate(2.2px,-.6px)}48%{transform:translate(-1.8px,.5px)}74%{transform:translate(.8px,1px)}}' +
    '@keyframes lsOrbit{to{transform:rotate(360deg)}}' +
    '@keyframes lsHalo{0%,100%{opacity:.55;transform:scale(1)}40%{opacity:1;transform:scale(1.06)}}' +
    '@media (prefers-reduced-motion: reduce){.ls-rm{animation:none !important}}';
  document.head.appendChild(st);
})();
const LS_EASE = 'cubic-bezier(.42,0,.18,1)';
const LS_REDUCE = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const LS_V = '#8E6FD0';
const LS_AUT = ['#E28C6E', '#F6B17A', '#C56A45'];

/* ---- ØYET — fem nøkkelrammer (0 lukket → 4 helt åpent), styres av gjøring.
   Levende: langsomt blunk, blikket driver, lyset går i bane rundt linsen. ---- */
function LsEye({ level = 0, size = 150, glow = true, ghost = false, still = false, style }) {
  const reduce = LS_REDUCE();
  const [t, setT] = React.useState(level / 4);
  const raf = React.useRef(null);
  const uid = React.useRef('e' + Math.random().toString(36).slice(2, 7)).current;
  React.useEffect(() => {
    const target = level / 4;
    if (reduce) { setT(target); return; }
    const from = t, start = performance.now(), dur = 1200;
    cancelAnimationFrame(raf.current);
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      setT(from + (target - from) * e);
      if (p < 1) raf.current = requestAnimationFrame(step);
      else { try { navigator.vibrate && navigator.vibrate(8); } catch (e) {} }
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [level]);
  const cx = 50, cy = 50, hw = 36;
  const open = 2 + t * 21;                                  // lokkets halvhøyde
  const lid = `M${cx - hw} ${cy} C${cx - hw * .55} ${cy - open * 1.75} ${cx + hw * .55} ${cy - open * 1.75} ${cx + hw} ${cy} C${cx + hw * .55} ${cy + open * 1.75} ${cx - hw * .55} ${cy + open * 1.75} ${cx - hw} ${cy}Z`;
  const irisR = 7 + t * 9.5, pupR = 2.4 + t * 3.4;
  const anim = reduce || still;
  const g = (id) => `url(#${uid}${id})`;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={style} aria-hidden>
      <defs>
        <linearGradient id={uid + 'aur'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#96E8D2" /><stop offset=".35" stopColor="#B6D4F4" /><stop offset=".7" stopColor="#C0B0F5" /><stop offset="1" stopColor="#E6B7E0" /></linearGradient>
        <linearGradient id={uid + 'lid'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E9E2FA" /></linearGradient>
        <radialGradient id={uid + 'iris'} cx="50%" cy="42%" r="60%"><stop offset="0" stopColor="#DCD2FF" /><stop offset=".38" stopColor="#A08BE6" /><stop offset=".78" stopColor={LS_V} /><stop offset="1" stopColor="#4D3D94" /></radialGradient>
        <radialGradient id={uid + 'halo'}><stop offset="0" stopColor="#C0B0F5" stopOpacity={.5 * t + .05} /><stop offset=".6" stopColor="#E6B7E0" stopOpacity={.22 * t} /><stop offset="1" stopColor="#E6B7E0" stopOpacity="0" /></radialGradient>
        <clipPath id={uid + 'clip'}><path d={lid} /></clipPath>
        <filter id={uid + 'soft'} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6" /></filter>
      </defs>
      {glow && <circle cx={cx} cy={cy} r={48} fill={g('halo')} style={{ transformOrigin: '50% 50%', animation: anim ? 'none' : 'lsHalo 10s ease-in-out infinite' }} />}
      {/* linsering med aurora-lys som går i bane */}
      <circle cx={cx} cy={cy} r={43} fill="none" stroke={ghost ? 'rgba(255,255,255,.25)' : g('aur')} strokeWidth="1.1" opacity={ghost ? 1 : .45 + t * .4} />
      {!ghost && <g style={{ transformOrigin: '50% 50%', animation: anim ? 'none' : 'lsOrbit 14s linear infinite' }}>
        <circle cx={cx} cy={cy - 43} r={2.2} fill="#fff" opacity={.5 + t * .5} filter={`url(#${uid}soft)`} />
        <circle cx={cx} cy={cy - 43} r={1.1} fill="#fff" opacity={.9} />
        <path d={`M${cx - 18} ${cy - 39.8} A43 43 0 0 1 ${cx} ${cy - 43}`} fill="none" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" opacity={.35 + t * .3} />
      </g>}
      {/* øyet — blunker langsomt; blikket driver */}
      <g style={{ transformOrigin: '50% 50%', animation: anim || t < .2 ? 'none' : 'lsBlink 7.5s ease-in-out infinite' }}>
        <path d={lid} fill={ghost ? 'rgba(255,255,255,.14)' : g('lid')} opacity={ghost ? 1 : .96} />
        <g clipPath={`url(#${uid}clip)`}>
          <g style={{ transformOrigin: '50% 50%', animation: anim ? 'none' : 'lsGaze 11s ease-in-out infinite' }}>
            <circle cx={cx} cy={cy} r={irisR + 1.2} fill={ghost ? 'rgba(255,255,255,.2)' : '#5E4CA8'} opacity=".35" />
            <circle cx={cx} cy={cy} r={irisR} fill={ghost ? 'rgba(255,255,255,.3)' : g('iris')} />
            {!ghost && [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return <line key={i} x1={cx + Math.cos(a) * pupR * 1.3} y1={cy + Math.sin(a) * pupR * 1.3} x2={cx + Math.cos(a) * irisR * .92} y2={cy + Math.sin(a) * irisR * .92} stroke="#fff" strokeWidth=".5" opacity=".22" />; })}
            <circle cx={cx} cy={cy} r={pupR} fill={ghost ? 'rgba(255,255,255,.5)' : '#1A1533'} />
            <ellipse cx={cx - irisR * .36} cy={cy - irisR * .42} rx={irisR * .24} ry={irisR * .16} fill="#fff" opacity=".9" transform={`rotate(-25 ${cx - irisR * .36} ${cy - irisR * .42})`} />
            <circle cx={cx + irisR * .3} cy={cy + irisR * .38} r={irisR * .08} fill="#fff" opacity=".55" />
          </g>
          {/* lokkets skygge inn på øyet */}
          <path d={lid} fill="none" stroke="rgba(94,76,168,.28)" strokeWidth="3" filter={`url(#${uid}soft)`} />
        </g>
        <path d={lid} fill="none" stroke={ghost ? 'rgba(255,255,255,.5)' : g('aur')} strokeWidth="1.3" strokeLinejoin="round" opacity={ghost ? .8 : .9} />
      </g>
    </svg>
  );
}

/* ---- skisse-symboler for de andre periodene ---- */
function LsSketch({ kind, size = 18, color = '#fff', op = .8 }) {
  const s = { stroke: color, strokeWidth: 1.5, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round', opacity: op };
  if (kind === 'seed') return <svg viewBox="0 0 24 24" width={size} height={size}><path d="M12 20V11M12 11c-4 0-6-3-6-6 4 0 6 2 6 6zM12 13c0-3 2-5 6-5 0 3-2 5-6 5z" {...s} /></svg>;
  if (kind === 'flame') return <svg viewBox="0 0 24 24" width={size} height={size}><path d="M12 21c-3.5 0-6-2.5-6-6 0-3 2-5 3-7 .5 2 1.5 3 2.5 3.5C12 9 12 6 13 3c3 2.5 5 6 5 10 0 3.5-2.5 8-6 8zM12 21c-1.5 0-2.5-1.2-2.5-2.8 0-1.5 1.2-2.5 2.5-4 1.3 1.5 2.5 2.5 2.5 4 0 1.6-1 2.8-2.5 2.8z" {...s} /></svg>;
  if (kind === 'wave') return <svg viewBox="0 0 24 24" width={size} height={size}><path d="M3 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0M3 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0" {...s} /></svg>;
  if (kind === 'root') return <svg viewBox="0 0 24 24" width={size} height={size}><path d="M12 3v8M12 11c-3 1-5 4-6 8M12 11c3 1 5 4 6 8M12 11v10M9 16l-2 1M15 16l2 1" {...s} /></svg>;
  if (kind === 'breath') return <svg viewBox="0 0 24 24" width={size} height={size}><circle cx="12" cy="12" r="8" {...s} /><circle cx="12" cy="12" r="3.5" {...s} /></svg>;
  return <svg viewBox="0 0 24 24" width={size} height={size}><path d="M4 12c3-4 6-6 8-6s5 2 8 6c-3 4-6 6-8 6s-5-2-8-6z" {...s} /><circle cx="12" cy="12" r="2.5" {...s} /></svg>;
}

/* ---- ÅRSHJULET — periodene som en krets; roteres med fingeren i pustetempo ---- */
const LS_YEAR = [
  { id: 'froet', t: ['Frøet', 'The seed'], sub: ['vekst', 'growth'], sym: 'seed', c: '#8FBF6E', state: 'done' },
  { id: 'lyset', t: ['Lyset', 'The light'], sub: ['våkenhet', 'wakefulness'], sym: 'flame', c: '#F0B15A', state: 'done' },
  { id: 'bolgen', t: ['Bølgen', 'The wave'], sub: ['nervesystemet', 'the nervous system'], sym: 'wave', c: '#6FB8C8', state: 'done' },
  { id: 'oyet', t: ['Det indre øyet', 'The inner eye'], sub: ['pinealkjertelen', 'the pineal gland'], sym: 'eye', c: LS_V, state: 'active' },
  { id: 'vinter', t: ['Vinterlyset', 'The winter light'], sub: ['hvile', 'rest'], sym: 'breath', c: '#9FB6D8', state: 'next' },
  { id: 'roten', t: ['Roten', 'The root'], sub: ['forankring', 'grounding'], sym: 'root', c: '#A88D6B', state: 'soon' },
  { id: 'pusten', t: ['Pusten', 'The breath'], sub: ['rytme', 'rhythm'], sym: 'breath', c: '#E6B7E0', state: 'soon' },
];
/* Hjulet dreies med fingeren; perioden under merket øverst er «valgt» og vises i midten.
   Slipp → hjulet lander på nærmeste periode (pustetempo). Kort trykk på en node velger den. */
function LsWheel({ size = 250, eyeLevel = 0, onPick, glowActive, style }) {
  const reduce = LS_REDUCE();
  const N = LS_YEAR.length, SEG = 360 / N;
  const activeIdx = LS_YEAR.findIndex(p => p.state === 'active');
  const rotFor = (i) => -90 - (i + .5) * SEG;               // periode i under merket (kl. 12)
  const [rot, setRot] = React.useState(rotFor(activeIdx));
  const [sel, setSel] = React.useState(activeIdx);
  const [drag, setDrag] = React.useState(false);
  const ref = React.useRef(null), g = React.useRef({ last: 0, moved: 0, rot: rotFor(activeIdx) });
  const angleOf = (e) => { const r = ref.current.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
  const norm = (a) => ((a % 360) + 360) % 360;
  const idxUnderMark = (r) => { const a = norm(-90 - r); return Math.min(N - 1, Math.floor(a / SEG)); };
  const snap = (r) => { const i = idxUnderMark(r); const target = rotFor(i); const k = Math.round((r - target) / 360); return { i, rot: target + k * 360 }; };
  const down = (e) => { e.preventDefault(); setDrag(true); g.current.last = angleOf(e); g.current.moved = 0; try { ref.current.setPointerCapture(e.pointerId); } catch (x) {} };
  const move = (e) => { if (!drag) return; const a = angleOf(e); let d = a - g.current.last; if (d > 180) d -= 360; if (d < -180) d += 360; g.current.last = a; g.current.moved += Math.abs(d);
    g.current.rot += d; setRot(g.current.rot); setSel(idxUnderMark(g.current.rot)); };
  const up = (e) => { if (!drag) return; setDrag(false); const { i, rot: r } = snap(g.current.rot); g.current.rot = r; setRot(r); setSel(i); try { ref.current.releasePointerCapture(e.pointerId); } catch (x) {} };
  const tap = (i) => { if (g.current.moved > 5) return; const target = rotFor(i); const k = Math.round((g.current.rot - target) / 360); g.current.rot = target + k * 360; setRot(g.current.rot); setSel(i); onPick && onPick(LS_YEAR[i]); };
  const R = size / 2, ring = 26, rr = R - ring / 2 - 4, gap = 2.2;
  const arc = (i) => { const a0 = (i * SEG + gap) * Math.PI / 180, a1 = ((i + 1) * SEG - gap) * Math.PI / 180;
    return `M${R + Math.cos(a0) * rr} ${R + Math.sin(a0) * rr} A${rr} ${rr} 0 0 1 ${R + Math.cos(a1) * rr} ${R + Math.sin(a1) * rr}`; };
  const P = LS_YEAR[sel];
  const stateTxt = P.state === 'done' ? tr('fullført', 'completed') : P.state === 'active' ? tr('nå', 'now') : P.state === 'next' ? tr('neste', 'next') : tr('kommer', 'upcoming');
  const tr_ = drag || reduce ? 'none' : `transform 1.1s ${LS_EASE}`;
  return (
    <div ref={ref} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      style={Object.assign({ position: 'relative', width: size, height: size, touchAction: 'none', cursor: drag ? 'grabbing' : 'grab', userSelect: 'none', WebkitUserSelect: 'none' }, style)}>
      {/* merket øverst — fast; hjulet dreier under det */}
      <span aria-hidden style={{ position: 'absolute', left: '50%', top: -3, transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderTop: '8px solid rgba(255,255,255,.9)', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,.3))', zIndex: 3 }} />
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={{ position: 'absolute', inset: 0, transform: `rotate(${rot}deg)`, transition: tr_, transformOrigin: '50% 50%' }} aria-hidden>
        <circle cx={R} cy={R} r={rr} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth={ring} />
        {LS_YEAR.map((p, i) => { const lit = p.state === 'done' || p.state === 'active', isSel = i === sel;
          return <path key={p.id} d={arc(i)} fill="none" stroke={p.c} strokeWidth={isSel ? ring : ring - 6} strokeLinecap="round" opacity={lit ? (isSel ? 1 : .8) : (isSel ? .6 : .3)} style={{ transition: `stroke-width .6s ${LS_EASE}, opacity .6s` }} />; })}
      </svg>
      {LS_YEAR.map((p, i) => {
        const a = (rot + (i + .5) * SEG) * Math.PI / 180;
        const x = R + Math.cos(a) * rr, y = R + Math.sin(a) * rr;
        const done = p.state === 'done', act = p.state === 'active', isSel = i === sel;
        const d = act ? 44 : 30;
        return (
          <button key={p.id} onPointerUp={() => tap(i)} aria-label={tr(p.t[0], p.t[1])} tabIndex={-1}
            style={{ position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: '50%', border: 'none', outline: 'none', padding: 0, cursor: 'pointer', display: 'grid', placeItems: 'center',
              transition: drag || reduce ? 'none' : `left 1.1s ${LS_EASE}, top 1.1s ${LS_EASE}, box-shadow .6s`,
              background: act ? 'rgba(255,255,255,.2)' : done ? `radial-gradient(circle at 35% 30%, #fff, ${p.c})` : 'rgba(20,16,40,.55)',
              backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
              boxShadow: (act ? `0 0 0 1px rgba(255,255,255,.65), 0 10px 26px -10px ${p.c}, 0 0 22px ${p.c}77` : done ? `0 6px 16px -6px ${p.c}aa, inset 0 1px 0 rgba(255,255,255,.9)` : 'inset 0 0 0 1px rgba(255,255,255,.3)') + (isSel ? `, 0 0 0 3px rgba(255,255,255,.35)` : ''),
              animation: act && !reduce ? 'lsBreathe 10s ease-in-out infinite' : 'none' }}>
            {act ? <LsEye level={eyeLevel} size={38} glow={false} /> : <LsSketch kind={p.sym} size={done ? 16 : 14} color={done ? '#2A2340' : 'rgba(255,255,255,.7)'} op={done ? .85 : .8} />}
            {act && glowActive && !reduce && <span aria-hidden style={{ position: 'absolute', inset: -6, borderRadius: '50%', border: `1.5px solid ${p.c}`, animation: 'lsRing 2.4s ease-out infinite' }} />}
          </button>);
      })}
      {/* midten — perioden under merket */}
      <div key={P.id} style={{ position: 'absolute', inset: ring + 14, borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 10, pointerEvents: 'none',
        background: `radial-gradient(circle, ${P.c}22, transparent 70%)`, animation: reduce ? 'none' : `lsFade .6s ${LS_EASE} both` }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: P.c, filter: 'brightness(1.3)' }}>{stateTxt}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: size > 200 ? 20 : 16, lineHeight: '28px', color: '#fff', marginTop: 4 }}>{tr(P.t[0], P.t[1])}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: size > 200 ? 13 : 13, lineHeight: '20px', color: 'rgba(255,255,255,.62)', marginTop: 3 }}>{tr(P.sub[0], P.sub[1])}</div>
      </div>
    </div>
  );
}

/* ---- SESONGSCENEN — høst for uke 36–43; dybde, parallakse, seilende blader ---- */
function LsScene({ shift = 0, dim = false, height = 420 }) {
  const reduce = LS_REDUCE();
  const night = typeof glNight === 'function' && glNight();
  return (
    <div aria-hidden style={{ position: 'absolute', left: 0, right: 0, top: 0, height, overflow: 'hidden', pointerEvents: 'none', filter: dim ? 'saturate(.6) brightness(.9)' : 'none', transition: 'filter 1.2s ease' }}>
      <div style={{ position: 'absolute', inset: '-10% 0 0 0', transform: `translateY(${shift * .28}px)`, willChange: 'transform',
        background: night
          ? 'linear-gradient(180deg, #1A1830 0%, #3A2C4A 40%, #6B4A4E 70%, #9A6A55 100%)'
          : 'linear-gradient(180deg, #C9B7E6 0%, #E4C2C6 34%, #F2C9A6 62%, #F6B17A 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${shift * .16}px)`, willChange: 'transform' }}>
        <Photo scene="forest" kenburns={!reduce} style={{ position: 'absolute', left: 0, right: 0, top: '28%', bottom: 0, filter: 'sepia(.45) saturate(1.35) hue-rotate(-14deg) brightness(.95)', opacity: .85,
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 34%, #000 78%, transparent 100%)', maskImage: 'linear-gradient(180deg, transparent 0%, #000 34%, #000 78%, transparent 100%)' }} />
      </div>
      <div style={{ position: 'absolute', left: '-10%', right: '-10%', top: '6%', height: '40%', transform: `translateY(${shift * .1}px)`, background: 'radial-gradient(50% 70% at 30% 40%, rgba(255,240,220,.55), transparent 70%), radial-gradient(40% 60% at 80% 30%, rgba(230,183,224,.35), transparent 70%)', filter: 'blur(22px)' }} />
      {!reduce && <div style={{ position: 'absolute', inset: 0, opacity: .8, transform: `translateY(${shift * .06}px)` }}>
        <FallingBits n={5} kind="leaf" colors={LS_AUT} height={height} blur={1.5} sizeScale={1.3} durScale={1.6} swayScale={1.7} gust op={.5} />
        <FallingBits n={6} kind="leaf" colors={['#E98C5E', '#F6B17A', '#D8824A']} height={height} durScale={1.3} swayScale={1.5} gust op={.75} />
      </div>}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '62%', background: 'linear-gradient(180deg, transparent 0%, rgba(38,26,60,.34) 38%, rgba(38,26,60,.5) 62%, var(--cream) 100%)' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '22%', background: 'linear-gradient(180deg, transparent, var(--cream) 90%)' }} />
    </div>
  );
}

/* ---- LYSET SOM STIGER — én puls fra øktkortet opp i symbolet ---- */
function LsLightPulse({ from, to, onDone, color = LS_V }) {
  React.useEffect(() => { const t = setTimeout(() => onDone && onDone(), LS_REDUCE() ? 50 : 1550); return () => clearTimeout(t); }, []);
  if (!from || !to || LS_REDUCE()) return null;
  return (
    <span aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 14, height: 14, borderRadius: '50%', zIndex: 60, pointerEvents: 'none',
      background: `radial-gradient(circle, #fff, ${color})`, boxShadow: `0 0 18px 6px ${color}88`,
      '--x0': from.x - 7 + 'px', '--y0': from.y - 7 + 'px', '--x1': to.x - 7 + 'px', '--y1': to.y - 7 + 'px',
      animation: `lsPulse 1.5s ${LS_EASE} both` }} />
  );
}

/* ---- SKRIVEROMMET — refleksjon, kun på din enhet ---- */
function LsWriter({ session, onClose, onDone }) {
  const [txt, setTxt] = React.useState('');
  const [leaving, setLeaving] = React.useState(false);
  const reduce = LS_REDUCE();
  const finish = () => { setLeaving(true); setTimeout(() => onDone && onDone(), reduce ? 120 : 700); };
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 40, overflow: 'hidden', background: 'var(--cream)', animation: reduce ? 'none' : `lsFade .6s ${LS_EASE} both` }}>
      <LsScene dim height={520} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(250,247,244,.35), var(--cream) 70%)' }} />
      <div style={{ position: 'absolute', top: 54, left: 22, zIndex: 3 }}><BackBtn onClick={onClose} /></div>
      <div style={{ position: 'absolute', top: 60, left: 0, right: 0, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 'var(--r-pill)', background: 'rgba(255,255,255,.7)', border: '1px solid rgba(255,255,255,.9)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
          fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-2)', boxShadow: '0 8px 20px -12px rgba(43,42,106,.35)' }}>
          <Icon name="lock" size={12} color={LS_V} />{tr('Kun på din enhet', 'Only on your device')}</span>
      </div>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '118px 22px 30px', display: 'flex', flexDirection: 'column',
        opacity: leaving ? 0 : 1, filter: leaving ? 'blur(6px)' : 'none', transition: `opacity .7s ${LS_EASE}, filter .7s ${LS_EASE}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <VvOrb size={44} state={txt.length ? 'listen' : 'rest'} warm={.3} />
          <div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: LS_V }}>{tr('Refleksjon', 'Reflection')}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--ink)', lineHeight: '28px', marginTop: 2 }}>{tr(session.t[0], session.t[1])}</div>
          </div>
        </div>
        <p style={{ margin: '14px 0 0', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)' }}>{tr(session.d[0], session.d[1])}</p>
        <div style={{ flex: 1, marginTop: 16, borderRadius: 24, padding: 18, minHeight: 260, display: 'flex',
          background: 'rgba(255,255,255,.62)', border: '1px solid rgba(255,255,255,.9)', backdropFilter: 'blur(18px) saturate(1.3)', WebkitBackdropFilter: 'blur(18px) saturate(1.3)',
          boxShadow: `0 24px 50px -30px ${LS_V}66, inset 0 1px 0 rgba(255,255,255,.9)` }}>
          <textarea value={txt} onChange={(e) => setTxt(e.target.value)} placeholder={tr('Det jeg la merke til i dag …', 'What I noticed today …')}
            style={{ flex: 1, width: '100%', border: 'none', outline: 'none', background: 'transparent', resize: 'none', fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)' }} />
        </div>
        <button onClick={finish} className="vibe-press" style={{ marginTop: 16, height: 50, border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)', background: 'var(--grad-brand)', color: '#fff',
          fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, boxShadow: `0 16px 34px -14px ${LS_V}aa` }}>{tr('Ferdig for nå', 'Done for now')}</button>
      </div>
    </div>
  );
}

/* ---- SEREMONIEN — perioden fullført. Skjermen holder pusten; symbolet åpner seg; stiger ned i hjulet ---- */
function LsCeremony({ onClose }) {
  const reduce = LS_REDUCE();
  const [ph, setPh] = React.useState(0);  // 0 stillner · 1 åpner · 2 bølge · 3 senker · 4 linje
  React.useEffect(() => {
    const T = reduce ? [200, 900, 1600, 2300] : [900, 3200, 4600, 6400];
    const ts = T.map((ms, i) => setTimeout(() => setPh(i + 1), ms));
    return () => ts.forEach(clearTimeout);
  }, []);
  return (
    <div onClick={() => ph < 4 && setPh(4)} style={{ position: 'absolute', inset: 0, zIndex: 80, overflow: 'hidden', background: 'linear-gradient(180deg, #1A1830, #3A2C4A 55%, #6B4A4E)', animation: reduce ? 'none' : `lsFade .9s ${LS_EASE} both` }}>
      {ph >= 2 && !reduce && <div aria-hidden style={{ position: 'absolute', top: '-20%', bottom: '-20%', width: '70%', background: `linear-gradient(100deg, transparent, ${LS_AUT[1]}66 35%, ${LS_V}77 55%, ${LS_AUT[0]}55 70%, transparent)`, filter: 'blur(30px)', animation: `lsWave 2.6s ${LS_EASE} both` }} />}
      <div style={{ position: 'absolute', left: '50%', top: '38%', transform: 'translate(-50%,-50%)', '--tx': '0px', '--ty': '260px',
        animation: ph >= 3 && !reduce ? `lsSink 1.8s ${LS_EASE} both` : 'none', opacity: ph >= 3 && reduce ? 0 : 1, transition: 'opacity .6s' }}>
        <div style={{ borderRadius: '50%', padding: 22, background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.3)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', boxShadow: `0 40px 80px -30px ${LS_V}aa, 0 0 60px ${LS_V}44` }}>
          <LsEye level={ph >= 1 ? 4 : 2} size={180} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 150, display: 'flex', justifyContent: 'center', opacity: ph >= 3 ? 1 : .35, transition: 'opacity 1.2s' }}>
        <div style={{ position: 'relative' }}>
          <LsWheel size={150} eyeLevel={4} glowActive={ph >= 3} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 30, right: 30, top: '58%', display: 'flex', alignItems: 'center', gap: 12, opacity: ph >= 4 ? 1 : 0, transform: ph >= 4 ? 'none' : 'translateY(10px)', transition: `opacity .9s ${LS_EASE}, transform .9s ${LS_EASE}` }}>
        <VvOrb size={40} state="still" warm={.5} />
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: '#F4F2FA' }}>{tr('Det indre øyet er åpent. Neste periode begynner om en stund — hvil i mellomtiden.', 'The inner eye is open. The next period begins in a while — rest until then.')}</div>
      </div>
      <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="vibe-press" style={{ position: 'absolute', left: 30, right: 30, bottom: 44, height: 50, borderRadius: 'var(--r-pill)', cursor: 'pointer',
        background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.28)', color: '#F4F2FA', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500,
        opacity: ph >= 4 ? 1 : 0, transition: `opacity .9s ${LS_EASE} .3s`, pointerEvents: ph >= 4 ? 'auto' : 'none' }}>{tr('Tilbake', 'Back')}</button>
    </div>
  );
}

Object.assign(window, { LsEye, LsSketch, LsWheel, LsScene, LsLightPulse, LsWriter, LsCeremony, LS_YEAR, LS_V, LS_AUT, LS_EASE, LS_REDUCE });
