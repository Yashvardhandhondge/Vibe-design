/* ============================================================
   VIBE Web UI Kit — header, hero, dashboard mock, footer
   ============================================================ */
const { useState: useWS, useEffect: useWE, useRef: useWR } = React;

function Icon({ name, size = 22, color, style }) {
  const ref = useWR(null);
  useWE(() => { if (window.lucide) window.lucide.createIcons(); }, [name]);
  return <span ref={ref} className="vibe-ic" style={{ width: size, height: size, color, ...style }}
    dangerouslySetInnerHTML={{ __html: `<i data-lucide="${name}"></i>` }} />;
}

function Wordmark({ size = 26 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      <img src="../../assets/vibe-mark.png" alt="" style={{ width: size * 1.25 }} />
      <span style={{ fontFamily: 'var(--font-mark)', fontWeight: 400, letterSpacing: '.4em',
        textTransform: 'uppercase', fontSize: size, color: 'var(--ink)', paddingLeft: '.4em' }}>VIBE</span>
    </span>
  );
}

function SiteHeader() {
  const nav = ['Hjem', 'Utforsk', 'AI Veiviser', 'Om VIBE', 'Priser'];
  return (
    <header style={{
      position: 'sticky', top: 16, zIndex: 60, margin: '16px auto 0', maxWidth: 1180,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: 'rgba(255,255,255,.72)', backdropFilter: 'blur(16px)',
      border: '1px solid var(--hairline-2)', borderRadius: 'var(--r-pill)',
      padding: '12px 14px 12px 24px', boxShadow: 'var(--sh-sm)'
    }}>
      <Wordmark size={22} />
      <nav style={{ display: 'flex', gap: 30 }}>
        {nav.map((n, i) => (
          <a key={n} href="#" style={{ textDecoration: 'none', fontFamily: 'var(--font-ui)',
            fontSize: 14.5, fontWeight: 500, color: i === 0 ? 'var(--ink)' : 'var(--ink-2)' }}>{n}</a>
        ))}
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <a href="#" style={{ textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 14.5,
          fontWeight: 500, color: 'var(--ink-2)' }}>Logg inn</a>
        <button className="vibe-press" style={{
          border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14.5,
          color: 'var(--on-brand)', background: 'var(--grad-brand)', borderRadius: 'var(--r-pill)',
          padding: '11px 22px', boxShadow: 'var(--sh-glow)' }}>Kom i gang</button>
      </div>
    </header>
  );
}

