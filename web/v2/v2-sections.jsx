/* VIBE Landing v2 — sections: header, S1 hero, S2 stemninger, S3 pust, S9 nyhetsbrev (batch 1–3) */
const { useState: uSx, useEffect: uEx, useRef: uRx } = React;

/* §6.4 sticky header — appears after 80% of hero has scrolled past */
const V2_NAV = [['stemninger', 'stemninger'], ['pust', 'pust'], ['utforsk', 'utforsk'], ['appen', 'tur'], ['veiviser', 'veiviser']];
function V2Header() {
  const [on, setOn] = uSx(false);
  const [act, setAct] = uSx('');
  const [menu, setMenu] = uSx(false);
  const { s } = useStemning();
  const hdrRef = uRx(null);
  uEx(() => {
    if (!menu) return;
    const key = e => { if (e.key === 'Escape') setMenu(false); };
    const out = e => { if (hdrRef.current && !hdrRef.current.contains(e.target)) setMenu(false); };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', out);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', out); };
  }, [menu]);
  uEx(() => { document.documentElement.classList.toggle('v2-hdr-on', on); }, [on]);
  uEx(() => {
    const hero = document.getElementById('hero');
    return onV2Scroll(() => {
      if (hero) setOn(v2Y() > hero.offsetHeight * 0.8);
      const mid = window.innerHeight * 0.34;
      let cur = '';
      for (const [, id] of V2_NAV) {
        const el = document.getElementById(id);
        if (el) { const r = el.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) cur = id; }
      }
      setAct(cur);
    });
  }, []);
  return (
    <header ref={hdrRef} className="v2h th" style={{ position: 'fixed', top: 14, left: '50%', transform: 'translateX(-50%)', zIndex: 90, width: 'min(1120px, calc(100% - 32px))',
      display: 'grid', gridTemplateColumns: 'auto 1fr auto', alignItems: 'center', gap: 18, padding: on ? '7px 10px' : '7px 8px 7px 6px', borderRadius: 999,
      background: on ? 'color-mix(in srgb, var(--surface) 66%, transparent)' : 'transparent',
      backdropFilter: on ? 'blur(16px) saturate(1.35)' : 'none', WebkitBackdropFilter: on ? 'blur(16px) saturate(1.35)' : 'none',
      border: '1px solid ' + (on ? 'var(--hairline)' : 'transparent'), boxShadow: on ? 'var(--sh-md)' : 'none',
      transition: 'background .42s var(--ease-calm), border-color .42s var(--ease-calm), box-shadow .42s var(--ease-calm), padding .42s var(--ease-calm)' }}>
      <div style={{ gridColumn: '1 / 2', display: 'flex', alignItems: 'center', gap: 12,
        opacity: on ? 1 : 0, pointerEvents: on ? 'auto' : 'none', transform: on ? 'none' : 'translateX(-6px)', transition: 'opacity .42s var(--ease-calm), transform .42s var(--ease-calm)' }}>
        <a href="#hero" aria-label="VIBE" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <VibeMark size={24} />
          <span className="th" style={{ fontFamily: 'var(--font-mark)', fontWeight: 200, letterSpacing: '.36em', textTransform: 'uppercase', fontSize: 13, color: 'var(--ink)', paddingLeft: '.1em' }}>VIBE</span></a>
        {window.LangToggle ? <div className="v2h-lang"><LangToggle style={{ padding: 2, background: 'color-mix(in srgb, var(--surface) 58%, transparent)', border: '1px solid var(--hairline-2)', boxShadow: 'none', backdropFilter: on ? 'none' : 'blur(10px) saturate(1.3)', WebkitBackdropFilter: on ? 'none' : 'blur(10px) saturate(1.3)' }} /></div> : null}
      </div>
      <nav className="v2h-links th" style={{ gridColumn: '2 / 3', display: 'flex', justifySelf: 'center', justifyContent: 'center', gap: 4, borderRadius: 999,
        padding: on ? 0 : '2px 4px', background: on ? 'transparent' : 'color-mix(in srgb, var(--surface) 58%, transparent)',
        border: '1px solid ' + (on ? 'transparent' : 'var(--hairline-2)'),
        backdropFilter: on ? 'none' : 'blur(10px) saturate(1.3)', WebkitBackdropFilter: on ? 'none' : 'blur(10px) saturate(1.3)' }}>
        {V2_NAV.map(([l, id]) => (
          <a key={id} href={'#' + id} className={'v2h-a th' + (act === id ? ' is-on' : '')} style={{ textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 13,
            fontWeight: 500, letterSpacing: '.015em', color: act === id ? 'var(--ink)' : 'var(--ink-2)', padding: '7px 11px', borderRadius: 999, position: 'relative' }}>{t2(l)}</a>
        ))}
      </nav>
      <div style={{ gridColumn: '3 / 4', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 10 }}>
        <div className="v2h-tray th" style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '6px 11px', borderRadius: 999,
          background: 'color-mix(in srgb, var(--surface) 58%, transparent)', border: '1px solid var(--hairline-2)',
          backdropFilter: on ? 'none' : 'blur(10px) saturate(1.3)', WebkitBackdropFilter: on ? 'none' : 'blur(10px) saturate(1.3)' }}>
          <button type="button" className={'v2h-burger vibe-press' + (menu ? ' is-open' : '')} aria-label={t2('Meny')} aria-expanded={menu} aria-controls="v2-menu"
            onClick={() => setMenu(v => !v)}>
            <span className="bl b1"></span><span className="bl b2"></span><span className="bl b3"></span>
          </button>
          <span className="v2h-sep" aria-hidden="true"></span>
          <StemningSwitcher variant="dots" />
          <span className="v2h-lbl th" style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, color: 'var(--ink-2)', letterSpacing: '.02em', minWidth: 46 }}>{t2(s.label)}</span>
        </div>
      </div>
      <div id="v2-menu" className={'v2h-menu th' + (menu ? ' is-open' : '')} aria-hidden={!menu}>
        <nav className="v2h-menu-in">
          {V2_NAV.map(([l, id], i) => (
            <a key={id} href={'#' + id} onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}
              className={'v2h-mi th' + (act === id ? ' is-on' : '')} style={{ transitionDelay: (menu ? 60 + i * 45 : 0) + 'ms' }}>{t2(l)}</a>
          ))}
          <a href="#nyhetsbrev" onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1} className="v2h-mcta th"
            style={{ transitionDelay: (menu ? 60 + V2_NAV.length * 45 : 0) + 'ms' }}>{t2('Meld meg på')}</a>
        </nav>
      </div>
    </header>
  );
}

