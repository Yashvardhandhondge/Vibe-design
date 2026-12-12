/* ============================================================
   VIBE — Mobile landing page sections
   A phone-optimised, single-column layout that reuses the same
   data + app-mockup components as the desktop site (so content
   stays 1:1): NewsletterForm, HeroSessionPhone, SeasonPhone,
   BreathSection, SEASONS, CATEGORIES.
   ============================================================ */

/* ---- sticky mobile header with slide-down menu ---- */
function MobileHeader() {
  const [open, setOpen] = useLS(false);
  const [scrolled, setScrolled] = useLS(false);
  useLE(() => {
    const onScroll = () => setScrolled((window.scrollY || 0) > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [['stemninger', '#stemninger'], ['utforsk', '#utforsk'], ['ai veiviser', '#veiviser'], ['nyhetsbrev', '#nyhetsbrev']];
  return (
    <header style={{ position: 'fixed', top: 10, left: 12, right: 12, zIndex: 90 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(255,255,255,.9)' : 'rgba(18,22,38,.3)',
        backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid ' + (scrolled ? 'var(--hairline-2)' : 'rgba(255,255,255,.22)'),
        borderRadius: 'var(--r-pill)', padding: '9px 10px 9px 16px',
        boxShadow: scrolled ? 'var(--sh-md)' : '0 10px 30px -12px rgba(0,0,0,.5)',
        transition: 'box-shadow .3s var(--ease-calm), background .3s var(--ease-calm), border-color .3s var(--ease-calm)' }}>
        <Wordmark size={18} color={scrolled ? 'var(--ink)' : '#EDEAF4'} dark={scrolled} invert={!scrolled} />
        <button onClick={() => setOpen(o => !o)} aria-label="meny" className="vibe-press" style={{ width: 42, height: 42,
          borderRadius: '50%', cursor: 'pointer', display: 'grid', placeItems: 'center', outline: 'none', WebkitTapHighlightColor: 'transparent',
          border: '1px solid ' + (scrolled ? 'var(--hairline)' : 'rgba(255,255,255,.3)'),
          background: scrolled ? 'var(--surface)' : 'rgba(255,255,255,.14)',
          transition: 'background .3s var(--ease-calm), border-color .3s var(--ease-calm)' }}>
          <Icon name={open ? 'x' : 'menu'} size={20} color={scrolled ? 'var(--ink)' : '#EDEAF4'} />
        </button>
      </div>
      {/* slide-down menu */}
      <div style={{ overflow: 'hidden', maxHeight: open ? 340 : 0, opacity: open ? 1 : 0,
        transition: 'max-height .4s var(--ease-calm), opacity .3s var(--ease-calm)' }}>
        <div style={{ marginTop: 8,
          background: scrolled ? 'rgba(255,255,255,.94)' : 'rgba(18,22,38,.6)',
          backdropFilter: 'blur(20px) saturate(1.3)', WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
          border: '1px solid ' + (scrolled ? 'var(--hairline-2)' : 'rgba(255,255,255,.2)'),
          borderRadius: 22, padding: '8px',
          boxShadow: scrolled ? 'var(--sh-md)' : 'inset 0 1px 0 rgba(255,255,255,.14), 0 20px 44px -14px rgba(0,0,0,.55)' }}>
          {links.map(([n, href]) => (
            <a key={n} href={href} onClick={() => setOpen(false)} style={{ display: 'block', textDecoration: 'none',
              fontFamily: 'var(--font-ui)', fontSize: 15.5, fontWeight: 500, letterSpacing: '.01em',
              color: scrolled ? 'var(--ink)' : '#EDEAF4', padding: '12px 14px', borderRadius: 13 }}>{n}</a>
          ))}
        </div>
      </div>
    </header>
  );
}

/* ---- hero ---- */
function MobileHero() {
  return (
    <section className="hero-night" style={{ position: 'relative', overflow: 'hidden', background: 'var(--cream)' }}>
      <div className="hero-aurora-bg" aria-hidden="true" />
      <div className="hero-aurora-veil" aria-hidden="true" />
      <HeroOrbs n={7} />

      <div className="hero-enter" style={{ position: 'relative', zIndex: 1, minHeight: '100svh', boxSizing: 'border-box',
        padding: '104px 22px 96px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: 13, marginBottom: 22 }}>
          <img src="assets/vibe-mark.png" alt="VIBE" className="hero-mark-breathe"
            style={{ width: 50, height: 50, flex: '0 0 auto', filter: 'drop-shadow(0 8px 22px rgba(154,161,219,.45))' }} />
          <span style={{ fontFamily: 'var(--font-mark)', fontWeight: 200, letterSpacing: '.4em', textTransform: 'uppercase',
            fontSize: 'clamp(34px,11vw,52px)', color: 'var(--ink)', lineHeight: 1, paddingLeft: '.4em' }}>VIBE</span>
        </div>

        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 12, letterSpacing: '.3em',
          textTransform: 'uppercase', color: 'var(--brand-violet)', marginBottom: 22 }}>
          Fokus&nbsp;&nbsp;·&nbsp;&nbsp;Ro&nbsp;&nbsp;·&nbsp;&nbsp;Energi</div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(40px,12.5vw,58px)',
          lineHeight: 1.02, letterSpacing: '-.02em', color: 'var(--ink)', margin: 0, textWrap: 'balance' }}>
          <span className="hero-breath hero-breath-in">pust inn.</span><br />
          <span className="hero-breath hero-breath-out"><span className="hero-accent-flow">pust ut.</span></span>
        </h1>

        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--ink-2)', margin: '20px 0 28px' }}>
          Mer kontakt med kroppen. Mer ro i sinnet. Mer energi i hverdagen.<br />
          Korte enkle øvelser i pust, bevegelse, hvile og meditasjoner.</p>

        <NewsletterForm />
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', margin: '12px 0 0' }}>
          Meld deg på nyhetsbrevet. Ingen spam – meld av når du vil.</p>

        <div style={{ marginTop: 30, paddingTop: 26, borderTop: '1px solid var(--hairline)',
          display: 'flex', flexDirection: 'column', gap: 20 }}>
          <AppStoreBadges />
          <a href="#stemninger" className="vibe-press" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center',
            gap: 11, marginTop: 10, fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 500, color: 'var(--ink)' }}>
            <span className="play-pulse" style={{ position: 'relative', width: 40, height: 40, borderRadius: '50%',
              border: '1.5px solid var(--hairline)', background: 'var(--surface)', boxShadow: 'var(--sh-xs)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
              <svg viewBox="0 0 24 24" width="13" height="13" fill="#3B3C51"><path d="M8 5v14l11-7z" /></svg></span>
            Se hvordan VIBE fungerer</a>
        </div>
      </div>

      <a href="#pust" aria-label="scroll ned" className="hero-scrollcue" style={{ position: 'absolute', left: 0, right: 0, bottom: 20,
        margin: '0 auto', width: 'fit-content', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9, textDecoration: 'none', zIndex: 2 }}>
        <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 10.5, letterSpacing: '.18em',
          textTransform: 'uppercase', color: 'var(--ink-3)' }}>scroll ned</span>
        <span style={{ width: 26, height: 41, borderRadius: 999, border: '1.5px solid var(--hairline)', background: 'var(--surface)',
          display: 'grid', placeItems: 'start center', paddingTop: 7, boxSizing: 'border-box' }}>
          <span className="hero-scrollwheel" style={{ width: 4, height: 8, borderRadius: 4, background: 'var(--brand-violet)' }} /></span>
      </a>
    </section>
  );
}

