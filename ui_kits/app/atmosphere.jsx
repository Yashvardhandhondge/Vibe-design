/* ============================================================
   VIBE — Atmosphere layer
   Nordic nature immersion: photo backdrops with Ken-Burns drift,
   drifting motes, frosted floating glass pills, a breathing orb,
   and pointer-driven 3D parallax/tilt. All gated for reduced-motion
   via CSS; base states are fully visible.
   Uses window.ASSET() for path-flexible photo loading.
   ============================================================ */

const PH = { forest: 'nordic-forest.jpg', fjord: 'nordic-fjord.jpg', aurora: 'nordic-aurora.jpg' };
const photoURL = (scene) => (window.ASSET ? window.ASSET() : '../../assets/') + (PH[scene] || PH.fjord);

/* ---- drifting motes (pollen / snow / light dust) ---- */
function Motes({ n = 14, tone = 'rgba(255,255,255,.7)' }) {
  const seeds = React.useMemo(() => Array.from({ length: n }, (_, i) => ({
    left: Math.round((i * 67 + 13) % 100),
    size: 2 + ((i * 7) % 4),
    dur: 9 + ((i * 5) % 11),
    delay: -((i * 3) % 14),
    drift: ((i % 5) - 2) * 14,
  })), [n]);
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {seeds.map((s, i) => (
        <span key={i} className="vibe-mote" style={{
          position: 'absolute', left: s.left + '%', bottom: -10,
          width: s.size, height: s.size, borderRadius: '50%', background: tone,
          filter: 'blur(.4px)',
          '--drift': s.drift + 'px',
          animationDuration: s.dur + 's', animationDelay: s.delay + 's',
        }} />
      ))}
    </div>
  );
}

/* ---- full-bleed Nordic backdrop with Ken-Burns + scrim + motes ---- */
function NatureBg({ scene = 'fjord', scrim = 'bottom', motes = true, moteTone, children, style }) {
  const scrims = {
    bottom: 'linear-gradient(to top, rgba(10,14,28,.82) 2%, rgba(10,14,28,.32) 34%, rgba(10,14,28,.06) 64%, transparent)',
    top: 'linear-gradient(to bottom, rgba(10,14,28,.55), transparent 42%)',
    full: 'linear-gradient(180deg, rgba(10,14,28,.5), rgba(10,14,28,.22) 40%, rgba(10,14,28,.72))',
    soft: 'linear-gradient(to top, rgba(10,14,28,.55), transparent 56%)',
    none: 'none',
  };
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#0a0e1c', ...style }}>
      <div className="vibe-kenburns" style={{
        position: 'absolute', inset: 0, backgroundImage: `url("${photoURL(scene)}")`,
        backgroundSize: 'cover', backgroundPosition: 'center'
      }} />
      {scrim !== 'none' && <div style={{ position: 'absolute', inset: 0, background: scrims[scrim] || scrims.bottom }} />}
      {motes && <Motes n={16} tone={moteTone || (scene === 'aurora' ? 'rgba(150,232,210,.65)' : 'rgba(255,255,255,.6)')} />}
      {children}
    </div>
  );
}

/* ---- pointer-driven 3D tilt scene ---- */
function TiltScene({ children, max = 8, style }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5);
      const y = ((e.clientY - r.top) / r.height - 0.5);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', x.toFixed(3));
        el.style.setProperty('--my', y.toFixed(3));
        el.style.setProperty('--rx', (-y * max).toFixed(2) + 'deg');
        el.style.setProperty('--ry', (x * max).toFixed(2) + 'deg');
      });
    };
    const reset = () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0);
      el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', reset);
    return () => { el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', reset); };
  }, [max]);
  return (
    <div ref={ref} style={{ position: 'absolute', inset: 0, perspective: 900, '--mx': 0, '--my': 0, '--rx': '0deg', '--ry': '0deg', ...style }}>
      <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d',
        transform: 'rotateX(var(--rx)) rotateY(var(--ry))', transition: 'transform .25s var(--ease-calm)' }}>
        {children}
      </div>
    </div>
  );
}

/* ---- parallax layer inside a TiltScene ---- */
function Parallax({ depth = 24, z = 0, children, style }) {
  return (
    <div style={{
      position: 'absolute', transformStyle: 'preserve-3d',
      transform: `translate3d(calc(var(--mx) * ${depth}px), calc(var(--my) * ${depth}px), ${z}px)`,
      transition: 'transform .25s var(--ease-calm)', ...style
    }}>{children}</div>
  );
}

/* ---- frosted floating glass pill (with progress ring) ---- */
function GlassPill({ icon, label, progress = 72, accent = '#9CE8B4', delay = 0, big, style }) {
  const w = big ? 120 : 106, h = big ? 150 : 134;
  return (
    <div className="vibe-float" style={{
      width: w, height: h, borderRadius: 24, position: 'relative', overflow: 'hidden',
      background: 'rgba(18,28,48,.32)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
      border: '1px solid rgba(255,255,255,.32)', animationDelay: delay + 's',
      boxShadow: '0 16px 34px rgba(8,12,24,.42), inset 0 1px 0 rgba(255,255,255,.3)', ...style
    }}>
      {/* accent glow */}
      <div style={{ position: 'absolute', top: -24, left: '50%', transform: 'translateX(-50%)',
        width: 96, height: 96, borderRadius: '50%', background: `radial-gradient(circle, ${accent}77, transparent 70%)`, pointerEvents: 'none' }} />
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', gap: 10, height: '100%', padding: 10, boxSizing: 'border-box', color: '#fff' }}>
        <span style={{ width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center',
          background: `${accent}2E`, border: `1.5px solid ${accent}` }}>
          <Icon name={icon} size={20} color="#fff" /></span>
        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, lineHeight: 1.2 }}>{label}</span>
        <div style={{ width: 48, height: 4, borderRadius: 2, background: 'rgba(255,255,255,.28)', overflow: 'hidden' }}>
          <div style={{ width: progress + '%', height: '100%', borderRadius: 2, background: accent,
            boxShadow: `0 0 8px ${accent}` }} />
        </div>
      </div>
    </div>
  );
}

