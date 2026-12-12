/* VIBE Landing v2 — stemningsmotor, sky, mark, switcher (Mode A prototype) */
const { useState: uS2, useEffect: uE2, useRef: uR2, useContext: uC2, createContext: cC2 } = React;

function Icon2({ name, size = 20, color, strokeWidth = 1.6, style }) {
  uE2(() => { if (window.lucide) window.lucide.createIcons(); });
  return <span className="vibe-ic" style={{ width: size, height: size, color, ...style }}
    dangerouslySetInnerHTML={{ __html: `<i data-lucide="${name}" style="width:${size}px;height:${size}px;stroke-width:${strokeWidth}"></i>` }} />;
}

/* STEMNINGER = de EKTE sesongsettene fra appen (web/landing-data.jsx → SEASONS, verbatim fra prototypen) */
const STEMNINGER = window.SEASONS;
const ST_BY_KEY = k => STEMNINGER.find(s => s.key === k) || STEMNINGER[0];

/* §6.2 time-aware default (app-nøkler: day/spring/sommer/autumn/winter/night) */
function defaultStemningKey() {
  const legacy = { dag: 'day', vaar: 'spring', hoest: 'autumn', vinter: 'winter', natt: 'night' };
  try {
    let saved = localStorage.getItem('vibe_stemning_v1');
    if (saved) { saved = legacy[saved] || saved; if (STEMNINGER.some(s => s.key === saved)) return saved; }
  } catch (e) {}
  const d = new Date(), h = d.getHours(), m = d.getMonth();
  const season = m >= 2 && m <= 4 ? 'spring' : m >= 5 && m <= 7 ? 'sommer' : m >= 8 && m <= 10 ? 'autumn' : 'winter';
  if (h >= 21 || h < 5) return 'night';
  if (h >= 17) return season === 'sommer' ? 'day' : season;
  return season;
}
function clockGreeting() { const h = new Date().getHours(); return h < 10 ? 'god morgen' : h < 17 ? 'god dag' : 'god kveld'; }

const StemningCtx = cC2(null);
/* sett stemning + tokens synkront FØR første render, ellers blinker lyse tokens over natt-himmelen */
(() => { try { const k = defaultStemningKey(), s = ST_BY_KEY(k), r = document.documentElement;
  r.setAttribute('data-stemning', k); Object.entries(s.tok).forEach(([a, b]) => r.style.setProperty(a, b)); } catch (e) {} })();
const useStemning = () => uC2(StemningCtx);
function StemningProvider({ children }) {
  const [key, setKey] = uS2(defaultStemningKey);
  const s = ST_BY_KEY(key);
  uE2(() => {
    const r = document.documentElement;
    r.setAttribute('data-stemning', key);
    Object.entries(s.tok).forEach(([k, v]) => r.style.setProperty(k, v));
    try { localStorage.setItem('vibe_stemning_v1', key); } catch (e) {}
  }, [key]);
  const greet = clockGreeting() + ', Malin';
  return <StemningCtx.Provider value={{ s, key, setKey, greet }}>{children}</StemningCtx.Provider>;
}

/* §5.2 breathing sky — season gradient + the APP'S OWN atmosphere (SkyHeader: nordlyskurtiner,
   sesongstråler, fallende løv/snø, dis — AmbientSky: stjerner/skyer) at page scale */
function Sky() {
  const { s, key } = useStemning();
  const [layers, setLayers] = uS2([s.sky, null]);
  const first = uR2(true);
  uE2(() => {
    if (first.current) { first.current = false; return; }
    setLayers(l => [s.sky, l[0]]);
  }, [s.sky]);
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky-scale">
        {layers[1] && <div key={layers[1] + '-prev'} className="sky-layer sky-prev" style={{ background: layers[1] }} />}
        <div key={layers[0]} className="sky-layer sky-cur" style={{ background: layers[0] }} />
        <div style={{ position: 'absolute', inset: 0 }}>
          {window.AmbientSky && <AmbientSky mode={key} />}
        </div>
        <div className="sky-season" style={{ height: 'min(66vh, 620px)' }}>
          {window.SkyHeader && <SkyHeader mode={key} height={'100%'} fade={false} tilt={false} style={{ height: '100%' }} />}
        </div>
        {key === 'winter' && window.FallingBits && (
          <div className="sky-fall" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
            <FallingBits n={9} kind="snow" colors={['#FFFFFF', '#DCE7F5']} height={900} blur={2.4} sizeScale={2.2} durScale={1.6} swayScale={1.4} op={.8} />
            <FallingBits n={18} kind="snow" colors={['#FFFFFF', '#CFDDEE', '#B7CADF']} height={900} sizeScale={1.5} op={.95} />
          </div>
        )}
      </div>
    </div>
  );
}