/* newsletter — success morphs the button into the mark drawing itself (§9) */
function NewsletterV2({ big = false }) {
  const [email, setEmail] = uSx('');
  const [state, setState] = uSx('idle'); // idle | sent
  const [err, setErr] = uSx('');
  const submit = e => {
    e.preventDefault();
    const v = email.trim();
    if (!v) { setErr(t2('Skriv inn e-postadressen din.')); return; }
    if (!/.+@.+\..+/.test(v)) { setErr(t2('Dette ser ikke ut som en e-postadresse – husk «@».')); return; }
    setErr(''); setState('sent');
  };
  if (state === 'sent') return (
    <div className="th" role="status" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: big ? '14px 20px' : '12px 18px', borderRadius: 999,
      background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-md)', maxWidth: 460 }}>
      <VibeMark size={30} draw stroke={3} />
      <span className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: big ? 15.5 : 14.5, color: 'var(--ink)' }}>{t2('velkommen. vi puster sammen snart.')}</span>
    </div>
  );
  return (
    <form onSubmit={submit} noValidate className="nl-form" style={{ display: 'flex', gap: '12px 9px', maxWidth: 470, flexWrap: 'wrap' }}>
      <div style={{ position: 'relative', flex: 1, minWidth: 210 }}>
        <span style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
          <Icon2 name="mail" size={17} color="var(--ink-3)" /></span>
        <input type="email" value={email} onChange={e => { setEmail(e.target.value); if (err) setErr(''); }} placeholder={t2("din e-postadresse")} aria-label={t2("din e-postadresse")}
          className="th nl-input" style={{ width: '100%', boxSizing: 'border-box', padding: big ? '16px 16px 16px 44px' : '14px 16px 14px 44px', borderRadius: 999,
            border: err ? '1px solid #C75D6B' : '1px solid var(--hairline)', background: 'var(--surface)', fontFamily: 'var(--font-ui)', fontSize: 15, color: 'var(--ink)', outline: 'none' }} />
      </div>
      <button type="submit" className="vibe-press nl-btn" style={{ border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15,
        color: '#2E2F44', background: 'var(--grad-brand)', borderRadius: 999, padding: big ? '16px 28px' : '14px 24px', whiteSpace: 'nowrap', boxShadow: 'var(--sh-glow)' }}>{t2('Meld meg på')}</button>
      {err && <div role="alert" style={{ flexBasis: '100%', display: 'flex', alignItems: 'center', gap: 7, fontFamily: 'var(--font-ui)', fontSize: 13, color: '#C75D6B' }}>
        <Icon2 name="info" size={13} color="#C75D6B" />{err}</div>}
    </form>
  );
}

