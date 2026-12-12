/* ============================================================
   VIBE Final — «Gi VIBE i gave» (2/2): mottakerflyten og verten som holder alle gaveflatene.
   Gaveside (nettside) → gaveskjerm i appen (lander · ett pust · åpner seg) → konto → velkomst → hjem.
   ============================================================ */
function fgiRecvError() {
  const t = fgiTw();
  if (t.recv === 'gaven er brukt eller utløpt') return tr('Denne gaven er allerede tatt imot.', 'This gift has already been received.');
  if (t.recv === 'er allerede medlem') return tr('Du er allerede medlem. Gaven kan gis til en annen.', 'You are already a member. The gift can be given to someone else.');
  if (t.period !== 'ikke startet') return tr('Du har fått VIBE i gave før. En gave kan tas imot én gang.', 'You have received VIBE as a gift before. A gift can be received once.');
  return null;
}

/* «Har du fått en gave?» — feltet «Skriv inn koden» */
function FgiCode({ onClose, onSubmit }) {
  const [leaving, setLeaving] = React.useState(false);
  const [code, setCode] = React.useState('');
  const close = (then) => { if (leaving) return; setLeaving(true); setTimeout(then || onClose, 320); };
  const ok = code.trim().length >= 4;
  return (
    <FiSheetShell solid leaving={leaving} onScrim={() => close()}>
      <div style={{ position: 'relative', padding: '16px 20px 24px', textAlign: 'center' }}>
        <span style={{ display: 'inline-grid', placeItems: 'center', ...fgiRise(.04) }}><FgiGift size={76} breathe /></span>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', color: 'var(--ink)', marginTop: 4, ...fgiRise(.08) }}>{tr('Har du fått en gave?', 'Have you received a gift?')}</div>
        <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} onKeyDown={(e) => { if (e.key === 'Enter' && ok) close(onSubmit); }} placeholder={tr('Skriv inn koden', 'Enter the code')} aria-label={tr('Skriv inn koden', 'Enter the code')} autoCapitalize="characters" spellCheck={false}
          style={{ width: '100%', boxSizing: 'border-box', height: 54, marginTop: 16, padding: '0 18px', borderRadius: 27, border: 'none', outline: 'none', textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, letterSpacing: '.08em', color: 'var(--ink)',
            background: 'var(--fli-tile, rgba(255,255,255,.7))', boxShadow: 'inset 0 2px 5px rgba(60,50,120,.16), inset 0 0 0 1px var(--fli-rim, rgba(255,255,255,.6))', ...fgiRise(.12) }} />
        <button onClick={() => ok && close(onSubmit)} disabled={!ok} className="vibe-press fgi-btn" style={{ ...fgiCta, marginTop: 14, opacity: ok ? 1 : .5, transition: `opacity .4s ${FGI_E}`, ...fgiRise(.16) }}>{tr('Fortsett', 'Continue')}</button>
      </div>
    </FiSheetShell>
  );
}

