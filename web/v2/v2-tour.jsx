/* VIBE Landing v2 — batch 4: S4 utforsk (ikon-mikroloops) + S5 app-turen (sticky scrollytelling) */
const { useState: uS4, useEffect: uE4, useRef: uR4 } = React;

/* ---------- S4 · hand-made icon micro-loops (inline SVG, transform/opacity only) ---------- */
function PillarGlyph({ kind, on }) {
  const c = 'var(--puck-ink)';
  const box = { width: 30, height: 30, display: 'block', overflow: 'visible' };
  const cls = (on ? 'gl gl-on' : 'gl') + ' gl-' + kind;
  if (kind === 'presence') return (
    <svg viewBox="0 0 32 32" style={box} className={cls} aria-hidden="true">
      <circle cx="16" cy="16" r="3.2" fill="none" stroke={c} strokeWidth="1.5" />
      <circle cx="16" cy="16" r="7.4" fill="none" stroke={c} strokeWidth="1.5" opacity=".8" className="gl-ripple gl-ripple-1" />
      <circle cx="16" cy="16" r="11.6" fill="none" stroke={c} strokeWidth="1.5" opacity=".45" className="gl-ripple gl-ripple-2" />
    </svg>
  );
  if (kind === 'breath') return (
    <svg viewBox="0 0 32 32" style={box} className={cls} aria-hidden="true">
      <path d="M4 12h14a3.2 3.2 0 1 0-3.2-3.2" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" className="gl-wind gl-wind-1" />
      <path d="M4 20h18a3.6 3.6 0 1 1-3.6 3.6" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" className="gl-wind gl-wind-2" />
    </svg>
  );
  if (kind === 'rest') return (
    <svg viewBox="0 0 32 32" style={box} className={cls} aria-hidden="true">
      <path d="M22.5 20.4A9 9 0 0 1 11.6 9.5a9 9 0 1 0 10.9 10.9Z" fill="none" stroke={c} strokeWidth="1.5" strokeLinejoin="round" className="gl-moon" />
      <circle cx="25" cy="8" r="1" fill={c} className="gl-star gl-star-1" />
      <circle cx="21" cy="4.5" r=".8" fill={c} className="gl-star gl-star-2" />
    </svg>
  );
  if (kind === 'move') return (
    <svg viewBox="0 0 32 32" style={box} className={cls} aria-hidden="true">
      <g className="gl-body">
        <circle cx="16" cy="7" r="2.6" fill="none" stroke={c} strokeWidth="1.5" />
        <path d="M16 10v8m0 0-4 7m4-7 4 7M9.5 13.5 16 12l6.5 1.5" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <ellipse cx="16" cy="28" rx="7" ry="1.4" fill={c} opacity=".18" className="gl-shadow" />
    </svg>
  );
  if (kind === 'sound') return (
    <svg viewBox="0 0 32 32" style={box} className={cls} aria-hidden="true">
      {[7, 13, 19, 25].map((x, i) => <rect key={x} x={x - 1.1} y="10" width="2.2" height="12" rx="1.1" fill={c} className="gl-bar" style={{ animationDelay: (i * 0.22) + 's', transformOrigin: '50% 50%' }} />)}
    </svg>
  );
  return ( /* guide */
    <svg viewBox="0 0 32 32" style={box} className={cls} aria-hidden="true">
      <path d="M16 5.5l2.2 6.1 6.3 2.2-6.3 2.2L16 22.1l-2.2-6.1-6.3-2.2 6.3-2.2L16 5.5Z" fill="none" stroke={c} strokeWidth="1.5" strokeLinejoin="round" className="gl-spark" />
      <g className="gl-orbit"><circle cx="16" cy="26" r="1.5" fill={c} /></g>
    </svg>
  );
}

const V2_PILLARS = [
  { k: 'presence', t: 'tilstedeværelse', d: 'Mindfulness. Meditasjoner.', n: '', ch: 0 },
  { k: 'breath', t: 'pust', d: 'Kalibrer nervesystemet.', n: '', ch: 1 },
  { k: 'rest', t: 'restitusjon', d: 'Dypere hvile. God søvn.', n: '', ch: 2 },
  { k: 'move', t: 'bevegelse', d: 'Balanser energi.', n: '', ch: 0 },
  { k: 'sound', t: 'lyd', d: 'Frekvenser for hele deg.', n: '', ch: 1 },
  { k: 'guide', t: 'ai veiviser', d: 'En personlig hjelper.', n: 'NY', ch: 3 },
];

