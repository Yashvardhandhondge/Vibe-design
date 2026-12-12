/* VIBE Final Offline — ÅRSHJULET: skjermene. Hjemkortet, hjulskjermen, signaturovergangen segment → måned (fargen flommer, hjulet krymper til
   miniatyr, innholdet stiger), månedsskjermen i tre tilstander (fullt · sparsomt · tomt), månedens spørsmål (skriverommet), «Denne uken»,
   kategorier uten tomme rader, tema å utforske, veiledere, innblikk. Kun Vibe Final Offline. */
const fyCard = (c, extra) => Object.assign({ position: 'relative', borderRadius: 24, padding: 14,
  background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--fi-rim)',
  boxShadow: `0 24px 40px -20px ${fyRgba(c, .55)}, 0 10px 20px -12px rgba(16,28,60,.28), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` }, extra);
const fyPill = (c, on, extra) => Object.assign({ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 11px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, color: 'var(--ink)',
  background: on ? `color-mix(in srgb, ${c} 22%, var(--surface))` : 'color-mix(in srgb, var(--surface) 80%, transparent)', border: '1px solid var(--fi-rim)', boxShadow: `0 6px 12px -8px ${fyRgba(c, .6)}, inset 0 1px 0 var(--fi-hi)` }, extra);
const fyMod = (c, extra) => { const night = typeof glNight === 'function' && glNight(); return Object.assign({ position: 'relative', ...FFRAME, borderRadius: 24, padding: 6, border: '1px solid var(--fi-rim)', transform: 'translateY(-2px)',
  boxShadow: `0 28px 44px -18px ${night ? fyRgba(c, .5) : 'rgba(16,28,60,.26)'}, 0 12px 22px -12px rgba(16,28,60,.36), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` }, extra); };
const fyModIn = (c, night, extra) => Object.assign({ position: 'relative', borderRadius: 18, overflow: 'hidden', boxShadow: night ? '0 10px 18px -8px rgba(4,8,20,.7)' : '0 10px 18px -8px rgba(16,28,60,.32)',
  background: night ? `radial-gradient(95% 150% at 0% 62%, ${fyRgba(c, .3)}, transparent 64%), linear-gradient(140deg, rgba(30,34,60,.96), rgba(20,22,42,.96))`
    : `radial-gradient(95% 150% at 0% 62%, ${fyRgba(c, .3)}, transparent 64%), radial-gradient(70% 130% at 100% 0%, rgba(255,255,255,.5), transparent 62%), linear-gradient(180deg, color-mix(in srgb, ${c} 7%, #fff) 0%, color-mix(in srgb, ${c} 16%, #EEE9F6) 100%)` }, extra);
const fyModRim = (c, night) => <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 18, pointerEvents: 'none', zIndex: 1, boxShadow: `inset 0 -14px 22px -14px ${fyRgba(c, night ? .5 : .38)}, inset 0 10px 16px -12px rgba(255,255,255,${night ? .14 : .85})` }} />;
const fyGlassPill = (c, night, extra) => Object.assign({ display: 'inline-flex', alignItems: 'center', height: 28, padding: '0 12px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 500, color: night ? '#E4E0F4' : 'var(--ink)',
  background: night ? 'linear-gradient(180deg, rgba(255,255,255,.16), rgba(255,255,255,.07))' : 'linear-gradient(180deg, rgba(255,255,255,.94), rgba(255,255,255,.64))', border: `1px solid ${night ? 'rgba(255,255,255,.2)' : 'rgba(255,255,255,.95)'}`,
  boxShadow: `0 8px 14px -8px ${fyRgba(c, .8)}, 0 1px 2px rgba(16,28,60,.08), inset 0 1px 0 ${night ? 'rgba(255,255,255,.24)' : '#fff'}, inset 0 -2px 3px ${fyRgba(c, .16)}` }, extra);
const fyRise = (d, dx) => ({ animation: `fyIn .8s ${FY_EASE} ${d || 0}s both`, '--dx': (dx || 0) + 'px' });
const fyEyebrow = (c) => ({ fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '.2em', textTransform: 'uppercase', color: `color-mix(in srgb, ${c} 58%, var(--ink))`, whiteSpace: 'nowrap' });
const fyGloss = (r) => <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: r, pointerEvents: 'none', zIndex: 3, background: 'linear-gradient(to bottom, rgba(255,255,255,.16), transparent 42%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />;
const fyH = (t, extra) => <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, color: 'var(--ink)', lineHeight: 1.15, whiteSpace: 'nowrap', margin: '26px 0 10px', ...extra }}>{t}</div>;
const fyStartDur = (d) => d === 'video' ? '6 min' : typeof d === 'string' ? d.split('/')[0] + ' min' : d + ' min';

(() => { if (typeof document === 'undefined' || document.getElementById('fy-kf3')) return; const st = document.createElement('style'); st.id = 'fy-kf3';
  st.textContent = '@keyframes fy3Float{0%,100%{transform:translateY(0)}45%{transform:translateY(-1.6px)}}@keyframes fy3Shadow{0%,100%{transform:scale(1);opacity:1}45%{transform:scale(.9);opacity:.72}}'
    + '@keyframes fy3Sway{0%,100%{transform:rotate(0)}30%{transform:rotate(2.2deg)}70%{transform:rotate(-2.2deg)}}@keyframes fy3Glint{from{transform:rotate(0)}to{transform:rotate(360deg)}}'
    + '@media (prefers-reduced-motion: reduce){.fy3-rm{animation:none!important}}';
  document.head.appendChild(st); })();

