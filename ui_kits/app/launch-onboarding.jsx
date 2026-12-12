/* VIBE Launch — ONBOARDING «Finn din VIBE»: tilstandsmaskinen og skjermene.
   Beats: breath → hold → phrase → morph → login (→ email) → member → welcome → hjem · guest → hjem */
/* guestFirst (Final): etter overgangen rett inn som gjest — ingen innlogging eller medlemskap før porten trengs. sky: valgfri egen himmel. */
function LaunchOnboarding({ mode = 'day', weather = 'Klar', ring = false, guestFirst = false, phrase = true, butterfly = true, sky, onDone }) {
  const reduce = LO_REDUCE();
  const dark = mode === 'night';
  const [beat, setBeat] = React.useState(butterfly ? 'breath' : (guestFirst ? 'guest' : 'login'));   // butterfly=false (Final): ingen sommerfugl, orben står klar
  const [flap, setFlap] = React.useState(butterfly ? 0 : 1);
  const [glow, setGlow] = React.useState(.4);
  const [morph, setMorph] = React.useState(butterfly ? 0 : 1);
  const [micro, setMicro] = React.useState(null);        // 'inn' | 'ut'
  const [touch, setTouch] = React.useState(false);
  const [plan, setPlan] = React.useState('month');
  const [gone, setGone] = React.useState(false);          // knapper/kort oppløses
  const [particles, setParticles] = React.useState(null);
  const [email, setEmail] = React.useState({ v: '' });
  const name = 'Malin';
  const rootRef = React.useRef(null), phraseRef = React.useRef(null);
  const raf = React.useRef(null);
  const haptic = (ms) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
  const stageW = () => (rootRef.current ? rootRef.current.clientWidth : 390);
  const stageH = () => (rootRef.current ? rootRef.current.clientHeight : 844);

  /* BEAT 1 — én pustesyklus: 3 s inn (ease-out mot toppen), 4 s ut (lang hale) */
  React.useEffect(() => {
    if (beat !== 'breath') return;
    // SOUND: varm tone som svulmer på innpust, slipper på utpust
    const start = performance.now(); let topDone = false;
    const step = (now) => {
      const e = now - start;
      if (e < LO_IN) { const p = e / LO_IN; const f = reduce ? (p < .5 ? 0 : 1) : loEaseOut(p); setFlap(f); setGlow(.4 + .6 * f); setMicro(e < 1400 ? 'inn' : null); }
      else if (e < LO_IN + LO_OUT) { if (!topDone) { topDone = true; haptic(10); } const p = (e - LO_IN) / LO_OUT; const f = reduce ? (p < .5 ? 1 : 0) : 1 - loEaseInOutLong(p); setFlap(f); setGlow(.35 + .65 * f + .25 * Math.sin(p * Math.PI)); setMicro(e - LO_IN < 1600 ? 'ut' : null); }
      else { haptic(8); setFlap(0); setGlow(.4); setMicro(null); setBeat('hold'); return; }
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [beat]);
  /* HOLD → PHRASE: skjermen stilner et halvt sekund, så lander setningen; sommerfuglen puster svakt videre */
  React.useEffect(() => {
    if (beat === 'hold') { const t = setTimeout(() => (phrase ? setBeat('phrase') : startMorph()), LO_HOLD); return () => clearTimeout(t); }
    if (beat === 'phrase') {
      const start = performance.now();
      const step = (now) => { const e = now - start; const f = .28 + .18 * (1 - Math.cos(e / 10000 * Math.PI * 2)) / 2; setFlap(reduce ? .35 : f); setGlow(.45 + .2 * f); raf.current = requestAnimationFrame(step); };
      raf.current = requestAnimationFrame(step);
      const t = setTimeout(() => { cancelAnimationFrame(raf.current); startMorph(); }, LO_PHRASE);
      return () => { clearTimeout(t); cancelAnimationFrame(raf.current); };
    }
  }, [beat]);
  /* BEAT 3 — overgangen: ett objekt, én bevegelse, 3 s */
  const startMorph = () => {
    const root = rootRef.current, ph = phraseRef.current;
    if (root && ph) { const rb = root.getBoundingClientRect(), r = ph.getBoundingClientRect(); setParticles({ from: { x: r.left - rb.left + r.width / 2, y: r.top - rb.top + r.height / 2, w: r.width }, to: { x: rb.width / 2, y: LO_ORB_Y } }); }
    setBeat('morph');
  };
  React.useEffect(() => {
    if (beat !== 'morph') return;
    const start = performance.now(), f0 = flapRef.current;
    const step = (now) => {
      const p = Math.min(1, (now - start) / LO_MORPH); const m = reduce ? p : loEaseInOut(p);
      setMorph(m); setFlap(Math.max(f0, m)); setGlow(.6 + .3 * Math.sin(p * Math.PI));
      if (p < 1) raf.current = requestAnimationFrame(step); else { setParticles(null); if (guestFirst) finish(null); else setBeat('login'); }
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [beat]);
  const flapRef = React.useRef(0); flapRef.current = flap;
  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);
  React.useEffect(() => { if (butterfly || !guestFirst) return; const t = setTimeout(() => onDone && onDone(null), 2100); return () => clearTimeout(t); }, []);

  const dissolveTo = (next) => { setGone(true); setTimeout(() => { setGone(false); setBeat(next); }, reduce ? 200 : 900); };
  const finish = (profile) => { setBeat(profile ? 'welcome' : 'guest'); haptic(6); setTimeout(() => onDone && onDone(profile), profile ? 1900 : 2100); };

  const practical = ['login', 'email', 'member', 'welcome', 'guest'].includes(beat);
  const settled = practical;                                   // orben står øverst
  const ink = dark || !practical ? '#F4F2FA' : '#1A2540';
  const sub = dark || !practical ? 'rgba(244,242,250,.72)' : 'rgba(26,37,64,.66)';
  const glassBtn = (primary) => ({ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 11, width: '100%', height: 54, cursor: 'pointer', borderRadius: 18,
    border: primary ? '1px solid rgba(255,255,255,.35)' : `1px solid ${dark ? 'rgba(255,255,255,.22)' : 'rgba(255,255,255,.85)'}`,
    background: primary ? 'linear-gradient(135deg, #FF7A3D, #FF5B24)' : (dark ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.62)'),
    backdropFilter: 'blur(16px) saturate(1.3)', WebkitBackdropFilter: 'blur(16px) saturate(1.3)', color: primary ? '#fff' : ink,
    fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15, boxShadow: primary ? '0 18px 36px -16px rgba(255,91,36,.7), inset 0 1px 0 rgba(255,255,255,.35)' : '0 14px 30px -20px rgba(20,28,48,.35), inset 0 1px 0 rgba(255,255,255,.6)' });
  const land = (i, dur = 1) => ({ animation: reduce ? `loFade .5s ease ${i * .08}s both` : `loLand ${dur}s ${LO_ARRIVE} ${.15 + i * .11}s both` });
  const rise = (i) => ({ animation: reduce ? `loFade .6s ease ${i * .08}s both` : `loRise 1.2s ${LO_EASE} ${.1 + i * .12}s both` });
  const dissolve = gone ? { animation: `loDissolve .9s ${LO_EASE} both`, pointerEvents: 'none' } : {};
  const orbLine = (txt, key) => (
    <div key={key} style={{ position: 'absolute', left: 30, right: 30, top: LO_ORB_Y + 52, textAlign: 'center', fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1.2, color: ink, textShadow: dark ? '0 2px 16px rgba(0,0,0,.35)' : '0 1px 10px rgba(255,255,255,.5)', ...land(0, 1.1) }}>{txt}</div>);

  return (
    <div ref={rootRef} onPointerDown={() => setTouch(true)} onPointerUp={() => setTouch(false)} onPointerCancel={() => setTouch(false)}
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#07060F', touchAction: 'manipulation' }}>
      {/* mørket: dyp natt-tone med et svakt aurora-slør langt bak */}
      <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'radial-gradient(70% 50% at 50% 42%, #14112B 0%, #0A0917 60%, #07060F 100%)' }}>
        <div className="lo-rm" style={{ position: 'absolute', left: '-20%', right: '-20%', top: '10%', height: '55%', background: 'radial-gradient(40% 50% at 30% 50%, rgba(150,232,210,.09), transparent 70%), radial-gradient(40% 50% at 70% 45%, rgba(192,176,245,.11), transparent 70%)', filter: 'blur(30px)', animation: 'loGlow 12s ease-in-out infinite' }} />
      </div>
      {/* dagens stemning siver inn under overgangen — lys som kommer i fokus */}
      <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: beat === 'morph' || practical ? 1 : 0, filter: beat === 'morph' || practical ? 'blur(0px)' : 'blur(14px)', transition: `opacity ${LO_MORPH}ms ${LO_EASE}, filter ${LO_MORPH}ms ${LO_EASE}` }}>
        {sky || <React.Fragment>{typeof LhSky !== 'undefined' && <LhSky mode={mode} fadeTop={200} soft weather={weather} />}{typeof AmbientSky !== 'undefined' && <AmbientSky mode={mode} />}</React.Fragment>}
      </div>

      {/* pusteringen — CEOs «to lunger» (fallback; vingene er primær) */}
      {ring && !practical && <span aria-hidden style={{ position: 'absolute', left: '50%', top: '44%', width: 300, height: 300, marginLeft: -150, marginTop: -150, borderRadius: '50%',
        border: '1.5px solid rgba(192,176,245,.45)', boxShadow: '0 0 40px rgba(192,176,245,.18), inset 0 0 40px rgba(150,232,210,.12)',
        transform: `scale(${.86 + .2 * flap})`, opacity: .45 + .45 * flap, transition: 'none' }} />}

      {/* ORBEN — ett objekt fra sommerfugl til hjem */}
      {settled && <span aria-hidden style={{ position: 'absolute', left: '50%', top: LO_ORB_Y, width: 54, height: 54, marginLeft: -27, marginTop: -27, ...(window.glDome ? window.glDome('#8E88DE', 54) : { borderRadius: '50%' }), backdropFilter: 'blur(14px) saturate(1.35)', WebkitBackdropFilter: 'blur(14px) saturate(1.35)', animation: `loFade .9s ${LO_EASE} both` }} />}
      <div style={{ position: 'absolute', left: '50%', top: settled || beat === 'morph' ? LO_ORB_Y : '44%', width: 260, height: 260,
        transform: `translate(-50%,-50%) scale(${settled || beat === 'morph' ? 34 / 260 : (touch && beat === 'breath' ? 1.04 : 1)})`,
        transition: beat === 'morph' ? `top ${LO_MORPH}ms ${LO_EASE}, transform ${LO_MORPH}ms ${LO_EASE}` : 'transform .9s ' + LO_EASE, willChange: 'transform, top', zIndex: 3 }}>
        <div className="nh-orbbreathe" style={{ width: 260, height: 260 }}>
          <LoMark flap={flap} morph={morph} glow={touch && beat === 'breath' ? glow + .3 : glow} size={260} night={dark || !practical} />
        </div>
      </div>
      {/* fingerens lys — gløden samler seg der du hviler fingeren */}
      {touch && beat === 'breath' && <span aria-hidden style={{ position: 'absolute', left: '50%', top: '44%', width: 220, height: 220, marginLeft: -110, marginTop: -110, borderRadius: '50%', background: 'radial-gradient(circle, rgba(192,176,245,.28), transparent 65%)', filter: 'blur(14px)', animation: `loFade .8s ${LO_EASE} both`, pointerEvents: 'none' }} />}

      {/* mikrotekst: pust inn / pust ut */}
      {micro && <div key={micro} style={{ position: 'absolute', left: 0, right: 0, top: 'calc(44% + 150px)', textAlign: 'center', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 17, color: 'rgba(244,242,250,.8)', animation: `loMicro ${micro === 'inn' ? 2.6 : 3.2}s ${LO_EASE} both`, pointerEvents: 'none' }}>
        {micro === 'inn' ? tr('pust inn', 'breathe in') : tr('pust ut', 'breathe out')}</div>}

      {/* BEAT 2 — «Finn din VIBE» */}
      {phrase && (beat === 'phrase' || beat === 'morph') && (
        <div ref={phraseRef} style={{ position: 'absolute', left: 30, right: 30, top: 'calc(44% + 140px)', textAlign: 'center', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 34, letterSpacing: '-.01em', color: '#F4F2FA', textShadow: '0 4px 30px rgba(192,176,245,.35)',
          animation: beat === 'morph' ? `loDissolve 1.1s ${LO_EASE} both` : `loLand 1.3s ${LO_ARRIVE} both`, pointerEvents: 'none' }}>
          {tr('Finn din VIBE', 'Find your VIBE')}</div>)}
      {particles && !reduce && <LoParticles from={particles.from} to={particles.to} />}

      {/* BEAT 4 — Kom i gang */}
      {beat === 'login' && (
        <div style={{ position: 'absolute', inset: 0, ...dissolve }}>
          {orbLine(tr('Velkommen til VIBE.', 'Welcome to VIBE.'), 'l1')}
          <div style={{ position: 'absolute', left: 0, right: 0, top: LO_ORB_Y + 100, display: 'flex', justifyContent: 'center', gap: 8, ...land(1) }}>
            {LO_MODES.map(([n, e, c], i) => <span key={n} style={{ '--pc': c + '33', display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 13px 6px 8px', borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: ink,
              background: dark ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.62)', border: `1px solid ${dark ? 'rgba(255,255,255,.2)' : 'rgba(255,255,255,.9)'}`, backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
              animation: reduce ? 'none' : `loPill 6s ${LO_EASE} ${1.2 + i * 2}s infinite` }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: c, boxShadow: `0 0 8px ${c}` }} />{tr(n, e)}</span>)}
          </div>
          <div style={{ position: 'absolute', left: 28, right: 28, bottom: 92, display: 'grid', gap: 10 }}>
            <button onClick={() => dissolveTo('member')} className="vibe-press" style={{ ...glassBtn(true), ...rise(0) }}><LoLogo kind="vipps" />{tr('Fortsett med Vipps', 'Continue with Vipps')}</button>
            <button onClick={() => dissolveTo('member')} className="vibe-press" style={{ ...glassBtn(false), ...rise(1) }}><span style={{ display: 'grid', placeItems: 'center', width: 22, height: 22, borderRadius: '50%', background: '#111' }}><LoLogo kind="apple" /></span>{tr('Fortsett med Apple', 'Continue with Apple')}</button>
            <button onClick={() => dissolveTo('member')} className="vibe-press" style={{ ...glassBtn(false), ...rise(2) }}><LoLogo kind="google" />{tr('Fortsett med Google', 'Continue with Google')}</button>
            <button onClick={() => dissolveTo('email')} style={{ marginTop: 6, border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontSize: 13.5, fontWeight: 600, color: sub, ...rise(3) }}>{tr('E-post eller telefon', 'Email or phone')}</button>
          </div>
          <button onClick={() => { setGone(true); setTimeout(() => finish(null), reduce ? 150 : 900); }} style={{ position: 'absolute', left: 0, right: 0, bottom: 44, border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontSize: 12.5, color: sub, ...rise(4) }}>{tr('Utforsk uten konto', 'Explore without an account')}</button>
        </div>)}

      {/* E-post / telefon — det eneste tastaturet i onboardingen */}
      {beat === 'email' && (
        <div style={{ position: 'absolute', inset: 0, ...dissolve }}>
          {orbLine(tr('Bare det vi trenger.', 'Only what we need.'), 'l2')}
          <div style={{ position: 'absolute', left: 28, right: 28, top: LO_ORB_Y + 120, display: 'grid', gap: 10 }}>
            <input value={email.v} onChange={(e) => setEmail({ v: e.target.value })} placeholder={tr('E-post eller telefonnummer', 'Email or phone number')} autoFocus
              style={{ height: 54, borderRadius: 18, padding: '0 18px', outline: 'none', fontFamily: 'var(--font-ui)', fontSize: 15, color: ink, ...rise(0),
                background: dark ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.7)', border: `1px solid ${dark ? 'rgba(255,255,255,.22)' : 'rgba(255,255,255,.9)'}`, backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)' }} />
            <button onClick={() => dissolveTo('member')} className="vibe-press" style={{ ...glassBtn(false), background: 'var(--grad-brand)', color: '#fff', border: 'none', boxShadow: '0 16px 34px -14px rgba(142,111,208,.7)', ...rise(1) }}>{tr('Fortsett', 'Continue')}</button>
            <button onClick={() => dissolveTo('login')} style={{ border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontSize: 13, color: sub, ...rise(2) }}>{tr('Tilbake', 'Back')}</button>
          </div>
        </div>)}

      {/* BEAT 5 — Medlemskap: ett kort, ett valg */}
      {beat === 'member' && (
        <div style={{ position: 'absolute', inset: 0, ...dissolve }}>
          {orbLine(tr('Alt du trenger, på ett sted.', 'Everything you need, in one place.'), 'l3')}
          <div style={{ position: 'absolute', left: 24, right: 24, top: LO_ORB_Y + 120, padding: 1.5, borderRadius: 28, background: 'linear-gradient(135deg, #96E8D2, #B6D4F4, #C0B0F5, #E6B7E0)', boxShadow: '0 30px 60px -30px rgba(142,111,208,.7)', ...rise(0) }}>
            <div style={{ borderRadius: 27, padding: '22px 20px 20px', background: dark ? 'rgba(18,16,36,.82)' : 'rgba(255,255,255,.78)', backdropFilter: 'blur(22px) saturate(1.3)', WebkitBackdropFilter: 'blur(22px) saturate(1.3)', position: 'relative', overflow: 'hidden' }}>
              <span aria-hidden className="lo-rm" style={{ position: 'absolute', inset: -40, background: 'radial-gradient(50% 40% at 20% 20%, rgba(150,232,210,.22), transparent 70%), radial-gradient(50% 40% at 80% 90%, rgba(230,183,224,.22), transparent 70%)', filter: 'blur(20px)', animation: 'loGlow 10s ease-in-out infinite', pointerEvents: 'none' }} />
              <div style={{ position: 'relative' }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '.2em', textTransform: 'uppercase', color: '#8E6FD0' }}>{tr('VIBE medlemskap', 'VIBE membership')}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 8 }}>
                  <span key={plan} style={{ fontFamily: 'var(--font-display)', fontSize: 38, lineHeight: 1, color: ink, animation: `loFade .5s ease both` }}>{plan === 'month' ? '249 kr' : '1 749 kr'}</span>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: sub }}>{plan === 'month' ? tr('/ måned', '/ month') : tr('/ år', '/ year')}</span>
                </div>
                <p style={{ margin: '10px 0 0', fontFamily: 'var(--font-ui)', fontSize: 14, lineHeight: 1.5, color: dark ? 'rgba(244,242,250,.85)' : '#2A3550' }}>{tr('Full tilgang til pust, meditasjoner, bevegelse, hvile og lyd.', 'Full access to breath, meditations, movement, rest and sound.')}</p>
                <button onClick={() => setPlan(p => p === 'month' ? 'year' : 'month')} style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 10, border: 'none', background: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}>
                  <span style={{ width: 34, height: 20, borderRadius: 10, position: 'relative', flex: '0 0 auto', background: plan === 'year' ? 'var(--grad-brand)' : (dark ? 'rgba(255,255,255,.2)' : 'rgba(26,37,64,.18)'), transition: 'background .4s' }}>
                    <span style={{ position: 'absolute', top: 2, left: plan === 'year' ? 16 : 2, width: 16, height: 16, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,.25)', transition: `left .45s ${LO_ARRIVE}` }} /></span>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, lineHeight: 1.4, color: sub }}>{tr('eller 1 749 kr / år som Founding Member — de første 1 000', 'or 1 749 kr / year as a Founding Member — the first 1 000')}</span>
                </button>
                <button onClick={() => finish({ name, plan })} className="vibe-press" style={{ marginTop: 18, width: '100%', height: 54, border: 'none', cursor: 'pointer', borderRadius: 18, background: 'linear-gradient(135deg, #6E5BD8, #8E6FD0 55%, #B07BD6)', color: '#fff', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15.5, boxShadow: '0 18px 36px -14px rgba(110,91,216,.75), inset 0 1px 0 rgba(255,255,255,.3)' }}>{tr('Start medlemskapet', 'Start membership')}</button>
              </div>
            </div>
          </div>
          <button onClick={() => finish({ name, plan: 'free' })} style={{ position: 'absolute', left: 0, right: 0, bottom: 44, border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontSize: 13.5, fontWeight: 600, color: sub, ...rise(1) }}>{tr('Fortsett gratis', 'Continue for free')}</button>
        </div>)}

      {/* LANDING / GJEST — én linje, så stiger hjemmen inn */}
      {beat === 'welcome' && orbLine(tr(`Velkommen inn, ${name}.`, `Welcome in, ${name}.`), 'l4')}
      {beat === 'guest' && orbLine(tr('Se deg rundt. Vi er her når du vil.', 'Look around. We are here when you want.'), 'l5')}
    </div>
  );
}

Object.assign(window, { LaunchOnboarding });