/* ---- breathing orb ---- */
function BreathOrb({ size = 210, running = true }) {
  const anim = running ? 'vibe-breathe' : undefined;
  React.useEffect(() => {
    if (typeof document === 'undefined' || document.getElementById('vibe-orbit-kf')) return;
    const st = document.createElement('style'); st.id = 'vibe-orbit-kf';
    st.textContent = '@keyframes vibeOrbit{to{transform:rotate(360deg)}}';
    document.head.appendChild(st);
  }, []);
  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'grid', placeItems: 'center' }}>
      {/* breathing aurora halo */}
      <div className={anim} style={{ gridArea: '1 / 1', width: size, height: size, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(150,232,210,.35), rgba(143,169,220,.18) 60%, transparent 72%)' }} />
      {/* fixed guide ring — the track the follower dot rides */}
      <div style={{ gridArea: '1 / 1', width: size * .74, height: size * .74, borderRadius: '50%',
        border: '1.5px solid rgba(255,255,255,.42)' }} />
      {/* frosted backing disc — keeps the mark the hero over busy scenes */}
      <div style={{ gridArea: '1 / 1', width: size * .54, height: size * .54, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,.1) 0%, rgba(255,255,255,.05) 58%, transparent 80%)',
        backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)', border: '1px solid rgba(255,255,255,.3)',
        boxShadow: 'inset 0 1px 14px rgba(255,255,255,.28), 0 8px 24px rgba(8,12,24,.26)' }} />
      {/* VIBE four-petal mark — lavender brand variant for the dark breath scene, lifted with a bright white-lavender glow so it reads on teal */}
      <img className={anim} src={window.VIBE_MARK || '../../assets/vibe-mark.png'} alt=""
        style={{ gridArea: '1 / 1', width: size * .34, height: size * .34, objectFit: 'contain',
        filter: 'brightness(1.04) saturate(1.06) drop-shadow(0 0 4px rgba(220,210,255,.4)) drop-shadow(0 1px 2px rgba(20,24,40,.35))' }} />
      {/* follower dot — orbits around the outer guide ring */}
      <div style={{ gridArea: '1 / 1', width: size * .74, height: size * .74, position: 'relative', pointerEvents: 'none',
        willChange: 'transform', animation: running ? 'vibeOrbit 11s linear infinite' : 'none' }}>
        <div style={{ position: 'absolute', top: -8, left: '50%', marginLeft: -8, width: 16, height: 16, borderRadius: '50%', background: '#fff',
          boxShadow: '0 0 0 5px rgba(170,205,255,.26), 0 0 18px 2px rgba(170,205,255,.92), 0 2px 8px rgba(0,0,0,.4)' }} />
      </div>
    </div>
  );
}

/* ---- frosted back button ---- */
function BackBtn({ onClick, dark }) {
  /* 'auto' (no prop passed) follows the app theme so the bright dome never lands on a night screen */
  dark = (typeof window !== 'undefined' && window.glIsDark) ? window.glIsDark(dark) : (dark === undefined ? true : dark);
  return (
    <button onClick={onClick} className="vibe-press" style={{
      width: 40, height: 40, borderRadius: '50%', cursor: 'pointer',
      background: dark ? 'rgba(255,255,255,.16)' : 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, var(--brand-violet) 10%, #fff) 56%, color-mix(in srgb, var(--brand-violet) 26%, #fff) 100%)',
      /* dark: flat frosted disc; light: soft dome */
      backdropFilter: 'blur(14px) saturate(1.4)', WebkitBackdropFilter: 'blur(14px) saturate(1.4)',
      border: dark ? '1px solid rgba(255,255,255,.25)' : '1px solid rgba(255,255,255,.9)',
      boxShadow: dark ? 'none' : '0 6px 14px -4px color-mix(in srgb, var(--brand-violet) 55%, transparent), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, var(--brand-violet) 22%, transparent)',
      display: 'grid', placeItems: 'center' }}>
      <Icon name="chevron-left" size={22} color={dark ? '#fff' : 'var(--fi-back-ink, var(--ink))'} />
    </button>
  );
}

/* ---- tilt-on-pointer card (mild 3D) ---- */
function TiltCard({ children, max = 9, radius = 24, style, onClick }) {
  const ref = React.useRef(null);
  const reduce = typeof window !== 'undefined' && window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const move = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform =
      `perspective(700px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateZ(6px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = 'perspective(700px) rotateX(0) rotateY(0)'; };
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={reset} onClick={onClick}
      style={{ borderRadius: radius, transition: 'transform .3s var(--ease-calm)', transformStyle: 'preserve-3d', willChange: 'transform', ...style }}>
      {children}
    </div>
  );
}

/* ---- living background: structured 3D aurora-borealis curtains over cream ----
   Each curtain has vertical "ray" striations + a bright fold core, draped via a
   vertical mask, layered at different depths (blur/scale/opacity) for 3D, and
   slowly swaying. Base stays the warm cream canvas. */
function AuroraCurtain({ left, width, height = '66%', top = '-12%', rot = 0, skew = 0,
  hue, blur = 3, op = .8, dur = 22, delay = 0, depth = 0, night }) {
  // hue: [coreColor, bodyColor]
  const [core, body] = hue;
  const rays = `repeating-linear-gradient(93deg,
     transparent 0px, ${body} 1.6px, transparent 3.5px, transparent 6px)`;
  const drape = 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 16%, rgba(0,0,0,.92) 46%, rgba(0,0,0,.5) 74%, transparent 96%)';
  return (
    <div className="vibe-aurora" style={{
      position: 'absolute', left, top, width, height,
      transform: `rotate(${rot}deg) skewX(${skew}deg)`,
      filter: `blur(${blur}px) saturate(1.3)`, opacity: op,
      mixBlendMode: night ? 'screen' : 'normal',
      '--r': rot + 'deg', '--sk': skew + 'deg', '--o': op, '--dp': depth + 'px',
      animationDuration: dur + 's', animationDelay: delay + 's', willChange: 'transform',
    }}>
      {/* ray body */}
      <div style={{ position: 'absolute', inset: 0, background: rays,
        WebkitMaskImage: drape, maskImage: drape }} />
      {/* soft volumetric glow */}
      <div style={{ position: 'absolute', inset: 0,
        background: `linear-gradient(to bottom, transparent, ${body} 30%, transparent 80%)`,
        opacity: .5, WebkitMaskImage: drape, maskImage: drape }} />
      {/* bright fold core */}
      <div style={{ position: 'absolute', left: '36%', top: 0, width: '28%', height: '100%',
        background: `linear-gradient(to bottom, transparent, ${core} 22%, ${core} 44%, transparent 80%)`,
        filter: 'blur(1.5px)', borderRadius: '50%' }} />
      {/* crisp inner ray */}
      <div style={{ position: 'absolute', left: '46%', top: 0, width: '7%', height: '100%',
        background: `linear-gradient(to bottom, transparent, #FFFFFF 26%, ${core} 48%, transparent 76%)`,
        filter: 'blur(.5px)', opacity: .85 }} />
    </div>
  );
}

