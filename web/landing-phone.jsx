/* ============================================================
   VIBE — Live "stemninger" (seasonal modes) showcase
   Renders the REAL app Home screen (HomeScreen + TabBar from the
   app UI kit) inside a phone bezel, so the marketing mockup is
   1:1 with the prototype — same animated sky, mood chips, energy
   rings and floating nav bar. Retints to any of the six seasons
   by applying that season's token set, exactly as the product does.
   ============================================================ */

/* ---- the retinting phone: the actual product Home screen ---- */
function SeasonPhone({ season, onPick, scale = 0.82 }) {
  const night = season.key === 'night';
  return (
    <div style={{ width: 380 * scale, height: 800 * scale, flex: '0 0 auto' }}>
      <div style={{ width: 380, height: 800, transform: `scale(${scale})`, transformOrigin: 'top left',
        transition: 'filter .5s var(--ease-calm)' }}>
        <div style={{ ...season.tok }}>
          <PhoneFrame dark={night}>
            <HomeScreen mode={season.key} onSetMode={onPick} nav={() => {}} onOpenPlayer={() => {}} />
            <TabBar active="home" onChange={() => {}} />
          </PhoneFrame>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   The full section: copy + switcher + retinting phone
   ============================================================ */
function SeasonShowcase() {
  const [key, setKey] = useLS('day');
  const season = SEASONS.find(s => s.key === key) || SEASONS[0];
  return (
    <section id="stemninger" style={{ position: 'relative', padding: '88px 24px 96px', overflow: 'hidden',
      minHeight: '100svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center',
      background: 'linear-gradient(180deg, var(--cream-deep) 0%, var(--cream) 100%)', transition: 'background .6s var(--ease-calm)' }}>
      {/* soft season-tinted atmosphere */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: .9, transition: 'background .6s var(--ease-calm)',
        background: `radial-gradient(60% 50% at 78% 18%, ${season.sceneTint}, transparent 62%)` }} />
      <div style={{ position: 'relative', maxWidth: 1180, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 360px', gap: 64, alignItems: 'center' }}>
        <div>
          <div className="vibe-eyebrow" style={{ marginBottom: 16 }}>stemninger</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(34px,3.6vw,50px)',
            lineHeight: 1.04, letterSpacing: '-.015em', color: 'var(--ink)', margin: 0 }}>
            en app tilpasset deg og<br />ditt behov, her og nå.
          </h2>

          {/* big season selector */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 30 }}>
            {SEASONS.map(s => {
              const on = s.key === key;
              return (
                <button key={s.key} onClick={() => setKey(s.key)} className="vibe-press"
                  style={{ display: 'flex', alignItems: 'center', gap: 9, cursor: 'pointer',
                    padding: '10px 16px 10px 11px', borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-ui)',
                    fontSize: 14.5, fontWeight: 600, color: on ? '#fff' : 'var(--ink-2)',
                    background: on ? s.swatch : 'var(--surface)',
                    border: '1px solid ' + (on ? 'transparent' : 'var(--hairline)'),
                    boxShadow: on ? '0 8px 22px rgba(14,22,46,.16)' : 'var(--sh-xs)',
                    transition: 'all .3s var(--ease-calm)' }}>
                  <span style={{ width: 26, height: 26, borderRadius: '50%', display: 'grid', placeItems: 'center',
                    background: on ? 'rgba(255,255,255,.25)' : s.swatch }}>
                    <Icon name={s.icon} size={14} color="#fff" /></span>
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* active season caption */}
          <div key={season.key} className="season-caption" style={{ display: 'flex', alignItems: 'flex-start', gap: 14,
            padding: '18px 20px', borderRadius: 'var(--r-lg)', background: 'var(--surface)', border: '1px solid var(--hairline)',
            boxShadow: 'var(--sh-sm)', maxWidth: 440 }}>
            <span style={{ width: 44, height: 44, flex: '0 0 auto', borderRadius: '50%', display: 'grid', placeItems: 'center',
              background: season.swatch, boxShadow: 'var(--sh-sm)' }}>
              <Icon name={season.icon} size={20} color="#fff" /></span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, color: 'var(--ink)', lineHeight: 1.1 }}>
                {season.label} <span style={{ color: 'var(--ink-3)', fontStyle: 'italic' }}>· {season.no}</span></div>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--ink-2)', margin: '6px 0 0', lineHeight: 1.5 }}>{season.blurb}</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <SeasonPhone season={season} onPick={setKey} />
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { SeasonPhone, SeasonShowcase });
