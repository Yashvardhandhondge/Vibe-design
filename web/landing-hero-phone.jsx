/* ============================================================
   VIBE — Hero phone mockup
   A faithful recreation of the app's SESSION DETAIL screen
   (Morgenfokus), shown inside a phone bezel for the landing hero.
   Reuses the app's real motion: pointer-driven 3D tilt + depth
   parallax (TiltScene/Parallax), floating frosted glass pills,
   Ken-Burns forest backdrop and drifting motes.
   Self-contained so the marketing page needs no app imports.
   ============================================================ */

/* ---- pointer-driven 3D tilt scene (ported from app atmosphere) ---- */
function HeroTilt({ children, max = 9, style }) {
  const ref = useLR(null);
  useLE(() => {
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
    <div ref={ref} style={{ position: 'absolute', inset: 0, perspective: 900, zIndex: 8,
      '--mx': 0, '--my': 0, '--rx': '0deg', '--ry': '0deg', ...style }}>
      <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d',
        transform: 'rotateX(var(--rx)) rotateY(var(--ry))', transition: 'transform .25s var(--ease-calm)' }}>
        {children}
      </div>
    </div>
  );
}

/* ---- parallax layer inside HeroTilt ---- */
function HeroParallax({ depth = 24, z = 0, children, style }) {
  return (
    <div style={{ position: 'absolute', transformStyle: 'preserve-3d',
      transform: `translate3d(calc(var(--mx) * ${depth}px), calc(var(--my) * ${depth}px), ${z}px)`,
      transition: 'transform .25s var(--ease-calm)', ...style }}>{children}</div>
  );
}

/* ---- frosted floating glass pill with progress (ported from app) ---- */
function HeroGlassPill({ icon, label, progress = 72, accent = '#9CE8B4', delay = 0, w = 94, h = 118 }) {
  return (
    <div className="vibe-float" style={{ width: w, height: h, borderRadius: 22, position: 'relative', overflow: 'hidden',
      background: 'rgba(18,28,48,.32)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
      border: '1px solid rgba(255,255,255,.32)', animationDelay: delay + 's',
      boxShadow: '0 16px 34px rgba(8,12,24,.42), inset 0 1px 0 rgba(255,255,255,.3)' }}>
      <div style={{ position: 'absolute', top: -22, left: '50%', transform: 'translateX(-50%)', width: 84, height: 84,
        borderRadius: '50%', background: `radial-gradient(circle, ${accent}77, transparent 70%)`, pointerEvents: 'none' }} />
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', gap: 9, height: '100%', padding: 10, boxSizing: 'border-box', color: '#fff' }}>
        <span style={{ width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center',
          background: `${accent}2E`, border: `1.5px solid ${accent}` }}>
          <Icon name={icon} size={18} color="#fff" /></span>
        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, lineHeight: 1.2 }}>{label}</span>
        <div style={{ width: 44, height: 4, borderRadius: 2, background: 'rgba(255,255,255,.28)', overflow: 'hidden' }}>
          <div style={{ width: progress + '%', height: '100%', borderRadius: 2, background: accent, boxShadow: `0 0 8px ${accent}` }} />
        </div>
      </div>
    </div>
  );
}

/* ---- drifting motes (ported from app) ---- */
function HeroMotes({ n = 11, tone = 'rgba(255,255,255,.6)' }) {
  const seeds = React.useMemo(() => Array.from({ length: n }, (_, i) => ({
    left: Math.round((i * 67 + 13) % 100),
    size: 2 + ((i * 7) % 4),
    dur: 9 + ((i * 5) % 11),
    delay: -((i * 3) % 14),
    drift: ((i % 5) - 2) * 14,
  })), [n]);
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 6 }}>
      {seeds.map((s, i) => (
        <span key={i} className="vibe-mote" style={{ position: 'absolute', left: s.left + '%', bottom: -10,
          width: s.size, height: s.size, borderRadius: '50%', background: tone, filter: 'blur(.4px)',
          '--drift': s.drift + 'px', animationDuration: s.dur + 's', animationDelay: s.delay + 's' }} />
      ))}
    </div>
  );
}

/* ---- instructor avatar with initials ---- */
function HeroAvatar({ initials = 'IS', size = 36 }) {
  return (
    <span style={{ width: size, height: size, flex: '0 0 auto', borderRadius: '50%', background: 'var(--grad-brand)',
      display: 'grid', placeItems: 'center', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 600,
      fontSize: size * 0.36, letterSpacing: '.02em' }}>{initials}</span>
  );
}

/* ============================================================
   The hero phone — app's Session Detail (Morgenfokus), day theme
   ============================================================ */