function LivingBg({ tone = 'warm' }) {
  const night = tone === 'night';
  // teal→green core curtains with periwinkle/lavender bodies; arranged as a downward arc
  const G = ['rgba(170,255,205,.95)', 'rgba(96,212,168,.62)'];   // green/teal
  const T = ['rgba(168,244,238,.9)', 'rgba(116,202,212,.56)'];  // cyan
  const L = ['rgba(206,190,242,.9)', 'rgba(154,150,222,.5)'];  // lavender
  const curtains = [
    { left: '-6%', width: '26%', rot: -24, skew: -10, hue: G, blur: 1.5, op: .92, dur: 20, delay: 0, depth: 60 },
    { left: '14%', width: '20%', rot: -10, skew: -6, hue: T, blur: 3, op: .72, dur: 26, delay: -6, depth: 30, height: '58%' },
    { left: '40%', width: '24%', rot: 4, skew: 5, hue: G, blur: 2, op: .86, dur: 23, delay: -3, depth: 80 },
    { left: '62%', width: '18%', rot: 16, skew: 8, hue: L, blur: 3.5, op: .66, dur: 28, delay: -10, depth: 20, height: '56%' },
    { left: '76%', width: '26%', rot: 26, skew: 12, hue: T, blur: 2, op: .84, dur: 21, delay: -5, depth: 70 },
  ];
  const stars = React.useMemo(() => Array.from({ length: night ? 26 : 16 }, (_, i) => ({
    left: (i * 61 + 9) % 96, top: (i * 43 + 7) % 60, size: 1.5 + (i * 5) % 3,
    dur: 3 + (i * 7) % 5, delay: -((i * 3) % 8),
  })), [night]);
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {/* faint cool sky glow at the crown so the aurora reads against cream */}
      <div style={{ position: 'absolute', inset: 0, background: night
        ? 'radial-gradient(120% 80% at 50% -12%, rgba(60,150,150,.34), transparent 58%)'
        : 'radial-gradient(140% 60% at 50% -18%, rgba(110,206,198,.36), rgba(150,180,214,.14) 38%, transparent 62%)' }} />
      {curtains.map((c, i) => <AuroraCurtain key={i} night={night} {...c} />)}
      {stars.map((s, i) => (
        <span key={'st' + i} className="vibe-twinkle" style={{ position: 'absolute', left: s.left + '%', top: s.top + '%',
          width: s.size, height: s.size, borderRadius: '50%',
          background: night ? 'rgba(255,255,255,.9)' : 'rgba(150,196,196,.8)',
          boxShadow: night ? '0 0 6px rgba(255,255,255,.8)' : '0 0 5px rgba(150,200,196,.6)',
          animationDuration: s.dur + 's', animationDelay: s.delay + 's' }} />
      ))}
    </div>
  );
}

/* ---- AuroraSky: a bold DARK night-sky panel with structured 3D aurora.
   Aurora can only truly glow against darkness — this gives it a dark canvas
   that melts into cream at the bottom. Curtains live in a TiltScene so they
   separate in 3D as the pointer moves. Use as a header band. ---- */
function AuroraSky({ height = 250, radius = 0, fade = true, tilt = true, children, style }) {
  const G = ['rgba(176,255,210,1)', 'rgba(86,224,168,.9)'];
  const T = ['rgba(170,248,242,1)', 'rgba(96,206,222,.85)'];
  const L = ['rgba(206,190,248,1)', 'rgba(150,150,230,.8)'];
  const curtains = [
    { left: '-8%', width: '30%', height: '118%', top: '-16%', rot: -22, skew: -12, hue: G, blur: 1.5, op: .95, dur: 19, delay: 0, depth: 70 },
    { left: '16%', width: '22%', height: '104%', top: '-12%', rot: -8, skew: -5, hue: T, blur: 3, op: .8, dur: 25, delay: -6, depth: 34 },
    { left: '40%', width: '26%', height: '120%', top: '-18%', rot: 5, skew: 6, hue: G, blur: 2, op: .92, dur: 22, delay: -3, depth: 95 },
    { left: '64%', width: '20%', height: '102%', top: '-10%', rot: 16, skew: 9, hue: L, blur: 3.5, op: .78, dur: 27, delay: -9, depth: 26 },
    { left: '78%', width: '30%', height: '116%', top: '-15%', rot: 26, skew: 13, hue: T, blur: 2, op: .9, dur: 20, delay: -5, depth: 80 },
  ];
  const stars = React.useMemo(() => Array.from({ length: 34 }, (_, i) => ({
    left: (i * 53 + 7) % 97, top: (i * 37 + 5) % 88, size: 1 + (i * 5) % 3,
    dur: 2.5 + (i * 7) % 5, delay: -((i * 3) % 8),
  })), []);
  const Body = (
    <React.Fragment>
      {curtains.map((c, i) => <AuroraCurtain key={i} night {...c} />)}
    </React.Fragment>
  );
  return (
    <div style={{ position: 'relative', height, borderRadius: radius, overflow: 'hidden',
      background: 'linear-gradient(180deg, #081025 0%, #0c1838 46%, #122048 100%)', ...style }}>
      {/* crown glow */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(120% 70% at 50% -8%, rgba(70,180,170,.4), transparent 60%)' }} />
      {stars.map((s, i) => (
        <span key={'as' + i} className="vibe-twinkle" style={{ position: 'absolute', left: s.left + '%', top: s.top + '%',
          width: s.size, height: s.size, borderRadius: '50%', background: 'rgba(255,255,255,.92)',
          boxShadow: '0 0 6px rgba(255,255,255,.85)', animationDuration: s.dur + 's', animationDelay: s.delay + 's' }} />
      ))}
      {tilt ? <TiltScene max={10}>
        <Parallax depth={18} z={0} style={{ inset: 0 }}>{Body}</Parallax>
      </TiltScene> : Body}
      {/* bottom fade into cream */}
      {fade && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '42%', pointerEvents: 'none',
        background: 'linear-gradient(to bottom, transparent, var(--cream))' }} />}
      {children}
    </div>
  );
}

