/* ============================================================
   VIBE Web UI Kit — content sections
   CategoryGrid, StatsBand, CTABand
   ============================================================ */

function SectionTitle({ children }) {
  return <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 34,
    letterSpacing: '-.01em', color: 'var(--ink)', textAlign: 'center', margin: '0 0 30px' }}>{children}</h2>;
}

function CategoryGrid() {
  const cats = [
    { ic: 'moon', t: 'Tilstedeværelse', d: 'Kom hjem til øyeblikket', c: 'presence' },
    { ic: 'wind', t: 'Pust', d: 'Finn ro gjennom pusten', c: 'breath' },
    { ic: 'bed', t: 'Hvile & restitusjon', d: 'Sov dypere. Lev bedre.', c: 'rest' },
    { ic: 'activity', t: 'Bevegelse', d: 'Styrk kroppen. Balansér energi.', c: 'move' },
    { ic: 'audio-lines', t: 'Lyd', d: 'Helende toner for ro', c: 'sound' },
    { ic: 'sparkles', t: 'AI Veiviser', d: 'Din personlige guide', c: 'guide' },
  ];
  return (
    <section style={{ maxWidth: 1180, margin: '0 auto', padding: '40px 24px' }}>
      <SectionTitle>Utforsk det som gir deg balanse</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 16 }}>
        {cats.map(c => (
          <div key={c.t} className="vibe-card" style={{ background: 'var(--surface)', borderRadius: 18,
            padding: 18, boxShadow: 'var(--sh-sm)', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ width: 42, height: 42, borderRadius: '50%', display: 'grid', placeItems: 'center',
              background: `var(--c-${c.c}-bg)`, color: `var(--c-${c.c})` }}>
              <Icon name={c.ic} size={21} /></span>
            <div>
              <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14.5, color: 'var(--ink)' }}>{c.t}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', marginTop: 4, lineHeight: 1.4 }}>{c.d}</div>
            </div>
            <a href="#" style={{ marginTop: 'auto', textDecoration: 'none', fontFamily: 'var(--font-ui)',
              fontSize: 12.5, fontWeight: 600, color: 'var(--brand-violet)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              Utforsk <Icon name="arrow-right" size={13} /></a>
          </div>
        ))}
      </div>
    </section>
  );
}

function StatsBand() {
  const tiles = [['7t 24m', 'Total tid'], ['79/100', 'Gj.sn. energi'], ['12', 'Økter'], ['5', 'Dager på rad']];
  const props = [
    ['heart', 'Personlig', 'Innsikt som gir mening for ditt liv.'],
    ['sparkles', 'Intelligent', 'AI som tilpasser opplevelsen til deg.'],
    ['audio-lines', 'Vitenskapelig', 'Bygget på forskning og evidens.'],
    ['leaf', 'Helhetlig', 'Fokus på alt som påvirker din energi.'],
    ['lock', 'Trygg & privat', 'Dine data er dine. Alltid.'],
  ];
  const line = [40, 52, 46, 64, 58, 78, 72, 90];
  const pts = line.map((v, i) => `${(i / (line.length - 1)) * 100},${100 - v}`).join(' ');
  const days = ['M', 'T', 'O', 'T', 'F', 'L', 'S'];
  return (
    <section style={{ maxWidth: 1180, margin: '0 auto', padding: '30px 24px' }}>
      <div style={{ background: 'var(--surface-soft)', border: '1px solid var(--hairline-2)', borderRadius: 28,
        padding: 34, display: 'grid', gridTemplateColumns: '1fr 1px 1.15fr', gap: 36, alignItems: 'center' }}>
        {/* left: din fremgang */}
        <div>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 16, color: 'var(--ink)' }}>Din fremgang</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', marginBottom: 18 }}>Siste 7 dager</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginBottom: 18 }}>
            {tiles.map(([v, k]) => (
              <div key={k} style={{ background: 'var(--surface)', borderRadius: 14, padding: '12px 10px', boxShadow: 'var(--sh-xs)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)', lineHeight: 1 }}>{v}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'var(--ink-3)', marginTop: 5 }}>{k}</div>
              </div>
            ))}
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: 80 }}>
            <defs><linearGradient id="slg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="rgba(150,134,201,.3)" /><stop offset="1" stopColor="rgba(150,134,201,0)" /></linearGradient></defs>
            <polyline points={`0,100 ${pts} 100,100`} fill="url(#slg)" />
            <polyline points={pts} fill="none" stroke="var(--brand-violet)" strokeWidth="2"
              strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
            {days.map((d, i) => <span key={i} style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--ink-3)' }}>{d}</span>)}
          </div>
        </div>
        <div style={{ background: 'var(--hairline-2)', height: '100%', width: 1 }} />
        {/* right: value props */}
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 24, color: 'var(--ink)', margin: '0 0 22px' }}>
            Derfor elsker våre brukere VIBE</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
            {props.map(([ic, t, d]) => (
              <div key={t} style={{ flex: 1, textAlign: 'center' }}>
                <span style={{ display: 'inline-grid', placeItems: 'center', width: 38, height: 38, marginBottom: 10, color: 'var(--brand-violet)' }}>
                  <Icon name={ic} size={22} /></span>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 12.5, color: 'var(--ink)' }}>{t}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'var(--ink-3)', marginTop: 5, lineHeight: 1.45 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTABand() {
  return (
    <section style={{ maxWidth: 1180, margin: '0 auto', padding: '24px 24px 10px' }}>
      <div style={{ background: 'var(--grad-brand-soft)', borderRadius: 28, padding: '34px 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, color: 'var(--ink)', margin: 0 }}>
            Små valg. Stor forskjell.</h2>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 15, color: 'var(--ink-2)', margin: '8px 0 0' }}>
            Start reisen mot mer energi, ro og tilstedeværelse i dag.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <button className="vibe-press" style={{ border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)',
            fontWeight: 600, fontSize: 15, color: 'var(--on-brand)', background: 'var(--grad-brand)',
            borderRadius: 'var(--r-pill)', padding: '14px 28px', boxShadow: 'var(--sh-glow)' }}>Kom i gang gratis</button>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-2)', maxWidth: 160 }}>
            Ingen bindingstid. Avslutt når du vil.</span>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { CategoryGrid, StatsBand, CTABand, SectionTitle });