/* ---- stemninger (live home mockup) ---- */
function MobileSeasons() {
  const [key, setKey] = useLS('day');
  const season = SEASONS.find(s => s.key === key) || SEASONS[0];
  return (
    <section id="stemninger" style={{ position: 'relative', overflow: 'hidden', padding: '56px 22px 64px',
      minHeight: '100svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center',
      background: 'var(--cream-deep)', transition: 'background .6s var(--ease-calm)' }}>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: .9,
        background: `radial-gradient(70% 40% at 70% 12%, ${season.sceneTint}, transparent 64%)` }} />
      <div style={{ position: 'relative' }}>
        <div className="vibe-eyebrow" style={{ marginBottom: 14 }}>stemninger</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(30px,8vw,40px)',
          lineHeight: 1.05, letterSpacing: '-.015em', color: 'var(--ink)', margin: 0 }}>
          en app tilpasset deg og ditt behov, her og nå.</h2>

        {/* season selector — horizontal scroll */}
        <div className="vibe-scroll" style={{ display: 'flex', gap: 9, overflowX: 'auto', padding: '2px 2px 8px', margin: '0 -2px 26px' }}>
          {SEASONS.map(s => {
            const on = s.key === key;
            return (
              <button key={s.key} onClick={() => setKey(s.key)} className="vibe-press"
                style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', flex: '0 0 auto',
                  padding: '9px 15px 9px 10px', borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-ui)',
                  fontSize: 14, fontWeight: 600, color: on ? '#fff' : 'var(--ink-2)',
                  background: on ? s.swatch : 'var(--surface)', border: '1px solid ' + (on ? 'transparent' : 'var(--hairline)'),
                  boxShadow: on ? '0 8px 22px rgba(14,22,46,.16)' : 'var(--sh-xs)', whiteSpace: 'nowrap', transition: 'all .3s var(--ease-calm)' }}>
                <span style={{ width: 24, height: 24, borderRadius: '50%', display: 'grid', placeItems: 'center',
                  background: on ? 'rgba(255,255,255,.25)' : s.swatch }}>
                  <Icon name={s.icon} size={13} color="#fff" /></span>
                {s.label}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <SeasonPhone season={season} onPick={setKey} />
        </div>

        <div key={season.key} className="season-caption" style={{ display: 'flex', alignItems: 'flex-start', gap: 14,
          padding: '16px 18px', borderRadius: 'var(--r-lg)', background: 'var(--surface)', border: '1px solid var(--hairline)',
          boxShadow: 'var(--sh-sm)', marginTop: 26 }}>
          <span style={{ width: 42, height: 42, flex: '0 0 auto', borderRadius: '50%', display: 'grid', placeItems: 'center',
            background: season.swatch, boxShadow: 'var(--sh-sm)' }}>
            <Icon name={season.icon} size={19} color="#fff" /></span>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--ink)', lineHeight: 1.1 }}>
              {season.label} <span style={{ color: 'var(--ink-3)', fontStyle: 'italic' }}>· {season.no}</span></div>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)', margin: '6px 0 0', lineHeight: 1.5 }}>{season.blurb}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- utforsk (categories) ---- */