/* ---- HigherSelfOrb: the VIBE mark as a living "higher self" —
   breathing aurora glow, a slow rotating halo, orbiting light motes,
   and a gently bobbing mark. Tap-friendly. ---- */
function HigherSelfOrb({ size = 150, onClick, talking = false, light = false }) {
  const orbit = size * 0.48;
  return (
    <div onClick={onClick} style={{ position: 'relative', width: size, height: size,
      display: 'grid', placeItems: 'center', cursor: onClick ? 'pointer' : 'default' }}>
      {/* light-mode frosted-glass backdrop — sits behind the aurora, rings & motes */}
      {light && <div aria-hidden style={{ position: 'absolute', width: size * 0.86, height: size * 0.86, borderRadius: '50%',
        background: 'linear-gradient(158deg, rgba(210,223,248,.58), rgba(224,214,246,.46) 60%, rgba(206,236,228,.40))',
        backdropFilter: 'blur(14px) saturate(1.15)', WebkitBackdropFilter: 'blur(14px) saturate(1.15)',
        border: '1px solid rgba(255,255,255,.62)',
        boxShadow: 'inset 0 1px 14px rgba(255,255,255,.74), inset 0 -8px 22px rgba(150,164,214,.16), 0 12px 32px rgba(120,132,192,.20)' }} />}
      {/* breathing aurora glow */}
      <div className="vibe-breathe" style={{ position: 'absolute', width: size, height: size, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(154,161,219,.5), rgba(192,176,245,.32) 45%, rgba(230,183,224,.18) 70%, transparent 78%)',
        filter: 'blur(6px)' }} />
      {/* slow rotating conic halo */}
      <div className="vibe-navspin" style={{ position: 'absolute', width: size * .99, height: size * .99, borderRadius: '50%',
        background: 'conic-gradient(from 0deg, rgba(154,161,219,0), rgba(192,176,245,.5), rgba(230,183,224,.3), rgba(154,161,219,.5), rgba(154,161,219,0))',
        filter: 'blur(7px)', opacity: .7, animationDuration: '14s' }} />
      {/* thin rotating ring */}
      <div className="vibe-navspin" style={{ position: 'absolute', width: size * .95, height: size * .95, borderRadius: '50%',
        border: '1px solid rgba(255,255,255,.45)', animationDuration: '22s', animationDirection: 'reverse' }} />
      {/* orbiting motes */}
      <div className="vibe-navspin" style={{ position: 'absolute', width: orbit * 2, height: orbit * 2, animationDuration: '9s' }}>
        <span style={{ position: 'absolute', top: -3, left: '50%', width: 6, height: 6, borderRadius: '50%',
          background: '#B0FFD2', boxShadow: '0 0 8px #86E0A8', transform: 'translateX(-50%)' }} />
      </div>
      <div className="vibe-navspin" style={{ position: 'absolute', width: orbit * 1.7, height: orbit * 1.7, animationDuration: '13s', animationDirection: 'reverse' }}>
        <span style={{ position: 'absolute', top: -2, left: '50%', width: 5, height: 5, borderRadius: '50%',
          background: '#AAF8EE', boxShadow: '0 0 7px #60CEDE', transform: 'translateX(-50%)' }} />
      </div>
      {/* backing disc — only for the pale lavender mark on dark; the blue/green mark reads on light unaided */}
      {!light && <div style={{ position: 'absolute', width: size * .76, height: size * .76, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,.4) 0%, rgba(244,245,255,.2) 54%, transparent 74%)',
        border: '1px solid rgba(255,255,255,.32)', boxShadow: 'inset 0 1px 12px rgba(255,255,255,.5), 0 6px 20px rgba(8,12,24,.28)' }} />}
      {/* the mark — blue/green gradient on light backgrounds, lavender (white-glow) on dark (colours unchanged) */}
      <img className={talking ? 'vibe-pulse' : (size >= 90 ? 'vibe-float' : 'vibe-breathe')}
        src={light ? (window.VIBE_MARK_LIGHT || window.VIBE_MARK || '../../assets/vibe-logo.png') : (window.VIBE_MARK || '../../assets/vibe-mark.png')}
        alt="VIBE higher self" style={{ width: size * .58, position: 'relative',
          filter: light
            ? 'drop-shadow(0 1px 4px rgba(40,60,90,.28)) drop-shadow(0 5px 16px rgba(60,90,140,.26))'
            : 'drop-shadow(0 1px 5px rgba(48,52,96,.5)) drop-shadow(0 0 1.5px rgba(255,255,255,.5))' }} />
    </div>
  );
}

/* ---- DaySky: the daytime twin of AuroraSky — warm sun-ray "curtains"
   (same 3D structured style) radiating over a blue sky, with a glowing sun
   and slow drifting clouds. variant='day' (original bright daylight) or
   'sommer' (dreamy pastel-coastal). ---- */