/* konfetti i dybde: få, myke biter i nordlysfargene som spretter ut av gaven og kommer mot deg */
if (typeof document !== 'undefined' && !document.getElementById('fgi-css3')) {
  const st = document.createElement('style'); st.id = 'fgi-css3';
  st.textContent = `@keyframes fgiConf{0%{opacity:0;transform:translate3d(0,0,0) rotate(0deg) rotateX(0deg) scale(.22);animation-timing-function:cubic-bezier(.12,.75,.3,1)}
8%{opacity:1}
40%{transform:translate3d(var(--x1),var(--y1),0) rotate(calc(var(--rz) * .4)) rotateX(calc(var(--rx) * .4)) scale(var(--s1));animation-timing-function:cubic-bezier(.45,0,.55,1)}
76%{opacity:.92}
100%{opacity:0;transform:translate3d(var(--x2),var(--y2),0) rotate(var(--rz)) rotateX(var(--rx)) scale(var(--s2))}}
@keyframes fgiPopFlash{0%{transform:scale(.2);opacity:0}25%{opacity:.9}100%{transform:scale(4.2);opacity:0}}
@keyframes fgiSquash{0%{transform:none}32%{transform:scale(1.045,.935)}62%{transform:translateY(-5px) scale(.985,1.04)}100%{transform:none}}
@keyframes fgiPillGlow{0%{opacity:0;transform:scale(.6)}30%{opacity:1;transform:scale(1.08)}100%{opacity:0;transform:scale(1.25)}}
.stage{--fgi-num:linear-gradient(120deg,#5E5BB4 0%,#8E6FD0 52%,#B26BA6 100%)}.stage[data-vibe-mode="night"]{--fgi-num:linear-gradient(120deg,#B6D4F4 0%,#C0B0F5 50%,#E6B7E0 100%)}`;
  document.head.appendChild(st);
}
function FgiConfetti() {
  const P = React.useMemo(() => {
    let sd = 11; const rnd = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
    const C = ['#96E8D2', '#B6D4F4', '#C0B0F5', '#E6B7E0', '#F6B17A', '#FFFFFF'];
    return Array.from({ length: 28 }, (_, i) => {
      const a = (-90 + (rnd() * 2 - 1) * 66) * Math.PI / 180, r = 80 + rnd() * 120, near = rnd() < .32;
      const x1 = Math.cos(a) * r, y1 = Math.sin(a) * r * .95, x2 = x1 * (1.45 + rnd() * .5), y2 = y1 + 190 + rnd() * 210;
      const kind = i % 6 === 0 ? 'dot' : i % 9 === 4 ? 'glint' : 'paper';
      return { kind, c: C[i % C.length], w: kind === 'paper' ? 6 + rnd() * 3.5 : kind === 'glint' ? 5 : 7, h: kind === 'paper' ? 10 + rnd() * 6 : kind === 'glint' ? 5 : 7,
        x1, y1, x2, y2, s1: .75 + rnd() * .3, s2: near ? 2.1 + rnd() * .8 : 1.15 + rnd() * .55, rz: (rnd() * 2 - 1) * 520, rx: 300 + rnd() * 660, d: rnd() * .22 + (i >= 20 ? .32 : 0), dur: 2.7 + rnd() * 1.2 };
    });
  }, []);
  if (FGI_RM) return null;
  return (
    <span aria-hidden data-fi-keep="" style={{ position: 'absolute', left: '50%', top: '40%', width: 0, height: 0, pointerEvents: 'none', zIndex: 2 }}>
      <span data-fi-keep="" style={{ position: 'absolute', left: -40, top: -40, width: 80, height: 80, borderRadius: '50%', background: 'radial-gradient(closest-side, #ffffff, #F6EEFDb3 45%, #E6B7E000)', animation: `fgiPopFlash 1.3s ${FGI_E} both` }} />
      {P.map((p, i) => <span key={i} data-fi-keep="" style={{ position: 'absolute', left: -p.w / 2, top: -p.h / 2, width: p.w, height: p.h, borderRadius: p.kind === 'paper' ? 2 : '50%', background: p.c,
        boxShadow: p.kind === 'glint' ? '0 0 10px #ffffff, 0 0 4px ' + p.c : p.c === '#FFFFFF' ? '0 0 6px #C0B0F599' : 'none',
        '--x1': p.x1.toFixed(1) + 'px', '--y1': p.y1.toFixed(1) + 'px', '--x2': p.x2.toFixed(1) + 'px', '--y2': p.y2.toFixed(1) + 'px', '--s1': p.s1.toFixed(2), '--s2': p.s2.toFixed(2), '--rz': p.rz.toFixed(0) + 'deg', '--rx': p.rx.toFixed(0) + 'deg',
        animation: `fgiConf ${p.dur.toFixed(2)}s linear ${p.d.toFixed(2)}s both`, willChange: 'transform, opacity' }} />)}
    </span>
  );
}

/* ============================================================
   Å ta imot: gaven lander · ett pust · gaven åpner seg
   ============================================================ */