function MobileCategories() {
  return (
    <section id="utforsk" style={{ position: 'relative', overflow: 'hidden', padding: '60px 22px 64px', background: 'var(--cream-deep)',
      minHeight: '100svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0,
        background: 'radial-gradient(80% 50% at 12% 4%, rgba(192,176,245,.22), transparent 62%), radial-gradient(70% 45% at 92% 96%, rgba(230,183,224,.18), transparent 62%)' }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(28px,7.5vw,38px)',
          letterSpacing: '-.015em', color: 'var(--ink)', margin: '0 0 14px', lineHeight: 1.06 }}>
          utforsk det som gir deg <span style={{ fontStyle: 'italic', color: 'var(--brand-violet)' }}>balanse</span></h2>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 15.5, lineHeight: 1.6, color: 'var(--ink-2)', margin: '0 0 26px' }}>
          Seks veier inn til fokus, ro og energi – korte, veiledende øvelser ut i fra ditt behov.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {CATEGORIES.map(c => (
            <a href="#stemninger" key={c.t} className="vibe-press" style={{ textDecoration: 'none', background: 'var(--surface)',
              borderRadius: 'var(--r-lg)', padding: 16, border: '1px solid var(--hairline)',
              boxShadow: 'var(--sh-sm)',
              display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
              <span className="cat-ic" style={{ width: 50, height: 50, flex: '0 0 auto', borderRadius: 16, display: 'grid', placeItems: 'center',
                background: `var(--c-${c.c}-bg)`, color: `var(--c-${c.c})`, boxShadow: 'var(--sh-xs)' }}>
                <span className="cat-glyph" data-glyph={c.c} style={{ display: 'grid', placeItems: 'center' }}>
                  <Icon name={c.ic} size={22} /></span></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 20, color: 'var(--ink)', lineHeight: 1.1, flex: 1, minWidth: 0 }}>{c.t}</span>
                  <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 10.5, letterSpacing: '.14em', textTransform: 'uppercase',
                    flex: '0 0 auto', whiteSpace: 'nowrap', color: c.n > 0 ? 'var(--ink-3)' : 'var(--brand-violet)' }}>{c.n > 0 ? c.n + ' økter' : 'ny'}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', marginTop: 5, lineHeight: 1.45 }}>{c.d}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- ai veiviser ---- */
function MobileAI() {
  const sugg = ['jeg er sliten', 'trenger fokus', 'vil sove bedre', 'litt stresset'];
  return (
    <section id="veiviser" style={{ padding: '44px 22px',
      minHeight: '100svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ position: 'relative', borderRadius: 28, overflow: 'hidden', background: 'var(--grad-brand-soft)',
        border: '1px solid var(--hairline)', boxShadow: 'var(--sh-md)', padding: '40px 24px' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(60% 40% at 80% 14%, rgba(154,161,219,.22), transparent 60%), radial-gradient(60% 40% at 12% 92%, rgba(230,183,224,.22), transparent 60%)' }} />
        <div style={{ position: 'relative', display: 'grid', placeItems: 'center', marginBottom: 24 }}>
          <div className="vibe-breathe" style={{ position: 'absolute', width: 170, height: 170, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(192,176,245,.5), transparent 68%)' }} />
          <div style={{ position: 'relative', width: 116, height: 116, borderRadius: '50%', background: 'var(--surface)',
            border: '1px solid var(--hairline)',
            display: 'grid', placeItems: 'center', boxShadow: 'var(--sh-md)' }}>
            <img src="assets/vibe-mark.png" alt="" style={{ width: 64 }} />
          </div>
        </div>
        <div style={{ position: 'relative', textAlign: 'center' }}>
          <div className="vibe-eyebrow" style={{ color: 'var(--brand-violet)', marginBottom: 14 }}>ai veiviser</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(28px,8vw,38px)', lineHeight: 1.06,
            letterSpacing: '-.015em', color: 'var(--ink)', margin: 0 }}>
            en guide som forstår <span style={{ fontStyle: 'italic', color: 'var(--brand-violet)' }}>dagsformen din.</span></h2>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 15.5, lineHeight: 1.6, color: 'var(--ink-2)', margin: '16px auto 22px', maxWidth: 380 }}>
            Fortell VIBE hvordan du har det – så foreslår din veiviser akkurat den økten som passer nå.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, justifyContent: 'center' }}>
            {sugg.map(s => (
              <span key={s} style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, color: 'var(--ink-2)', padding: '9px 15px',
                borderRadius: 999, background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs)' }}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- fremgang (stats) ---- */
function MobileStats() {
  const tiles = [['7t 24m', 'total tid'], ['79/100', 'gj.sn. energi'], ['12', 'økter'], ['5', 'dager på rad']];
  const props = [
    ['heart', 'personlig', 'Innsikt som gir mening for ditt liv.'],
    ['sparkles', 'intelligent', 'AI som tilpasser opplevelsen til deg.'],
    ['flask-conical', 'vitenskapelig', 'Bygget på forskning og evidens.'],
    ['leaf', 'helhetlig', 'Fokus på alt som påvirker din energi.'],
  ];
  const line = [40, 52, 46, 64, 58, 78, 72, 90];
  const pts = line.map((v, i) => `${(i / (line.length - 1)) * 100},${100 - v}`).join(' ');
  const days = ['M', 'T', 'O', 'T', 'F', 'L', 'S'];
  return (
    <section id="fremgang" style={{ padding: '40px 22px' }}>
      <div style={{ background: 'var(--surface-soft)', border: '1px solid var(--hairline-2)', borderRadius: 28, padding: 24 }}>
        <div className="vibe-eyebrow" style={{ marginBottom: 6 }}>din fremgang</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', marginBottom: 18 }}>siste 7 dager</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          {tiles.map(([v, k]) => (
            <div key={k} style={{ background: 'var(--surface)', borderRadius: 16, padding: '14px 14px', boxShadow: 'var(--sh-xs)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--ink)', lineHeight: 1 }}>{v}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 6 }}>{k}</div>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: 76 }}>
          <defs><linearGradient id="mslg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(34,120,208,.28)" /><stop offset="1" stopColor="rgba(34,120,208,0)" /></linearGradient></defs>
          <polyline points={`0,100 ${pts} 100,100`} fill="url(#mslg)" />
          <polyline points={pts} fill="none" stroke="var(--brand-primary)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
          {days.map((d, i) => <span key={i} style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'var(--ink-3)' }}>{d}</span>)}
        </div>
      </div>

      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 24, color: 'var(--ink)', margin: '32px 0 18px', textAlign: 'center' }}>
        derfor elsker våre brukere VIBE</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {props.map(([ic, t, d]) => (
          <div key={t} style={{ background: 'var(--surface)', borderRadius: 18, padding: '18px 16px', boxShadow: 'var(--sh-xs)', textAlign: 'center' }}>
            <span style={{ display: 'inline-grid', placeItems: 'center', width: 44, height: 44, marginBottom: 10, borderRadius: '50%',
              background: 'var(--c-presence-bg)', color: 'var(--brand-primary)' }}>
              <Icon name={ic} size={21} /></span>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13.5, color: 'var(--ink)' }}>{t}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 6, lineHeight: 1.45 }}>{d}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---- fellesskapet ---- */
