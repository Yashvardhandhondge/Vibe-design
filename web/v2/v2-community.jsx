/* VIBE Landing v2 — batch 5/6: S6 veiviser-demo · S7 veilederne · S8 fellesskapet · S10 footer */
const { useState: uS6, useEffect: uE6, useRef: uR6 } = React;

/* ---------- S6 · scripted AI demo ---------- */
const V2_SVAR = {
  'jeg er sliten': { a: 'Da tar vi det helt rolig. 8 minutter restitusjon – ingen krav, bare hvile.', c: ['Landing', '8 min', 'restitusjon'] },
  'trenger fokus': { a: 'La oss samle tankene. 6 minutter pust for skarpere fokus.', c: ['Morgenfokus', '6 min', 'pust'] },
  'vil sove bedre': { a: 'Vi senker tempoet sammen. 22 minutter inn i natten.', c: ['Inn i natten', '22 min', 'søvn'] },
  'litt stresset': { a: 'Kjenn at skuldrene senker seg. 5 minutter for å lande her og nå.', c: ['Lande', '5 min', 'pust'] },
};
const V2_CHIPS = [['jeg er sliten', 'battery-low'], ['trenger fokus', 'crosshair'], ['vil sove bedre', 'moon'], ['litt stresset', 'wind']];

function V2Veiviser() {
  const { key: stKey } = useStemning();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [pick, setPick] = uS6(null);
  const [typing, setTyping] = uS6(false);
  const [n, setN] = uS6(0);
  const timers = uR6([]);
  const clearAll = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  uE6(() => () => clearAll(), []);
  const choose = c => {
    clearAll(); setPick(c); setN(0); setTyping(true);
    const svar = V2_SVAR[c].a;
    timers.current.push(setTimeout(() => {
      setTyping(false);
      if (reduce) { setN(svar.length); return; }
      let i = 0;
      const step = () => {
        i++; setN(i);
        if (i < svar.length) timers.current.push(setTimeout(step, 28));
      };
      step();
    }, 900));
  };
  const svar = pick ? V2_SVAR[pick] : null;
  const shown = svar ? t2(svar.a).slice(0, n) : '';
  const cardIn = svar && n >= t2(svar.a).length;
  return (
    <section id="veiviser" style={{ minHeight: '86svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '64px 0' }}>
      <div className="wrap">
        <div className="th rv ai-panel" style={{ position: 'relative', borderRadius: 32, overflow: 'hidden', border: '1px solid var(--hairline)',
          boxShadow: 'var(--sh-md)', padding: '52px 48px', display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 40, alignItems: 'center' }}>
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(60% 70% at 92% 16%, var(--accent-soft), transparent 64%)' }} />
          <div style={{ position: 'relative' }}>
            <div className="th" style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 14 }}>{t2('ai veiviser')}</div>
            <h2 className="th" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(28px,3.2vw,42px)', lineHeight: 1.06, letterSpacing: '-.015em', color: 'var(--ink)', margin: 0 }}>
              {t2('En guide som forstår')} <span className="th" style={{ fontStyle: 'italic', color: 'var(--accent)' }}>{t2('dagsformen din.')}</span></h2>
            <p className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 15.5, lineHeight: 1.6, color: 'var(--ink-2)', margin: '18px 0 22px', maxWidth: 420 }}>
              {t2('Fortell VIBE hvordan du har det – så foreslår din veiviser akkurat den økten som passer nå. Personlig, intelligent og trygg.')}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
              {V2_CHIPS.map(([c, ic], ci) => {
                const on = pick === c;
                return (
                  <button key={c} onClick={() => choose(c)} aria-pressed={on}
                    className={'aichip vibe-press th' + (on ? ' on' : '') + (!pick ? ' hint' : '')}
                    style={{ animationDelay: (ci * 0.45) + 's', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8,
                      fontFamily: 'var(--font-ui)', fontSize: 13.5, fontWeight: 600, padding: '7px 16px 7px 8px', borderRadius: 999,
                      color: on ? 'var(--ink)' : 'var(--ink-2)', background: on ? 'var(--pill-on)' : 'var(--surface)',
                      border: '1px solid ' + (on ? 'var(--pill-on-bd)' : 'var(--hairline)'), boxShadow: 'var(--sh-sm)' }}>
                    <span className={on ? 'puck-on' : 'puck'} style={{ width: 26, height: 26 }}>
                      <Icon2 name={ic} size={13} color={on ? '#fff' : 'var(--puck-ink)'} /></span>
                    {t2(c)}
                  </button>
                );
              })}
            </div>
          </div>
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, minHeight: 280, justifyContent: 'center' }}>
            <div style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
              <span className="orb-pulse" style={{ position: 'absolute', width: 210, height: 210, borderRadius: '50%',
                background: 'radial-gradient(circle, var(--accent-soft), transparent 70%)',
                opacity: pick ? 1 : .6, transition: 'opacity .6s var(--ease-calm)' }} />
              <div style={{ position: 'relative', transform: pick ? 'scale(1.04)' : 'scale(1)', transition: 'transform .6s var(--ease-calm)' }}>
                <HigherSelfOrb size={150} talking={typing} light={stKey !== 'night'} />
              </div>
            </div>
            <div aria-live="polite" style={{ width: '100%', maxWidth: 300 }}>
              {!pick && <p className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-3)', textAlign: 'center', margin: 0 }}>{t2('velg en følelse – så svarer veiviseren.')}</p>}
              {pick && (
                <div className="th phase-in" style={{ padding: '13px 16px', borderRadius: '18px 18px 18px 5px', background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-sm)' }}>
                  {typing ? <span className="dots" aria-hidden="true"><i /><i /><i /></span>
                    : <span className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, lineHeight: 1.5, color: 'var(--ink)' }}>«{shown}{cardIn ? '»' : ''}</span>}
                </div>
              )}
              {cardIn && (
                <button onClick={() => { const el = document.getElementById('tur'); if (el) { const per = (el.offsetHeight - window.innerHeight) / 4; v2ScrollTo(el.offsetTop + per * 1.4); } }}
                  className="vibe-press th phase-in" style={{ marginTop: 12, width: '100%', textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12,
                    padding: '12px 14px', borderRadius: 18, background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-md)' }}>
                  <span className="puck" style={{ width: 40, height: 40 }}>
                    <Icon2 name="play" size={15} color="var(--puck-ink)" /></span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span className="th" style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 17, color: 'var(--ink)' }}>{t2(svar.c[0])}</span>
                    <span className="th" style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>{svar.c[1]} · {t2(svar.c[2])}</span></span>
                  <Icon2 name="chevron-right" size={16} color="var(--ink-3)" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- S7 · veilederne — drag/snap carousel ---------- */
const V2_GUIDES = [
  { n: 'Sofie Birkeland', cat: 'søvn · Tromsø', s: 'Inn i natten · 22 min', sc: 'aurora', ny: true },
  { n: 'Malin Berg', cat: 'yoga · Bergen', s: 'Myk morgen · 18 min', sc: 'fjell', ny: false },
  { n: 'Mari Holm', cat: 'lyd · Oslo', s: 'Dype toner · 30 min', sc: 'coast', ny: false },
  { n: 'Jonas Vik', cat: 'pust · Lofoten', s: 'Rolig kyst · 12 min', sc: 'forest', ny: false },
];
function V2Veilederne() {
  const railRef = uR6(null);
  const drag = uR6({ on: false, x: 0, sl: 0 });
  const [tilt, setTilt] = uS6(0);
  const by = d => { const r = railRef.current; if (r) r.scrollBy({ left: d * 268, behavior: 'smooth' }); };
  const down = e => { const r = railRef.current; if (!r) return; drag.current = { on: true, x: e.clientX, sl: r.scrollLeft }; r.setPointerCapture && r.setPointerCapture(e.pointerId); };
  const move = e => {
    if (!drag.current.on) return;
    const r = railRef.current; const dx = e.clientX - drag.current.x;
    r.scrollLeft = drag.current.sl - dx;
    setTilt(Math.max(-2, Math.min(2, -dx / 40)));
  };
  const up = () => { drag.current.on = false; setTilt(0); };
  return (
    <section id="veilederne" style={{ minHeight: '86svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '64px 0', overflow: 'hidden' }}>
      <div className="wrap" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 18, marginBottom: 26 }}>
        <div>
          <div className="th rv" style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ink-3)', marginBottom: 12 }}>{t2('stemmer & retninger')}</div>
          <h2 className="th rv" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(28px,3.2vw,42px)', letterSpacing: '-.015em', color: 'var(--ink)', margin: 0 }}>{t2('Møt veilederne dine')}</h2>
        </div>
        <div className="rv" style={{ display: 'flex', gap: 9 }}>
          {[['chevron-left', -1], ['chevron-right', 1]].map(([ic, d]) => (
            <button key={ic} onClick={() => by(d)} aria-label={d < 0 ? t2('forrige') : t2('neste')} className="vibe-press th"
              style={{ width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', display: 'grid', placeItems: 'center', background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-sm)' }}>
              <Icon2 name={ic} size={17} color="var(--ink-2)" /></button>
          ))}
        </div>
      </div>
      <div ref={railRef} className="rail" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        style={{ display: 'flex', gap: 16, overflowX: 'auto', scrollSnapType: 'x mandatory', padding: '4px max(24px, calc(50vw - 540px)) 18px', cursor: 'grab' }}>
        {V2_GUIDES.map(g => (
          <KenBurnsScene key={g.n} scene={g.sc} radius={24} style={{ width: 252, height: 360, flex: '0 0 auto', scrollSnapAlign: 'center', transform: `rotate(${tilt}deg)`, transition: 'transform .3s var(--ease-calm)', boxShadow: 'var(--sh-lg)' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,12,22,.78) 6%, transparent 56%)' }} />
            <span style={{ position: 'absolute', top: 12, left: 12, display: 'inline-flex', alignItems: 'center', padding: '5px 11px', borderRadius: 999,
              background: 'rgba(255,255,255,.27)', border: '1px solid rgba(255,255,255,.34)',
              fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 600, color: '#fff' }}>{t2(g.cat)}</span>
            {g.ny && <span style={{ position: 'absolute', top: 12, right: 12, padding: '5px 9px', borderRadius: 999, background: 'var(--grad-brand)', fontFamily: 'var(--font-ui)', fontSize: 9.5, fontWeight: 800, color: '#2E2F44' }}>{t2('NY')}</span>}
            <div style={{ position: 'absolute', left: 16, right: 16, bottom: 16 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 21, color: '#fff' }}>{g.n}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'rgba(255,255,255,.82)', marginTop: 4 }}>{t2(g.s)}</div>
            </div>
          </KenBurnsScene>
        ))}
      </div>
      <p className="th wrap" style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', margin: '4px auto 0' }}>{t2('Navn er eksempler – bekreftes før lansering.')}</p>
    </section>
  );
}