function FgiRecv({ start, fromLogin, giver, onLogin, onHome, onClose }) {
  const [step, setStep] = React.useState(start || 'web');   /* web · app · welcome */
  const [g, setG] = React.useState(0);                       /* 0 før · 1 lander · 2 ett pust · 3 åpner seg · 4 åpen · 5 kan ikke tas imot */
  const [light, setLight] = React.useState(0);               /* 0 · 1 lyset brer seg · 2 lyset toner ut */
  const [out, setOut] = React.useState(false);
  const [popped, setPopped] = React.useState(false);   /* lokket spretter opp etter at gaven har trukket pusten */
  const [conf, setConf] = React.useState(0);
  const [fly, setFly] = React.useState(null);           /* gaven lander i pillen på Hjem */
  const root = React.useRef(null); const giftRef = React.useRef(null);
  const tm = React.useRef([]); const later = (f, ms) => { tm.current.push(setTimeout(f, ms)); };
  React.useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const err = fgiRecvError();
  React.useEffect(() => { if (FGI.ui) { FGI.ui.light = step === 'web'; fgiEmit(); } }, [step]);
  React.useEffect(() => {
    if (step !== 'app') return;
    const land = FGI_RM ? 600 : 1800, breath = FGI_RM ? 1400 : 7000;
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setG(x => (x === 0 ? 1 : x))));
    later(() => setG(x => (x === 0 ? 1 : x)), 160);
    later(() => setG(2), land);
    later(() => setG(err ? 5 : 3), land + breath);
    if (!err) { later(() => setPopped(true), land + breath + (FGI_RM ? 0 : 430)); later(() => setConf(Date.now()), land + breath + (FGI_RM ? 0 : 560)); }
    if (!err) later(() => setG(4), land + breath + (FGI_RM ? 600 : 2300));
    return () => cancelAnimationFrame(r);
  }, [step]);
  const leave = (then) => { setOut(true); later(() => { then && then(); onClose(); }, FGI_RM ? 400 : 1100); };
  /* gavens lys går over i appen */
  const accept = () => {
    if (g !== 4 || light) return; setLight(1);
    later(() => {
      if (fgiTw().recv === 'ny bruker') { FGI.pending = true; if (!fromLogin) onLogin(); leave(); }
      else { setStep('welcome'); setLight(2); }
    }, FGI_RM ? 500 : 1500);
  };
  const finish = () => {
    if (fly) return;
    fgiAccepted(); if (window.__ftSetTweak) window.__ftSetTweak('gavePeriode', 'aktiv');
    FGI.arrive = 1; onHome(); fgiEmit();
    if (FGI_RM) { setFly({ dx: 0, dy: 0, s: 1, done: true }); later(() => { FGI.arrive = 2; fgiEmit(); }, 300); later(onClose, 800); return; }
    setFly({ dx: 0, dy: 0, s: 1, wait: true });
    let n = 0;
    const aim = () => {
      const host = root.current, g = giftRef.current; const ic = host && (host.closest('.stage') || document).querySelector('[data-fgi-pill-ic]');
      if ((!ic || !g) && n++ < 24) { later(aim, 50); return; }
      if (!ic || !g) { FGI.arrive = 2; fgiEmit(); setFly({ dx: 0, dy: 0, s: 1, done: true }); later(onClose, 900); return; }
      const hr = host.getBoundingClientRect(), gr = g.getBoundingClientRect(), ir = ic.getBoundingClientRect(); const k = (hr.width / (host.offsetWidth || hr.width)) || 1;
      setFly({ dx: (ir.left + ir.width / 2 - gr.left - gr.width / 2) / k, dy: (ir.top + ir.height / 2 - gr.top - gr.height / 2) / k, s: ir.width / gr.width });
      later(() => { FGI.arrive = 2; fgiEmit(); setFly(f => f && { ...f, done: true }); }, 1350);
      later(onClose, 2000);
    };
    later(aim, 120);
  };
  const S = 220;
  const head = { fontFamily: 'var(--font-display)', color: 'var(--ink)', textWrap: 'balance' };
  const sub = { fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)' };
  const show = (on, d = 0) => ({ opacity: on ? 1 : 0, transform: on || FGI_RM ? 'none' : 'translateY(12px)', transition: `opacity 1.1s ${FGI_E} ${d}s, transform 1.2s ${FGI_E} ${d}s`, pointerEvents: on ? 'auto' : 'none' });
  const xBtn = <button onClick={() => { FGI.pending = false; leave(); }} aria-label={tr('Lukk', 'Close')} className="vibe-press fgi-btn" style={{ ...fgiPuck(40), position: 'absolute', top: 54, right: 20, zIndex: 3 }}><FgiX s={15} /></button>;
  return (
    <div ref={root} data-screen-label={step === 'web' ? 'Gaveside' : step === 'welcome' ? 'Gave velkomst' : 'Gaveskjerm mottaker'} style={{ position: 'absolute', inset: 0, zIndex: 38, pointerEvents: fly ? 'none' : 'auto', overflow: 'hidden', borderRadius: 'inherit', opacity: out ? 0 : 1, transition: `opacity ${FGI_RM ? .4 : 1.1}s ${FGI_E}`, animation: `fgiFade .6s ${FGI_E}` }}>
      {/* 1 — gavesiden: VIBEs egen nettside, vist i telefonens nettleser */}
      {step === 'web' && <div data-fi-keep="" style={{ position: 'absolute', inset: 0, background: '#FBFAFE', display: 'flex', flexDirection: 'column' }}>
        <div data-fi-keep="" style={{ ...fgiBack, background: 'radial-gradient(90% 50% at 10% 0%, #E6B7E04d, transparent 70%), radial-gradient(80% 45% at 96% 12%, #96E8D240, transparent 70%), #FBFAFE' }} />
        {xBtn}
        <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '70px 28px 16px' }}>
          <img src={window.VIBE_MARK} alt="VIBE" style={{ width: 44, height: 44, objectFit: 'contain', ...fgiRise(.05) }} />
          <span style={{ display: 'grid', placeItems: 'center', marginTop: 6, ...fgiRise(.12) }}><FgiGift size={170} breathe /></span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', color: '#1E2145', marginTop: 4, textWrap: 'balance', ...fgiRise(.2) }}>{giver}{tr(' har gitt deg 14 dager med VIBE', ' has given you 14 days of VIBE')}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: '#4A4C68', marginTop: 10, ...fgiRise(.26) }}>{tr('Uten betaling. Ingenting fornyes.', 'No payment. Nothing renews.')}</div>
          <button onClick={() => setStep('app')} className="vibe-press fgi-btn" data-fi-keep="" style={{ ...fgiCta, maxWidth: 320, marginTop: 24, ...fgiRise(.32) }}>{tr('Ta imot gaven', 'Receive the gift')}</button>
          <div style={{ marginTop: 20, ...fgiRise(.38) }}>
            <span data-fi-keep="" style={{ display: 'inline-block', padding: '8px 16px', borderRadius: 999, background: '#ffffff', boxShadow: '0 8px 18px -12px #8E6FD099, inset 0 0 0 1px #8E6FD026', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, letterSpacing: '.1em', color: '#1E2145', whiteSpace: 'nowrap' }}>{FGI_CODE}</span>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: '#4A4C68', marginTop: 9 }}>{tr('Lenken gjelder til 16. desember', 'The link is valid until 16 December')}</div>
          </div>
        </div>
        <div data-fi-keep="" style={{ position: 'relative', padding: '8px 14px 28px', background: '#f2f2f7e6', boxShadow: '0 -0.5px 0 #0000001f', fontFamily: '-apple-system, BlinkMacSystemFont, "Helvetica Neue", system-ui, sans-serif' }}>
          <div data-fi-keep="" style={{ height: 40, borderRadius: 12, background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 16, lineHeight: '24px', color: '#000000', boxShadow: '0 1px 3px #00000014' }}>
            <svg viewBox="0 0 24 24" width={22} height={22} fill="#6c6c70" aria-hidden><path d="M7 10V7.500a5 5 0 0 1 10 0V10h.500A1.500 1.500 0 0 1 19 11.500v7a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 5 18.500v-7A1.500 1.500 0 0 1 6.500 10zm2 0h6V7.500a3 3 0 0 0-6 0z" /></svg>vibe.no</div>
        </div>
      </div>}

      {/* 2 — gaveskjermen i appen */}
      {step === 'app' && <div style={{ position: 'absolute', inset: 0 }}>
        <div data-fi-keep="" style={fgiBack} />
        {xBtn}
        <span aria-hidden className="fgi-halo" data-fi-keep="" style={{ position: 'absolute', left: '50%', top: '36%', width: 440, height: 440, margin: '-220px 0 0 -220px', borderRadius: '50%', pointerEvents: 'none',
          background: 'radial-gradient(closest-side, #ffffffd1, #C0B0F552 50%, #C0B0F500)', opacity: g >= 2 && g !== 5 ? 1 : 0, transition: `opacity 2s ${FGI_E}` }} />
        <div style={{ position: 'absolute', left: '50%', top: '36%', width: S, height: S, margin: `${-S / 2}px 0 0 ${-S / 2}px`, opacity: g === 0 ? 0 : g === 5 ? .72 : 1,
          transform: FGI_RM ? 'none' : g === 0 ? 'translate3d(0, -62%, 0) scale(.84)' : 'none', transition: FGI_RM ? `opacity .8s ${FGI_E}` : `transform 1.8s cubic-bezier(.3,1.12,.4,1), opacity 1.2s ${FGI_E}`, willChange: 'transform' }}>
          <span style={{ position: 'absolute', inset: 0, transformOrigin: '50% 88%', animation: g === 3 && !FGI_RM ? `fgiSquash .75s ${FGI_E} both` : 'none' }}>
            <FgiGift size={S} open={popped ? 1 : 0} lidStay breathe={g === 4} once={g === 2} /></span>
          {conf ? <FgiConfetti key={conf} /> : null}</div>
        <div style={{ position: 'absolute', left: 26, right: 26, top: 'calc(36% + 136px)', textAlign: 'center', ...show(g === 4, .1) }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>{tr('En gave fra ', 'A gift from ')}{giver}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 10, marginTop: 4, whiteSpace: 'nowrap', ...show(g === 4, .25) }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', letterSpacing: '-.02em', fontVariantNumeric: 'lining-nums', background: 'var(--fgi-num)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', padding: '0 2px' }}>14</span>
            <span style={{ ...head, fontSize: 30, lineHeight: '38px' }}>{tr('dager med VIBE', 'days of VIBE')}</span>
          </div>
          <div style={{ ...sub, maxWidth: 290, margin: '12px auto 0', lineHeight: 1.45, textWrap: 'pretty', ...show(g === 4, .45) }}>{tr('Alt i VIBE er åpent for deg. Du betaler ingenting, og ingenting fornyes.', 'All of VIBE is open to you. You pay nothing, and nothing renews.')}</div>
        </div>
        <div style={{ position: 'absolute', left: 30, right: 30, top: 'calc(36% + 136px)', textAlign: 'center', ...show(g === 5) }}>
          <div style={{ ...head, fontSize: 20, lineHeight: '28px' }}>{err}</div>
        </div>
        <div style={{ position: 'absolute', left: 22, right: 22, bottom: 46, ...show(g === 4, .35) }}>
          <button onClick={accept} className="vibe-press fgi-btn" style={fgiCta}>{tr('Ta imot gaven', 'Receive the gift')}</button></div>
        <div style={{ position: 'absolute', left: 22, right: 22, bottom: 46, ...show(g === 5, .3) }}>
          <button onClick={() => leave()} className="vibe-press fgi-btn" style={{ ...fgiCta, background: 'color-mix(in srgb, var(--surface) 78%, transparent)', color: 'var(--ink)', boxShadow: '0 14px 26px -16px rgba(16,28,60,.4), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' }}>{tr('Lukk', 'Close')}</button></div>
      </div>}

      {/* 3 — velkomsten */}
      {step === 'welcome' && <div style={{ position: 'absolute', inset: 0 }}>
        <div style={{ position: 'absolute', inset: 0, opacity: fly ? 0 : 1, transition: `opacity ${FGI_RM ? .5 : 1}s ${FGI_E}` }}>
          <div data-fi-keep="" style={fgiBack} />
          <div style={{ position: 'absolute', left: 28, right: 28, top: 'calc(22% + 196px)', textAlign: 'center', ...fgiRise(.5) }}>
            <div style={{ ...head, fontSize: 30, lineHeight: '38px' }}>{tr('Gaven varer til 30. november. Du betaler ingenting, og ingenting fornyes.', 'The gift lasts until 30 November. You pay nothing, and nothing renews.')}</div>
          </div>
          <div style={{ position: 'absolute', left: 22, right: 22, bottom: 46, ...fgiRise(.9) }}><button onClick={finish} className="vibe-press fgi-btn" style={fgiCta}>{tr('Fortsett', 'Continue')}</button></div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: '22%', display: 'grid', placeItems: 'center', ...fgiRise(.2) }}>
          <span ref={giftRef} style={{ display: 'block', width: 170, height: 170, transformOrigin: '50% 50%', willChange: 'transform',
            transform: fly && !fly.wait ? `translate3d(${fly.dx.toFixed(1)}px, ${fly.dy.toFixed(1)}px, 0) scale(${fly.s.toFixed(3)})` : 'none',
            opacity: fly && fly.done ? 0 : 1, transition: `transform 1.4s cubic-bezier(.45,0,.2,1), opacity .5s ${FGI_E}` }}><FgiGift size={170} open={1} breathe={!fly} /></span></div>
      </div>}

      {/* gavens lys */}
      <div aria-hidden data-fi-keep="" style={{ position: 'absolute', left: '50%', top: '36%', width: 60, height: 60, margin: '-30px 0 0 -30px', borderRadius: '50%', pointerEvents: 'none', zIndex: 5,
        background: 'radial-gradient(closest-side, #ffffff 0%, #ffffff 46%, #F1E6FBf2 70%, #E6B7E000 100%)',
        opacity: light === 1 ? 1 : 0, transform: FGI_RM ? 'scale(40)' : light >= 1 ? 'scale(40)' : 'scale(.4)', transition: FGI_RM ? `opacity .5s ${FGI_E}` : light === 1 ? `transform 1.5s cubic-bezier(.5,0,.3,1), opacity .5s ${FGI_E}` : `opacity 1.4s ${FGI_E}` }} />
    </div>
  );
}

