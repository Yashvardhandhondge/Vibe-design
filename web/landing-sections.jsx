/* ============================================================
   VIBE — Landing page marketing sections
   Header · Hero · Categories · AI Veiviser · Stats · CTA · Footer
   ============================================================ */

function SiteHeader() {
  const nav = [['stemninger', '#stemninger'], ['utforsk', '#utforsk'], ['ai veiviser', '#veiviser'], ['nyhetsbrev', '#nyhetsbrev']];
  const [hidden, setHidden] = useLS(false);
  const [scrolled, setScrolled] = useLS(false);
  const lastY = useLR(0);
  useLE(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      setScrolled(y > 8);
      const goingDown = y > lastY.current + 4;
      const goingUp = y < lastY.current - 4;
      if (y > 150 && goingDown) setHidden(true);
      else if (goingUp || y <= 150) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={hidden ? '' : (scrolled ? '' : 'is-transparent')} style={{ position: 'fixed', top: 16, left: 0, right: 0, zIndex: 80, margin: '0 auto', width: 'calc(100% - 32px)', maxWidth: 1180,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(255,255,255,.82)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none', WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
      border: scrolled ? '1px solid var(--hairline-2)' : '1px solid transparent', borderRadius: 'var(--r-pill)',
      padding: scrolled ? '8px 20px 8px 18px' : '11px 24px 11px 22px',
      boxShadow: scrolled ? 'var(--sh-md)' : 'none',
      transform: hidden ? 'translateY(-160%)' : 'none', opacity: hidden ? 0 : 1,
      transition: 'transform .5s var(--ease-calm), opacity .4s var(--ease-calm), padding .35s var(--ease-calm), background .35s var(--ease-calm), box-shadow .35s var(--ease-calm)' }}>
      <Wordmark size={scrolled ? 19 : 21} color={scrolled ? 'var(--ink)' : '#EDEAF4'} dark={scrolled} />
      <nav style={{ display: 'flex', gap: 30 }}>
        {nav.map(([n, href], i) => (
          <a key={n} href={href} className={'vibe-navlink' + (i === 0 ? ' is-active' : '')}
            style={{ textDecoration: 'none', color: scrolled ? (i === 0 ? 'var(--ink)' : 'var(--ink-2)') : (i === 0 ? '#F4F2FA' : 'rgba(237,234,244,.82)'), whiteSpace: 'nowrap' }}>{n}</a>
        ))}
      </nav>
    </header>
  );
}

/* ============================================================
   NEWSLETTER — the core conversion on vibe.no.
   "Meld deg på nyhetsbrev" with a working client-side form.
   ============================================================ */