/* ---------- S8 · fellesskapet ---------- */
function V2Fellesskap() {
  const items = [
    ['flame', t2('Utfordringer'), t2('Bli med på små utfordringer som gir motivasjon, inspirasjon og noe konkret å gjøre sammen.'), false],
    ['messages-square', t2('Spør ekspertene'), t2('Still spørsmål til VIBEs forum. Fagpersonene som svarer på temaer innen helse og livsstil.'), false],
    ['radio', t2('Live med VIBE'), t2('Bli med direkte på livesendinger med fagpersoner, øvelser, samtaler og aktuelle temaer.'), true],
  ];
  return (
    <section id="fellesskapet" style={{ minHeight: '86svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '64px 0' }}>
      <div className="wrap">
        <h2 className="th rv" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(30px,3.6vw,48px)', letterSpacing: '-.015em', color: 'var(--ink)', margin: '0 0 34px', textAlign: 'center' }}>{t2('Fellesskapet')}</h2>
        <div className="bento" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
          {items.map(([ic, t, d, live]) => (
            <div key={t} className="vibe-press th rv" style={{ background: 'var(--surface)', borderRadius: 24, padding: 24, border: '1px solid var(--hairline)',
              boxShadow: 'var(--sh-sm)', display: 'flex', flexDirection: 'column', gap: 15, minHeight: 190 }}>
              <span className="puck" style={{ position: 'relative', width: 52, height: 52 }}>
                {live && <span className="onair" aria-hidden="true" />}
                <Icon2 name={ic} size={22} color="var(--puck-ink)" /></span>
              <div style={{ marginTop: 'auto' }}>
                <div className="th" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 24, color: 'var(--ink)', lineHeight: 1.1 }}>{t}</div>
                <p className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--ink-2)', margin: '9px 0 0', lineHeight: 1.55 }}>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- S10 · footer with the self-drawing breath line ---------- */
function V2Footer() {
  const [drawn, setDrawn] = uS6(false);
  const ref = uR6(null);
  uE6(() => onV2Scroll(() => {
    const el = ref.current; if (!el || drawn) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.95) setDrawn(true);
  }), [drawn]);
  const cols = [
    [t2('produkt'), [[t2('stemninger'), '#stemninger'], [t2('pust'), '#pust'], [t2('utforsk'), '#utforsk'], [t2('ai veiviser'), '#veiviser'], [t2('Fellesskapet'), '#fellesskapet']]],
  ];
  return (
    <footer ref={ref}>
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 40 }} aria-hidden="true">
        <path d="M0 20 C 150 0, 300 40, 450 20 S 750 0, 900 20 S 1100 40, 1200 20" fill="none" stroke="var(--accent-bd)" strokeWidth="1.5"
          className={drawn ? 'breathline drawn' : 'breathline'} />
      </svg>
      <div className="wrap foot-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1.2fr 1fr', gap: 30, padding: '34px 24px 10px' }}>
        <div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <span className="foot-mark"><VibeMark size={22} stroke={3.2} /></span>
            <span className="th" style={{ fontFamily: 'var(--font-mark)', fontWeight: 200, letterSpacing: '.42em', textTransform: 'uppercase', fontSize: 14, color: 'var(--ink)' }}>VIBE</span></span>
          <p className="th" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 16, color: 'var(--ink-3)', margin: '14px 0 0' }}>{t2('din energi. din hverdag.')}</p>
          <a href="https://www.instagram.com/fokus.ro.energi" target="_blank" rel="noopener" className="th" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 16,
            textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)' }}>
            <Icon2 name="at-sign" size={15} color="var(--accent)" />fokus.ro.energi</a>
        </div>
        {cols.map(([h, ls]) => (
          <div key={h}>
            <div className="th" style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, color: 'var(--ink)', marginBottom: 13 }}>{h}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {ls.map(([l, u]) => <a key={l} href={u} className="th" style={{ textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)' }}>{l}</a>)}
            </div>
          </div>
        ))}
        <div>
          <div className="th" style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, color: 'var(--ink)', marginBottom: 13 }}>{t2('selskap')}</div>
          <div className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.7 }}>
            Vibe Helse AS<br />Org.nr: 937 442 912<br />CEO: Malin Olsen<br />Fridtjof Nansens vei 19<br />0369 Oslo</div>
        </div>
        <div>
          <div className="th" style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, color: 'var(--ink)', marginBottom: 13 }}>{t2('kontakt')}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 16 }}>
            <a href="mailto:malin@vibe.no" className="th" style={{ textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)' }}>malin@vibe.no</a>
            <a href="https://www.vibe.no" target="_blank" rel="noopener" className="th" style={{ textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)' }}>www.vibe.no</a>
          </div>
          <Badges2 />
        </div>
      </div>
      <div className="wrap th" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', padding: '18px 24px 34px',
        fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)' }}>
        <span>{t2('© VIBE 2026 · Alle rettigheter reservert.')}</span>
        <span style={{ display: 'flex', gap: 18 }}>
          {[t2('Personvern'), t2('Vilkår'), t2('Cookies')].map(l => <a key={l} href="#" className="th" style={{ color: 'var(--ink-3)', textDecoration: 'none' }}>{l}</a>)}</span>
      </div>
    </footer>
  );
}

Object.assign(window, { V2_SVAR, V2Veiviser, V2_GUIDES, V2Veilederne, V2Fellesskap, V2Footer });