/* ---------- 3D-HJULET — løftet glass-torus i månedenes farger, aktiv måned hevet øverst, perle-dome med orben i midten ---------- */
function FyWheel3D({ size = 68, active }) {
  const reduce = FY_REDUCE();
  const night = typeof glNight === 'function' && glNight();
  const M = FY_MONTHS[active], c = M.c, SEG = 30, g = 1.3;
  const ring = Math.round(size * .23), dome = size - ring * 2 - 2, R = size / 2;
  const stops = 'rgba(255,240,214,.95) 0deg ' + g + 'deg, ' + FY_MONTHS.map((m, k) => `${fyShade(m.c, .08)} ${k * SEG + g}deg ${(k + 1) * SEG - g}deg, rgba(255,240,214,.95) ${(k + 1) * SEG - g}deg ${(k + 1) * SEG + g}deg`).join(', ');
  const P = 6, W = size + P * 2, C = W / 2;
  const arc = (r, a0, a1) => { const [x0, y0] = fyPol(C, r, a0), [x1, y1] = fyPol(C, r, a1); return `M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}`; };
  const sector = (r1, r2, a0, a1) => { const [x0, y0] = fyPol(C, r2, a0), [x1, y1] = fyPol(C, r2, a1), [x2, y2] = fyPol(C, r1, a1), [x3, y3] = fyPol(C, r1, a0);
    return `M${x0} ${y0}A${r2} ${r2} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r1} ${r1} 0 0 0 ${x3} ${y3}Z`; };
  const rIn = R - ring - .5, rOut = R + 3, A = SEG / 2 - 1;
  const uid = React.useRef('f3' + Math.random().toString(36).slice(2, 6)).current;
  return (
    <span aria-hidden style={{ position: 'relative', width: size, height: size, flex: '0 0 auto', display: 'block', animation: reduce ? 'none' : `fySpinIn 1.4s ${FY_EASE} .2s both` }}>
      {/* kontaktskygge — hjulet svever over kortet */}
      <span className="fy3-rm" style={{ position: 'absolute', left: '14%', right: '14%', bottom: -9, height: 14, borderRadius: '50%', background: fyRgba(c, night ? .5 : .55), filter: 'blur(7px)', animation: reduce ? 'none' : 'fy3Shadow 10s ease-in-out infinite' }} />
      {/* svevet (pustetempo) → hjulet vugger rolig rundt måneden sin → torusen */}
      <span className="fy3-rm" style={{ position: 'absolute', inset: 0, animation: reduce ? 'none' : 'fy3Float 10s ease-in-out infinite' }}>
      <span className="fy3-rm" style={{ position: 'absolute', inset: 0, animation: reduce ? 'none' : 'fy3Sway 16s ease-in-out infinite' }}>
      <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `conic-gradient(from ${-(active + .5) * SEG}deg, ${stops})`,
        boxShadow: `0 12px 20px -8px ${fyRgba(c, .8)}, 0 3px 7px rgba(16,28,60,.26), inset 0 2px 2px rgba(255,255,255,.9), inset 0 -3px 5px rgba(20,24,60,.32), inset 0 0 0 1px rgba(255,255,255,.35)` }} />
      <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(120% 120% at 30% 20%, rgba(255,255,255,.5) 0%, rgba(255,255,255,.1) 34%, transparent 52%, rgba(16,20,56,.22) 100%)' }} />
      <span style={{ position: 'absolute', left: '15%', top: '6%', width: '36%', height: '17%', borderRadius: '50%', background: 'rgba(255,255,255,.6)', filter: 'blur(2.5px)', transform: 'rotate(-28deg)' }} />
      {!reduce && <span aria-hidden className="fy3-rm" style={{ position: 'absolute', inset: 0, borderRadius: '50%', pointerEvents: 'none', mixBlendMode: 'screen', opacity: night ? .45 : .7,
        background: 'conic-gradient(from 0deg, transparent 0deg 292deg, rgba(255,255,255,.05) 304deg, rgba(255,255,255,.7) 326deg, rgba(255,255,255,.05) 346deg, transparent 352deg 360deg)',
        WebkitMaskImage: `radial-gradient(circle closest-side, transparent ${((R - ring) / R * 100 - 1).toFixed(1)}%, #000 ${((R - ring) / R * 100 + 2).toFixed(1)}%, #000 96%, transparent 100%)`,
        maskImage: `radial-gradient(circle closest-side, transparent ${((R - ring) / R * 100 - 1).toFixed(1)}%, #000 ${((R - ring) / R * 100 + 2).toFixed(1)}%, #000 96%, transparent 100%)`,
        animation: 'fy3Glint 14s linear infinite' }} />}
      {/* aktiv måned — hevet segment med glød */}
      <svg viewBox={`0 0 ${W} ${W}`} width={W} height={W} style={{ position: 'absolute', left: -P, top: -P, overflow: 'visible' }}>
        <defs><linearGradient id={uid} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={fyShade(c, .45)} /><stop offset=".55" stopColor={c} /><stop offset="1" stopColor={fyShade(c, -.18)} /></linearGradient></defs>
        <path d={sector(rIn, rOut, -A, A)} fill={fyRgba(c, .75)} transform="translate(0 3)" style={{ filter: 'blur(3px)', animation: reduce ? 'none' : 'fyBreathe 10s ease-in-out infinite' }} />
        <path d={sector(rIn, rOut, -A, A)} fill={`url(#${uid})`} stroke="rgba(255,255,255,.75)" strokeWidth=".8" strokeLinejoin="round" />
        <path d={arc(rOut - 1.4, -A + 3, A - 3)} fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".9" />
        <path d={arc(rIn + 1.2, -A + 2, A - 2)} fill="none" stroke={fyShade(c, -.35)} strokeWidth="1" strokeLinecap="round" opacity=".35" />
      </svg>
      </span>
      {/* perle-domen — orben bor i midten */}
      <span style={{ position: 'absolute', left: ring + 1, top: ring + 1, width: dome, height: dome, borderRadius: '50%', display: 'grid', placeItems: 'center',
        background: night ? `radial-gradient(120% 120% at 32% 24%, rgba(110,124,170,.7) 0%, rgba(40,50,86,.9) 62%, rgba(24,32,58,.95) 100%)` : `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, ${c} 8%, #fff) 55%, color-mix(in srgb, ${c} 26%, #fff) 100%)`,
        boxShadow: `0 4px 9px -2px rgba(16,28,60,.42), 0 0 0 1px rgba(255,255,255,${night ? .22 : .75}), inset 0 1.5px 0 rgba(255,255,255,${night ? .4 : 1}), inset 0 -3px 6px ${fyRgba(c, .3)}` }}>
        {typeof NhOrbMark !== 'undefined' && <NhOrbMark size={Math.round(dome * .62)} idle />}
      </span>
      </span>
      <span style={{ position: 'absolute', left: '50%', top: -10, transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '4px solid transparent', borderRight: '4px solid transparent', borderTop: `6px solid ${FY_GOLD}`, filter: 'drop-shadow(0 1px 2px rgba(0,0,0,.25))' }} />
    </span>
  );
}