function NewsletterForm({ size = 'md', dark = false }) {
  const [email, setEmail] = useLS('');
  const [sent, setSent] = useLS(false);
  const [hov, setHov] = useLS(false);
  const [foc, setFoc] = useLS(false);
  const [bHov, setBHov] = useLS(false);
  const [err, setErr] = useLS('');
  const filled = email.length > 0;
  const live = foc || filled;   /* field wakes up on focus or as soon as there is text */
  const big = size === 'lg';
  const submit = (e) => {
    e.preventDefault();
    const v = email.trim();
    if (!v) { setErr('Skriv inn e-postadressen din.'); return; }
    if (!/.+@.+\..+/.test(v)) { setErr('Dette ser ikke ut som en e-postadresse — husk «@».'); return; }
    setErr(''); setSent(true);
  };
  const fieldBg = dark ? 'rgba(255,255,255,.17)' : 'var(--surface)';
  const fieldBd = dark ? '1px solid rgba(255,255,255,.45)' : '1px solid var(--hairline)';
  const fieldInk = dark ? '#F4F2FA' : 'var(--ink)';
  const blur = dark ? { backdropFilter: 'blur(34px) saturate(1.7)', WebkitBackdropFilter: 'blur(34px) saturate(1.7)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.5), inset 0 0 0 1px rgba(255,255,255,.06), 0 10px 34px rgba(8,12,24,.28)' } : {};
  if (sent) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: big ? '18px 22px' : '15px 18px',
        borderRadius: 'var(--r-pill)', background: fieldBg, border: fieldBd,
        boxShadow: dark ? 'none' : 'var(--sh-sm)', ...blur, maxWidth: 440, fontFamily: 'var(--font-ui)' }}>
        <span style={{ width: 32, height: 32, flex: '0 0 auto', borderRadius: '50%', display: 'grid', placeItems: 'center',
          background: 'var(--grad-brand)' }}><Icon name="check" size={17} color="var(--on-brand)" strokeWidth={2.4} /></span>
        <span style={{ fontSize: big ? 16 : 14.5, color: fieldInk }}>Takk! Vi holder deg oppdatert. ♡</span>
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate style={{ display: 'flex', gap: 10, maxWidth: 460, flexWrap: 'wrap' }}>
      <div style={{ position: 'relative', flex: 1, minWidth: 220 }}
        onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
        <span style={{ position: 'absolute', left: 18, top: '50%', zIndex: 2, transform: `translateY(-50%) scale(${live ? 1.12 : 1})`,
          display: 'grid', placeItems: 'center', transition: 'transform .32s var(--ease-calm)', pointerEvents: 'none' }}>
          <Icon name="mail" size={18} strokeWidth={live ? 2 : 1.6}
            color={live ? (dark ? 'var(--brand-lavender)' : 'var(--brand-primary)') : (dark ? 'rgba(237,234,244,.6)' : 'var(--ink-3)')} /></span>
        <input type="email" value={email} onChange={e => { setEmail(e.target.value); if (err) setErr(''); }} placeholder="din e-postadresse"
          onFocus={() => setFoc(true)} onBlur={() => setFoc(false)}
          style={{ width: '100%', boxSizing: 'border-box', padding: big ? '17px 18px 17px 48px' : '15px 18px 15px 46px',
            borderRadius: 'var(--r-pill)', ...blur,
            border: err
              ? (dark ? '1px solid rgba(224,144,156,.92)' : '1px solid var(--alert)')
              : live
              ? (dark ? '1px solid rgba(255,255,255,.82)' : '1px solid var(--brand-primary)')
              : (hov ? (dark ? '1px solid rgba(255,255,255,.62)' : '1px solid var(--brand-lavender)') : fieldBd),
            background: dark ? (live ? 'rgba(255,255,255,.26)' : hov ? 'rgba(255,255,255,.21)' : fieldBg) : fieldBg,
            boxShadow: [blur.boxShadow, err ? (dark ? '0 0 0 4px rgba(199,93,107,.3)' : '0 0 0 4px rgba(199,93,107,.18)') : live ? (dark ? '0 0 0 4px rgba(201,182,245,.26)' : '0 0 0 4px rgba(154,161,219,.22)') : null].filter(Boolean).join(', ') || 'none',
            transform: live ? 'translateY(-1px)' : hov ? 'translateY(-.5px)' : 'none',
            transition: 'border-color .3s var(--ease-calm), background .3s var(--ease-calm), box-shadow .35s var(--ease-calm), transform .3s var(--ease-calm)',
            fontFamily: 'var(--font-ui)', fontSize: big ? 16 : 15, color: fieldInk, outline: 'none' }} />
      </div>
      <button type="submit" className="vibe-press"
        onMouseEnter={() => setBHov(true)} onMouseLeave={() => setBHov(false)}
        style={{ border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)',
        fontWeight: 600, fontSize: big ? 16 : 15, color: 'var(--on-brand)', background: 'var(--grad-brand)', borderRadius: 'var(--r-pill)',
        padding: big ? '17px 30px' : '15px 26px', whiteSpace: 'nowrap',
        opacity: filled ? 1 : .82, filter: filled ? 'saturate(1.05)' : 'saturate(.86)',
        transform: bHov ? 'translateY(-2px)' : filled ? 'translateY(-1px)' : 'none',
        transition: 'opacity .3s var(--ease-calm), filter .3s var(--ease-calm), transform .3s var(--ease-calm), box-shadow .35s var(--ease-calm)',
        boxShadow: dark
          ? (bHov || filled
              ? '0 18px 42px -8px rgba(0,0,0,.78), 0 5px 14px -2px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.46)'
              : '0 14px 34px -8px rgba(0,0,0,.72), 0 4px 12px -2px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.4)')
          : (bHov || filled
              ? '0 14px 34px -6px rgba(12,18,38,.5), 0 0 0 4px rgba(154,161,219,.2), var(--sh-glow)'
              : '0 10px 28px -6px rgba(12,18,38,.45), var(--sh-glow)') }}>Meld meg på</button>
      {err && (
        <div role="alert" style={{ flexBasis: '100%', display: 'flex', alignItems: 'center', gap: 8, marginTop: 2,
          fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: 1.45,
          color: dark ? 'rgba(233,166,176,.96)' : 'var(--alert)' }}>
          <Icon name="info" size={14} color={dark ? 'rgba(233,166,176,.96)' : 'var(--alert)'} />{err}</div>
      )}
    </form>
  );
}