const DAY_VARIANTS = {
  day: {
    bg: 'linear-gradient(180deg, #6FB0E6 0%, #9CC8EC 44%, #C9E0F2 78%, #E7F0F6 100%)',
    sun: 'radial-gradient(circle, rgba(255,250,228,.95) 0%, rgba(255,224,150,.6) 32%, rgba(255,210,130,.2) 55%, transparent 72%)',
    hues: [['rgba(255,247,214,1)', 'rgba(255,214,118,.9)'],
           ['rgba(255,238,188,1)', 'rgba(255,176,86,.82)'],
           ['rgba(255,250,232,1)', 'rgba(255,226,150,.8)']],
  },
  sommer: {
    bg: 'linear-gradient(180deg, #BCD6FB 0%, #D6C9F4 34%, #FFDFCF 68%, #FFF1E6 100%)',
    sun: 'radial-gradient(circle, rgba(255,248,236,.95) 0%, rgba(255,216,184,.55) 30%, rgba(214,201,244,.22) 52%, transparent 74%)',
    hues: [['rgba(255,248,236,1)', 'rgba(255,221,184,.72)'],
           ['rgba(255,240,230,1)', 'rgba(255,201,172,.7)'],
           ['rgba(247,240,255,1)', 'rgba(212,198,244,.6)']],
  },
};
function DaySky({ variant = 'day', height = 250, radius = 0, fade = true, tilt = true, children, style }) {
  const P = DAY_VARIANTS[variant] || DAY_VARIANTS.day;
  const [GOLD, AMBER, PALE] = P.hues;
  const rays = [
    { left: '-8%', width: '30%', height: '118%', top: '-16%', rot: -22, skew: -12, hue: AMBER, blur: 2, op: .9, dur: 21, delay: 0, depth: 70 },
    { left: '16%', width: '22%', height: '104%', top: '-12%', rot: -8, skew: -5, hue: GOLD, blur: 3, op: .82, dur: 26, delay: -6, depth: 34 },
    { left: '40%', width: '26%', height: '120%', top: '-18%', rot: 5, skew: 6, hue: GOLD, blur: 2, op: .92, dur: 23, delay: -3, depth: 95 },
    { left: '64%', width: '20%', height: '102%', top: '-10%', rot: 16, skew: 9, hue: PALE, blur: 3.2, op: .8, dur: 28, delay: -9, depth: 26 },
    { left: '78%', width: '30%', height: '116%', top: '-15%', rot: 26, skew: 13, hue: AMBER, blur: 2, op: .88, dur: 20, delay: -5, depth: 80 },
  ];
  const clouds = [
    { top: '34%', size: 130, op: .85, dur: 64, delay: 0 },
    { top: '54%', size: 92, op: .7, dur: 84, delay: -30 },
    { top: '20%', size: 70, op: .6, dur: 96, delay: -55 },
  ];
  const Body = <React.Fragment>{rays.map((c, i) => <AuroraCurtain key={i} {...c} />)}</React.Fragment>;
  return (
    <div style={{ position: 'relative', height, borderRadius: radius, overflow: 'hidden',
      background: P.bg, ...style }}>
      {/* sun + glow */}
      <div className="vibe-breathe" style={{ position: 'absolute', top: '-12%', left: '50%', width: 220, height: 220,
        transform: 'translateX(-50%)', borderRadius: '50%', pointerEvents: 'none',
        background: P.sun }} />
      {tilt ? <TiltScene max={10}><Parallax depth={18} z={0} style={{ inset: 0 }}>{Body}</Parallax></TiltScene> : Body}
      {/* drifting clouds */}
      {clouds.map((c, i) => (
        <div key={'cl' + i} className="vibe-cloud" style={{ position: 'absolute', top: c.top, left: 0,
          opacity: c.op, animationDuration: c.dur + 's', animationDelay: c.delay + 's', pointerEvents: 'none' }}>
          <div style={{ width: c.size, height: c.size * .4, borderRadius: '50%', background: 'rgba(255,255,255,.92)',
            filter: 'blur(7px)', boxShadow: `${c.size * .28}px ${c.size * .05}px 0 ${-c.size * .04}px rgba(255,255,255,.85), ${-c.size * .26}px ${c.size * .06}px 0 ${-c.size * .06}px rgba(255,255,255,.8)` }} />
        </div>
      ))}
      {fade && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '42%', pointerEvents: 'none',
        background: 'linear-gradient(to bottom, transparent, var(--cream))' }} />}
      {children}
    </div>
  );
}

/* ---- Conifer: a simple Nordic spruce silhouette (stacked triangles + trunk).
   snow=true dusts the tiers white. Pure CSS shapes, no SVG. ---- */
function Conifer({ h = 90, color = '#3C5A3A', snow = false, style }) {
  const w = h * 0.6;
  const tri = (tw, bottom, th) => ({
    position: 'absolute', left: '50%', bottom, transform: 'translateX(-50%)',
    width: tw, height: th, clipPath: 'polygon(50% 0, 0 100%, 100% 100%)',
    background: snow ? `linear-gradient(to bottom, #FFFFFF 0%, #EEF4FA 24%, ${color} 62%)` : color,
  });
  return (
    <div style={{ position: 'relative', width: w, height: h, ...style }}>
      <div style={{ position: 'absolute', left: '50%', bottom: 0, transform: 'translateX(-50%)',
        width: Math.max(3, h * 0.055), height: h * 0.15, background: snow ? '#7E8AA0' : '#3A2C20' }} />
      <div style={tri(w, h * 0.10, h * 0.48)} />
      <div style={tri(w * 0.78, h * 0.32, h * 0.42)} />
      <div style={tri(w * 0.54, h * 0.55, h * 0.36)} />
    </div>
  );
}