/* den EKTE logoen — mørk blå variant på lyse stemninger, pastellvarianten på natt */
function VibeMark({ size = 64, draw = false, stroke, style, dark }) {
  const ctx = uC2(StemningCtx);
  const night = dark != null ? !dark : (ctx ? ctx.key === 'night' : (document.documentElement.getAttribute('data-stemning') === 'night'));
  return <img src={night ? 'assets/vibe-mark.png' : 'assets/vibe-logo.png'} alt="" aria-hidden="true" className={draw ? 'vm-fade' : undefined}
    style={{ width: size, height: size, display: 'block', objectFit: 'contain', ...style }} />;
}

/* §6.3 switcher — full | dots | phone */
function StemningSwitcher({ variant = 'full' }) {
  const { key, setKey } = useStemning();
  const ref = uR2(null);
  const onKeyDown = e => {
    const i = STEMNINGER.findIndex(x => x.key === key);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); const n = STEMNINGER[(i + 1) % 6]; setKey(n.key); focusChip(n.key); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); const n = STEMNINGER[(i + 5) % 6]; setKey(n.key); focusChip(n.key); }
  };
  const focusChip = k => { const el = ref.current && ref.current.querySelector(`[data-k="${k}"]`); if (el) el.focus(); };
  if (variant === 'dots') return (
    <div ref={ref} role="radiogroup" aria-label="Velg stemning" onKeyDown={onKeyDown} style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
      {STEMNINGER.map(s => {
        const on = s.key === key;
        return <button key={s.key} data-k={s.key} role="radio" aria-checked={on} aria-label={t2(s.label)} title={t2(s.label)} tabIndex={on ? 0 : -1}
          onClick={() => setKey(s.key)} className="sw-dot th" style={{ width: 14, height: 14, borderRadius: '50%', cursor: 'pointer', padding: 0, border: 'none',
            background: s.sky, outlineOffset: 3, transform: on ? 'scale(1.18)' : 'none',
            boxShadow: on ? '0 0 0 1.5px var(--surface), 0 0 0 3px var(--accent), inset 0 0 0 .5px rgba(255,255,255,.5)'
                          : 'inset 0 0 0 .5px var(--hairline), 0 1px 3px rgba(24,40,72,.14)',
            transition: 'transform .28s var(--ease-calm), box-shadow .28s var(--ease-calm)' }} />;
      })}
    </div>
  );
  if (variant === 'phone') return (
    <div ref={ref} role="radiogroup" aria-label="Velg stemning" onKeyDown={onKeyDown} style={{ display: 'flex', gap: 4, padding: '4px 6px', borderRadius: 999, background: 'var(--surface-soft)' }} className="th">
      {STEMNINGER.map(s => {
        const on = s.key === key;
        return <button key={s.key} data-k={s.key} role="radio" aria-checked={on} aria-label={t2(s.label)} tabIndex={on ? 0 : -1} onClick={() => setKey(s.key)}
          className="vibe-press th" style={{ width: 24, height: 24, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center',
            background: on ? 'var(--pill-on)' : 'transparent', boxShadow: on ? 'inset 0 0 0 1px var(--pill-on-bd)' : 'none', color: 'var(--ink-2)' }}>
          <Icon2 name={s.icon} size={12} color={on ? 'var(--ink)' : 'var(--ink-3)'} /></button>;
      })}
    </div>
  );
  return (
    <div ref={ref} role="radiogroup" aria-label="Velg stemning" onKeyDown={onKeyDown} className="sw-full" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {STEMNINGER.map(s => {
        const on = s.key === key;
        return (
          <button key={s.key} data-k={s.key} role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => setKey(s.key)} className="vibe-press th"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', padding: '8px 15px 8px 9px', borderRadius: 999,
              fontFamily: 'var(--font-ui)', fontSize: 13.5, fontWeight: 600, whiteSpace: 'nowrap', color: 'var(--ink)',
              background: on ? 'var(--pill-on)' : 'var(--surface)', border: '1px solid ' + (on ? 'var(--pill-on-bd)' : 'var(--hairline)'),
              boxShadow: on ? '0 6px 18px -4px var(--accent-soft), 0 0 0 3px var(--accent-soft)' : 'var(--sh-sm)' }}>
            <span className={on ? 'puck-on' : 'puck'} style={{ width: 24, height: 24 }}>
              <Icon2 name={s.icon} size={12} color={on ? '#fff' : 'var(--puck-ink)'} /></span>
            {t2(s.label)}
          </button>
        );
      })}
    </div>
  );
}

