/* VIBE Landing v2 — live phone: frame, primitives, MiniHome (§6.5 + §8) */

const V2_SCENES = {
  forest: 'radial-gradient(90% 60% at 50% 110%, #12281c 0%, transparent 60%), linear-gradient(175deg, #cfe3d2 0%, #8fb59a 40%, #3f6b4f 78%, #1d3a2a 100%)',
  coast: 'radial-gradient(80% 55% at 50% 108%, #274a5c 0%, transparent 58%), linear-gradient(178deg, #f6dfc8 0%, #eec9a9 34%, #9fc0cf 70%, #4d7890 100%)',
  aurora: 'radial-gradient(70% 46% at 62% 30%, rgba(90,232,224,.34), transparent 62%), radial-gradient(60% 40% at 30% 22%, rgba(143,169,220,.4), transparent 60%), linear-gradient(180deg, #16284a 0%, #101c38 55%, #0b1326 100%)',
  fjell: 'radial-gradient(85% 55% at 50% 112%, #2c3550 0%, transparent 60%), linear-gradient(176deg, #dfe6f2 0%, #aebfdd 46%, #5c6f96 82%, #33405e 100%)',
};

function KenBurnsScene({ scene = 'forest', radius = 16, style, children }) {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', borderRadius: radius, ...style }}>
      <div className="kb-pan" style={{ position: 'absolute', inset: -14, background: V2_SCENES[scene] || V2_SCENES.forest }} />
      {children}
    </div>
  );
}

function Motes2({ n = 7 }) {
  const seeds = Array.from({ length: n }, (_, i) => ({ l: (i * 53 + 13) % 100, s: 3 + (i % 3) * 2, dur: 14 + (i * 5) % 10, del: -(i * 4) % 18, drift: ((i % 5) - 2) * 18 }));
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {seeds.map((m, i) => <span key={i} className="mote2" style={{ left: m.l + '%', width: m.s, height: m.s, '--mdrift': m.drift + 'px', animationDuration: m.dur + 's', animationDelay: m.del + 's' }} />)}
    </div>
  );
}

/* pointer tilt (desktop) + idle bob — transform/opacity only, rAF-throttled */
function TiltBob({ children, max = 7, style }) {
  const ref = React.useRef(null);
  const raf = React.useRef(0);
  const onMove = e => {
    if (matchMedia('(pointer: coarse)').matches) return;
    const el = ref.current; if (!el) return;
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', (x * max) + 'deg'); el.style.setProperty('--rx', (-y * max) + 'deg');
    });
  };
  const onLeave = () => { const el = ref.current; if (el) { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); } };
  return (
    <div className="bob" style={style}>
      <div ref={ref} className="tilt" onPointerMove={onMove} onPointerLeave={onLeave} style={{ transform: 'perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))', transition: 'transform .4s var(--ease-calm)', willChange: 'transform' }}>
        {children}</div>
    </div>
  );
}

function PhoneFrame2({ width = 312, children }) {
  const h = Math.round(width * 2.05);
  return (
    <figure role="img" aria-label={t2("Forhåndsvisning av VIBE-appen")} style={{ margin: 0, width, height: h, borderRadius: 48, background: '#0c0e14',
      padding: 10, boxSizing: 'border-box', boxShadow: '0 34px 70px -18px rgba(10,14,30,.45), inset 0 1px 0 rgba(255,255,255,.08)' }}>
      <div className="th" style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 38, overflow: 'hidden', background: 'var(--cream)' }}>
        <div aria-hidden="true" style={{ position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)', width: 86, height: 22, borderRadius: 999, background: '#0c0e14', zIndex: 9 }} />
        {children}
      </div>
    </figure>
  );
}

function MiniStatusBar() {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 20px 0', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 12.5, color: 'var(--ink)', position: 'relative', zIndex: 2 }} className="th">
      <span>9:41</span>
      <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        <Icon2 name="signal" size={12} /><Icon2 name="wifi" size={13} /><Icon2 name="battery-full" size={16} /></span>
    </div>
  );
}