/* ---------- HJEMKORTET — samme modulspråk som resten av hjem: frostet ramme med 3D-løft, tonet innerflate, glans ---------- */
function FyHomeCard({ fy, onOpen, compact }) {
  const m = FY_MONTHS[fy.month], c = m.c, nx = FY_MONTHS[(fy.month + 1) % 12].c;
  const night = typeof glNight === 'function' && glNight();
  const reduce = FY_REDUCE();
  const greet = fy.member && fy.greeting && !compact;
  const ink = night ? '#D9D2F4' : `color-mix(in srgb, ${c} 18%, #3A4160)`;
  const pill = { display: 'inline-flex', alignItems: 'center', height: 22, padding: '0 7px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', flex: '0 0 auto', fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 500, color: night ? '#E4E0F4' : 'var(--ink)',
    background: night ? 'linear-gradient(180deg, rgba(255,255,255,.16), rgba(255,255,255,.07))' : 'linear-gradient(180deg, rgba(255,255,255,.92), rgba(255,255,255,.62))', border: `1px solid ${night ? 'rgba(255,255,255,.2)' : 'rgba(255,255,255,.95)'}`,
    boxShadow: `0 5px 10px -6px ${night ? fyRgba(c, .75) : 'rgba(16,28,60,.32)'}, 0 1px 2px rgba(16,28,60,.08), inset 0 1px 0 ${night ? 'rgba(255,255,255,.24)' : '#fff'}, inset 0 -1.5px 2px ${night ? fyRgba(c, .16) : 'rgba(16,28,60,.06)'}` };
  /* kjerneordene skal aldri kuttes: viser så mange hele piller som får plass */
  const rowRef = React.useRef(null);
  const [fit, setFit] = React.useState(3);
  React.useLayoutEffect(() => { setFit(3); }, [fy.month, compact]);
  React.useLayoutEffect(() => { const el = rowRef.current; if (el && fit > 1 && el.scrollWidth > el.clientWidth + 1) setFit(f => f - 1); });
  return (
    <div onClick={onOpen} data-press-root className="vibe-press" role="button" tabIndex={0} style={{ cursor: 'pointer', ...FFRAME, borderRadius: 24, padding: 6, marginTop: compact ? 14 : 0, transform: 'translateY(-2px)', border: '1px solid var(--fi-rim)',
      boxShadow: `0 28px 44px -18px ${night ? fyRgba(c, .5) : 'rgba(16,28,60,.26)'}, 0 12px 22px -12px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` }}>
      <div style={{ position: 'relative', borderRadius: 18, overflow: 'hidden', padding: '16px 10px 16px 14px', boxShadow: night ? '0 10px 18px -8px rgba(4,8,20,.7)' : '0 10px 18px -8px rgba(16,28,60,.38)',
        background: night ? `radial-gradient(110% 140% at 0% 50%, ${fyRgba(c, .3)}, transparent 62%), radial-gradient(80% 120% at 100% 0%, ${fyRgba(nx, .16)}, transparent 60%), linear-gradient(140deg, rgba(30,34,60,.96), rgba(20,22,42,.96))`
          : `radial-gradient(80% 140% at 0% 60%, ${fyRgba(c, .12)}, transparent 62%), linear-gradient(180deg, #FCFCFE 0%, #EEF0F5 100%)` }}>
        <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 18, pointerEvents: 'none', zIndex: 1, boxShadow: `inset 0 -14px 22px -14px ${night ? fyRgba(c, .5) : 'rgba(16,28,60,.14)'}, inset 0 10px 16px -12px rgba(255,255,255,${night ? .14 : .85})` }} />
        {!reduce && <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-30%', bottom: '-30%', width: '36%', background: `linear-gradient(100deg, transparent, ${night ? 'rgba(200,220,255,.12)' : 'rgba(255,255,255,.5)'}, transparent)`, pointerEvents: 'none', zIndex: 2 }} />}
        {fyGloss(18)}
        {greet && <div style={{ position: 'relative', zIndex: 4, display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, paddingBottom: 13, borderBottom: '1px solid var(--hairline-2)' }}>
          <VvOrb size={32} state="recognize" warm={.35} />
          <div style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontSize: 14.5, lineHeight: 1.38, color: 'var(--ink)', textWrap: 'pretty' }}>{m.q}</div>
        </div>}
        <div style={{ position: 'relative', zIndex: 4, display: 'flex', alignItems: 'center', gap: 12 }}>
          <FyWheel3D size={compact ? 56 : 60} active={fy.month} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 9.5, fontWeight: 700, letterSpacing: '.2em', textTransform: 'uppercase', color: ink, whiteSpace: 'nowrap' }}>{compact ? tr('Årshjulet', 'The year wheel') + ' · ' + fyMonthName(m) : tr('Nå', 'Now') + ' · ' + fyMonthName(m)}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: compact ? 21 : 24, color: 'var(--ink)', margin: '3px 0 9px', lineHeight: 1.05, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{fyTitle(m)}</div>
            <div ref={rowRef} style={{ display: 'flex', gap: 4, flexWrap: 'nowrap', overflow: 'hidden', margin: '-4px -4px -8px', padding: '4px 4px 8px' }}>
              {m.words.slice(0, fit).map(w => <span key={w} style={pill}>{fyCap(w)}</span>)}</div>
          </div>
          {compact && <span style={{ width: 32, height: 32, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', background: 'var(--grad-brand)', boxShadow: '0 10px 22px -10px #8E6FD0cc, inset 0 1px 0 rgba(255,255,255,.45)' }}><Icon name="chevron-right" size={15} color="#fff" /></span>}
        </div>
      </div>
    </div>
  );
}

/* ---------- FLOMMEN — segmentets farge flommer over skjermen (ca. 900 ms) ---------- */
function FyFlood({ x, y, c, fading }) {
  const [on, setOn] = React.useState(false);
  React.useEffect(() => { const id = requestAnimationFrame(() => setOn(true)); return () => cancelAnimationFrame(id); }, []);
  return <span aria-hidden style={{ position: 'absolute', left: x - 24, top: y - 24, width: 48, height: 48, borderRadius: '50%', zIndex: 30, pointerEvents: 'none',
    background: `radial-gradient(circle, ${fyShade(c, .5)} 0%, ${fyShade(c, .12)} 45%, ${c} 100%)`,
    transform: on ? 'scale(42)' : 'scale(0)', opacity: fading ? 0 : (on ? .97 : .5), transition: `transform .9s ${FY_EASE}, opacity .7s ${FY_EASE}` }} />;
}

/* ---------- HJULSKJERMEN ---------- */
function FyWheelView({ fy, sel, setSel, lens, setLens, onPick, onBack, phase, orbLine, setOrbLine }) {
  const reduce = FY_REDUCE();
  const M = FY_MONTHS[sel], c = M.c, active = fy.month;
  const st = sel === active ? tr('nå', 'now') : sel < active ? tr('åpen', 'open') : tr('kommer', 'upcoming');
  const going = phase === 'in';
  const tr_ = reduce ? 'opacity .3s' : `opacity .9s ${FY_EASE}, transform .9s ${FY_EASE}`;
  const L = lens && FY_LENSES[lens];
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', paddingBottom: 96, overflow: 'hidden', animation: reduce ? 'none' : `fyFade .8s ${FY_EASE} both` }}>
      <div style={{ padding: '0 22px', opacity: going ? 0 : 1, transition: tr_ }}><FiTopBar title={tr('Månedlig fokus', 'Monthly focus')} onBack={onBack} /></div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: going ? 0 : 1, transform: going ? 'translateY(-170px) scale(.17)' : 'none', transformOrigin: '50% 42%', transition: tr_ }}>
        <div style={{ animation: reduce ? 'none' : `fySpinIn 1.4s ${FY_EASE} .1s both` }}>
          <FyMonthWheel size={374} active={active} sel={sel} onSel={setSel} onPick={onPick} onOrb={() => setOrbLine(v => !v)} orbState={orbLine ? 'suggest' : 'rest'} />
        </div>
        <div style={{ minHeight: 150, width: '100%', padding: '10px 26px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          {orbLine ? (
            <div key="orb" style={{ ...fyCard(c, { padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left' }), ...fyRise(0) }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, lineHeight: 1.4, color: 'var(--ink)', textWrap: 'pretty' }}>{M.q}</div></div>
          ) : L ? (
            <div key={lens} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, ...fyRise(0) }}>
              <span style={fyPill(L.c, true, { padding: '7px 12px 7px 9px', fontSize: 12.5 })}><FyLensIcon id={lens} size={15} />{fyLensName(lens)}
                <span onClick={() => setLens(null)} role="button" style={{ marginLeft: 4, display: 'grid', placeItems: 'center', width: 18, height: 18, borderRadius: '50%', background: 'color-mix(in srgb, var(--ink) 10%, transparent)', cursor: 'pointer' }}><Icon name="x" size={11} color="var(--ink-2)" /></span></span>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>{L.words.join(' · ')}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{tr('Månedene som berører linsen lyser.', 'The months that touch this lens are lit.')}</div>
            </div>
          ) : (
            <div key={M.id} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', ...fyRise(0) }}>
              <div style={{ ...fyEyebrow(c), fontSize: 9.5 }}>{st} · {fyMonthName(M)}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 34, lineHeight: 1.05, color: 'var(--ink)', marginTop: 6, whiteSpace: 'nowrap', letterSpacing: '-.01em' }}>{fyTitle(M)}</div>
              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>{M.words.slice(0, 2).map(w => <span key={w} style={fyGlassPill(c, typeof glNight === 'function' && glNight(), { height: 28, padding: '0 13px', fontSize: 12.5 })}>{w}</span>)}</div>
              <FyOpenBtn M={M} sel={sel} onPick={onPick} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- «ÅPNE MÅNEDEN» — knappen bærer måneden: 3D-hjulet til venstre, månedens lys flyter inn, pila puffer rolig mot høyre ---------- */
(() => { if (typeof document === 'undefined' || document.getElementById('fy-kf4')) return; const st = document.createElement('style'); st.id = 'fy-kf4';
  st.textContent = '@keyframes fyNudge{0%,62%,100%{transform:translateX(0)}74%{transform:translateX(4px)}86%{transform:translateX(-1px)}}'
    + '@keyframes fyHalo{0%,100%{opacity:.45;transform:scale(1)}50%{opacity:.9;transform:scale(1.025,1.08)}}'
    + '@keyframes fyGo{0%{transform:translateX(0) scale(1)}45%{transform:translateX(10px) scale(1.12)}100%{transform:translateX(0) scale(1)}}'
    + '@media (prefers-reduced-motion: reduce){.fy4-rm{animation:none!important}}';
  document.head.appendChild(st); })();
function FyOpenBtn({ M, sel, onPick }) {
  const c = M.c, reduce = FY_REDUCE();
  const [go, setGo] = React.useState(0);
  const click = (e) => { setGo(Date.now()); try { navigator.vibrate && navigator.vibrate(10); } catch (x) {} onPick(sel, { x: e.clientX, y: e.clientY }); };
  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 330, marginTop: 18 }}>
      {/* rolig glorie i månedens farge — inviterer uten å mase */}
      {!reduce && <span aria-hidden className="fy4-rm" style={{ position: 'absolute', inset: -5, borderRadius: 'var(--r-pill)', background: fyRgba(c, .32), filter: 'blur(10px)', animation: 'fyHalo 5s ease-in-out infinite', transition: 'background 1.2s' }} />}
      <button onClick={click} data-press-root className="vibe-press" aria-label={tr('Åpne måneden', 'Open the month') + ' · ' + fyMonthName(M)}
        style={{ position: 'relative', width: '100%', height: 64, padding: '0 8px 0 8px', border: '1px solid rgba(255,255,255,.55)', cursor: 'pointer', borderRadius: 'var(--r-pill)', overflow: 'hidden',
          background: 'var(--grad-brand)', color: '#fff', display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left',
          boxShadow: `0 22px 36px -16px ${fyRgba(c, .8)}, 0 10px 18px -10px rgba(90,80,170,.5), inset 0 1.5px 0 rgba(255,255,255,.55), inset 0 -4px 8px rgba(70,50,150,.22)` }}>
        {/* månedens lys flyter inn fra venstre, og glir over når måneden byttes */}
        <span key={M.id} aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: `radial-gradient(70% 140% at 0% 50%, ${fyRgba(c, .95)}, ${fyRgba(c, .45)} 42%, transparent 72%)`, animation: reduce ? 'none' : `fyFade .9s ${FY_EASE} both` }} />
        <span aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(255,255,255,.22), transparent 48%, rgba(40,20,90,.08))' }} />
        {!reduce && <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-40%', bottom: '-40%', width: '28%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.4), transparent)', pointerEvents: 'none' }} />}
        {/* venstre: perle-dome med månedens 3D-hjul — knappen og hjulet hører sammen */}
        <span style={{ position: 'relative', width: 48, height: 48, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
          background: 'radial-gradient(120% 120% at 32% 24%, rgba(255,255,255,.95), rgba(255,255,255,.62) 60%, rgba(255,255,255,.42))', border: '1px solid rgba(255,255,255,.85)',
          boxShadow: `0 8px 16px -6px ${fyRgba(c, .9)}, inset 0 1.5px 0 #fff, inset 0 -2px 5px ${fyRgba(c, .3)}` }}>
          <span style={{ display: 'block', transform: 'scale(.62)' }}><FyWheel3D key={M.id} size={58} active={sel} /></span>
        </span>
        <span style={{ position: 'relative', flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 16, fontWeight: 600, lineHeight: 1.15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textShadow: '0 1px 8px rgba(60,30,120,.35)' }}>{tr('Åpne', 'Open')} {tr(M.no.toLowerCase(), M.en)}</span>
          <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 500, lineHeight: 1.3, marginTop: 3, color: 'rgba(255,255,255,.92)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textShadow: '0 1px 6px rgba(60,30,120,.3)' }}>{tr('Tema, øvelser og spørsmål', 'Theme, practices, question')}</span>
        </span>
        {/* høyre: pila puffer rolig mot høyre; ved trykk skyter den fram */}
        <span key={go} className="fy4-rm" style={{ position: 'relative', width: 48, height: 48, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
          background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 55%, #E2DCF0 100%)', boxShadow: `0 8px 16px -6px rgba(60,40,140,.5), inset 0 1.5px 0 #fff, inset 0 -2px 5px ${fyRgba(c, .25)}`,
          animation: reduce ? 'none' : go ? `fyGo .5s ${FY_EASE} both` : 'fyNudge 3.6s ease-in-out 1.2s infinite' }}>
          <Icon name="arrow-right" size={19} color={`color-mix(in srgb, ${c} 55%, #3A2E7A)`} /></span>
      </button>
    </div>
  );
}