function V2Utforsk() {
  const [hot, setHot] = uS4(null);            // desktop hover/focus
  const [near, setNear] = uS4(-1);            // mobile: card nearest viewport centre
  const gridRef = uR4(null);
  uE4(() => {
    if (!matchMedia('(max-width: 767px)').matches) return;
    return onV2Scroll(() => {
      const g = gridRef.current; if (!g) return;
      const mid = window.innerHeight / 2;
      let best = -1, bd = 1e9;
      Array.from(g.children).forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs((r.top + r.bottom) / 2 - mid);
        if (d < bd) { bd = d; best = i; }
      });
      setNear(bd < window.innerHeight * 0.4 ? best : -1);
    });
  }, []);
  const goChapter = ch => {
    const el = document.getElementById('tur');
    if (!el) return;
    const per = (el.offsetHeight - window.innerHeight) / 4;
    v2ScrollTo(el.offsetTop + per * ch + per * 0.4);
  };
  return (
    <section id="utforsk" style={{ minHeight: '86svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '64px 0' }}>
      <div className="wrap">
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 className="th rv" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(30px,3.4vw,46px)', letterSpacing: '-.015em', lineHeight: 1.05, color: 'var(--ink)', margin: 0 }}>
            {t2('Utforsk det som gir deg')} <span className="th" style={{ fontStyle: 'italic', color: 'var(--accent)' }}>{t2('balanse')}</span></h2>
          <p className="th rv" style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: 1.6, color: 'var(--ink-2)', margin: '14px auto 0', maxWidth: 520 }}>
            {t2('Seks veier inn til fokus, ro og energi – korte, veiledende øvelser ut i fra ditt behov.')}</p>
        </div>
        <div ref={gridRef} className="bento" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
          {V2_PILLARS.map((p, i) => {
            const on = hot === p.k || near === i;
            return (
              <button key={p.k} onClick={() => goChapter(p.ch)} onMouseEnter={() => setHot(p.k)} onMouseLeave={() => setHot(null)}
                onFocus={() => setHot(p.k)} onBlur={() => setHot(null)}
                className="vibe-press th rv" style={{ textAlign: 'left', cursor: 'pointer', background: 'var(--surface)', borderRadius: 24, padding: 22,
                  border: '1px solid var(--hairline)', boxShadow: 'var(--sh-sm)', display: 'flex', flexDirection: 'column', gap: 14, minHeight: 158 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="puck" style={{ width: 52, height: 52 }}>
                    <PillarGlyph kind={p.k} on={on} /></span>
                  <span className="th" style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 10, letterSpacing: '.14em', color: p.n === 'NY' ? 'var(--accent)' : 'var(--ink-3)' }}>{t2(p.n)}</span>
                </div>
                <div style={{ marginTop: 'auto' }}>
                  <div className="th" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 24, color: 'var(--ink)', lineHeight: 1.1 }}>{t2(p.t)}</div>
                  <div className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)', marginTop: 7, lineHeight: 1.5 }}>{t2(p.d)}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- S5 · app-turen: sticky phone, 4 chapters driven by scroll ---------- */
const V2_CHAPTERS = [
  { id: 'hjem', title: 'Alt starter med hvordan du har det.', body: 'Velg stemning og humør – hjemskjermen former seg etter deg.' },
  { id: 'spilleren', title: 'Økter som puster med deg.', body: 'Lyd, pust og veiledning i én rolig spiller.' },
  { id: 'søvn', title: 'Kvelder som lander.', body: 'Lydlandskap og rutiner for dypere hvile.' },
  { id: 'veiviseren', title: 'En guide som forstår dagsformen din.', body: 'Fortell VIBE hvordan du har det – få økten som passer nå.' },
];

function V2Tur() {
  const [ch, setCh] = uS4(0);
  const [stacked, setStacked] = uS4(false);
  const secRef = uR4(null);
  uE4(() => {
    const mq = matchMedia('(max-height: 640px), (prefers-reduced-motion: reduce)');
    const sync = () => setStacked(mq.matches);
    sync(); mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  uE4(() => {
    if (stacked) return;
    return onV2Scroll(() => {
      const el = secRef.current; if (!el) return;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom < -200 || r.top > vh + 200) return;
      const total = el.offsetHeight - vh;
      const p = Math.max(0, Math.min(1, (-r.top) / Math.max(1, total)));
      setCh(Math.min(3, Math.floor(p * 4 + 0.001)));
    });
  }, [stacked]);
  const jump = i => {
    const el = secRef.current; if (!el) return;
    const per = (el.offsetHeight - window.innerHeight) / 4;
    v2ScrollTo(el.offsetTop + per * i + per * 0.4);
  };
  const c = V2_CHAPTERS[ch];
  if (stacked) return (
    <section id="tur" ref={secRef} style={{ position: 'relative', padding: '72px 0' }}>
      <div className="wrap">
        <div className="th" style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ink-3)', marginBottom: 28 }}>{t2('slik kjennes VIBE')}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
          {V2_CHAPTERS.map((x, i) => (
            <div key={x.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
              <div style={{ textAlign: 'center' }}>
                <div className="th" style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 11.5, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 10 }}>{t2(x.id)}</div>
                <h2 className="th" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(26px,3vw,38px)', lineHeight: 1.06, letterSpacing: '-.015em', color: 'var(--ink)', margin: 0 }}>{t2(x.title)}</h2>
                <p className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 15.5, lineHeight: 1.6, color: 'var(--ink-2)', margin: '12px auto 0', maxWidth: 420 }}>{t2(x.body)}</p>
              </div>
              <TourPhone ch={i} width={270} fit={false} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
  return (
    <section id="tur" ref={secRef} style={{ position: 'relative', height: '380vh' }}>
      <div className="tur-sticky" style={{ position: 'sticky', top: 0, height: '100svh', display: 'flex', alignItems: 'center' }}>
        <div className="wrap tur-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 300px 40px', gap: 44, alignItems: 'center', width: '100%' }}>
          <div className="tur-copy">
            <div className="th" style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ink-3)', marginBottom: 16 }}>{t2('slik kjennes VIBE')}</div>
            <div key={c.id} className="phase-in">
              <div className="th" style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 11.5, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 10 }}>{t2(c.id)}</div>
              <h2 className="th" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(28px,3.2vw,42px)', lineHeight: 1.06, letterSpacing: '-.015em', color: 'var(--ink)', margin: 0, maxWidth: 460 }}>{t2(c.title)}</h2>
              <p className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: 1.6, color: 'var(--ink-2)', margin: '16px 0 0', maxWidth: 420 }}>{t2(c.body)}</p>
            </div>
          </div>
          <div className="tur-phone" style={{ display: 'flex', justifyContent: 'center' }}>
            <TourPhone ch={ch} width={300} />
          </div>
          <div className="tur-dots" style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
            {V2_CHAPTERS.map((x, i) => (
              <button key={x.id} onClick={() => jump(i)} aria-label={t2('gå til ') + x.id} aria-current={ch === i}
                className="vibe-press" style={{ width: 22, height: 22, border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'grid', placeItems: 'center' }}>
                <span style={{ display: 'block', width: 14, height: 14, borderRadius: '50%',
                  background: ch === i ? 'var(--grad-brand)' : 'transparent',
                  boxShadow: ch === i ? '0 0 0 1px var(--accent-bd)' : 'inset 0 0 0 1.5px var(--hairline)',
                  transition: 'background .4s var(--ease-calm), box-shadow .4s var(--ease-calm)' }} /></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* appens EKTE skjermer, stablet i appens egen PhoneFrame — kryssfade + 12px parallakse */
function TourPhone({ ch, width = 300, fit = true }) {
  const { key, setKey } = useStemning();
  const [w, setW] = uS4(width);
  uE4(() => {
    if (!fit) { setW(width); return; }
    const f = () => {
      const vh = Math.min(window.innerHeight, document.documentElement.clientHeight);
      /* på mobil stables tekst + prikker UNDER telefonen i samme 100svh — reserver plass til dem */
      const reserve = matchMedia('(max-width: 767px)').matches ? 430 : 96;
      setW(Math.max(190, Math.min(width, Math.round((vh - reserve) / 2.105))));
    };
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, [width, fit]);
  const scale = w / 380;
  const dark = ch === 1 || ch === 2 || key === 'night';
  const layers = [
    <React.Fragment key="h"><HomeScreen mode={key} onSetMode={setKey} nav={() => {}} onOpenPlayer={() => {}} /><TabBar active="home" onChange={() => {}} /></React.Fragment>,
    <VideoPlayer key="p" video={{ title: t2('Morgenfokus'), instr: 'Ingrid Solberg', role: 'pustelærer', scene: 'forest', dur: '12 min', cat: 'Pust' }} onBack={() => {}} onPlayNext={() => {}} onFinish={() => {}} />,
    <Sleep key="s" onBack={() => {}} onPlay={() => {}} onOpenSound={() => {}} />,
    <React.Fragment key="v"><GuideScreen onOpenPlayer={() => {}} onOpenChat={() => {}} /><TabBar active="guide" onChange={() => {}} /></React.Fragment>,
  ];
  return (
    <div style={{ width: w, height: Math.round(800 * scale), flex: '0 0 auto' }} role="img" aria-label={t2("Forhåndsvisning av VIBE-appen")}>
      <div style={{ width: 380, height: 800, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        <PhoneFrame dark={dark}>
          {layers.map((s, i) => (fit || i === ch) && (
            <div key={i} className="tur-layer" data-off={ch === i ? undefined : '1'} style={{ position: 'absolute', inset: 0, opacity: ch === i ? 1 : 0,
              transform: ch === i ? 'translateY(0)' : `translateY(${ch > i ? -12 : 12}px)`,
              transition: 'opacity .4s var(--ease-calm), transform .4s var(--ease-calm)',
              contain: 'paint',
              pointerEvents: ch === i ? 'auto' : 'none' }}>{s}</div>
          ))}
        </PhoneFrame>
      </div>
    </div>
  );
}

Object.assign(window, { PillarGlyph, V2_PILLARS, V2Utforsk, V2_CHAPTERS, V2Tur, TourPhone });