function MobileCommunity() {
  const items = [
    ['flame', 'Utfordringer', 'Bli med på små utfordringer som gir motivasjon, inspirasjon og noe konkret å gjøre sammen.', 'move'],
    ['messages-square', 'Spør ekspertene', 'Still spørsmål til VIBEs forum. Fagpersonene som svarer på temaer innen helse og livsstil.', 'presence'],
    ['radio', 'Live med VIBE', 'Bli med direkte på livesendinger med fagpersoner, øvelser, samtaler og aktuelle temaer.', 'sound'],
  ];
  return (
    <section id="fellesskap" style={{ position: 'relative', overflow: 'hidden', padding: '64px 22px 68px', background: 'var(--cream)',
      minHeight: '100svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0,
        background: 'radial-gradient(70% 45% at 50% 6%, rgba(192,176,245,.22), transparent 62%), radial-gradient(60% 40% at 90% 96%, rgba(230,183,224,.18), transparent 62%)' }} />
      <HeroOrbs n={6} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(30px,9vw,42px)', color: 'var(--ink)',
          margin: '0 0 26px', letterSpacing: '-.015em', lineHeight: 1.04 }}>fellesskapet</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {items.map(([ic, t, d, c]) => (
            <div key={t} style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: 18,
              border: '1px solid var(--hairline)', boxShadow: 'var(--sh-sm)', display: 'flex', gap: 14 }}>
              <span style={{ width: 46, height: 46, flex: '0 0 auto', borderRadius: 15, display: 'grid', placeItems: 'center',
                background: `var(--c-${c}-bg)`, color: `var(--c-${c})`, boxShadow: 'var(--sh-xs)' }}>
                <Icon name={ic} size={21} /></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 20, color: 'var(--ink)', lineHeight: 1.1 }}>{t}</div>
                <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)', margin: '7px 0 0', lineHeight: 1.5 }}>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- footer ---- */