/* ---------- deler av månedsskjermen ---------- */
function FyQuestion({ M, written, onOpen, delay }) {
  const c = M.c, night = typeof glNight === 'function' && glNight(), reduce = FY_REDUCE();
  return (
    <div style={{ marginTop: 18, ...fyRise(delay) }}>
      <div onClick={onOpen} data-press-root className="vibe-press" role="button" tabIndex={0} style={fyMod(c, { cursor: 'pointer' })}>
        <div style={fyModIn(c, night, { padding: '15px 14px 16px 16px' })}>
          {fyModRim(c, night)}
          {!reduce && <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-30%', bottom: '-30%', width: '36%', background: `linear-gradient(100deg, transparent, ${night ? 'rgba(200,220,255,.12)' : 'rgba(255,255,255,.5)'}, transparent)`, pointerEvents: 'none', zIndex: 2 }} />}
          {fyGloss(18)}
          <div style={{ position: 'relative', zIndex: 4, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ ...fyEyebrow(c), fontSize: 9.5 }}>{tr('Månedens spørsmål', 'This month’s question')}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, lineHeight: 1.36, color: 'var(--ink)', marginTop: 6, textWrap: 'pretty' }}>{M.q}</div>
              {written && <span style={fyGlassPill(c, night, { marginTop: 10, height: 24, padding: '0 10px 0 8px', fontSize: 10.5, gap: 5 })}><Icon name="pencil-line" size={11} color="var(--ink-2)" />{tr('Du skrev noe her', 'You wrote something here')}</span>}
            </div>
            <span style={{ ...glDome(c, 40), alignSelf: 'center' }}><Icon name="pencil-line" size={16} color={`color-mix(in srgb, ${c} 70%, var(--ink))`} /></span>
          </div>
        </div>
      </div>
    </div>
  );
}
function FyTema({ M, go, delay }) {
  const c = M.c;
  return (
    <div style={fyRise(delay)}>
      {fyH(tr('Tema å utforske', 'A theme to explore'))}
      <div style={fyCard(c, { padding: '15px 16px' })}>
        <div style={fyEyebrow(c)}>{tr('Kropp og systemer', 'Body and systems')}</div>
        <p style={{ margin: '7px 0 0', fontFamily: 'var(--font-ui)', fontSize: 14, lineHeight: 1.55, color: 'var(--ink)', textWrap: 'pretty' }}>{M.tema}</p>
        <button onClick={() => go('healthcourse')} className="vibe-press" style={{ marginTop: 10, border: 'none', background: 'none', padding: 0, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 3, fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>{tr('Les mer', 'Read more')}<Icon name="chevron-right" size={13} color="var(--ink-2)" /></button>
      </div>
    </div>
  );
}
function FyWhy({ text, c }) {
  const [fade, setFade] = React.useState(false);
  React.useEffect(() => { const t = setTimeout(() => setFade(true), 4300); return () => clearTimeout(t); }, []);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 9, padding: '0 4px', opacity: fade ? 0 : 1, filter: fade ? 'blur(4px)' : 'none', transition: `opacity .8s ${FY_EASE}, filter .8s ${FY_EASE}`, ...fyRise(0) }}>
      <VvOrb size={28} state="still" warm={.4} /><div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, lineHeight: 1.45, color: 'var(--ink-2)', textWrap: 'pretty' }}>{text}</div>
    </div>
  );
}
function FyWeekCard({ M, it, member, onStart, tid, delay }) {
  const c = M.c, g = FY_GUIDES[it.who], cat = FY_CAT[it.cat];
  const [why, setWhy] = React.useState(0);
  React.useEffect(() => { if (!why) return; const t = setTimeout(() => setWhy(0), 5200); return () => clearTimeout(t); }, [why]);
  const pill = { display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 'var(--r-pill)', background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.26)', fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap' };
  return (
    <div style={fyRise(delay)}>
      {fyH(member ? tr('Denne uken', 'This week') : tr('Her og nå', 'Here and now'))}
      <div style={fyCard(c, { padding: 6 })}>
        <div onClick={onStart} data-press-root className="vibe-press" role="button" tabIndex={0} style={{ position: 'relative', height: 166, borderRadius: 19, overflow: 'hidden', cursor: 'pointer', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>
          <Photo scene={it.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
          <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '36%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.3), transparent)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.86) 4%, rgba(8,12,24,.3) 50%, rgba(8,12,24,.1) 72%, rgba(8,12,24,.22))' }} />
          {fyGloss(19)}
          <div style={{ position: 'absolute', top: 10, left: 10, right: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, zIndex: 4 }}>
            <span style={pill}><Icon name={cat.ic} size={11} color="#fff" />{fyCatName(cat)}</span>
            {member && <span onClick={(e) => { e.stopPropagation(); setWhy(Date.now()); }} role="button" className="vibe-press" style={{ ...pill, background: `color-mix(in srgb, ${c} 55%, rgba(10,14,26,.5))`, cursor: 'pointer' }}><Icon name="sparkles" size={11} color="#fff" />{tr('valgt for deg', 'chosen for you')}</span>}
          </div>
          <FacM it={facIt({ title: it.t, scene: it.scene })} tone="glass" size={46} style={{ position: 'absolute', top: '42%', left: '50%', margin: '-23px 0 0 -23px', zIndex: 4 }}><span className="vibe-press" style={{ position: 'absolute', top: '42%', left: '50%', transform: 'translate(-50%,-50%)', width: 46, height: 46, borderRadius: '50%', display: 'grid', placeItems: 'center', zIndex: 4,
            background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,.45)', boxShadow: '0 10px 30px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.4)' }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="#fff" style={{ marginLeft: 2, filter: 'drop-shadow(0 1px 6px rgba(0,0,0,.35))' }}><path d="M8 5v14l11-7z" /></svg></span></FacM>
          <div style={{ position: 'absolute', left: 14, right: 14, bottom: 12, color: '#fff', zIndex: 4 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, lineHeight: 1.1, letterSpacing: '-.01em', textShadow: '0 1px 12px rgba(0,0,0,.35)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.t}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'rgba(255,255,255,.86)', marginTop: 4, whiteSpace: 'nowrap' }}><FtMeta of={ftFyOf(it)} dur={fyDur(it.dur)} tail={fyFirst(it.who)} light /></div>
          </div>
        </div>
      </div>
      {why ? <FyWhy key={why} text={fyGuestWhy(M, tid)} c={c} /> : null}
    </div>
  );
}
/* kategorienes farger og ikoner — samme som sjangrene ellers i appen (FU_GENRE_ACCENT / FPuck) */
const FY_CAT_C = { pust: 'var(--c-breath)', meditasjon: 'var(--c-presence)', indre: 'var(--brand-violet)', bevegelse: 'var(--c-move)', dyphvile: 'var(--c-rest)', sovn: 'var(--c-rest)', lyd: 'var(--c-sound)' };
const fyMx = (c, p) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
const fyRow = (c) => ({ position: 'relative', borderRadius: 24, padding: 7, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
  background: 'color-mix(in srgb, var(--surface) 70%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--fi-rim)',
  boxShadow: `0 24px 40px -20px ${fyMx(c, 62)}, 0 10px 20px -12px rgba(16,28,60,.32), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` });
/* liten perle-puck med linsens monoline-glyf */
const FyLensPuck = ({ id, size = 20 }) => { const L = FY_LENSES[id]; return (
  <span title={fyLensName(id)} style={{ width: size, height: size, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
    background: `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, ${fyMx(L.c, 10)} 56%, ${fyMx(L.c, 26)} 100%)`,
    boxShadow: `0 4px 8px -3px ${fyMx(L.c, 70)}, inset 0 1px 0 #fff, inset 0 -1.5px 3px ${fyMx(L.c, 22)}` }}><FyLensIcon id={id} size={Math.round(size * .58)} /></span>); };
function FyExCard({ it, M, member, onStart, delay }) {
  const fa = facIt({ title: it.t, scene: it.scene });   // innholdslås: bildet vises klart, låsmerket står der avspillingssymbolet ellers står
  const c = FY_CAT_C[it.cat] || M.c, locked = !fa && it.ex && !member, g = FY_GUIDES[it.who];
  const N = typeof LN_NEEDS !== 'undefined' && LN_NEEDS[it.need];
  const night = typeof glNight === 'function' && glNight();
  const chip = { display: 'inline-flex', alignItems: 'center', gap: 4, height: 20, padding: '0 7px', borderRadius: 'var(--r-pill)', flex: '0 0 auto', whiteSpace: 'nowrap', fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 600, color: 'var(--ink-2)',
    background: night ? 'rgba(255,255,255,.1)' : 'linear-gradient(180deg, rgba(255,255,255,.9), rgba(255,255,255,.6))', border: `1px solid ${night ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.95)'}`, boxShadow: 'inset 0 1px 0 rgba(255,255,255,.9), 0 3px 6px -4px rgba(16,28,60,.3)' };
  return (
    <div onClick={onStart} data-press-root className="vibe-press" role="button" tabIndex={0} style={{ ...fyRow(c), ...fyRise(delay) }}>
      <span style={{ position: 'relative', width: 84, height: 60, borderRadius: 16, overflow: 'hidden', flex: '0 0 auto', boxShadow: `0 12px 20px -8px ${fyMx(c, 70)}, 0 3px 6px rgba(8,14,30,.2)` }}>
        <Photo scene={it.scene} style={{ position: 'absolute', inset: locked ? -6 : 0, filter: locked ? 'blur(3px) saturate(.85)' : 'none' }} />
        {locked && <span aria-hidden style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(255,255,255,.34), rgba(255,255,255,.14))', zIndex: 2 }} />}
        {fyGloss(16)}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.t}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>
          <span style={{ position: 'relative', width: 18, height: 18, borderRadius: '50%', overflow: 'hidden', flex: '0 0 auto', boxShadow: `0 0 0 1.5px #fff, 0 3px 6px -2px ${fyMx(c, 70)}` }}><Photo scene={g.scene} style={{ position: 'absolute', inset: 0 }} /></span>
          <FtMeta of={ftFyOf(it)} dur={fyDur(it.dur)} tail={fyFirst(it.who)} size={12} /></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 7 }}>
          <span style={chip}>{FY_TIMES.filter(t => it.tid.includes(t[0])).map(t => <Icon key={t[0]} name={t[3]} size={11} color="var(--ink-2)" />)}</span>
          {N && <span style={chip}><span style={{ width: 6, height: 6, borderRadius: '50%', background: N.c, boxShadow: `0 0 5px ${N.c}` }} />{tr(N.t[0], N.t[1])}</span>}
          {it.lens.map(l => <FyLensPuck key={l} id={l} />)}
        </div>
      </div>
      {locked
        ? <span style={{ flex: '0 0 auto', marginRight: 2, height: 30, padding: '0 11px', borderRadius: 'var(--r-pill)', display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap', background: 'var(--grad-brand)', color: '#fff', fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, boxShadow: '0 10px 20px -8px rgba(142,111,208,.8), inset 0 1px 0 rgba(255,255,255,.45)' }}>{tr('Prøv gratis', 'Try free')}</span>
        : <span style={{ marginRight: 4 }}><FiPlay size={34} c={c} it={fa} /></span>}
    </div>
  );
}
function FyCatBlock({ g, M, member, onStart, delay }) {
  const cat = g.cat, c = FY_CAT_C[cat.id] || M.c;
  return (
    <div style={fyRise(delay)}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '26px 2px 12px' }}>
        <FPuck icon={cat.ic} c={c} size={42} iconSize={19} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, color: 'var(--ink)', lineHeight: 1.15, whiteSpace: 'nowrap' }}>{fyCatName(cat)}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, lineHeight: 1.42, color: 'var(--ink-2)', marginTop: 2, textWrap: 'pretty' }}>{fyLine(M, cat)}</div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>{g.items.map((it, k) => <FyExCard key={it.id} it={it} M={M} member={member} onStart={() => onStart(it)} delay={delay + k * .05} />)}</div>
    </div>
  );
}
function FyGuidesRow({ ids, M, go, delay }) {
  return (
    <div style={fyRise(delay)}>
      {fyH(tr('Månedens fagpersoner', 'This month’s guides'))}
      <div style={{ display: 'flex', gap: 14, overflowX: 'auto', margin: '0 -20px', padding: '4px 20px 10px' }} className="vibe-scroll">
        {ids.map(id => { const g = FY_GUIDES[id]; return (
          <div key={id} onClick={() => go('instructor', { id })} data-press-root className="vibe-press" role="button" tabIndex={0} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, cursor: 'pointer', flex: '0 0 auto', width: 68 }}>
            <span style={{ position: 'relative', width: 58, height: 58, borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(255,255,255,.9)', boxShadow: `0 14px 22px -10px ${fyRgba(M.c, .8)}, 0 4px 10px rgba(8,14,30,.22)` }}>
              <Photo scene={g.scene} kenburns style={{ position: 'absolute', inset: 0 }} />{fyGloss(29)}</span>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 68 }}>{fyFirst(id)}</span>
          </div>); })}
      </div>
    </div>
  );
}
function FyInnblikk({ M, ids, go, delay }) {
  const c = M.c, reduce = FY_REDUCE();
  const clips = ids.slice(0, 3).map((id, k) => { const w = M.words[k % M.words.length]; return { id: 'fy-' + M.id + '-' + id, t: `${fyFirst(id)} om ${w}`, te: `${fyFirst(id)} on ${w}`, dur: ['1:00', '0:45', '1:10'][k], scene: FY_GUIDES[id].scene, m: 'ro', k: 'ro', who: id }; });
  const ref = React.useRef(null), raf = React.useRef(0);
  const [idx, setIdx] = React.useState(0);
  const STEP = () => { const el = ref.current; return el && el.firstElementChild ? el.firstElementChild.offsetWidth + 12 : 300; };
  const onScroll = () => { if (raf.current) return; raf.current = requestAnimationFrame(() => { raf.current = 0; const el = ref.current; if (el) setIdx(Math.max(0, Math.min(clips.length - 1, Math.round(el.scrollLeft / STEP())))); }); };
  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const jump = (i) => { const el = ref.current; if (el) el.scrollTo({ left: i * STEP(), behavior: reduce ? 'auto' : 'smooth' }); };
  const pill = { display: 'inline-flex', alignItems: 'center', gap: 6, borderRadius: 'var(--r-pill)', background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.26)', fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap' };
  return (
    <div style={fyRise(delay)}>
      {fyH(tr('Månedens innblikk', 'This month’s glimpses'))}
      {/* liggende kort som «Anbefalt til deg»: myk snap, skyggene får plass (ingen avkuttet kant) */}
      <div ref={ref} onScroll={onScroll} className="vibe-scroll" style={{ display: 'flex', gap: 12, overflowX: 'auto', scrollSnapType: 'x mandatory', margin: '-14px -20px -34px', padding: '18px 20px 40px', scrollPaddingLeft: 20 }}>
        {clips.map((cl, k) => { const on = k === idx, g = FY_GUIDES[cl.who]; return (
          <div key={cl.id} style={{ flex: clips.length > 1 ? '0 0 88%' : '0 0 100%', scrollSnapAlign: 'start' }}>
            <div style={{ position: 'relative', borderRadius: 24, padding: 6, background: 'color-mix(in srgb, var(--surface) 66%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--fi-rim)',
              boxShadow: `0 22px 40px -22px ${fyRgba(c, on ? .55 : .3)}, 0 8px 18px -12px rgba(16,28,60,.2), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)`,
              transform: on ? 'none' : 'scale(.96)', opacity: on ? 1 : .78, transition: `transform .8s ${FY_EASE}, opacity .8s ${FY_EASE}, box-shadow 1s ${FY_EASE}` }}>
              <div onClick={() => on ? go('clip', { list: clips, index: k, clip: cl }) : jump(k)} data-press-root className="vibe-press" role="button" tabIndex={0} style={{ position: 'relative', height: 150, borderRadius: 19, overflow: 'hidden', cursor: 'pointer', boxShadow: '0 6px 14px -10px rgba(8,14,30,.35)' }}>
                <Photo scene={cl.scene} kenburns={on} style={{ position: 'absolute', inset: 0 }} />
                {on && !reduce && <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '36%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.28), transparent)', pointerEvents: 'none' }} />}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.84) 4%, rgba(8,12,24,.3) 50%, rgba(8,12,24,.08) 72%, rgba(8,12,24,.2))' }} />
                {fyGloss(19)}
                <div style={{ position: 'absolute', top: 10, left: 10, right: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, zIndex: 4 }}>
                  <span style={{ ...pill, padding: '3px 11px 3px 3px' }}><span style={{ position: 'relative', width: 22, height: 22, borderRadius: '50%', overflow: 'hidden', flex: '0 0 auto', boxShadow: '0 0 0 1.5px rgba(255,255,255,.85)' }}><Photo scene={g.scene} style={{ position: 'absolute', inset: 0 }} /></span>{tr('Innblikk', 'Glimpse')}</span>
                  <span style={{ ...pill, padding: '4px 10px' }}><Icon name="clock" size={11} color="rgba(255,255,255,.85)" />{cl.dur}</span>
                </div>
                <span style={{ position: 'absolute', top: '44%', left: '50%', transform: 'translate(-50%,-50%)', width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center', zIndex: 4, background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,.45)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.4)' }}>
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="#fff" style={{ marginLeft: 2, filter: 'drop-shadow(0 1px 6px rgba(0,0,0,.35))' }}><path d="M8 5v14l11-7z" /></svg></span>
                <div style={{ position: 'absolute', left: 14, right: 14, bottom: 12, color: '#fff', zIndex: 4 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, lineHeight: 1.15, letterSpacing: '-.005em', textShadow: '0 1px 12px rgba(0,0,0,.35)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(cl.t, cl.te)}</div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'rgba(255,255,255,.86)', marginTop: 4, whiteSpace: 'nowrap' }}>{tr('Med', 'With')} {fyFirst(cl.who)}</div>
                </div>
              </div>
            </div>
          </div>); })}
      </div>
      {clips.length > 1 && <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 10 }}>
        {clips.map((cl, k) => <button key={cl.id} onClick={() => jump(k)} aria-label={tr('gå til innblikk ' + (k + 1), 'go to glimpse ' + (k + 1))} className="vibe-press"
          style={{ height: 6, width: k === idx ? 18 : 6, borderRadius: 'var(--r-pill)', border: 'none', cursor: 'pointer', padding: 0, background: k === idx ? c : 'var(--hairline)', transition: `width .7s ${FY_EASE}, background .7s ${FY_EASE}` }} />)}
      </div>}
    </div>
  );
}