/* ---- compact dashboard mock for the hero ---- */
function MiniRing({ v, c, label }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <div style={{ position: 'relative', width: 46, height: 46, borderRadius: '50%',
        background: `conic-gradient(${c} ${v}%, var(--ring-track) 0)`, display: 'grid', placeItems: 'center' }}>
        <div style={{ position: 'absolute', width: 34, height: 34, borderRadius: '50%', background: '#fff' }} />
        <span style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, color: 'var(--ink)' }}>{v}</span>
      </div>
      <span style={{ fontFamily: 'var(--font-ui)', fontSize: 9.5, color: 'var(--ink-3)' }}>{label}</span>
    </div>
  );
}
function DashboardMock() {
  const line = [38, 50, 44, 60, 54, 74, 68, 86];
  const pts = line.map((v, i) => `${(i / (line.length - 1)) * 100},${100 - v}`).join(' ');
  const eb = { fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 8.5, letterSpacing: '.14em',
    textTransform: 'uppercase', color: 'var(--ink-3)' };
  return (
    <div style={{ background: 'var(--surface)', borderRadius: 16, padding: 18, width: '100%',
      boxShadow: 'var(--sh-sm)', fontFamily: 'var(--font-ui)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Icon name="sun" size={13} color="var(--c-sound)" />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--ink)', whiteSpace: 'nowrap' }}>god morgen, Malin</span>
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 9 }}>
            {['rolig', 'nøytral', 'stresset', 'bra'].map((m, i) => (
              <span key={m} style={{ fontSize: 9.5, padding: '4px 9px', borderRadius: 999,
                background: i === 0 ? 'var(--c-guide-bg)' : 'var(--surface-soft)',
                border: '1px solid ' + (i === 0 ? 'transparent' : 'var(--hairline)'),
                color: i === 0 ? 'var(--ink)' : 'var(--ink-3)' }}>{m}</span>
            ))}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={eb}>din balanse i dag</div>
          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <MiniRing v={72} c="var(--ring-fokus)" label="fokus" />
            <MiniRing v={68} c="var(--ring-ro)" label="ro" />
            <MiniRing v={81} c="var(--ring-energi)" label="energi" />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, marginTop: 16 }}>
        <div>
          <div style={eb}>dagens anbefaling</div>
          <div style={{ position: 'relative', height: 96, borderRadius: 12, overflow: 'hidden', marginTop: 8,
            backgroundImage: 'linear-gradient(135deg,#e6c178,#b48a4e 40%,#5a6b46 75%,#33402f)' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(20,18,28,.7),transparent 60%)' }} />
            <div style={{ position: 'absolute', left: 12, bottom: 10, color: '#fff' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 15 }}>Morgenfokus</div>
              <div style={{ fontSize: 9.5, opacity: .85 }}>10 min · Fokus</div>
            </div>
            <div style={{ position: 'absolute', right: 10, bottom: 10, width: 26, height: 26, borderRadius: '50%',
              background: 'rgba(255,255,255,.92)', display: 'grid', placeItems: 'center' }}>
              <svg viewBox="0 0 24 24" width="11" height="11" fill="#2C313F"><path d="M8 5v14l11-7z" /></svg>
            </div>
          </div>
        </div>
        <div>
          <div style={eb}>energi</div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: 96, marginTop: 8 }}>
            <defs><linearGradient id="wlg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="rgba(150,134,201,.3)" /><stop offset="1" stopColor="rgba(150,134,201,0)" />
            </linearGradient></defs>
            <polyline points={`0,100 ${pts} 100,100`} fill="url(#wlg)" />
            <polyline points={pts} fill="none" stroke="var(--brand-violet)" strokeWidth="2"
              strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section style={{ position: 'relative', maxWidth: 1180, margin: '0 auto', padding: '70px 24px 40px',
      display: 'grid', gridTemplateColumns: '1fr 1.05fr', gap: 48, alignItems: 'center' }}>
      {/* atmosphere */}
      <div style={{ position: 'absolute', top: -10, left: -60, width: 280, height: 280, borderRadius: '50%',
        background: 'radial-gradient(circle,rgba(157,180,136,.22),transparent 70%)', filter: 'blur(8px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 40, right: -40, width: 360, height: 360, borderRadius: '50%',
        background: 'radial-gradient(circle,rgba(168,154,214,.28),transparent 70%)', filter: 'blur(6px)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(44px,5vw,68px)',
          lineHeight: 1.02, letterSpacing: '-.015em', color: 'var(--ink)', margin: 0 }}>
          din <span style={{ color: 'var(--brand-violet)' }}>energi.</span><br />din hverdag.
        </h1>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 18, lineHeight: 1.55, color: 'var(--ink-2)',
          margin: '22px 0 30px', maxWidth: 420 }}>
          Et intelligent rom for fokus, ro og energi – tilpasset deg.</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <button className="vibe-press" style={{ border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)',
            fontWeight: 600, fontSize: 16, color: 'var(--on-brand)', background: 'var(--grad-brand)',
            borderRadius: 'var(--r-pill)', padding: '15px 30px', boxShadow: 'var(--sh-glow)' }}>Kom i gang gratis</button>
          <button className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 11, fontFamily: 'var(--font-ui)', fontSize: 15,
            fontWeight: 500, color: 'var(--ink)' }}>
            <span style={{ width: 42, height: 42, borderRadius: '50%', border: '1.5px solid var(--ink)',
              display: 'grid', placeItems: 'center' }}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="var(--ink)"><path d="M8 5v14l11-7z" /></svg>
            </span>Se hvordan VIBE fungerer</button>
        </div>
        <div style={{ display: 'flex', gap: 22, marginTop: 34, fontFamily: 'var(--font-ui)', fontSize: 13,
          color: 'var(--ink-3)', alignItems: 'center', flexWrap: 'wrap' }}>
          {[['award', '10 000+ brukere'], ['lock', 'Trygt & privat'], ['heart', 'Utviklet for velvære']].map(([ic, t], i) => (
            <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <Icon name={ic} size={15} color="var(--brand-violet)" />{t}
              {i < 2 && <span style={{ marginLeft: 8, color: 'var(--hairline)' }}>|</span>}
            </span>
          ))}
        </div>
      </div>

      <div style={{ position: 'relative' }}>
        <DashboardMock />
      </div>
    </section>
  );
}

function SiteFooter() {
  const cols = [
    ['Produkt', ['Utforsk', 'AI Veiviser', 'Priser']],
    ['Ressurser', ['Blogg', 'Guider', 'FAQ']],
    ['Om VIBE', ['Om oss', 'Vitenskap', 'Kontakt']],
  ];
  return (
    <footer style={{ borderTop: '1px solid var(--hairline-2)', marginTop: 30 }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '44px 24px 22px',
        display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr 1.1fr', gap: 28 }}>
        <div><Wordmark size={20} /></div>
        {cols.map(([h, links]) => (
          <div key={h}>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, color: 'var(--ink)', marginBottom: 14 }}>{h}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {links.map(l => <a key={l} href="#" style={{ textDecoration: 'none', fontFamily: 'var(--font-ui)',
                fontSize: 13.5, color: 'var(--ink-2)' }}>{l}</a>)}
            </div>
          </div>
        ))}
        <div>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, color: 'var(--ink)', marginBottom: 14 }}>Følg oss</div>
          <div style={{ display: 'flex', gap: 14, marginBottom: 18 }}>
            {['instagram', 'facebook', 'youtube', 'linkedin'].map(s => <Icon key={s} name={s} size={18} color="var(--ink-2)" />)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {[['apple', 'App Store'], ['play', 'Google Play']].map(([ic, t]) => (
              <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 9, border: '1px solid var(--hairline)',
                borderRadius: 10, padding: '7px 12px', fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink)' }}>
                <Icon name={ic} size={16} color="var(--ink)" />{t}</span>
            ))}
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px 30px', display: 'flex',
        justifyContent: 'space-between', fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)' }}>
        <span>© 2024 VIBE. Alle rettigheter reservert.</span>
        <span style={{ display: 'flex', gap: 20 }}><a href="#" style={{ color: 'var(--ink-3)', textDecoration: 'none' }}>Personvern</a>
          <a href="#" style={{ color: 'var(--ink-3)', textDecoration: 'none' }}>Vilkår</a>
          <a href="#" style={{ color: 'var(--ink-3)', textDecoration: 'none' }}>Cookies</a></span>
      </div>
    </footer>
  );
}

Object.assign(window, { Icon, Wordmark, SiteHeader, Hero, DashboardMock, SiteFooter });