/* ---------- verten: alle gaveflatene ligger over appen, på telefonflaten ---------- */
function FgiHost({ name, getApp, nav, onLogin, onHome }) {
  useFgi(); const ui = FGI.ui; const giver = name || 'Malin'; FGI.giver = giver;
  /* ny bruker: etter innlogging og vilkår fortsetter flyten med velkomsten */
  React.useEffect(() => { window.__fgiAfterLogin = (p) => { if (!FGI.pending) return; FGI.pending = false; if (p) fgiUi({ kind: 'recv', step: 'welcome' }); }; return () => { window.__fgiAfterLogin = null; }; }, []);
  return (
    <React.Fragment>
      <span data-fgi-host="" aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', visibility: 'hidden' }} />
      {ui && ui.kind === 'give' && <FgiGive key={ui.k} from={ui.from} name={giver} getApp={getApp}
        onSent={() => fgiToast(tr('Gaven er sendt. Under Mine gaver ser du når den tas imot.', 'Your gift is sent. Under My gifts you can see when it is received.'), 'gifts')} onDone={() => fgiUi(null)} />}
      {ui && ui.kind === 'share' && <FgiShare key={ui.k} onDone={() => fgiUi(null)} />}
      {ui && ui.kind === 'code' && <div key={ui.k} style={{ position: 'absolute', inset: 0, zIndex: 39 }}><FgiCode onClose={() => fgiUi(null)} onSubmit={() => fgiOpenRecv('app', ui.fromLogin)} /></div>}
      {ui && ui.kind === 'recv' && <FgiRecv key={ui.k} start={ui.step} fromLogin={ui.fromLogin} giver={giver} onLogin={onLogin} onHome={onHome} onClose={() => fgiUi(null)} />}
      {FGI.toast && <FgiToast key={FGI.toast.k} t={FGI.toast} nav={nav} />}
    </React.Fragment>
  );
}