/* ---------- MÅNEDSSKJERMEN — tre tilstander, ingen tomme kategorier ---------- */
function FyMonthView({ fy, month, lens, setLens, onClose, onChange, phase, dir, go, onJoin, onLibrary, written, onWrite, swDown, swUp }) {
  const reduce = FY_REDUCE();
  const active = fy.month, M = FY_MONTHS[month], c = M.c;
  const upcoming = month > active, isNow = month === active, full = fy.density === 'fullt';
  const groups = React.useMemo(() => upcoming ? [] : fyContent(month, fy.density), [month, fy.density, upcoming]);
  const empty = !upcoming && !groups.length;
  const [tid, setTid] = React.useState(fyNow());
  const [need, setNeed] = React.useState(null);   /* behov står åpent til brukeren velger — tidspunktet alene smalner nok */
  const pass = (it) => (!full || !tid || it.tid.includes(tid)) && (!full || !need || it.need === need) && (!lens || it.lens.includes(lens));
  const ftAll = groups.flatMap(g => g.items);
  const shown = groups.map(g => ({ ...g, items: ftApply(g.items.filter(pass), ftFyOf, ftAll) })).filter(g => g.items.length);
  const all = groups.flatMap(g => g.items);
  const week = all.find(i => i.tid.includes(tid) && i.need === ((typeof NH_SESSION !== 'undefined' && NH_SESSION.mode) || 'ro')) || all.find(i => i.tid.includes(tid)) || all[0];
  const guides = fyGuides(groups);
  const start = (it) => { if (it.ex && !fy.member && !(window.facOn && facOn())) { onJoin && onJoin(); return; } go('video', { title: it.t, scene: it.scene, cat: fyCatName(FY_CAT[it.cat]), dur: fyStartDur(it.dur), instr: FY_GUIDES[it.who].name }); };
  const greet = upcoming ? tr(`Denne måneden åpner 1. ${M.no.toLowerCase()}.`, `This month opens on 1 ${M.en}.`) : fy.away && isNow ? tr('Godt å se deg. Måneden er fortsatt åpen.', 'Good to see you. The month is still open.') : tr(`${M.no}. ${M.greet}`, `${M.en}. ${M.greet}`);
  const out = phase === 'out';
  const year = new Date().getFullYear();
  const L = lens && FY_LENSES[lens];
  const dx = dir * 40;
  const night = typeof glNight === 'function' && glNight();
  return (
    <div data-fy-scroll className="vibe-scroll" onPointerDown={swDown} onPointerUp={swUp} style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 20px 120px', touchAction: 'pan-y',
      opacity: out ? 0 : 1, transform: out ? 'translateY(26px)' : 'none', transition: reduce ? 'opacity .3s' : `opacity .6s ${FY_EASE}, transform .7s ${FY_EASE}`, animation: reduce ? 'none' : `fyFade .7s ${FY_EASE} both` }}>
      <div style={{ position: 'relative', paddingTop: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 44 }}>
        <div style={{ position: 'absolute', left: 0, top: 54 }}><BackBtn onClick={onClose} dark={false} /></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <button onClick={() => onChange(-1)} aria-label={tr('Forrige måned', 'Previous month')} className="vibe-press" style={{ ...glDome(c, 34), border: glDome(c, 34).border, padding: 0, cursor: 'pointer' }}><Icon name="chevron-left" size={15} color="var(--ink-2)" /></button>
          <span onClick={onClose} role="button" aria-label={tr('Tilbake til hjulet', 'Back to the wheel')} className="vibe-press" style={{ display: 'block', cursor: 'pointer', marginTop: 6 }}><FyWheel3D key={month} size={66} active={month} /></span>
          <button onClick={() => onChange(1)} aria-label={tr('Neste måned', 'Next month')} className="vibe-press" style={{ ...glDome(c, 34), border: glDome(c, 34).border, padding: 0, cursor: 'pointer' }}><Icon name="chevron-right" size={15} color="var(--ink-2)" /></button>
        </div>
      </div>
      <div key={month}>
        {/* hero */}
        <div style={{ marginTop: 20, textAlign: 'center', position: 'relative', ...fyRise(.04, dx) }}>
          <div style={fyEyebrow(c)}>{fyMonthName(M)} {year}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 42, lineHeight: 1.02, color: 'var(--ink)', letterSpacing: '-.015em', marginTop: 6, whiteSpace: 'nowrap' }}>{fyTitle(M)}</div>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 7, marginTop: 14 }}>{M.words.map(w => <span key={w} style={fyGlassPill(c, night)}>{fyCap(w)}</span>)}</div>
          <p style={{ margin: '14px auto 0', maxWidth: 300, fontFamily: 'var(--font-ui)', fontSize: 14, lineHeight: 1.55, color: 'var(--ink-2)', textWrap: 'pretty' }}>{M.nat}</p>
          {M.sym === 'eye' && typeof LsEye !== 'undefined' && <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}><LsEye level={month < active ? 4 : isNow ? 2 : 0} size={74} /></div>}
        </div>
        {/* orbens hilsen — én linje */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 22, ...fyRise(.12, dx) }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, maxWidth: '100%', padding: '5px 16px 5px 5px', borderRadius: 'var(--r-pill)', ...glass('auto'), background: 'color-mix(in srgb, var(--surface) 74%, transparent)', border: '1px solid var(--fi-rim)',
            boxShadow: `0 18px 30px -18px ${fyRgba(c, .7)}, 0 8px 16px -10px rgba(16,28,60,.28), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` }}>
            <VvOrb size={38} state={fy.away && isNow ? 'recognize' : 'rest'} warm={.3} />
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, lineHeight: 1.35, color: 'var(--ink)', textWrap: 'pretty' }}>{greet}</div>
          </div>
        </div>
        <FyQuestion M={M} written={written} onOpen={onWrite} delay={.18} />

        {upcoming ? <FyTema M={M} go={go} delay={.26} />
        : empty ? <>
          <FyTema M={M} go={go} delay={.26} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginTop: 24, padding: '0 2px', ...fyRise(.34) }}>
            <VvOrb size={40} state="still" warm={.4} />
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 15.5, lineHeight: 1.42, color: 'var(--ink)', textWrap: 'pretty' }}>{tr('Innholdet for denne måneden er på vei. Resten av biblioteket er åpent.', 'This month’s content is on its way. The rest of the library is open.')}</div>
          </div>
          <button onClick={onLibrary} className="vibe-press" style={{ ...fyRise(.4), marginTop: 16, width: '100%', height: 48, border: '1px solid var(--fi-rim)', cursor: 'pointer', borderRadius: 'var(--r-pill)', ...glass('auto'), background: 'var(--surface)', fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, whiteSpace: 'nowrap' }}>{tr('Til biblioteket', 'To the library')}<Icon name="arrow-right" size={14} color="var(--ink-2)" /></button>
        </> : <>
          {week && <FyWeekCard M={M} it={week} member={fy.member} tid={tid} onStart={() => start(week)} delay={.26} />}
          {full && <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10, ...fyRise(.32) }}>
            <div><div style={{ ...fyEyebrow(c), marginBottom: 7 }}>{tr('Tidspunkt', 'Time')}</div><div style={{ display: 'flex', gap: 6, flexWrap: 'nowrap' }}>
              {FY_TIMES.map(([v, l, le, ic]) => <LnChip key={v} on={tid === v} c={c} ic={ic} small onClick={() => setTid(tid === v ? null : v)}>{tr(l, le)}</LnChip>)}</div></div>
            <div><div style={{ ...fyEyebrow(c), marginBottom: 7 }}>{tr('Behov', 'Need')}</div><div style={{ display: 'flex', gap: 6, flexWrap: 'nowrap' }}>
              {['fokus', 'ro', 'energi'].map(n => { const N = LN_NEEDS[n]; return <LnChip key={n} on={need === n} c={N.c} ic={N.ic} small onClick={() => setNeed(need === n ? null : n)}>{tr(N.t[0], N.t[1])}</LnChip>; })}</div></div>
          {ftAvail(ftAll, ftFyOf).length > 1 && <div><div style={{ ...fyEyebrow(c), marginBottom: 2 }}>{tr('Type', 'Type')}</div><FtFilterRow avail={ftAvail(ftAll, ftFyOf)} bleed={20} /></div>}
          </div>}
          {L && <div style={{ marginTop: 14, display: 'flex', ...fyRise(.34) }}>
            <span style={fyPill(L.c, true, { padding: '6px 10px 6px 9px', fontSize: 12 })}><FyLensIcon id={lens} size={14} />{tr('Linse', 'Lens')}: {fyLensName(lens)}
              <span onClick={() => setLens(null)} role="button" style={{ marginLeft: 3, display: 'grid', placeItems: 'center', width: 18, height: 18, borderRadius: '50%', background: 'color-mix(in srgb, var(--ink) 10%, transparent)', cursor: 'pointer' }}><Icon name="x" size={11} color="var(--ink-2)" /></span></span></div>}
          {shown.length ? shown.map((g, k) => <FyCatBlock key={g.cat.id} g={g} M={M} member={fy.member} onStart={start} delay={.36 + k * .06} />)
            : <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginTop: 24, padding: '0 2px', ...fyRise(.36) }}>
              <VvOrb size={36} state="still" warm={.3} />
              <div style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 13.5, lineHeight: 1.45, color: 'var(--ink-2)', textWrap: 'pretty' }}>{tr('Ingen øvelser passer akkurat dette valget. Prøv et annet tidspunkt eller behov.', 'No exercises match this choice. Try another time or need.')}</div>
              <button onClick={() => { setTid(null); setNeed(null); setLens(null); }} className="vibe-press" style={{ ...fyPill(c, true, { fontSize: 12, padding: '7px 12px' }), border: 'none', cursor: 'pointer' }}>{tr('Vis alle', 'Show all')}</button>
            </div>}
          <FyTema M={M} go={go} delay={.5} />
          {guides.length > 0 && <FyGuidesRow ids={guides} M={M} go={go} delay={.56} />}
          {full && <FyInnblikk M={M} ids={guides} go={go} delay={.62} />}
        </>}
      </div>
    </div>
  );
}