/* ---- TreeLine: a row of conifer silhouettes along the horizon ---- */
function TreeLine({ color = '#3C5A3A', snow = false, height = 250 }) {
  const trees = React.useMemo(() => Array.from({ length: 10 }, (_, i) => ({
    left: i * 10.4 - 4, h: height * (0.30 + ((i * 17) % 18) / 100), z: i % 3,
  })), [height]);
  return (
    <div aria-hidden style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '54%', pointerEvents: 'none' }}>
      {trees.map((t, i) => (
        <div key={i} style={{ position: 'absolute', left: t.left + '%', bottom: -8 + t.z * 5,
          opacity: 0.92 - t.z * 0.16, filter: t.z ? `blur(${t.z * 0.7}px)` : 'none' }}>
          <Conifer h={t.h} color={color} snow={snow} />
        </div>
      ))}
    </div>
  );
}

/* ---- FallingBits: drifting petals / leaves / snow descending the header.
   Optional depth controls (blur / sizeScale / durScale / swayScale) let a
   season stack near + far layers for true parallax; gust swaps the straight
   fall for a wind-swung path (autumn leaves). ---- */
function FallingBits({ n = 14, kind = 'snow', colors = ['#fff'], height = 250,
  blur = 0, sizeScale = 1, durScale = 1, swayScale = 1, gust = false, op: opOverride }) {
  const bits = React.useMemo(() => Array.from({ length: n }, (_, i) => ({
    left: (i * 61 + 7) % 100,
    size: (kind === 'snow' ? 3 + (i % 3) * 2 : 7 + (i % 4) * 3) * sizeScale,
    dur: (7 + (i * 5) % 9) * durScale, delay: -((i * 3) % 13),
    sway: ((i % 5) - 2) * 24 * swayScale, rot: (i % 2 ? 1 : -1) * (140 + (i * 40) % 260),
    op: opOverride != null ? opOverride : (kind === 'snow' ? 0.9 : 0.85),
    color: colors[i % colors.length], fall: height * 1.2,
  })), [n, kind, height, colors, sizeScale, durScale, swayScale, opOverride]);
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {bits.map((b, i) => {
        const base = {
          position: 'absolute', left: b.left + '%', top: -16, width: b.size, height: b.size,
          '--sway': b.sway + 'px', '--rot': b.rot + 'deg', '--fh': b.fall + 'px', '--o': b.op,
          animationDuration: b.dur + 's', animationDelay: b.delay + 's',
          filter: blur ? `blur(${blur}px)` : undefined,
        };
        let shape = {};
        if (kind === 'snow') shape = { borderRadius: '50%', background: b.color, boxShadow: `0 0 4px ${b.color}` };
        else if (kind === 'petal') shape = { height: b.size * 0.72, borderRadius: '70% 0 70% 0', background: b.color, opacity: .9 };
        else shape = { height: b.size * 0.82, borderRadius: '0 100% 0 100%', background: b.color };
        return <span key={i} className={gust ? 'vibe-gust' : 'vibe-fall'} style={{ ...base, ...shape }} />;
      })}
    </div>
  );
}

/* ---- SunRays: volumetric "god rays" radiating from a sun position.
   Repeating conic stripes, radial-masked to fade out, blurred + slowly
   turning so light shimmers rather than spins. Screen-blends over the sky. ---- */
function SunRays({ x = '50%', y = '6%', size = 460, color = 'rgba(255,250,236,.5)', op = .55, dur = 80, reverse = false }) {
  const rays = `repeating-conic-gradient(from 0deg, transparent 0deg, ${color} 2deg, transparent 4.6deg, transparent 9deg)`;
  const mask = 'radial-gradient(circle at 50% 50%, #000 4%, rgba(0,0,0,.45) 32%, transparent 66%)';
  return (
    <div aria-hidden className="vibe-navspin" style={{
      position: 'absolute', left: x, top: y, width: size, height: size, transform: 'translate(-50%,-50%)',
      borderRadius: '50%', background: rays, WebkitMaskImage: mask, maskImage: mask,
      opacity: op, mixBlendMode: 'screen', filter: 'blur(2px)', pointerEvents: 'none',
      animationDuration: dur + 's', animationDirection: reverse ? 'reverse' : 'normal',
    }} />
  );
}

/* ---- Ridge: a soft rolling-hill silhouette for layered seasonal depth ---- */
function Ridge({ bottom = 0, height = 80, color = '#62795F', blur = 0, op = 1 }) {
  return (
    <div aria-hidden style={{ position: 'absolute', left: '-14%', right: '-14%', bottom, height,
      background: color, borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
      filter: blur ? `blur(${blur}px)` : 'none', opacity: op, pointerEvents: 'none' }} />
  );
}

/* ---- MistBank: a low, slowly-drifting band of fog ---- */
function MistBank({ bottom = 0, color = 'rgba(255,255,255,.55)', h = 64, dur = 52, delay = 0, op = .65, blur = 10 }) {
  return (
    <div aria-hidden className="vibe-mist" style={{ position: 'absolute', left: '-10%', right: '-10%', bottom, height: h,
      background: `radial-gradient(70% 100% at 50% 100%, ${color}, transparent 74%)`,
      filter: `blur(${blur}px)`, opacity: op, animationDuration: dur + 's', animationDelay: delay + 's', pointerEvents: 'none' }} />
  );
}

/* ---- SparkleField: scattered crystalline glints (winter ice) ---- */
function SparkleField({ n = 12 }) {
  const sp = React.useMemo(() => Array.from({ length: n }, (_, i) => ({
    left: (i * 57 + 9) % 96, top: (i * 41 + 11) % 60, size: 2 + (i * 5) % 3,
    dur: 2.4 + (i * 7) % 4, delay: -((i * 3) % 7),
  })), [n]);
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {sp.map((s, i) => (
        <span key={i} className="vibe-twinkle" style={{ position: 'absolute', left: s.left + '%', top: s.top + '%',
          width: s.size, height: s.size, borderRadius: '50%', background: '#fff',
          boxShadow: '0 0 6px rgba(255,255,255,.95), 0 0 2px #fff',
          animationDuration: s.dur + 's', animationDelay: s.delay + 's' }} />
      ))}
    </div>
  );
}