/* small value props from vibe.no: inspirasjon · verktøy · oppdateringer */
function NewsletterValues({ color = 'var(--ink-3)', accent = 'var(--brand-primary)' }) {
  const items = [['sparkles', 'inspirasjon'], ['heart', 'verktøy'], ['bell', 'oppdateringer']];
  return (
    <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap', alignItems: 'center', fontFamily: 'var(--font-ui)', fontSize: 13.5, color }}>
      {items.map(([ic, t]) => (
        <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name={ic} size={15} color={accent} />{t}</span>
      ))}
    </div>
  );
}

/* ============================================================
   APP STORE BADGES — "snart tilgjengelig som app".
   Brand-blue (fjord → indigo) fills instead of black, so the
   badges sit naturally on the cream landing page.
   ============================================================ */
function AppleGlyph({ size = 19, color = 'var(--ink)' }) {
  return (
    <svg viewBox="0 0 384 512" width={size} height={size} aria-hidden="true">
      <path fill={color} d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zM262.1 104.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}
function GooglePlayGlyph({ size = 18 }) {
  return (
    <svg viewBox="0 0 28 28" width={size} height={size} aria-hidden="true">
      <path fill="#00D3FF" d="M3 1.5 16.2 9 3 14Z" />
      <path fill="#FFC900" d="M16.2 9 25 14 3 14Z" />
      <path fill="#FF424B" d="M3 14 25 14 16.2 19Z" />
      <path fill="#00E37A" d="M3 14 16.2 19 3 26.5Z" />
    </svg>
  );
}
function StoreBadge({ kind, href = '#fellesskap', dark = false }) {
  const apple = kind === 'apple';
  const ink = dark ? '#EDEAF4' : 'var(--ink)';
  return (
    <a href={href} className="vibe-press" aria-label={apple ? 'Kommer snart på App Store' : 'Kommer snart på Google Play'}
      style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 11,
        padding: '9px 18px 9px 14px', borderRadius: 14, color: ink,
        background: dark ? 'rgba(255,255,255,.07)' : 'var(--surface)',
        border: dark ? '1px solid rgba(255,255,255,.18)' : '1px solid var(--hairline)',
        boxShadow: dark ? 'none' : 'var(--sh-sm)',
        backdropFilter: dark ? 'blur(8px)' : 'none', WebkitBackdropFilter: dark ? 'blur(8px)' : 'none' }}>
      <span style={{ display: 'grid', placeItems: 'center', width: 24, height: 24, flex: '0 0 auto' }}>
        {apple ? <AppleGlyph color={ink} /> : <GooglePlayGlyph />}</span>
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, fontFamily: 'var(--font-ui)', whiteSpace: 'nowrap' }}>
        <span style={{ fontSize: 9.5, fontWeight: 600, letterSpacing: '.13em', textTransform: 'uppercase', color: dark ? 'var(--brand-lavender)' : 'var(--brand-primary)', marginBottom: 4 }}>
          kommer snart på</span>
        <span style={{ fontSize: 16.5, fontWeight: 700, letterSpacing: '-.01em', color: ink }}>
          {apple ? 'App Store' : 'Google Play'}</span>
      </span>
    </a>
  );
}
function AppStoreBadges({ dark = false }) {
  const accent = dark ? 'var(--brand-lavender)' : 'var(--brand-primary)';
  return (
    <div>
      <div className="vibe-eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 7,
        color: accent, marginBottom: 12, whiteSpace: 'nowrap' }}>
        <Icon name="sparkles" size={12} color={accent} />snart tilgjengelig som app</div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <StoreBadge kind="apple" dark={dark} />
        <StoreBadge kind="google" dark={dark} />
      </div>
    </div>
  );
}