/* ---------- SKRIVEROMMET — månedens spørsmål, kun på din enhet. Samme modulspråk som resten av seksjonen ---------- */
function FyWriter({ M, initial, onClose, onDone }) {
  const c = M.c, night = typeof glNight === 'function' && glNight(), reduce = FY_REDUCE();
  const [txt, setTxt] = React.useState(initial || '');
  const [leaving, setLeaving] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const finish = () => { if (leaving) return; setLeaving(true); try { navigator.vibrate && navigator.vibrate(8); } catch (e) {} setTimeout(() => onDone && onDone(txt), reduce ? 120 : 700); };
  const LH = 30;
  const orbState = txt.length ? 'listen' : focus ? 'recognize' : 'rest';
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 40, overflow: 'hidden', background: 'var(--cream)', animation: reduce ? 'none' : `fyFade .6s ${FY_EASE} both` }}>
      {/* månedens lys — samme toning som månedsskjermen */}
      <span aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: `radial-gradient(110% 46% at 50% -6%, ${fyRgba(c, night ? .4 : .5)}, transparent 72%), radial-gradient(70% 40% at 100% 62%, rgba(192,176,245,${night ? .14 : .24}), transparent 70%), radial-gradient(70% 40% at 0% 92%, rgba(150,232,210,${night ? .1 : .2}), transparent 70%)` }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '54px 20px 28px', opacity: leaving ? 0 : 1, filter: leaving ? 'blur(6px)' : 'none', transform: leaving ? 'scale(.98)' : 'none', transition: `opacity .7s ${FY_EASE}, filter .7s ${FY_EASE}, transform .7s ${FY_EASE}` }}>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 44, ...fyRise(0) }}>
          <div style={{ position: 'absolute', left: 0, top: 0 }}><BackBtn onClick={onClose} dark={false} /></div>
          <span style={fyGlassPill(c, night, { gap: 6, height: 32, padding: '0 14px 0 11px', fontSize: 12, fontWeight: 600 })}><Icon name="smartphone" size={13} color={`color-mix(in srgb, ${c} 70%, var(--ink))`} />{tr('Kun på din enhet', 'Only on your device')}</span>
        </div>
        {/* spørsmålet — løftet modul med orben som lytter */}
        <div style={{ marginTop: 18, ...fyRise(.06) }}>
          <div style={fyMod(c)}>
            <div style={fyModIn(c, night, { padding: '14px 16px 16px' })}>
              {fyModRim(c, night)}{fyGloss(18)}
              <div style={{ position: 'relative', zIndex: 4, display: 'flex', alignItems: 'center', gap: 11 }}>
                <VvOrb size={40} state={orbState} warm={.3} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ ...fyEyebrow(c), fontSize: 9.5 }}>{tr('Månedens spørsmål', 'This month’s question')}</div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2, whiteSpace: 'nowrap' }}>{fyMonthName(M)} · {fyTitle(M)}</div>
                </div>
              </div>
              <div style={{ position: 'relative', zIndex: 4, fontFamily: 'var(--font-display)', fontSize: 19, lineHeight: 1.36, color: 'var(--ink)', marginTop: 12, textWrap: 'pretty' }}>{M.q}</div>
            </div>
          </div>
        </div>
        {/* skriveflaten — stor, luftig glassflate med svake linjer */}
        <div style={{ flex: 1, minHeight: 0, marginTop: 14, display: 'flex', ...fyRise(.12) }}>
          <div style={{ ...fyMod(c, { flex: 1, display: 'flex', transform: 'none', boxShadow: `0 28px 44px -18px ${fyRgba(c, focus ? .55 : .38)}, 0 12px 22px -12px rgba(16,28,60,.3), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)`, transition: `box-shadow .8s ${FY_EASE}` }) }}>
            <div style={{ position: 'relative', flex: 1, display: 'flex', borderRadius: 18, overflow: 'hidden', boxShadow: night ? '0 10px 18px -8px rgba(4,8,20,.7)' : '0 10px 18px -10px rgba(16,28,60,.22)',
              background: night ? 'linear-gradient(180deg, rgba(34,38,64,.96), rgba(24,26,46,.96))' : `linear-gradient(180deg, #FFFFFF 0%, color-mix(in srgb, ${c} 5%, #FBFAFD) 100%)` }}>
              <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 18, pointerEvents: 'none', zIndex: 1, boxShadow: `inset 0 10px 16px -12px rgba(255,255,255,${night ? .14 : 1}), inset 0 -12px 20px -14px ${fyRgba(c, .3)}` }} />
              <textarea value={txt} onChange={(e) => setTxt(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} placeholder={tr('Skriv det som kommer, uten å lete …', 'Write what comes, without searching …')}
                style={{ position: 'relative', zIndex: 2, flex: 1, width: '100%', border: 'none', outline: 'none', resize: 'none', padding: '16px 18px', boxSizing: 'border-box',
                  fontFamily: 'var(--font-display)', fontSize: 17.5, lineHeight: LH + 'px', color: 'var(--ink)', caretColor: c,
                  backgroundColor: 'transparent' }} />
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 12, fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', whiteSpace: 'nowrap', ...fyRise(.18) }}>
          <Icon name="shield-check" size={13} color="var(--ink-3)" />{tr('Veiviseren leser aldri det du skriver.', 'The guide never reads what you write.')}</div>
        <button onClick={finish} className="vibe-press" style={{ marginTop: 12, height: 52, flex: '0 0 auto', border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)', background: 'var(--grad-brand)', color: '#fff', whiteSpace: 'nowrap',
          fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          boxShadow: `0 18px 34px -14px ${fyRgba(c, .75)}, 0 6px 14px -8px rgba(110,100,190,.5), inset 0 1px 0 rgba(255,255,255,.45)`, ...fyRise(.22) }}>
          {txt.trim() ? tr('Lagre for meg selv', 'Keep it for myself') : tr('Ferdig for nå', 'Done for now')}</button>
      </div>
    </div>
  );
}