/* ---- SeasonSky: each season is its own world, built in the SAME idiom as
   DaySky / AuroraSky — soft tinted light-ray "curtains" drifting in 3D over a
   sky gradient, a glowing breathing sun, soft haze, seasonal particles, and a
   tall smooth fade into cream (NO hard horizon line).
   spring → soft dawn: gentle green / rose / lavender light, blossom drift.
   autumn → golden hour: warm amber light shafts, leaves on the wind.
   winter → cold clarity: pale ice light, a haloed sun, multi-depth snow + sparkle. ---- */
const SEASON_SKY = {
  spring: {
    bg: 'linear-gradient(180deg,#BCDBEC 0%,#CFE2D8 32%,#E1EBD6 60%,#EAEEE2 100%)',
    sun: 'radial-gradient(circle, rgba(255,253,244,.96) 0%, rgba(232,240,212,.46) 42%, transparent 72%)',
    sunX: '64%',
    hues: [['rgba(224,244,210,1)', 'rgba(146,202,128,.64)'],
           ['rgba(255,250,244,1)', 'rgba(244,206,216,.58)'],
           ['rgba(244,250,224,1)', 'rgba(198,222,150,.54)']],
    clouds: [{ top: '30%', size: 120, op: .5, dur: 80, delay: 0 }, { top: '52%', size: 88, op: .38, dur: 100, delay: -36 }],
    cloudTone: 'rgba(255,255,255,.92)',
    moteTone: 'rgba(200,224,180,.85)',
  },
  autumn: {
    bg: 'linear-gradient(180deg,#E89B6A 0%,#F2B57E 30%,#F8D6A6 60%,#F7E8D7 100%)',
    sun: 'radial-gradient(circle, rgba(255,240,210,.98) 0%, rgba(246,176,116,.5) 40%, transparent 74%)',
    sunX: '32%',
    hues: [['rgba(255,236,200,1)', 'rgba(244,176,110,.8)'],
           ['rgba(255,222,172,1)', 'rgba(232,150,86,.72)'],
           ['rgba(255,246,228,1)', 'rgba(250,206,150,.64)']],
    clouds: [{ top: '26%', size: 132, op: .5, dur: 86, delay: 0 }, { top: '48%', size: 94, op: .38, dur: 106, delay: -42 }],
    cloudTone: 'rgba(255,244,228,.85)',
    moteTone: 'rgba(255,214,150,.82)',
  },
  winter: {
    bg: 'linear-gradient(180deg,#94A9C8 0%,#B7C8E1 34%,#D4DFEF 64%,#E6EDF7 100%)',
    sun: 'radial-gradient(circle, rgba(255,255,255,.95) 0%, rgba(216,230,246,.5) 42%, transparent 72%)',
    sunX: '50%',
    hues: [['rgba(255,255,255,1)', 'rgba(214,228,244,.62)'],
           ['rgba(240,246,252,1)', 'rgba(182,202,226,.56)'],
           ['rgba(228,238,250,1)', 'rgba(150,176,210,.5)']],
    clouds: [{ top: '40%', size: 150, op: .4, dur: 112, delay: 0 }],
    cloudTone: 'rgba(244,248,253,.9)',
  },
};

function SeasonSky({ season = 'spring', height = 250, fade = true, tilt = true, children, style }) {
  const c = SEASON_SKY[season] || SEASON_SKY.spring;
  const [A, B, C] = c.hues;
  const rays = [
    { left: '-8%', width: '30%', height: '118%', top: '-16%', rot: -22, skew: -12, hue: A, blur: 2, op: .82, dur: 21, delay: 0, depth: 70 },
    { left: '16%', width: '22%', height: '104%', top: '-12%', rot: -8, skew: -5, hue: B, blur: 3, op: .74, dur: 26, delay: -6, depth: 34 },
    { left: '40%', width: '26%', height: '120%', top: '-18%', rot: 5, skew: 6, hue: A, blur: 2, op: .84, dur: 23, delay: -3, depth: 95 },
    { left: '64%', width: '20%', height: '102%', top: '-10%', rot: 16, skew: 9, hue: C, blur: 3.2, op: .72, dur: 28, delay: -9, depth: 26 },
    { left: '78%', width: '30%', height: '116%', top: '-15%', rot: 26, skew: 13, hue: B, blur: 2, op: .8, dur: 20, delay: -5, depth: 80 },
  ];
  const Body = <React.Fragment>{rays.map((r, i) => <AuroraCurtain key={i} {...r} />)}</React.Fragment>;

  return (
    <div style={{ position: 'relative', height, overflow: 'hidden', background: c.bg, ...style }}>
      {/* seasonal sun + glow (breathing) */}
      <div className="vibe-breathe" style={{ position: 'absolute', top: '-12%', left: c.sunX, width: 212, height: 212,
        transform: 'translateX(-50%)', borderRadius: '50%', pointerEvents: 'none', background: c.sun }} />
      {/* light curtains, drifting in 3D */}
      {tilt ? <TiltScene max={10}><Parallax depth={18} z={0} style={{ inset: 0 }}>{Body}</Parallax></TiltScene> : Body}
      {/* soft drifting haze / clouds */}
      {(c.clouds || []).map((cl, i) => (
        <div key={'sc' + i} className="vibe-cloud" style={{ position: 'absolute', top: cl.top, left: 0,
          opacity: cl.op, animationDuration: cl.dur + 's', animationDelay: cl.delay + 's', pointerEvents: 'none' }}>
          <div style={{ width: cl.size, height: cl.size * .38, borderRadius: '50%',
            background: c.cloudTone || 'rgba(255,255,255,.9)', filter: 'blur(8px)' }} />
        </div>
      ))}
      {/* rising seasonal motes (pollen / dust) */}
      {c.moteTone && <Motes n={12} tone={c.moteTone} />}
      {/* seasonal particles */}
      {season === 'spring' && (
        <React.Fragment>
          <FallingBits n={7} kind="leaf" colors={['#8FBF6E', '#A9D08A', '#7DB36A']} height={height} swayScale={1.4} op={.78} />
          <FallingBits n={12} kind="petal" colors={['#F4C9D8', '#FBE3EC', '#FFFFFF', '#F7D9E4']} height={height} op={.85} swayScale={1.4} />
        </React.Fragment>
      )}
      {season === 'autumn' && (
        <React.Fragment>
          <FallingBits n={7} kind="leaf" colors={['#C98A5A', '#A66A40', '#8A5638']} height={height}
            blur={2} sizeScale={1.5} durScale={1.25} swayScale={1.7} gust op={.68} />
          <FallingBits n={12} kind="leaf" colors={['#E98C5E', '#F6B17A', '#D8824A', '#C56A45']} height={height}
            swayScale={1.5} gust op={.9} />
        </React.Fragment>
      )}
      {season === 'winter' && (
        <React.Fragment>
          <FallingBits n={10} kind="snow" colors={['#FFFFFF', '#E6EDF7']} height={height}
            blur={2.5} sizeScale={1.8} durScale={1.5} swayScale={1.4} op={.85} />
          <FallingBits n={20} kind="snow" colors={['#FFFFFF', '#E6EDF7', '#C9D6E8']} height={height} op={.95} />
          <SparkleField n={12} />
        </React.Fragment>
      )}
      {/* tall, soft fade into the season's cream — no hard horizon line */}
      {fade && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '54%', pointerEvents: 'none',
        background: 'linear-gradient(to bottom, transparent, var(--cream) 90%)' }} />}
      {children}
    </div>
  );
}