/* ---------- pillen på Hjem i gaveperioden: gaven lander her, og pillen åpner seg rundt den ---------- */
function FgiHomePill({ top, mode, nav, show = true }) {
  useFgi(); const arrive = FGI.arrive || 0; const night = mode === 'night';
  React.useEffect(() => { if (arrive !== 2) return; const t = setTimeout(() => { FGI.arrive = 0; }, 3200); return () => clearTimeout(t); }, [arrive]);
  if (fgiTw().period !== 'aktiv') return null;
  const on = arrive !== 1 && show; const ink = night ? '#FFFFFF' : '#1B2652'; const giver = FGI.giver || 'Malin';
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top, height: 44, zIndex: 2, display: 'grid', placeItems: 'center', pointerEvents: 'none' }}>
      <button onClick={() => nav && nav('subscription')} className="vibe-press fgi-btn" aria-label={tr('Gave fra ', 'Gift from ') + giver + tr(', til 30. november', ', until 30 November')}
        style={{ height: 44, padding: '0 8px', border: 'none', background: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', pointerEvents: on ? 'auto' : 'none' }}>
        <span data-fi-keep="" style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', height: 30, padding: '0 8px 0 5px', borderRadius: 15, whiteSpace: 'nowrap' }}>
          {arrive === 2 && !FGI_RM && <span aria-hidden data-fi-keep="" style={{ position: 'absolute', inset: '-12px -16px', borderRadius: 30, pointerEvents: 'none', background: 'radial-gradient(closest-side, #ffffffd9, #E6B7E073 55%, #E6B7E000)', animation: `fgiPillGlow 2.6s ${FGI_E} both` }} />}
          <span aria-hidden data-fi-keep="" style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', opacity: on ? 1 : 0, transition: `opacity .8s ${FGI_E}`,
            background: night ? 'linear-gradient(180deg, #30326ab8, #1e2048c7)' : 'linear-gradient(180deg, #ffffffd1, #ffffff99)',
            boxShadow: night ? 'inset 0 1px 0 #ffffff2e, 0 10px 20px -14px #000000b3' : 'inset 0 1.5px 0 #ffffffe6, 0 12px 22px -16px #142850a6' }} />
          <span data-fgi-pill-ic="" style={{ position: 'relative', width: 20, height: 20, flex: '0 0 auto', display: 'grid', placeItems: 'center', opacity: on ? 1 : 0, transition: `opacity .45s ${FGI_E}` }}><FgiGift size={20} /></span>
          <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 5, overflow: 'hidden', maxWidth: on ? 290 : 0, opacity: on ? 1 : 0,
            transition: FGI_RM ? `opacity .5s ${FGI_E}` : `max-width 1.1s ${FGI_E} .15s, opacity .8s ${FGI_E} .35s` }}>
            <span style={{ paddingLeft: 7, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: ink }}><strong style={{ fontWeight: 500 }}>{tr('Gave fra ', 'Gift from ')}{giver}</strong>{tr(' · til 30. november', ' · until 30 November')}</span>
            <Icon name="chevron-right" size={13} color={ink} style={{ opacity: .8, flex: '0 0 auto' }} />
          </span>
        </span>
      </button>
    </div>
  );
}

Object.assign(window, { FgiRecv, FgiCode, FgiHost, FgiHomePill });