/* ---------- ÅRSHJUL-SKJERMEN — hjulet og måneden i én flate, med signaturovergangen imellom ---------- */
function FySeasonScreen({ fy, nav, onBack, onJoin, onLibrary }) {
  const go = nav || (() => {});
  const reduce = FY_REDUCE();
  const active = fy.month;
  const [view, setView] = React.useState('wheel');
  const [sel, setSel] = React.useState(active);
  const [month, setMonth] = React.useState(active);
  const [phase, setPhase] = React.useState('idle');
  const [flood, setFlood] = React.useState(null);
  const [lens, setLens] = React.useState(fy.lens);
  React.useEffect(() => setLens(fy.lens), [fy.lens]);
  React.useEffect(() => { setSel(active); setMonth(active); }, [active]);
  const [orbLine, setOrbLine] = React.useState(false);
  const [writer, setWriter] = React.useState(false);
  const [written, setWritten] = React.useState({});
  const [dir, setDir] = React.useState(0);
  const rootRef = React.useRef(null);
  const timers = React.useRef([]);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);
  React.useEffect(() => { if (!orbLine) return; const t = setTimeout(() => setOrbLine(false), 7000); return () => clearTimeout(t); }, [orbLine]);
  const local = (pt) => { const el = rootRef.current, b = el.getBoundingClientRect(), k = b.width / (el.offsetWidth || b.width) || 1; return { x: (pt.x - b.left) / k, y: (pt.y - b.top) / k }; };
  const openMonth = (i, pt) => { if (phase !== 'idle' || view !== 'wheel') return; setMonth(i); setSel(i); setDir(0); setOrbLine(false);
    if (reduce) { setPhase('in'); later(() => { setView('month'); setPhase('idle'); }, 150); return; }
    setFlood({ ...(pt ? local(pt) : { x: 190, y: 330 }), c: FY_MONTHS[i].c, fading: false }); setPhase('in');
    later(() => { setView('month'); setPhase('idle'); setFlood(f => f && { ...f, fading: true }); }, 900); later(() => setFlood(null), 1700); };
  const closeMonth = () => { if (phase !== 'idle' || view !== 'month') return; setPhase('out');
    if (reduce) { later(() => { setView('wheel'); setPhase('idle'); }, 150); return; }
    setFlood({ x: 190, y: 90, c: FY_MONTHS[month].c, fading: false });
    later(() => { setView('wheel'); setPhase('idle'); setFlood(f => f && { ...f, fading: true }); }, 700); later(() => setFlood(null), 1500); };
  const changeMonth = (d) => { if (phase !== 'idle') return; const n = (month + d + 12) % 12; setDir(d); setMonth(n); setSel(n); try { navigator.vibrate && navigator.vibrate(6); } catch (e) {}
    const sc = rootRef.current && rootRef.current.querySelector('[data-fy-scroll]'); if (sc) sc.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); };
  const sw = React.useRef(null);
  const swDown = (e) => { sw.current = { x: e.clientX, y: e.clientY }; };
  const swUp = (e) => { const s = sw.current; sw.current = null; if (!s) return; const dx = e.clientX - s.x, dy = e.clientY - s.y; if (Math.abs(dx) > 64 && Math.abs(dy) < 40) changeMonth(dx < 0 ? 1 : -1); };
  const M = FY_MONTHS[view === 'month' ? month : sel], c = M.c;
  const monthTint = view === 'month';
  return (
    <div ref={rootRef} style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'linear-gradient(180deg, color-mix(in srgb, var(--cream) 62%, transparent) 0%, var(--cream) 46%)' }}>
      {/* månedens farge tinter skjermen mykt oppå stemningsmotorens scene */}
      <span aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundColor: fyRgba(c, monthTint ? .5 : .3), transition: `background-color 1.2s ${FY_EASE}, opacity 1.2s ${FY_EASE}`,
        WebkitMaskImage: monthTint ? 'linear-gradient(180deg, #000 0%, rgba(0,0,0,.35) 36%, transparent 64%)' : 'radial-gradient(90% 40% at 50% -4%, #000, transparent 72%)', maskImage: monthTint ? 'linear-gradient(180deg, #000 0%, rgba(0,0,0,.35) 36%, transparent 64%)' : 'radial-gradient(90% 40% at 50% -4%, #000, transparent 72%)' }} />
      {view === 'wheel' && <FyWheelView fy={fy} sel={sel} setSel={setSel} lens={lens} setLens={setLens} onPick={openMonth} onBack={onBack} phase={phase} orbLine={orbLine} setOrbLine={setOrbLine} />}
      {view === 'month' && <FyMonthView fy={fy} month={month} lens={lens} setLens={setLens} onClose={closeMonth} onChange={changeMonth} phase={phase} dir={dir} go={go} onJoin={onJoin} onLibrary={onLibrary}
        written={!!written[month]} onWrite={() => setWriter(true)} swDown={swDown} swUp={swUp} />}
      {flood && <FyFlood {...flood} />}
      {writer && <FyWriter M={M} initial={written[month] || ''} onClose={() => setWriter(false)} onDone={(t) => { setWritten(w => ({ ...w, [month]: t && t.trim() ? t : w[month] })); setWriter(false); }} />}
    </div>
  );
}

Object.assign(window, { FyWriter, FyWheel3D, FyHomeCard, FySeasonScreen, FyWheelView, FyMonthView });