function Badges2() {
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      {[['apple', 'App Store'], ['play', 'Google Play']].map(([ic, t]) => (
        <span key={t} className="th" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '8px 15px 8px 12px', borderRadius: 13,
          background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-sm)' }}>
          <Icon2 name={ic} size={17} color="var(--ink)" />
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, fontFamily: 'var(--font-ui)' }}>
            <span className="th" style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: '.13em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 3 }}>{t2('kommer snart på')}</span>
            <span className="th" style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--ink)' }}>{t}</span></span>
        </span>
      ))}
    </div>
  );
}

/* S1 · hero — levende himmel */
function V2Hero() {
  const hRef = uRx(null), pRef = uRx(null);
  /* §5.3 hero-parallakse FJERNET: scroll-lenkede JS-transformer oppdateres én frame bak
     kompositor-scrollen og leses som hakking under momentum-scroll ("fritt fall"). */
  const [cueGone, setCueGone] = uSx(false);
  uEx(() => onV2Scroll(() => { if (v2Y() > 60) setCueGone(true); }), []);
  return (
    <section id="hero" style={{ position: 'relative', minHeight: '100svh', boxSizing: 'border-box', display: 'grid', alignItems: 'center', padding: '84px 0 72px' }}>
      <div className="wrap hero-grid2" style={{ display: 'grid', gridTemplateColumns: '1.08fr 360px', gap: 52, alignItems: 'center' }}>
        <div ref={hRef} className="hero-copy">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }} className="he he-1 hero-mark">
            <VibeMark size={68} stroke={2.6} />
            <span className="th" style={{ fontFamily: 'var(--font-mark)', fontWeight: 200, letterSpacing: '.42em', textTransform: 'uppercase', fontSize: 'clamp(34px,3.4vw,50px)', color: 'var(--ink)', lineHeight: 1 }}>VIBE</span>
          </div>
          <div className="th he he-2" style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 12.5, letterSpacing: '.3em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 22 }}>
            {t2('fokus')}&nbsp;&nbsp;·&nbsp;&nbsp;{t2('ro')}&nbsp;&nbsp;·&nbsp;&nbsp;{t2('energi')}</div>
          <h1 className="th" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(42px,5vw,76px)', lineHeight: 1.02, letterSpacing: '-.02em', color: 'var(--ink)', margin: 0 }}>
            <span className="h1-inn" style={{ display: 'block' }}>{t2('pust inn.')}</span>
            <span className="h1-ut sheen" style={{ display: 'block', fontStyle: 'italic' }}>{t2('pust ut.')}</span>
          </h1>
          <div className="he he-3 hero-sub">
            <p className="th hero-lead">
              <span>{t2('Mer kontakt med kroppen.')}</span>
              <span>{t2('Mer ro i sinnet.')}</span>
              <span>{t2('Mer energi i hverdagen.')}</span>
            </p>
            <p className="th hero-tail">{t2('Korte, enkle øvelser i pust, bevegelse, hvile og meditasjon.')}</p>
          </div>
          <div className="he he-4">
            <NewsletterV2 />
            <p className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', margin: '11px 0 0' }}>{t2('Meld deg på nyhetsbrevet. Ingen spam – meld av når du vil.')}</p>
          </div>
          <div className="th he he-5" style={{ marginTop: 28, paddingTop: 24, borderTop: '1px solid var(--hairline-2)', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="th" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 10.5, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--accent)' }}>
              <Icon2 name="sparkles" size={12} color="var(--accent)" />{t2('snart tilgjengelig som app')}</div>
            <Badges2 />
            <a href="#tur" onClick={e => { e.preventDefault(); v2ScrollTo(document.getElementById('tur').offsetTop); }} className="vibe-press th" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 4,
              fontFamily: 'var(--font-ui)', fontSize: 14.5, fontWeight: 500, color: 'var(--ink)' }}>
              <span className="th" style={{ width: 38, height: 38, borderRadius: '50%', border: '1.5px solid var(--hairline)', background: 'var(--surface)', display: 'grid', placeItems: 'center', boxShadow: 'var(--sh-sm)' }}>
                <Icon2 name="play" size={14} color="var(--ink)" /></span>
              {t2('Se hvordan VIBE fungerer')}</a>
          </div>
        </div>
        <div ref={pRef} className="hero-phone">
          <TiltBob><LivePhone width={310} /></TiltBob>
        </div>
      </div>
      <a href="#stemninger" aria-label={t2("scroll ned")} className="cue" style={{ position: 'absolute', left: 0, right: 0, bottom: 18, margin: '0 auto', width: 'fit-content',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, textDecoration: 'none', opacity: cueGone ? 0 : 1, transition: 'opacity .6s var(--ease-calm)', pointerEvents: cueGone ? 'none' : 'auto' }}>
        <span className="th" style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--ink-3)' }}>{t2('scroll ned')}</span>
        <span className="th" style={{ width: 25, height: 40, borderRadius: 999, border: '1.5px solid var(--hairline)', background: 'var(--surface)', display: 'grid', placeItems: 'center' }}>
          <span className="cue-dot" style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} /></span>
      </a>
    </section>
  );
}