function MobileFooter() {
  return (
    <footer style={{ borderTop: '1px solid var(--hairline-2)', marginTop: 28, padding: '36px 22px 30px' }}>
      <Wordmark size={19} dark={true} />
      <p style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--ink-3)', margin: '14px 0 0', fontStyle: 'italic' }}>
        din energi. din hverdag.</p>
      <a href="https://www.instagram.com/fokus.ro.energi" target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 8,
        marginTop: 16, textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)' }}>
        <Icon name="at-sign" size={15} color="var(--brand-primary)" />fokus.ro.energi</a>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '22px 40px', marginTop: 26 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, color: 'var(--ink)', marginBottom: 12 }}>kontakt</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <a href="mailto:malin@vibe.no" style={{ textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--ink-2)' }}>malin@vibe.no</a>
            <a href="https://www.vibe.no" target="_blank" rel="noopener" style={{ textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--ink-2)' }}>www.vibe.no</a>
          </div>
        </div>
      </div>

      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', lineHeight: 1.7, marginTop: 26 }}>
        Vibe Helse AS · Org.nr: 937 442 912<br />Fridtjof Nansens vei 19, 0369 Oslo</div>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', marginTop: 18 }}>© VIBE 2026 · Alle rettigheter reservert.</div>
    </footer>
  );
}

function MobileSite() {
  return (
    <React.Fragment>
      <MobileHero />
      <BreathSection />
      <MobileSeasons />
      <MobileCategories />
      <MobileAI />
      <MobileCommunity />
      <MobileFooter />
    </React.Fragment>
  );
}

Object.assign(window, { MobileHeader, MobileHero, MobileSeasons, MobileCategories, MobileAI, MobileStats, MobileCommunity, MobileFooter, MobileSite });