/* rising aurora orbs (bokeh glow that drifts up) — ported motif from the app's drifting motes, scaled up for the hero */
function HeroOrbs({ n = 11 }) {
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return null;
  const tones = [
    'radial-gradient(circle, rgba(154,161,219,.34), rgba(154,161,219,0) 70%)',
    'radial-gradient(circle, rgba(192,176,245,.30), rgba(192,176,245,0) 70%)',
    'radial-gradient(circle, rgba(217,196,237,.28), rgba(217,196,237,0) 70%)',
    'radial-gradient(circle, rgba(230,183,224,.24), rgba(230,183,224,0) 70%)',
  ];
  const seeds = Array.from({ length: n }, (_, i) => ({
    left: Math.round((i * 61 + 9) % 100),
    size: 14 + ((i * 13) % 36),
    dur: 16 + ((i * 7) % 14),
    delay: -((i * 5) % 22),
    drift: ((i % 5) - 2) * 26,
    tone: tones[i % tones.length],
  }));
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {seeds.map((s, i) => (
        <span key={i} className="vibe-mote" style={{ position: 'absolute', left: s.left + '%', bottom: -44,
          width: s.size, height: s.size, borderRadius: '50%', background: s.tone,
          filter: 'blur(' + Math.round(s.size / 6) + 'px)',
          '--drift': s.drift + 'px', animationDuration: s.dur + 's', animationDelay: s.delay + 's' }} />
      ))}
    </div>
  );
}

function Hero() {
  const [skey, setSkey] = useLS('day');
  const season = SEASONS.find(s => s.key === skey) || SEASONS[0];
  return (
    <section className="hero-night" style={{ position: 'relative', overflow: 'hidden', background: 'var(--cream)' }}>
      {/* soft cream wash + veil (brand gradient, no photography) */}
      <div className="hero-aurora-bg" aria-hidden="true" />
      <div className="hero-aurora-veil" aria-hidden="true" />
      {/* rising aurora orbs */}
      <HeroOrbs />

      <div className="hero-grid" style={{ position: 'relative', zIndex: 1, maxWidth: 1180, margin: '0 auto',
        minHeight: '100vh', boxSizing: 'border-box', padding: '96px 24px 88px',
        display: 'grid', gridTemplateColumns: '1.05fr 330px', gap: 56, alignItems: 'center' }}>
      <div className="hero-enter" style={{ display: 'flex', flexDirection: 'column' }}>

        {/* brand lockup — breathing mark + giant wordmark */}
        <div id="hero-lockup" style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 30 }}>
          <img src="assets/vibe-mark.png" alt="VIBE" className="hero-mark-breathe"
            style={{ width: 64, height: 64, flex: '0 0 auto', filter: 'drop-shadow(0 10px 30px rgba(154,161,219,.45))' }} />
          <span className="hero-wordmark" style={{ fontFamily: 'var(--font-mark)', fontWeight: 200, letterSpacing: '.42em',
            textTransform: 'uppercase', fontSize: 'clamp(40px,4.6vw,72px)', color: 'var(--ink)', lineHeight: 1, paddingLeft: '.42em' }}>VIBE</span>
        </div>

        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 'clamp(12px,1.05vw,15px)',
          letterSpacing: '.34em', textTransform: 'uppercase', color: 'var(--brand-violet)', marginBottom: 24 }}>
          Fokus&nbsp;&nbsp;·&nbsp;&nbsp;Ro&nbsp;&nbsp;·&nbsp;&nbsp;Energi</div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(40px,4.4vw,68px)',
          lineHeight: 1.02, letterSpacing: '-.02em', color: 'var(--ink)', margin: 0, textWrap: 'balance' }}>
          <span className="hero-breath hero-breath-in">pust inn.</span>{' '}
          <span className="hero-breath hero-breath-out"><span className="hero-accent-flow">pust ut.</span></span>
        </h1>

        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 'clamp(15.5px,1.2vw,18px)', lineHeight: 1.6,
          color: 'var(--ink-2)', margin: '22px 0 32px', maxWidth: 520 }}>
          Mer kontakt med kroppen. Mer ro i sinnet. Mer energi i hverdagen.<br />
          Korte enkle øvelser i pust, bevegelse, hvile og meditasjoner.</p>

        <div style={{ maxWidth: 480 }}>
          <NewsletterForm />
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', margin: '12px 0 0' }}>
            Meld deg på nyhetsbrevet. Ingen spam – meld av når du vil.</p>
        </div>

        <div style={{ marginTop: 36, paddingTop: 30, borderTop: '1px solid var(--hairline)', maxWidth: 560,
          display: 'flex', flexDirection: 'column', gap: 22 }}>
          <AppStoreBadges />
          <a href="#stemninger" className="vibe-press" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center',
            gap: 11, marginTop: 14, fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 500, color: 'var(--ink)' }}>
            <span className="play-pulse" style={{ position: 'relative', width: 40, height: 40, borderRadius: '50%', border: '1.5px solid var(--hairline)', background: 'var(--surface)', boxShadow: 'var(--sh-xs)', display: 'grid', placeItems: 'center' }}>
              <svg viewBox="0 0 24 24" width="13" height="13" fill="#3B3C51"><path d="M8 5v14l11-7z" /></svg></span>
            Se hvordan VIBE fungerer</a>
        </div>
      </div>

      {/* live app mockup — retints to every stemning */}
      <div className="hero-phone-col" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, justifyContent: 'center', maxWidth: 320 }}>
          {SEASONS.map(s => {
            const on = s.key === skey;
            return (
              <button key={s.key} onClick={() => setSkey(s.key)} className="vibe-press"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'pointer',
                  padding: '6px 13px 6px 6px', borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-ui)',
                  fontSize: 12.5, fontWeight: 600, whiteSpace: 'nowrap',
                  color: on ? 'var(--cream)' : 'var(--ink-2)',
                  background: on ? 'var(--ink)' : 'var(--surface)',
                  border: '1px solid ' + (on ? 'var(--ink)' : 'var(--hairline)'),
                  boxShadow: on ? '0 8px 20px rgba(20,28,48,.22)' : 'var(--sh-xs)',
                  transition: 'all .3s var(--ease-calm)' }}>
                <span style={{ width: 20, height: 20, borderRadius: '50%', display: 'grid', placeItems: 'center', background: s.swatch }}>
                  <Icon name={s.icon} size={11} color="#fff" /></span>
                {s.label}
              </button>
            );
          })}
        </div>
        <SeasonPhone season={season} onPick={setSkey} scale={0.64} />
      </div>
      </div>

      {/* floating scroll-down cue */}
      <a href="#pust" aria-label="scroll ned" className="hero-scrollcue" style={{ position: 'absolute', left: 0, right: 0, bottom: 24,
        margin: '0 auto', width: 'fit-content', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textDecoration: 'none', zIndex: 2 }}>
        <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 11, letterSpacing: '.18em',
          textTransform: 'uppercase', color: 'var(--ink-3)' }}>scroll ned</span>
        <span style={{ width: 28, height: 44, borderRadius: 999, border: '1.5px solid var(--hairline)', background: 'var(--surface)',
          display: 'grid', placeItems: 'start center', paddingTop: 8, boxSizing: 'border-box' }}>
          <span className="hero-scrollwheel" style={{ width: 4, height: 8, borderRadius: 4, background: 'var(--brand-violet)' }} /></span>
      </a>
    </section>
  );
}