/* ---- SkyHeader: day/night switcher with a crossfade between the two ---- */
function SkyHeader({ mode = 'night', height = 252, fade = true, tilt = true, children, style }) {
  return (
    <div style={{ position: 'relative', height, ...style }}>
      <div className="vibe-sky-fade" style={{ position: 'absolute', inset: 0, opacity: mode === 'night' ? 1 : 0 }}>
        <AuroraSky height={height} fade={fade} tilt={tilt} />
      </div>
      <div className="vibe-sky-fade" style={{ position: 'absolute', inset: 0, opacity: mode === 'day' ? 1 : 0 }}>
        <DaySky variant="day" height={height} fade={fade} tilt={tilt} />
      </div>
      <div className="vibe-sky-fade" style={{ position: 'absolute', inset: 0, opacity: mode === 'sommer' ? 1 : 0 }}>
        <DaySky variant="sommer" height={height} fade={fade} tilt={tilt} />
      </div>
      {['spring', 'autumn', 'winter'].map(s => (
        <div key={s} className="vibe-sky-fade" style={{ position: 'absolute', inset: 0, opacity: mode === s ? 1 : 0 }}>
          <SeasonSky season={s} height={height} fade={fade} />
        </div>
      ))}
      {children}
    </div>
  );
}

/* ---- AmbientSky: subtle full-bleed atmosphere behind content.
   night → twinkling stars on the (navy) canvas; day → soft drifting clouds. ---- */
function AmbientSky({ mode = 'night' }) {
  const stars = React.useMemo(() => Array.from({ length: 40 }, (_, i) => ({
    left: (i * 47 + 11) % 98, top: (i * 71 + 13) % 100, size: 1 + (i * 5) % 3,
    dur: 2.5 + (i * 7) % 6, delay: -((i * 3) % 9),
  })), []);
  const clouds = React.useMemo(() => Array.from({ length: 5 }, (_, i) => ({
    top: (i * 23 + 8) % 92, size: 120 + (i * 37) % 110, op: .5 - (i % 3) * .12,
    dur: 70 + (i * 17) % 60, delay: -((i * 19) % 60),
  })), []);
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {/* night stars */}
      <div className="vibe-sky-fade" style={{ position: 'absolute', inset: 0, opacity: mode === 'night' ? 1 : 0 }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(130% 80% at 50% 120%, rgba(20,32,72,.5), transparent 60%)' }} />
        {stars.map((s, i) => (
          <span key={'ams' + i} className="vibe-twinkle" style={{ position: 'absolute', left: s.left + '%', top: s.top + '%',
            width: s.size, height: s.size, borderRadius: '50%', background: 'rgba(220,235,255,.9)',
            boxShadow: '0 0 5px rgba(200,224,255,.8)', animationDuration: s.dur + 's', animationDelay: s.delay + 's' }} />
        ))}
      </div>
      {/* day / sommer clouds */}
      <div className="vibe-sky-fade" style={{ position: 'absolute', inset: 0, opacity: (mode === 'day' || mode === 'sommer') ? 1 : 0 }}>
        {clouds.map((c, i) => (
          <div key={'amc' + i} className="vibe-cloud" style={{ position: 'absolute', top: c.top + '%', left: 0,
            opacity: c.op, animationDuration: c.dur + 's', animationDelay: c.delay + 's' }}>
            <div style={{ width: c.size, height: c.size * .36, borderRadius: '50%', background: 'rgba(255,255,255,.85)',
              filter: 'blur(9px)' }} />
          </div>
        ))}
      </div>
      {/* seasonal drift — petals / leaves / snow, kept faint behind content */}
      {[['spring', 'petal', ['#F2C2D4', '#F7DCE6', '#FFFFFF'], 9],
        ['autumn', 'leaf', ['#E28C6E', '#F6B17A', '#A88D6B'], 9],
        ['winter', 'snow', ['#FFFFFF', '#E6EDF7', '#C9D6E8'], 13]].map(([s, kind, cols, n]) => (
        <div key={s} className="vibe-sky-fade" style={{ position: 'absolute', inset: 0, opacity: mode === s ? 0.7 : 0 }}>
          <FallingBits n={n} kind={kind} colors={cols} height={720} />
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { Motes, NatureBg, TiltScene, Parallax, GlassPill, BreathOrb, BackBtn, TiltCard, LivingBg, AuroraSky, DaySky, SkyHeader, AmbientSky, AuroraCurtain, HigherSelfOrb, photoURL, PH, Conifer, TreeLine, FallingBits, SeasonSky, SEASON_SKY, SunRays, Ridge, MistBank, SparkleField });