/* ---- én delt, rAF-batchet scroll-kilde for hele siden ---- */
function onV2Scroll(fn) {
  if (!window.__v2ScrollSubs) {
    window.__v2ScrollSubs = new Set();
    let tick = false;
    const run = () => { tick = false; window.__v2ScrollSubs.forEach(f => { try { f(); } catch (e) {} }); };
    const on = () => {
      /* hover-jakt under momentum-scroll: innholdet strømmer under stillestående peker og
         fyrer hover-transitions på alt som passerer. pointer-events:none på ÉN node (roten)
         skrur av all hit-testing billig; gjenopprettes 160 ms etter siste scroll-event. */
      const root = document.getElementById('root');
      if (root) {
        if (root.style.pointerEvents !== 'none') root.style.pointerEvents = 'none';
        clearTimeout(window.__v2HovT);
        window.__v2HovT = setTimeout(() => { root.style.pointerEvents = ''; }, 160);
      }
      if (tick) return; tick = true; requestAnimationFrame(run);
    };
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on, { passive: true });
  }
  window.__v2ScrollSubs.add(fn);
  fn();
  return () => window.__v2ScrollSubs.delete(fn);
}

/* ---- nåværende scrollposisjon (robust: window.scrollY er upålitelig i innebygde rammer) ---- */
function v2Y() { return Math.max(0, -document.documentElement.getBoundingClientRect().top); }

/* ---- myk, eased scroll til seksjoner (roligere enn nettleserens smooth) ---- */
function v2ScrollTo(top, dur) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const to = Math.max(0, Math.min(max, top));
  if (reduce) { window.scrollTo(0, to); return; }
  const from = v2Y(), d = to - from;
  if (Math.abs(d) < 2) return;
  const ms = dur || Math.max(620, Math.min(1250, 380 + Math.abs(d) * 0.42));
  const t0 = performance.now();
  if (window.__v2ScrollRaf) cancelAnimationFrame(window.__v2ScrollRaf);
  const stop = () => { if (window.__v2ScrollRaf) cancelAnimationFrame(window.__v2ScrollRaf); window.__v2ScrollRaf = 0; removeEventListener('wheel', bail); removeEventListener('touchstart', bail); };
  const bail = e => { if (e.isTrusted && (e.type !== 'wheel' || e.deltaY)) stop(); }; /* brukeren tar over */
  addEventListener('wheel', bail, { passive: true });
  addEventListener('touchstart', bail, { passive: true });
  const step = now => {
    const p = Math.min(1, (now - t0) / ms);
    const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; /* myk inn/ut */
    window.scrollTo(0, from + d * e);
    if (p < 1) window.__v2ScrollRaf = requestAnimationFrame(step); else stop();
  };
  window.__v2ScrollRaf = requestAnimationFrame(step);
}
function v2ScrollToEl(el, offset) {
  if (!el) return;
  v2ScrollTo(el.getBoundingClientRect().top + v2Y() - (offset == null ? 0 : offset));
}