function MiniHome() {
  const { key, setKey } = useStemning();
  const ref = React.useRef(null);
  const [sc, setSc] = React.useState(0.716);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.width) setSc(r.width / 380);
  }, []);
  return (
    <div ref={ref} style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div style={{ position: 'relative', width: 380, height: 800, transform: `scale(${sc})`, transformOrigin: 'top left' }}>
        <HomeScreen mode={key} onSetMode={setKey} nav={() => {}} onOpenPlayer={() => {}} />
        <TabBar active="home" onChange={() => {}} />
      </div>
    </div>
  );
}

/* fullverdig live-telefon: appens egen PhoneFrame (bezel + statuslinje) + HomeScreen, 1:1 som i appen */
function LivePhone({ width = 300 }) {
  const { key, setKey } = useStemning();
  const scale = width / 380;
  return (
    <div style={{ width, height: Math.round(800 * scale), flex: '0 0 auto' }} role="img" aria-label={t2("Forhåndsvisning av VIBE-appen")}>
      <div style={{ width: 380, height: 800, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        <PhoneFrame dark={key === 'night'}>
          <HomeScreen mode={key} onSetMode={setKey} nav={() => {}} onOpenPlayer={() => {}} />
          <TabBar active="home" onChange={() => {}} />
        </PhoneFrame>
      </div>
    </div>
  );
}
/* §8 MiniHome — den EKTE app-hjemskjermen (HomeScreen + TabBar), skalert inn i rammen */
function __unusedMiniHomePlaceholder() {
  return null;
}
function MiniHomeOld_removed() {
  const chips = [['target', t2('fokus')], ['sun', t2('energi')], ['heart', t2('takknemlighet')], ['waves', t2('ro')], ['sparkles', t2('nærvær')]];
  const tiles = [['graduation-cap', t2('Kurs')], ['audio-lines', t2('Lyd')], ['moon', t2('Søvn')], ['wind', t2('Pust')]];
  const guides = [
    { sc: 'forest', chip: t2('Pust · Oslo'), t: t2('Morgenpust'), ny: true },
    { sc: 'fjell', chip: 'Yoga · Bergen', t: t2('Myk morgen'), ny: false },
    { sc: 'aurora', chip: t2('Søvn · Tromsø'), t: t2('Inn i natten'), ny: true },
    { sc: 'coast', chip: t2('Lyd · Oslo'), t: t2('Dype toner'), ny: false },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
      {/* sky header inside the phone */}
      <div className="th" style={{ position: 'absolute', inset: 0, background: s.sky, transition: 'background .6s var(--ease-calm)' }} aria-hidden="true" />
      <div className="th" style={{ position: 'absolute', inset: '34% 0 0 0', background: 'linear-gradient(180deg, transparent 0%, var(--cream) 26%, var(--cream) 100%)', transition: 'background .6s var(--ease-calm)' }} aria-hidden="true" />
      <Motes2 n={6} />
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <MiniStatusBar />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px 0' }}>
          <span className="th" style={{ display: 'inline-flex', gap: 2, padding: '3px 4px', borderRadius: 999, background: 'var(--surface-soft)', fontFamily: 'var(--font-ui)', fontSize: 9.5, fontWeight: 700 }} aria-hidden="true">
            <span className="th" style={{ padding: '3px 8px', borderRadius: 999, background: 'var(--ink)', color: 'var(--cream)' }}>NO</span>
            <span style={{ padding: '3px 8px', color: 'var(--ink-3)' }}>EN</span></span>
          <StemningSwitcher variant="phone" />
        </div>
        <div style={{ padding: '16px 18px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Icon2 name={s.icon} size={15} color="var(--accent)" />
            <span className="th" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 19, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{greet}</span>
          </div>
          <div className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-2)', marginTop: 3 }}>{t2('La oss sette tonen sammen.')}</div>
        </div>
        {/* mood chips — slow marquee, pauses on hover */}
        <div className="chipdrift" style={{ marginTop: 12, overflow: 'hidden' }} aria-hidden="true">
          <div className="chipdrift-track" style={{ display: 'flex', gap: 7, width: 'max-content', padding: '0 18px' }}>
            {[...chips, ...chips].map(([ic, t], i) => (
              <span key={i} className="th" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 11px', borderRadius: 999,
                background: 'var(--surface)', border: '1px solid var(--hairline)', fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 600, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>
                <Icon2 name={ic} size={11} color="var(--accent)" />{t}</span>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 7, padding: '12px 16px 0' }}>
          {tiles.map(([ic, t]) => (
            <div key={t} className="th" style={{ background: 'var(--surface)', border: '1px solid var(--hairline-2)', borderRadius: 13, padding: '9px 4px 7px', textAlign: 'center', boxShadow: 'var(--sh-sm)' }}>
              <span className="th" style={{ display: 'inline-grid', placeItems: 'center', width: 26, height: 26, borderRadius: '50%', background: 'var(--accent-soft)', marginBottom: 4 }}>
                <Icon2 name={ic} size={13} color="var(--accent)" /></span>
              <div className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 9.5, fontWeight: 600, color: 'var(--ink)' }}>{t}</div>
            </div>
          ))}
        </div>
        <div style={{ padding: '14px 18px 6px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <div>
            <div className="th" style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 8.5, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--ink-3)' }}>{t2('stemmer & retninger')}</div>
            <div className="th" style={{ fontFamily: 'var(--font-display)', fontSize: 15.5, color: 'var(--ink)', marginTop: 2 }}>{t2('møt veilederne dine')}</div>
          </div>
          <span style={{ display: 'flex', gap: 4 }} aria-hidden="true">
            {['chevron-left', 'chevron-right'].map(ic => <span key={ic} className="th" style={{ width: 20, height: 20, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--surface)', border: '1px solid var(--hairline)' }}><Icon2 name={ic} size={11} color="var(--ink-2)" /></span>)}
          </span>
        </div>
        {/* auto-drifting guide carousel */}
        <div className="cardrift" style={{ overflow: 'hidden', flex: 1, minHeight: 0 }} aria-hidden="true">
          <div className="cardrift-track" style={{ display: 'flex', gap: 9, width: 'max-content', padding: '2px 18px 6px', height: '100%', boxSizing: 'border-box' }}>
            {[...guides, ...guides].map((g, i) => (
              <KenBurnsScene key={i} scene={g.sc} radius={15} style={{ width: 108, height: '100%', maxHeight: 150, flex: '0 0 auto' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,12,22,.62), transparent 52%)' }} />
                <span style={{ position: 'absolute', top: 7, left: 7, right: g.ny ? 30 : 7, display: 'inline-flex', alignItems: 'center', padding: '3px 7px', borderRadius: 999, background: 'rgba(255,255,255,.2)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,.3)', fontFamily: 'var(--font-ui)', fontSize: 7.5, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden' }}>{g.chip}</span>
                {g.ny && <span style={{ position: 'absolute', top: 7, right: 7, padding: '3px 6px', borderRadius: 999, background: 'var(--grad-brand)', fontFamily: 'var(--font-ui)', fontSize: 7, fontWeight: 800, color: '#2E2F44' }}>{t2('NY')}</span>}
                <span style={{ position: 'absolute', left: 8, bottom: 7, fontFamily: 'var(--font-display)', fontSize: 12, color: '#fff' }}>{g.t}</span>
              </KenBurnsScene>
            ))}
          </div>
        </div>
        {/* frosted tab bar */}
        <div style={{ padding: '8px 14px 14px' }}>
          <div className="th" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px', borderRadius: 999,
            background: 'var(--surface)', border: '1px solid var(--hairline-2)', backdropFilter: 'blur(14px) saturate(1.3)', WebkitBackdropFilter: 'blur(14px) saturate(1.3)', boxShadow: 'var(--sh-md)' }} aria-hidden="true">
            {[['house', false], ['compass', false], ['mark', true], ['chart-line', false], ['user', false]].map(([ic, on], i) => (
              on ? <span key={i} style={{ width: 30, height: 30, borderRadius: 10, display: 'grid', placeItems: 'center', background: 'var(--accent-soft)', boxShadow: 'inset 0 0 0 1.5px var(--accent-bd)' }}><VibeMark size={19} stroke={4} /></span>
                : <Icon2 key={i} name={ic} size={16} color={night ? 'var(--ink-3)' : 'var(--ink-3)'} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { V2_SCENES, KenBurnsScene, Motes2, TiltBob, PhoneFrame2, MiniStatusBar, MiniHome, LivePhone });