function CategoryGrid() {
  return (
    <section id="utforsk" style={{ position: 'relative', overflow: 'hidden', padding: '104px 24px 108px', background: 'var(--cream-deep)',
      minHeight: '100svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      {/* soft brand tint instead of photography */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0,
        background: 'radial-gradient(80% 60% at 14% 6%, rgba(192,176,245,.22), transparent 62%), radial-gradient(70% 55% at 88% 94%, rgba(230,183,224,.18), transparent 62%)' }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 46 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(30px,3.2vw,46px)', letterSpacing: '-.015em', color: 'var(--ink)', margin: 0, lineHeight: 1.04 }}>
            utforsk det som gir deg <span style={{ fontStyle: 'italic', color: 'var(--brand-violet)' }}>balanse</span></h2>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--ink-2)', margin: '16px auto 0', maxWidth: 520 }}>
            Seks veier inn til fokus, ro og energi – korte, veiledende øvelser ut i fra ditt behov.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {CATEGORIES.map(c => (
            <a href="#stemninger" key={c.t} className="vibe-card cat-card" style={{ textDecoration: 'none', background: 'var(--surface)', borderRadius: 'var(--r-lg)',
              padding: '28px 28px', border: '1px solid var(--hairline)',
              boxShadow: 'var(--sh-md)',
              display: 'flex', flexDirection: 'column', gap: 18, cursor: 'pointer', minHeight: 168 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="cat-ic" style={{ width: 56, height: 56, flex: '0 0 auto', borderRadius: 17, display: 'grid', placeItems: 'center',
                  background: `var(--c-${c.c}-bg)`, color: `var(--c-${c.c})`, boxShadow: 'var(--sh-xs)' }}>
                  <span className="cat-glyph" data-glyph={c.c} style={{ display: 'grid', placeItems: 'center' }}>
                    <Icon name={c.ic} size={25} /></span></span>
                <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase',
                  color: c.n > 0 ? 'var(--ink-3)' : 'var(--brand-violet)' }}>{c.n > 0 ? c.n + ' økter' : 'ny'}</span>
              </div>
              <div style={{ marginTop: 'auto' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 27, color: 'var(--ink)', lineHeight: 1.08 }}>{c.t}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--ink-2)', marginTop: 8, lineHeight: 1.5 }}>{c.d}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function AIBand() {
  const sugg = ['jeg er sliten', 'trenger fokus', 'vil sove bedre', 'litt stresset'];
  return (
    <section id="veiviser" style={{ maxWidth: 1180, margin: '0 auto', padding: '72px 24px',
      minHeight: '100svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ position: 'relative', borderRadius: 32, overflow: 'hidden', background: 'var(--grad-brand-soft)',
        border: '1px solid var(--hairline)', boxShadow: 'var(--sh-md)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center', padding: '60px 56px' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 0,
          background: 'radial-gradient(60% 80% at 92% 18%, rgba(154,161,219,.24), transparent 64%), radial-gradient(50% 70% at 6% 96%, rgba(230,183,224,.22), transparent 62%)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="vibe-eyebrow" style={{ color: 'var(--brand-violet)', marginBottom: 16 }}>ai veiviser</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(30px,3.2vw,46px)', lineHeight: 1.06,
            letterSpacing: '-.015em', color: 'var(--ink)', margin: 0 }}>
            en guide som forstår<br /><span style={{ fontStyle: 'italic', color: 'var(--brand-violet)' }}>dagsformen din.</span></h2>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--ink-2)', margin: '20px 0 26px', maxWidth: 400 }}>
            Fortell VIBE hvordan du har det – så foreslår din veiviser akkurat den økten som passer nå. Personlig, intelligent og trygg.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
            {sugg.map(s => (
              <span key={s} style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, fontWeight: 600, color: 'var(--ink-2)', padding: '9px 15px',
                borderRadius: 999, background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs)' }}>{s}</span>
            ))}
          </div>
        </div>
        {/* orb */}
        <div style={{ position: 'relative', zIndex: 1, display: 'grid', placeItems: 'center', minHeight: 300 }}>
          <div className="vibe-breathe" style={{ position: 'absolute', width: 240, height: 240, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(192,176,245,.5), transparent 68%)' }} />
          <div style={{ position: 'relative', width: 150, height: 150, borderRadius: '50%', background: 'var(--surface)',
            border: '1px solid var(--hairline)',
            display: 'grid', placeItems: 'center', boxShadow: 'var(--sh-md)' }}>
            <img src="assets/vibe-mark.png" alt="" style={{ width: 84 }} />
          </div>
          {/* sample bubble */}
          <div style={{ position: 'absolute', bottom: 18, right: 0, maxWidth: 230, padding: '12px 16px', borderRadius: '18px 18px 4px 18px',
            background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-md)' }}>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink)', lineHeight: 1.45 }}>
              «La oss starte med 6 minutter pust for å lande kvelden.»</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsBand() {
  const tiles = [['7t 24m', 'total tid'], ['79/100', 'gj.sn. energi'], ['12', 'økter'], ['5', 'dager på rad']];
  const props = [
    ['heart', 'personlig', 'Innsikt som gir mening for ditt liv.'],
    ['sparkles', 'intelligent', 'AI som tilpasser opplevelsen til deg.'],
    ['flask-conical', 'vitenskapelig', 'Bygget på forskning og evidens.'],
    ['leaf', 'helhetlig', 'Fokus på alt som påvirker din energi.'],
    ['shield-check', 'trygg & privat', 'Dine data er dine. Alltid.'],
  ];
  const line = [40, 52, 46, 64, 58, 78, 72, 90];
  const pts = line.map((v, i) => `${(i / (line.length - 1)) * 100},${100 - v}`).join(' ');
  const days = ['M', 'T', 'O', 'T', 'F', 'L', 'S'];
  return (
    <section id="fremgang" style={{ maxWidth: 1180, margin: '0 auto', padding: '44px 24px' }}>
      <div style={{ background: 'var(--surface-soft)', border: '1px solid var(--hairline-2)', borderRadius: 32, padding: 40,
        display: 'grid', gridTemplateColumns: '1fr 1px 1.1fr', gap: 44, alignItems: 'center' }}>
        <div>
          <div className="vibe-eyebrow" style={{ marginBottom: 6 }}>din fremgang</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', marginBottom: 20 }}>siste 7 dager</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 22 }}>
            {tiles.map(([v, k]) => (
              <div key={k} style={{ background: 'var(--surface)', borderRadius: 16, padding: '14px 12px', boxShadow: 'var(--sh-xs)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 25, color: 'var(--ink)', lineHeight: 1 }}>{v}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)', marginTop: 6 }}>{k}</div>
              </div>
            ))}
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: 84 }}>
            <defs><linearGradient id="slg2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="rgba(34,120,208,.28)" /><stop offset="1" stopColor="rgba(34,120,208,0)" /></linearGradient></defs>
            <polyline points={`0,100 ${pts} 100,100`} fill="url(#slg2)" />
            <polyline points={pts} fill="none" stroke="var(--brand-primary)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            {days.map((d, i) => <span key={i} style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'var(--ink-3)' }}>{d}</span>)}
          </div>
        </div>
        <div style={{ background: 'var(--hairline-2)', height: '100%', width: 1 }} />
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 26, color: 'var(--ink)', margin: '0 0 24px' }}>
            derfor elsker våre brukere VIBE</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 14 }}>
            {props.map(([ic, t, d]) => (
              <div key={t} style={{ flex: 1, textAlign: 'center' }}>
                <span style={{ display: 'inline-grid', placeItems: 'center', width: 44, height: 44, marginBottom: 10, borderRadius: '50%',
                  background: 'var(--c-presence-bg)', color: 'var(--brand-primary)' }}>
                  <Icon name={ic} size={21} /></span>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, color: 'var(--ink)' }}>{t}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)', marginTop: 6, lineHeight: 1.45 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CommunityBand() {
  const items = [
    ['flame', 'Utfordringer', 'Bli med på små utfordringer som gir motivasjon, inspirasjon og noe konkret å gjøre sammen.', 'move'],
    ['messages-square', 'Spør ekspertene', 'Still spørsmål til VIBEs forum. Fagpersonene som svarer på temaer innen helse og livsstil.', 'presence'],
    ['radio', 'Live med VIBE', 'Bli med direkte på livesendinger med fagpersoner, øvelser, samtaler og aktuelle temaer.', 'sound'],
  ];
  return (
    <section id="fellesskap" style={{ position: 'relative', overflow: 'hidden', padding: '104px 24px 112px', background: 'var(--cream)',
      minHeight: '100svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0,
        background: 'radial-gradient(70% 60% at 50% 6%, rgba(192,176,245,.22), transparent 62%), radial-gradient(60% 50% at 88% 96%, rgba(230,183,224,.18), transparent 62%)' }} />
      {/* aurora photo + veil removed — cream page */}
      <HeroOrbs n={9} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1080, margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(32px,3.6vw,52px)', color: 'var(--ink)', margin: '0 0 44px', letterSpacing: '-.015em', lineHeight: 1.04, textAlign: 'center' }}>
          fellesskapet</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {items.map(([ic, t, d, c]) => (
            <div key={t} className="vibe-card" style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: '28px 28px',
              border: '1px solid var(--hairline)', boxShadow: 'var(--sh-md)',
              display: 'flex', flexDirection: 'column', gap: 16, minHeight: 190 }}>
              <span style={{ width: 54, height: 54, flex: '0 0 auto', borderRadius: 17, display: 'grid', placeItems: 'center',
                background: `var(--c-${c}-bg)`, color: `var(--c-${c})`, boxShadow: 'var(--sh-xs)' }}>
                <Icon name={ic} size={24} /></span>
              <div style={{ marginTop: 'auto' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 26, color: 'var(--ink)', lineHeight: 1.1 }}>{t}</div>
                <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, color: 'var(--ink-2)', margin: '10px 0 0', lineHeight: 1.55 }}>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer style={{ borderTop: '1px solid var(--hairline-2)', marginTop: 36 }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '48px 24px 24px', display: 'grid',
        gridTemplateColumns: '1.5fr 1fr 1.1fr 1.1fr', gap: 28 }}>
        <div>
          <Wordmark size={20} />
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--ink-3)', margin: '16px 0 0', fontStyle: 'italic', maxWidth: 220 }}>
            din energi. din hverdag.</p>
          <a href="https://www.instagram.com/fokus.ro.energi" target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 8,
            marginTop: 18, textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)' }}>
            <Icon name="at-sign" size={15} color="var(--brand-primary)" />fokus.ro.energi</a>
        </div>

        <div>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, color: 'var(--ink)', marginBottom: 14 }}>produkt</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {[['utforsk', '#utforsk'], ['ai veiviser', '#veiviser'], ['stemninger', '#stemninger'], ['fellesskapet', '#fellesskap']].map(([l, h]) =>
              <a key={l} href={h} style={{ textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)' }}>{l}</a>)}
          </div>
        </div>

        <div>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, color: 'var(--ink)', marginBottom: 14 }}>selskap</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.7 }}>
            Vibe Helse AS<br />Org.nr: 937 442 912<br />CEO: Malin Olsen
          </div>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, color: 'var(--ink)', margin: '18px 0 8px' }}>adresse</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.7 }}>
            Fridtjof Nansens vei 19<br />0369 Oslo, Norway
          </div>
        </div>

        <div>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, color: 'var(--ink)', marginBottom: 14 }}>kontakt</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
            <a href="mailto:malin@vibe.no" style={{ textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)' }}>malin@vibe.no</a>
            <a href="https://www.vibe.no" target="_blank" rel="noopener" style={{ textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)' }}>www.vibe.no</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {[['apple', 'App Store'], ['play', 'Google Play']].map(([ic, t]) => (
              <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 9, border: '1px solid var(--hairline)', borderRadius: 12,
                padding: '8px 13px', fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink)', whiteSpace: 'nowrap' }}>
                <Icon name={ic} size={16} color="var(--ink)" />{t}</span>
            ))}
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px 34px', display: 'flex', justifyContent: 'space-between',
        fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', flexWrap: 'wrap', gap: 10 }}>
        <span>© VIBE 2026 · Alle rettigheter reservert.</span>
        <span style={{ display: 'flex', gap: 20 }}>
          <a href="#" style={{ color: 'var(--ink-3)', textDecoration: 'none' }}>Personvern</a>
          <a href="#" style={{ color: 'var(--ink-3)', textDecoration: 'none' }}>Vilkår</a>
          <a href="#" style={{ color: 'var(--ink-3)', textDecoration: 'none' }}>Cookies</a></span>
      </div>
    </footer>
  );
}