/* S2 · stemninger — the global switch, amplified */
function V2Stemninger() {
  const { s, key, setKey } = useStemning();
  const secRef = uRx(null);
  uEx(() => { /* idle auto-preview: one full cycle after 14 s idle in view */
    const el = secRef.current; if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let idleT = 0, iv = 0, steps = 0, cancelled = false, wasVis = false;
    const visible = () => { const r = el.getBoundingClientRect(); const vh = window.innerHeight; return r.top < vh * 0.5 && r.bottom > vh * 0.5; };
    const stopAll = () => { cancelled = true; clearTimeout(idleT); clearInterval(iv); };
    const poll = setInterval(() => {
      const vis = visible();
      if (vis === wasVis || cancelled) return;
      wasVis = vis; clearTimeout(idleT); clearInterval(iv);
      if (vis) idleT = setTimeout(() => {
        iv = setInterval(() => {
          if (!visible() || steps >= 6) { clearInterval(iv); return; }
          steps++;
          setKey(k => STEMNINGER[(STEMNINGER.findIndex(x => x.key === k) + 1) % 6].key);
        }, 1700);
      }, 14000);
    }, 800);
    window.addEventListener('pointerdown', stopAll, { once: true });
    window.addEventListener('keydown', stopAll, { once: true });
    return () => { clearInterval(poll); stopAll(); };
  }, []);
  return (
    <section id="stemninger" ref={secRef} style={{ minHeight: '86svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '64px 0' }}>
      <div className="wrap st-grid" style={{ display: 'grid', gridTemplateColumns: '330px 1fr', gap: 56, alignItems: 'center' }}>
        <div>
          <div className="th rv" style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ink-3)', marginBottom: 14 }}>{t2('stemninger')}</div>
          <h2 className="th rv" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(30px,3.4vw,46px)', lineHeight: 1.05, letterSpacing: '-.015em', color: 'var(--ink)', margin: '0 0 26px', maxWidth: 560 }}>
            {t2('En app tilpasset deg og ditt behov, her og nå.')}</h2>
          <div className="rv" style={{ marginBottom: 24 }}><StemningSwitcher variant="full" /></div>
          <div key={key} className="stcard morph th" style={{ display: 'flex', alignItems: 'flex-start', gap: 15, padding: '18px 20px', borderRadius: 24,
            background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-md)', maxWidth: 470, position: 'relative', overflow: 'hidden' }}>
            <span aria-hidden="true" className="th" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: 'var(--accent)' }} />
            <span className="puck-on th" style={{ width: 48, height: 48 }}>
              <Icon2 name={s.icon} size={21} color="#fff" /></span>
            <div>
              <div className="th" style={{ fontFamily: 'var(--font-display)', fontSize: 21, color: 'var(--ink)', lineHeight: 1.1 }}>
                {t2(s.label)} <span className="th" style={{ color: 'var(--ink-3)', fontStyle: 'italic' }}>· {t2(s.no)}</span></div>
              <p className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--ink-2)', margin: '6px 0 0', lineHeight: 1.55 }}>{t2(s.blurb)}</p>
            </div>
          </div>
          <p className="st-hint th" style={{ display: 'none', fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', margin: '16px 0 0' }}>{t2('↑ se appen skifte med deg.')}</p>
        </div>
        <div className="st-phone rv" style={{ display: 'flex', justifyContent: 'center', order: -1 }}>
          <LivePhone width={300} />
        </div>
      </div>
    </section>
  );
}

/* S3 · pust — set piece: 4-2-4-2 pacer, hold-to-breathe, whole-page sync */
const V2_PHASES = [
  { k: 'in', label: 'pust inn', sub: 'fire sekunder', scale: 1.18, dur: 4000 },
  { k: 'hold', label: 'hold', sub: 'et øyeblikk', scale: 1.18, dur: 2000 },
  { k: 'out', label: 'pust ut', sub: 'slipp taket', scale: 0.82, dur: 4000 },
  { k: 'rest', label: 'hvil', sub: 'kjenn etter', scale: 0.82, dur: 2000 },
];
function V2Pust() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [i, setI] = uSx(0);
  const [manual, setManual] = uSx(false);
  const [held, setHeld] = uSx(false);
  const [cycles, setCycles] = uSx(0);
  const downAt = uRx(0);
  const secRef = uRx(null), cardRef = uRx(null);
  const p = V2_PHASES[i];
  uEx(() => { /* auto cycle */
    if (reduce || manual) return;
    const t = setTimeout(() => setI(x => (x + 1) % 4), p.dur);
    return () => clearTimeout(t);
  }, [i, manual, reduce]);
  uEx(() => { /* §S3 whole-page sync: sky breathes with the pacer while section dominates the viewport */
    const el = secRef.current; if (!el || reduce) return;
    const off = onV2Scroll(() => {
      const r = el.getBoundingClientRect(); const vh = window.innerHeight;
      const visible = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      document.documentElement.classList.toggle('breath-sync', visible / vh >= 0.6);
    });
    return () => { off(); document.documentElement.classList.remove('breath-sync'); };
  }, []);
  uEx(() => { /* drive the synced sky from the pacer state */
    if (reduce) return;
    const sky = document.querySelector('.sky-scale'); if (!sky) return;
    if (!document.documentElement.classList.contains('breath-sync')) { sky.style.transform = ''; sky.style.transition = ''; return; }
    const grow = manual ? held : (p.k === 'in' || p.k === 'hold');
    const dur = manual ? 4000 : p.dur;
    sky.style.transition = `transform ${dur}ms cubic-bezier(0.42,0,0.58,1)`;
    sky.style.transform = grow ? 'scale(1.035)' : 'scale(1)';
  }, [i, manual, held]);
  const markScale = reduce ? 1.05 : manual ? (held ? 1.18 : 0.82) : p.scale;
  const markDur = manual ? 4000 : p.dur;
  const start = e => { if (reduce) return; e.preventDefault(); setManual(true); setHeld(true); downAt.current = Date.now(); };
  const end = () => {
    if (!manual) return;
    if (Date.now() - downAt.current >= 2000) setCycles(c => c + 1);
    setHeld(false);
    setTimeout(() => setManual(false), 4200);
  };
  const label = manual ? (held ? t2('pust inn') : t2('pust ut')) : t2(p.label);
  const sub = manual ? (held ? t2('hold så lenge du vil') : t2('slipp taket')) : t2(p.sub);
  return (
    <section id="pust" ref={secRef} style={{ minHeight: '86svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '64px 0', textAlign: 'center' }}>
      <div className="wrap">
        <h2 className="th rv" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(30px,3.4vw,46px)', lineHeight: 1.05, letterSpacing: '-.015em', color: 'var(--ink)', margin: 0 }}>
          {t2('Prøv selv.')} <span className="th" style={{ fontStyle: 'italic', color: 'var(--accent)' }}>{t2('Følg rytmen.')}</span></h2>
        <div ref={cardRef} tabIndex={0} role="button" aria-label={t2("Pust med VIBE – hold inne for å puste med fingeren")}
          onPointerDown={start} onPointerUp={end} onPointerCancel={end} onPointerLeave={() => held && end()}
          onKeyDown={e => { if ((e.key === ' ' || e.key === 'Enter') && !held) start(e); }}
          onKeyUp={e => { if (e.key === ' ' || e.key === 'Enter') end(); }}
          className="th rv pacer" style={{ maxWidth: 520, margin: '34px auto 0', borderRadius: 32, padding: '26px 26px 22px', cursor: 'pointer', userSelect: 'none', touchAction: 'none',
            background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-lg)', outlineColor: 'var(--accent)' }}>
          <div style={{ position: 'relative', height: 290, display: 'grid', placeItems: 'center' }}>
            {!reduce && [0, 1, 2].map(n => <span key={n} className="ripple" style={{ animationDelay: `${n * 4}s` }} />)}
            <span className="pacer-glow" aria-hidden="true" />
            <div style={{ transform: `scale(${markScale})`, transition: reduce ? 'none' : `transform ${markDur}ms cubic-bezier(0.42,0,0.58,1)`, willChange: 'transform' }}>
              <VibeMark size={150} stroke={2} /></div>
          </div>
          <div aria-live="polite" style={{ minHeight: 42 }}>
            <div key={label + sub} className="phase-in th" style={{ fontFamily: 'var(--font-display)', fontSize: 25, color: 'var(--ink)' }}>
              {label}<span className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-3)', marginLeft: 11 }}>{sub}</span></div>
          </div>
        </div>
        {cycles < 3 ? null : (
          <div className="phase-in" style={{ margin: '20px 0 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <p className="th" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 17, color: 'var(--ink-2)', margin: 0 }}>{t2('kjenn etter. resten finner du i appen.')}</p>
            <Badges2 />
          </div>
        )}
      </div>
    </section>
  );
}

/* S9 · nyhetsbrev — closing band (footer i v2-community.jsx) */
function V2Close() {
  return (
    <section id="nyhetsbrev" style={{ padding: '84px 0 64px', textAlign: 'center' }}>
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
        <h2 className="th rv" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(30px,3.6vw,50px)', letterSpacing: '-.015em', lineHeight: 1.04, color: 'var(--ink)', margin: 0 }}>
          {t2('Bli med fra')} <span className="th" style={{ fontStyle: 'italic', color: 'var(--accent)' }}>{t2('første pust.')}</span></h2>
        <p className="th rv" style={{ fontFamily: 'var(--font-ui)', fontSize: 16, color: 'var(--ink-2)', margin: '14px 0 26px', maxWidth: 420, lineHeight: 1.6 }}>
          {t2('Meld deg på nyhetsbrevet – ingen spam, meld av når du vil.')}</p>
        <div className="rv" style={{ display: 'flex', justifyContent: 'center' }}><NewsletterV2 big /></div>
        <div className="rv" style={{ marginTop: 22 }}><Badges2 /></div>
      </div>
    </section>
  );
}

/* NO | EN — appens egen LangToggle (frostet glass + sesongfarger), fast øverst til venstre */
function V2Lang() {
  return (
    <div className="v2-lang" style={{ position: 'fixed', top: 14, left: 16, zIndex: 96 }}>
      {window.LangToggle ? <LangToggle /> : null}
    </div>
  );
}

function V2App() {
  window.useLang();
  uEx(() => { initRevealV2(); setTimeout(() => { initPerfV2(); window.lucide && window.lucide.createIcons(); }, 250); }, []);
  return (
    <StemningProvider>
      <Sky />
      <V2Lang />
      <V2Header />
      <main>
        <V2Hero />
        <V2Stemninger />
        <V2Pust />
        <V2Utforsk />
        <V2Tur />
        <V2Kurs />
        <V2Veiviser />
        <V2Veilederne />
        <V2Fellesskap />
        <V2Close />
      </main>
      <V2Footer />
    </StemningProvider>
  );
}
Object.assign(window, { V2Lang, V2Header, NewsletterV2, Badges2, V2Hero, V2Stemninger, V2Pust, V2Close, V2App });
