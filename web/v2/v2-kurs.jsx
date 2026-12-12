/* VIBE Landing v2 — S5b · kurs & live: appens EKTE kurs-, live- og event-skjermer */
const { useState: uS7, useEffect: uE7 } = React;

const V2_KURS = [
  { k: 'kurs', label: 'videokurs', icon: 'graduation-cap',
    title: 'Kurs du kan følge over tid.', body: 'Flere episoder, én veileder, ett tema. Se når du vil – appen husker hvor du var.' },
  { k: 'live', label: 'live-sending', icon: 'radio',
    title: 'live med veilederen din.', body: 'Bli med direkte, still spørsmål underveis, eller se opptaket etterpå.' },
  { k: 'event', label: 'eventer', icon: 'calendar-heart',
    title: 'møt dem i virkeligheten.', body: 'Retreater, saunaritualer og pustekurs – med plass til et fåtall om gangen.' },
];

function V2Kurs() {
  const { key } = useStemning();
  const [i, setI] = uS7(0);
  const c = V2_KURS[i];
  const [w, setW] = uS7(300);
  uE7(() => {
    const f = () => {
      const vh = Math.min(window.innerHeight, document.documentElement.clientHeight);
      setW(Math.max(190, Math.min(300, Math.round((vh - 120) / 2.105))));
    };
    f(); window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  const scale = w / 380;
  const screens = [
    <CourseDetail key="c" course={{ title: t2('Ro i en travel hverdag'), instr: 'Marit Lien', role: 'mindfulness-veileder', scene: 'fjord', n: 8 }} onBack={() => {}} onPlay={() => {}} />,
    <LiveCourseDetail key="l" course={{ id: 'lv1' }} member nav={() => {}} onBack={() => {}} onJoin={() => {}} onEnter={() => {}} />,
    <FutureEvents key="e" member nav={() => {}} onBack={() => {}} onJoin={() => {}} />,
  ];
  return (
    <section id="kurs" style={{ minHeight: '86svh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '64px 0' }}>
      <div className="wrap kurs-grid" style={{ display: 'grid', gridTemplateColumns: '330px 1fr', gap: 56, alignItems: 'center' }}>
        <div className="kurs-copy">
          <div className="th rv" style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ink-3)', marginBottom: 16 }}>{t2('kurs & live')}</div>
          <h2 className="th rv" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(30px,3.4vw,46px)', lineHeight: 1.05, letterSpacing: '-.015em', color: 'var(--ink)', margin: '0 0 14px', minHeight: '2.1em' }}>
            <span key={c.k + '-t'} className="morph" style={{ display: 'block' }}>{t2(c.title)}</span>
          </h2>
          <p className="th rv" style={{ fontFamily: 'var(--font-ui)', fontSize: 16.5, lineHeight: 1.62, color: 'var(--ink-2)', margin: '0 0 26px', maxWidth: 460, textWrap: 'pretty', minHeight: '3.24em' }}>
            <span key={c.k + '-b'} className="morph" style={{ display: 'block' }}>{t2(c.body)}</span></p>
          <div role="radiogroup" aria-label={t2("Velg innhold")} className="sw-full" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
            {V2_KURS.map((x, n) => {
              const on = n === i;
              return (
                <button key={x.k} role="radio" aria-checked={on} onClick={() => setI(n)} className="vibe-press th"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', padding: '8px 15px 8px 9px', borderRadius: 999,
                    fontFamily: 'var(--font-ui)', fontSize: 13.5, fontWeight: 600, whiteSpace: 'nowrap', color: 'var(--ink)',
                    background: on ? 'var(--pill-on)' : 'var(--surface)', border: '1px solid ' + (on ? 'var(--pill-on-bd)' : 'var(--hairline)'),
                    boxShadow: on ? '0 6px 18px -4px var(--accent-soft), 0 0 0 3px var(--accent-soft)' : 'var(--sh-sm)' }}>
                  <span className={on ? 'puck-on' : 'puck'} style={{ width: 24, height: 24 }}>
                    <Icon2 name={x.icon} size={12} color={on ? '#fff' : 'var(--puck-ink)'} /></span>
                  {t2(x.label)}
                </button>
              );
            })}
          </div>
          <ul className="th rv" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 10, maxWidth: 440 }}>
            {[['layers', t2('Episoder med progresjon og notater')], ['messages-square', t2('Spørsmål til veilederen underveis')], ['map-pin', t2('Fysiske samlinger i hele Norge')]].map(([ic, t]) => (
              <li key={t} style={{ display: 'flex', alignItems: 'center', gap: 11, fontFamily: 'var(--font-ui)', fontSize: 14.5, color: 'var(--ink-2)' }}>
                <span className="puck" style={{ width: 28, height: 28 }}>
                  <Icon2 name={ic} size={13} color="var(--puck-ink)" /></span>{t}
              </li>
            ))}
          </ul>
        </div>
        <div className="kurs-phone rv" style={{ display: 'flex', justifyContent: 'center', order: -1 }}>
          <div style={{ width: w, height: Math.round(800 * scale), flex: '0 0 auto' }} role="img" aria-label={t2("Forhåndsvisning av VIBE-appen")}>
            <div style={{ width: 380, height: 800, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
              <PhoneFrame dark={key === 'night'}>
                {screens.map((s, n) => (
                  <div key={n} aria-hidden={n !== i} style={{ position: 'absolute', inset: 0, opacity: n === i ? 1 : 0,
                    transition: 'opacity .5s var(--ease-calm)', willChange: 'opacity', contain: 'paint',
                    pointerEvents: n === i ? 'auto' : 'none' }}>{s}</div>
                ))}
              </PhoneFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { V2Kurs, V2_KURS });