/* ---- ytelse: pause loop-animasjoner utenfor skjermen og i skjult fane ---- */
function initPerfV2() {
  if (window.__v2Perf) return; window.__v2Perf = true;
  /* rect-basert (IntersectionObserver rapporterer feil i innebygde rammer) */
  const secs = [...document.querySelectorAll('section, footer')];
  /* pz-toggling (pause av animasjoner utenfor skjermen) er DYRT (style-recalc på store subtrær)
     og skjedde midt i momentum-scroll ved hver seksjonsgrense. Nå: kun når scrollen har roet seg. */
  const applyPz = () => {
    const h = window.innerHeight;
    secs.forEach(el => {
      const r = el.getBoundingClientRect();
      el.classList.toggle('pz', r.bottom < -240 || r.top > h + 240);
    });
  };
  onV2Scroll(() => { clearTimeout(window.__v2PzT); window.__v2PzT = setTimeout(applyPz, 200); });
  setTimeout(applyPz, 700);
  document.addEventListener('visibilitychange', () => document.documentElement.classList.toggle('pz-all', document.hidden));

  /* appens atmosfære rendrer alle seks sesonglag samtidig og krysstoner med opacity:
     de usynlige lagene tas helt ut av paint når overgangen er ferdig (~1000 partikler -> ~175) */
  const trimSky = hide => {
    document.querySelectorAll('.vibe-sky-fade').forEach(el => {
      const off = parseFloat(el.style.opacity || '1') < 0.02;
      if (!off) { if (el.style.display === 'none') el.style.display = ''; return; }
      if (hide && el.style.display !== 'none') el.style.display = 'none';
    });
  };
  const schedule = () => {
    trimSky(false);
    requestAnimationFrame(() => trimSky(false));
    clearTimeout(window.__v2Trim);
    window.__v2Trim = setTimeout(() => trimSky(true), 950);
  };
  /* marker glass-lag én gang, slik at blur-radien kan senkes mens siden skrolles */
  const tagGlass = () => {
    document.querySelectorAll('[style*="backdrop"]:not(.v2-bd)').forEach(el => el.classList.add('v2-bd'));
  };
  tagGlass();
  schedule();
  new MutationObserver(schedule).observe(document.documentElement, { attributes: true, attributeFilter: ['data-stemning'] });
  setInterval(() => { if (!document.hidden) { trimSky(true); tagGlass(); } }, 2500);
}

/* reveal system — rise like an inhale (scroll-driven; IO proved unreliable in preview) */
function initRevealV2() {
  if (window.__v2Reveal) return; window.__v2Reveal = true;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stagger = {};
  function check() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    /* re-armering: elementer som er HELT ute av skjermen mister rv-in, så seksjonen
       ånder inn på nytt neste gang man kommer til den — begge scrollretninger */
    document.querySelectorAll('.rv-in').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -140 || r.top > vh + 140) el.classList.remove('rv-in');
    });
    document.querySelectorAll('.rv:not(.rv-in)').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > 0) {
        const sec = el.closest('section') || document.body;
        const k = sec.id || 'x';
        const n = stagger[k] = (stagger[k] || 0);
        el.style.transitionDelay = reduce ? '0ms' : Math.min(n * 70, 350) + 'ms';
        stagger[k]++;
        el.classList.add('rv-in');
        setTimeout(() => { el.style.transitionDelay = ''; stagger[k] = Math.max(0, (stagger[k] || 1) - 1); }, 1200);
      }
    });
    /* seksjons-inntog: hele seksjonen ånder inn (løft + fade) når den kommer til syne */
    document.querySelectorAll('section, footer').forEach(sec => {
      const r = sec.getBoundingClientRect();
      const visible = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      if (visible > Math.min(vh * 0.16, r.height * 0.3)) sec.classList.add('sec-in');
      else if (r.bottom < -120 || r.top > vh + 120) sec.classList.remove('sec-in');
    });
  }
  onV2Scroll(check);
  setTimeout(check, 400); setTimeout(check, 1200);
  /* nye noder (kapittelbytter, demo-kort) fanges opp av et lett intervall som stopper seg selv */
  const poll = setInterval(() => { check(); if (!document.querySelector('.rv:not(.rv-in)')) clearInterval(poll); }, 400);
  /* alle #-lenker glir mykt til seksjonen */
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    v2ScrollToEl(el, 0);
    history.replaceState(null, '', '#' + id);
  });
}

Object.assign(window, { Icon2, STEMNINGER, ST_BY_KEY, StemningProvider, useStemning, Sky, VibeMark, StemningSwitcher, initRevealV2, initPerfV2, clockGreeting, onV2Scroll, v2ScrollTo, v2ScrollToEl, v2Y });