Object.assign(window, { SiteHeader, Hero, CategoryGrid, AIBand, StatsBand, CommunityBand, SiteFooter });

/* ============================================================
   SCROLL-REVEAL — fades each section's content + cards up as it
   scrolls into view. Targets are gathered automatically from the
   rendered tree (skips the hero, which has its own entrance), so
   it works for both the desktop and mobile pages. Classes are
   removed once the reveal finishes so card hover/transforms stay
   intact afterwards.
   ============================================================ */
function initScrollReveal() {
  if (window.__vibeReveal) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var root = document.getElementById('root');
  if (!root || !root.children.length) { setTimeout(initScrollReveal, 200); return; }
  window.__vibeReveal = true;

  var blocks = Array.prototype.filter.call(root.children, function (el) {
    return el.tagName === 'SECTION' || el.tagName === 'FOOTER';
  });
  var targets = [];
  function addGroup(els) {
    els.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.setProperty('--rd', Math.min(i * 0.08, 0.4) + 's');
      targets.push(el);
    });
  }
  blocks.forEach(function (block, bi) {
    if (bi === 0) return; // hero — has its own staggered entrance
    var kids = Array.prototype.filter.call(block.children, function (c) {
      var cs = getComputedStyle(c);
      return cs.position !== 'absolute' && cs.position !== 'fixed' && cs.display !== 'none';
    });
    var singles = [];
    kids.forEach(function (kid) {
      var cs = getComputedStyle(kid);
      var cards = Array.prototype.filter.call(kid.children, function (c) {
        return c.classList && c.classList.contains('vibe-card');
      });
      if (cs.display === 'grid' && cards.length >= 3) addGroup(cards);
      else singles.push(kid);
    });
    addGroup(singles);
  });

  function revealEl(el) {
    el.classList.add('reveal-in');
    // drop the helper classes once the transition is done so hover/transforms work again
    setTimeout(function () {
      el.classList.remove('reveal', 'reveal-in');
      el.style.removeProperty('--rd');
    }, 1600);
  }
  function check() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    for (var i = targets.length - 1; i >= 0; i--) {
      var el = targets[i];
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.88) {
        targets.splice(i, 1);
        revealEl(el);
      }
    }
    if (!targets.length) {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    }
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { check(); ticking = false; });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  check(); // reveal anything already in view
}
window.initScrollReveal = initScrollReveal;
