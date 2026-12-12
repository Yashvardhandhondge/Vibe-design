/* ============================================================
   VIBE — "pust med oss" breathing pacer
   The four-petal logo mark becomes a calm breathing guide:
   4s inn · 2s hold · 4s ut · 2s hvil, with emanating ripples.
   Reduced-motion safe (holds a still, open state).
   ============================================================ */
const BREATH_PHASES = [
  { key: 'in',   label: 'pust inn', sub: 'fire sekunder', scale: 1.18, dur: 4000 },
  { key: 'hold', label: 'hold',     sub: 'et øyeblikk',   scale: 1.18, dur: 2000 },
  { key: 'out',  label: 'pust ut',  sub: 'slipp taket',   scale: 0.82, dur: 4000 },
  { key: 'rest', label: 'hvil',     sub: 'kjenn etter',   scale: 0.82, dur: 2000 },
];

function BreathSection() {
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [i, setI] = useLS(0);
  useLE(() => {
    if (reduce) return;
    const t = setTimeout(() => setI((i + 1) % BREATH_PHASES.length), BREATH_PHASES[i].dur);
    return () => clearTimeout(t);
  }, [i, reduce]);
  const p = BREATH_PHASES[i];
  const scale = reduce ? 1.05 : p.scale;

  return (
    <section id="pust" style={{ position: 'relative', overflow: 'hidden', background: 'var(--cream-hi)',
      minHeight: '100svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: '96px 24px 104px', textAlign: 'center' }}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0,
        background: 'radial-gradient(60% 55% at 50% 18%, rgba(192,176,245,.26), transparent 64%), radial-gradient(50% 45% at 12% 92%, rgba(154,161,219,.18), transparent 62%)' }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 640, margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(30px,3.2vw,44px)',
          lineHeight: 1.06, letterSpacing: '-.015em', color: 'var(--ink)', margin: 0 }}>
          Prøv selv. <span style={{ fontStyle: 'italic', color: 'var(--brand-violet)' }}>Følg rytmen.</span></h2>
      </div>

      {/* frosted-glass pacer module */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 520, margin: '36px auto 0', borderRadius: 32, padding: '28px 28px 24px',
        background: 'var(--surface)', border: '1px solid var(--hairline)',
        boxShadow: 'var(--sh-lg)' }}>
        <div style={{ position: 'relative', height: 300, display: 'grid', placeItems: 'center' }}>
          {!reduce && [0, 1, 2].map(n => (
            <span key={n} className="breath-ripple" style={{ position: 'absolute', width: 210, height: 210, borderRadius: '50%',
              border: '1.5px solid rgba(192,176,245,.55)', animationDelay: `${n * 4}s` }} />
          ))}
          <span className="breath-glow" style={{ position: 'absolute', width: 260, height: 260, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(192,176,245,.42), rgba(154,161,219,.18) 55%, transparent 72%)' }} />
          <img src="assets/vibe-mark.png" alt="VIBE" style={{ position: 'relative', width: 124,
            transform: `scale(${scale})`,
            transition: reduce ? 'none' : `transform ${p.dur}ms cubic-bezier(0.42,0,0.58,1)`,
            filter: 'drop-shadow(0 14px 36px rgba(154,161,219,.4))' }} />
        </div>
        <div style={{ position: 'relative', minHeight: 44 }}>
          <div key={p.key} className="breath-label" style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--ink)' }}>
            {p.label}
            {p.sub && <span style={{ fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--ink-3)', marginLeft: 12 }}>{p.sub}</span>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Ambient drifting four-petal seed motifs — quiet background
   calm. Deterministic placement; gated for reduced-motion.
   ============================================================ */
function AmbientPetals({ count = 7, opacity = 0.12 }) {
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return null;
  const seeds = [
    { l: 6, t: 18, s: 54, d: 0, dur: 23 },
    { l: 47, t: 8, s: 30, d: 9, dur: 25 }, { l: 58, t: 72, s: 46, d: 2, dur: 30 },
    { l: 74, t: 30, s: 34, d: 6, dur: 26 }, { l: 88, t: 58, s: 58, d: 11, dur: 24 },
    { l: 50, t: 44, s: 26, d: 14, dur: 28 }, { l: 14, t: 40, s: 42, d: 7, dur: 31 },
    { l: 32, t: 86, s: 32, d: 3, dur: 29 }, { l: 66, t: 16, s: 40, d: 12, dur: 25 },
    { l: 82, t: 84, s: 28, d: 5, dur: 33 }, { l: 4, t: 78, s: 36, d: 16, dur: 27 },
  ].slice(0, count);
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {seeds.map((p, i) => (
        <img key={i} src="assets/vibe-mark.png" alt="" className="petal-drift"
          style={{ position: 'absolute', left: `${p.l}%`, top: `${p.t}%`, width: p.s, opacity,
            animationDelay: `${p.d}s`, animationDuration: `${p.dur}s` }} />
      ))}
    </div>
  );
}

Object.assign(window, { BreathSection, AmbientPetals });