function HeroSessionPhone() {
  const dayTok = (SEASONS.find(s => s.key === 'day') || SEASONS[0]).tok;
  const tags = ['Fokus', 'Pust', 'Morgen'];
  return (
    <div className="hero-phone-bob" style={{ width: 312, borderRadius: 48, padding: 11, background: '#0c0e14',
      boxShadow: '0 44px 96px rgba(14,22,46,.36), 0 10px 28px rgba(14,22,46,.24)', flex: '0 0 auto' }}>
      <div style={{ ...dayTok, position: 'relative', borderRadius: 38, overflow: 'hidden', height: 636,
        fontFamily: 'var(--font-ui)' }}>

        {/* ---- forest backdrop (Ken-Burns) + scrim ---- */}
        <div style={{ position: 'absolute', inset: 0, background: '#0a0e1c' }}>
          <img src="assets/nordic-forest.jpg" alt="" className="vibe-kenburns"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(10,14,28,.55), transparent 56%)' }} />
        </div>

        <HeroMotes n={11} />

        {/* ---- floating 3D glass pills (tilt + parallax) ---- */}
        <HeroTilt max={9}>
          <HeroParallax depth={30} z={40} style={{ top: '20%', right: '8%' }}>
            <HeroGlassPill icon="droplet" label="Pust" progress={78} accent="#9CE8B4" delay={0} />
          </HeroParallax>
          <HeroParallax depth={20} z={20} style={{ top: '40%', left: '7%' }}>
            <HeroGlassPill icon="sprout" label="Ro" progress={64} accent="#8FB9E8" delay={1.2} />
          </HeroParallax>
          <HeroParallax depth={26} z={30} style={{ top: '13%', right: '34%' }}>
            <HeroGlassPill icon="sun" label="Energi" progress={88} accent="#E8CF8F" delay={2.1} />
          </HeroParallax>
        </HeroTilt>

        {/* ---- status bar + notch ---- */}
        <div style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)',
          width: 104, height: 28, borderRadius: 16, background: '#0c0e14', zIndex: 30 }} />
        <div style={{ position: 'absolute', top: 16, left: 0, right: 0, zIndex: 20, display: 'flex',
          justifyContent: 'space-between', alignItems: 'center', padding: '0 24px', fontSize: 12.5, fontWeight: 600, color: '#fff' }}>
          <span style={{ textShadow: '0 1px 4px rgba(0,0,0,.4)' }}>9:41</span>
          <span style={{ display: 'flex', gap: 5, alignItems: 'center', filter: 'drop-shadow(0 1px 3px rgba(0,0,0,.4))' }}>
            <Icon name="signal" size={14} color="#fff" />
            <Icon name="wifi" size={14} color="#fff" />
            <Icon name="battery-full" size={16} color="#fff" />
          </span>
        </div>

        {/* ---- top controls (back + favourite) ---- */}
        <div style={{ position: 'absolute', top: 52, left: 18, right: 18, display: 'flex',
          justifyContent: 'space-between', zIndex: 25 }}>
          <span className="vibe-press" style={{ width: 38, height: 38, borderRadius: '50%', cursor: 'pointer',
            background: 'rgba(255,255,255,.16)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,.25)', display: 'grid', placeItems: 'center' }}>
            <Icon name="chevron-left" size={21} color="#fff" /></span>
          <span className="vibe-press" style={{ width: 38, height: 38, borderRadius: '50%', cursor: 'pointer',
            background: 'rgba(255,255,255,.9)', border: 'none', display: 'grid', placeItems: 'center' }}>
            <Icon name="heart" size={18} color="var(--ink-2)" /></span>
        </div>

        {/* ---- frosted bottom sheet ---- */}
        <div className="hero-sheet-rise" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 25,
          background: 'rgba(247,249,252,.86)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
          borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: '20px 20px 26px',
          borderTop: '1px solid rgba(255,255,255,.5)', boxShadow: '0 -10px 40px rgba(8,12,24,.3)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'var(--accent-soft)',
            border: '1px solid var(--accent-bd)', borderRadius: 'var(--r-pill)', padding: '6px 13px', marginBottom: 13 }}>
            <Icon name="hand" size={15} color="var(--accent)" />
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)', whiteSpace: 'nowrap' }}>Enkel · Nybegynner</span>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 28, lineHeight: 1.05, color: 'var(--ink)' }}>Morgenfokus</div>
          <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 4 }}>Pust &amp; tilstedeværelse · 5 min</div>

          <div style={{ display: 'flex', gap: 8, marginTop: 13, flexWrap: 'wrap' }}>
            {tags.map(t => (
              <span key={t} style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink-2)', background: 'var(--surface)',
                border: '1px solid var(--hairline)', borderRadius: 'var(--r-pill)', padding: '6px 13px' }}>{t}</span>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginTop: 15 }}>
            <HeroAvatar initials="IS" size={38} />
            <div>
              <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--ink)' }}>Ingrid Solberg</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>pustelærer</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 11, marginTop: 18 }}>
            <span className="vibe-press" style={{ flex: 1, cursor: 'pointer', fontWeight: 600, fontSize: 15, color: 'var(--on-brand)',
              background: 'var(--grad-brand)', borderRadius: 'var(--r-pill)', padding: '15px', display: 'flex',
              alignItems: 'center', justifyContent: 'center', gap: 9, boxShadow: 'var(--sh-glow)' }}>
              <Icon name="play" size={16} color="var(--on-brand)" /> Start økt</span>
            <span className="vibe-press" style={{ cursor: 'pointer', border: '1.5px solid var(--accent-bd)',
              background: 'var(--accent-soft)', borderRadius: 'var(--r-pill)', padding: '0 18px', display: 'flex',
              alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 14, color: 'var(--accent)' }}>
              <Icon name="wind" size={16} color="var(--accent)" /> Pust</span>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { HeroSessionPhone });
