/* ===================== VEIVISEREN — VIBEs intelligence layer (kun Vibe New) =====================
   Én tilstedeværelse (orben), fire bevegelsesverb: lande, oppløse, stige, stilne.
   All timing avledes av pustesyklusen (10 s). Ingen overgang under 300 ms. */
(function () {
  if (document.getElementById('vv-kf')) return;
  const st = document.createElement('style'); st.id = 'vv-kf';
  st.textContent =
    '@keyframes vvBreathe{0%,100%{transform:scale(1)}40%{transform:scale(1.055)}}' +
    '@keyframes vvBreatheDeep{0%,100%{transform:scale(.97)}40%{transform:scale(1.1)}}' +
    '@keyframes vvRecognize{0%{box-shadow:0 14px 30px -8px rgba(154,161,219,.45),inset 0 1px 0 rgba(255,255,255,.85)}45%{box-shadow:0 18px 44px -6px rgba(230,183,150,.75),0 0 0 10px rgba(240,200,170,.16),inset 0 1px 0 rgba(255,255,255,.95)}100%{box-shadow:0 14px 30px -8px rgba(222,190,170,.5),inset 0 1px 0 rgba(255,255,255,.85)}}' +
    '@keyframes vvSuggest{0%,100%{box-shadow:0 14px 30px -8px rgba(154,161,219,.45),inset 0 1px 0 rgba(255,255,255,.85)}40%{box-shadow:0 18px 40px -6px rgba(192,176,245,.85),0 0 0 14px rgba(192,176,245,.14),inset 0 1px 0 rgba(255,255,255,.95)}}' +
    '@keyframes vvListenLight{0%,100%{opacity:.35;transform:scale(.7)}40%{opacity:.9;transform:scale(1)}}' +
    '@keyframes vvLand{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}' +
    '@keyframes vvLandSoft{from{opacity:0}to{opacity:1}}' +
    '@keyframes vvParticle{0%{opacity:0;transform:translate(0,0) scale(.4)}18%{opacity:.95}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1.15)}}' +
    '@keyframes vvCardGone{0%{opacity:1;filter:blur(0)}100%{opacity:0;filter:blur(6px);transform:scale(.97)}}' +
    '@keyframes vvThreadGlow{0%,100%{opacity:var(--lo)}50%{opacity:var(--hi)}}' +
    '@keyframes vvRise{0%{opacity:0;transform:translateY(40px) scale(.62)}100%{opacity:1;transform:none}}' +
    '@keyframes vvOrbExpand{0%{transform:scale(1);opacity:1}100%{transform:scale(6);opacity:0}}' +
    '@keyframes vvBubbleDrop{0%{opacity:1;transform:none;filter:blur(0)}100%{opacity:0;transform:translateY(46px);filter:blur(5px)}}' +
    '@keyframes vvSlideAside{0%{opacity:1;transform:none}100%{opacity:0;transform:translateX(-18px)}}' +
    '@keyframes vvStillWarm{from{opacity:0}to{opacity:1}}' +
    '@keyframes vvDotBreathe{0%,100%{transform:scale(.8);opacity:.6}40%{transform:scale(1.15);opacity:1}}' +
    '@keyframes vvSpark{0%{transform:translateX(-7px) scale(.5);opacity:0}35%{opacity:1}100%{transform:translateX(7px) scale(.5);opacity:0}}' +
    '@keyframes vvChipPop{0%{transform:scale(1)}45%{transform:scale(1.07)}100%{transform:scale(1)}}' +
    '@keyframes vvSavedIn{0%{opacity:0;transform:scale(.8)}60%{transform:scale(1.06)}100%{opacity:1;transform:scale(1)}}' +
    '.vv-thread{animation:vvThreadGlow 10s ease-in-out infinite}' +
    '@media (prefers-reduced-motion: reduce){.vv-thread,.vv-rm{animation:none !important}}';
  document.head.appendChild(st);
})();
const VV_REDUCE = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const VV_EASE = 'cubic-bezier(.42,0,.18,1)'; /* et pust: mykt inn, mykt ut */
const VV_AURORA = ['#9AA1DB', '#C0B0F5', '#E6B7E0', '#96E8D2', '#B6D4F4'];
const VV_PRESENCE = [
  { id: 'stille', t: ['Stille', 'Quiet'], d: ['Bare når jeg åpner appen', 'Only when I open the app'], size: 40, warm: 0 },
  { id: 'lyttende', t: ['Lyttende', 'Listening'], d: ['Justerer stille, tar aldri kontakt', 'Adjusts quietly, never reaches out'], size: 56, warm: .5 },
  { id: 'folgende', t: ['Følgende', 'Following'], d: ['Kan si ifra, maks én gang om dagen', 'May reach out, at most once a day'], size: 70, warm: 1 },
];
const vvGlass = (extra) => Object.assign({
  background: 'color-mix(in srgb, var(--surface) 82%, transparent)',
  backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
  border: '1px solid var(--hairline)', borderRadius: 20,
  boxShadow: '0 16px 34px -14px rgba(43,42,106,.28), 0 3px 9px rgba(43,42,106,.08), inset 0 1px 0 rgba(255,255,255,.7)' }, extra);
const vvBtn = (primary, extra) => Object.assign({
  flex: 1, height: 50, border: primary ? 'none' : '1px solid var(--hairline)', cursor: 'pointer', borderRadius: 'var(--r-pill)',
  background: primary ? 'var(--grad-brand)' : 'color-mix(in srgb, var(--surface) 70%, transparent)',
  color: primary ? 'var(--on-brand)' : 'var(--ink)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px',
  boxShadow: primary ? '0 12px 28px -10px rgba(111,105,190,.55), inset 0 1px 0 rgba(255,255,255,.4)' : 'var(--sh-xs)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }, extra);

/* ---- ORBEN — fem tilstander, kun lys, tempo og form ----
   rest · recognize (ett varmt lysskifte over én pustesyklus) · listen (dypere pust, lys mot sentrum)
   · suggest (én rolig glødpuls) · still (ingen puls; en lampe som står på) */
function VvOrb({ state = 'rest', size = 64, warm = 0, style, onClick, onPointerDown, onPointerUp, onPointerLeave, ariaLabel }) {
  const reduce = VV_REDUCE();
  const anim = reduce ? 'none'
    : state === 'still' ? 'none'
    : state === 'listen' ? 'vvBreatheDeep 10s ease-in-out infinite'
    : 'vvBreathe 10s ease-in-out infinite';
  const glow = reduce ? 'none'
    : state === 'recognize' ? 'vvRecognize 10s ' + VV_EASE + ' 1 both'
    : state === 'suggest' ? 'vvSuggest 2.6s ' + VV_EASE + ' 1' : 'none';
  const warmCol = `rgba(${Math.round(154 + warm * 76)},${Math.round(161 + warm * 22)},${Math.round(219 - warm * 60)},.5)`;
  const baseShadow = state === 'still'
    ? '0 0 0 18px rgba(255,214,170,.14), 0 0 54px 6px rgba(255,214,170,.55), inset 0 1px 0 rgba(255,255,255,.95)'
    : `0 14px 30px -8px ${warmCol}, 0 3px 9px rgba(43,42,106,.12), inset 0 1px 0 rgba(255,255,255,.85)`;
  return (
    <div role={onClick ? 'button' : undefined} aria-label={ariaLabel} onClick={onClick} onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerLeave={onPointerLeave} onPointerCancel={onPointerLeave}
      style={Object.assign({ width: size, height: size, borderRadius: '50%', display: 'grid', placeItems: 'center', position: 'relative', flex: '0 0 auto',
        background: state === 'still' ? 'radial-gradient(circle at 50% 40%, #FFF9F1 0%, #F8ECDD 70%, #F1E2CF 100%)' : 'color-mix(in srgb, var(--surface) 80%, transparent)',
        backdropFilter: 'blur(14px) saturate(1.35)', WebkitBackdropFilter: 'blur(14px) saturate(1.35)',
        border: '1px solid var(--hairline)', boxShadow: baseShadow, animation: glow, cursor: onClick ? 'pointer' : 'default',
        transition: 'width 1.2s ' + VV_EASE + ', height 1.2s ' + VV_EASE + ', box-shadow 1.6s ' + VV_EASE + ', background 1.6s ' + VV_EASE }, style)}>
      {state === 'listen' && <span aria-hidden className="vv-rm" style={{ position: 'absolute', inset: '22%', borderRadius: '50%', background: 'radial-gradient(circle, rgba(192,176,245,.75), transparent 70%)', animation: reduce ? 'none' : 'vvListenLight 10s ease-in-out infinite' }} />}
      <span style={{ display: 'block', animation: anim, transformOrigin: 'center' }}>
        <NhOrbMark size={Math.round(size * .62)} idle={state === 'rest'} />
      </span>
    </div>
  );
}

/* ---- OPPLØSE — aurora-partikler som slipper og driver bort ---- */
function VvParticles({ n = 22, spread = 90, seed = 1 }) {
  const ps = React.useMemo(() => Array.from({ length: n }, (_, i) => {
    const a = ((i * 137.5 + seed * 31) % 360) * Math.PI / 180, r = spread * (.45 + ((i * 53 + seed) % 100) / 180);
    return { x: 8 + ((i * 61 + seed * 7) % 84), y: 10 + ((i * 37 + seed * 13) % 80), dx: Math.cos(a) * r, dy: Math.sin(a) * r - 22, s: 4 + (i % 4) * 2, c: VV_AURORA[i % VV_AURORA.length], d: (i % 6) * .06 };
  }), [n, seed]);
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}>
      {ps.map((p, i) => <span key={i} style={{ position: 'absolute', left: p.x + '%', top: p.y + '%', width: p.s, height: p.s, borderRadius: '50%', background: p.c,
        boxShadow: '0 0 10px ' + p.c, '--dx': p.dx + 'px', '--dy': p.dy + 'px', animation: `vvParticle 1.25s ${VV_EASE} ${p.d}s both` }} />)}
    </div>
  );
}
/* wrapper: når `gone` settes, oppløses barnet — kortet blir uklikkbart, partiklene driver, så kalles onGone */
function VvDissolvable({ gone, onGone, children, style, delay = 0 }) {
  const reduce = VV_REDUCE();
  React.useEffect(() => { if (!gone) return; const t = setTimeout(() => onGone && onGone(), reduce ? 420 : 1250 + delay * 1000); return () => clearTimeout(t); }, [gone]);
  return (
    <div style={Object.assign({ position: 'relative' }, style)}>
      <div style={{ animation: gone ? `vvCardGone ${reduce ? '.4s' : '.9s'} ${VV_EASE} ${delay}s both` : 'none', pointerEvents: gone ? 'none' : 'auto' }}>{children}</div>
      {gone && !reduce && <div style={{ position: 'absolute', inset: 0, animationDelay: delay + 's' }}><VvParticles seed={Math.round(delay * 100) + 3} /></div>}
    </div>
  );
}
/* lande: ankomst — elementer setter seg ferdig på plass */
const vvLand = (i = 0, dur = .9) => ({ animation: VV_REDUCE() ? `vvLandSoft .5s ease ${i * .08}s both` : `vvLand ${dur}s ${VV_EASE} ${i * .12}s both` });

/* ---- NÆRVÆRSVELGEREN — «Hvor nær får VIBE komme?» orben flytter seg fysisk ---- */
function VvPresencePicker({ value = 'lyttende', onChange, dark }) {
  const idx = Math.max(0, VV_PRESENCE.findIndex(p => p.id === value));
  const cur = VV_PRESENCE[idx];
  const ink = dark ? '#F4F2FA' : 'var(--ink)', sub = dark ? 'rgba(244,242,250,.7)' : 'var(--ink-3)';
  const trackRef = React.useRef(null);
  const pickAt = (clientX) => {
    const r = trackRef.current.getBoundingClientRect(); const f = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    const k = Math.round(f * 2); if (VV_PRESENCE[k].id !== value) { try { navigator.vibrate && navigator.vibrate(8); } catch (e) {} onChange(VV_PRESENCE[k].id); }
  };
  const drag = React.useRef(false);
  return (
    <div style={{ width: '100%' }}>
      <div ref={trackRef} onPointerDown={(e) => { drag.current = true; pickAt(e.clientX); }} onPointerMove={(e) => drag.current && pickAt(e.clientX)}
        onPointerUp={() => drag.current = false} onPointerLeave={() => drag.current = false}
        style={{ position: 'relative', height: 120, touchAction: 'none', cursor: 'pointer' }}>
        {/* banen — lyset varmes mot høyre */}
        <div style={{ position: 'absolute', left: 30, right: 30, top: 59, height: 2, borderRadius: 1, background: 'linear-gradient(90deg, rgba(154,161,219,.25), rgba(230,183,150,.55))' }} />
        {VV_PRESENCE.map((p, i) => <span key={p.id} style={{ position: 'absolute', left: `calc(30px + ${i * 50}% - ${i * 30}px)`, top: 56, width: 8, height: 8, marginLeft: -4, borderRadius: '50%',
          background: i === idx ? 'transparent' : (dark ? 'rgba(255,255,255,.35)' : 'rgba(43,42,106,.2)'), transition: 'background .6s ease' }} />)}
        {/* orben glir — avstand og varme ER innstillingen */}
        <div style={{ position: 'absolute', top: 60, left: `calc(30px + ${idx * 50}% - ${idx * 30}px)`, transform: 'translate(-50%,-50%)', transition: 'left 1.1s ' + VV_EASE }}>
          <VvOrb size={cur.size} warm={cur.warm} state="rest" />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6, marginTop: 6 }}>
        {VV_PRESENCE.map((p, i) => (
          <button key={p.id} onClick={() => onChange(p.id)} className="vibe-press" aria-pressed={i === idx} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '6px 2px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', color: i === idx ? ink : sub, transition: 'color .6s ease' }}>{tr(p.t[0], p.t[1])}</div>
          </button>))}
      </div>
      <p key={cur.id} style={Object.assign({ textAlign: 'center', margin: '10px 0 0', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: ink, minHeight: 20 }, vvLand(0, .8))}>{tr(cur.d[0], cur.d[1])}</p>
    </div>
  );
}

/* ---- SAMTYKKE-SEREMONIEN — «Skal jeg huske deg?» tre stille skjermer fra orben ---- */
function VvCeremony({ mode = 'day', onDone, onSkip }) {
  const [step, setStep] = React.useState(0);
  const [lvl, setLvl] = React.useState('lyttende');
  const [leaving, setLeaving] = React.useState(false);
  const dark = mode === 'night';
  const ink = dark ? '#F4F2FA' : 'var(--ink)', sub = dark ? 'rgba(244,242,250,.74)' : 'var(--ink-2)';
  const finish = (cb) => { setLeaving(true); setTimeout(cb, VV_REDUCE() ? 400 : 900); };
  const lines = [
    tr('praksisene dine', 'your practices'), tr('tråden i dagen din', 'the thread of your day'), tr('det du foretrekker', 'what you prefer')];
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, overflow: 'hidden', background: 'var(--cream)', opacity: leaving ? 0 : 1, transition: 'opacity .9s ' + VV_EASE, animation: `vvLandSoft 1s ${VV_EASE} both` }}>
      <AmbientSky mode={mode} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(70% 50% at 50% 30%, rgba(192,176,245,.22), transparent 70%)', pointerEvents: 'none' }} />
      <button onClick={() => finish(onSkip)} className="vibe-press" style={{ position: 'absolute', top: 56, right: 22, zIndex: 3, border: 'none', cursor: 'pointer', padding: '9px 14px', borderRadius: 'var(--r-pill)',
        background: 'color-mix(in srgb, var(--surface) 70%, transparent)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: ink, border: '1px solid var(--hairline)' }}>{tr('Ikke nå', 'Not now')}</button>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 28px 40px', textAlign: 'center' }}>
        {step !== 1 && <div style={{ marginBottom: 30, transition: 'transform 1.2s ' + VV_EASE }}><VvOrb size={step === 2 ? 96 : 88} state={step === 2 ? 'recognize' : 'rest'} warm={step === 2 ? .8 : .2} /></div>}
        {step === 0 && <div key="s0" style={{ maxWidth: 300 }}>
          <div style={Object.assign({ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: ink }, vvLand(0))}>{tr('Skal jeg huske deg?', 'Shall I remember you?')}</div>
          <p style={Object.assign({ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: sub, margin: '16px 0 0' }, vvLand(1))}>{tr('Jeg kan huske rytmen din, så VIBE møter deg der du er.', 'I can remember your rhythm, so VIBE meets you where you are.')}</p>
          <div style={Object.assign({ marginTop: 26, display: 'grid', gap: 8, textAlign: 'left' }, vvLand(2))}>
            {lines.map((l, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: ink }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: VV_AURORA[i], boxShadow: '0 0 8px ' + VV_AURORA[i], flex: '0 0 auto' }} />{l}</div>)}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: sub, marginTop: 4 }}>
              <Icon name="eye" size={14} color="var(--ink-3)" />{tr('Alt er synlig og slettbart.', 'Everything is visible and deletable.')}</div>
          </div>
          <div style={Object.assign({ display: 'flex', gap: 10, marginTop: 34 }, vvLand(3))}>
            <button onClick={() => finish(onSkip)} className="vibe-press" style={vvBtn(false)}>{tr('Ikke nå', 'Not now')}</button>
            <button onClick={() => setStep(1)} className="vibe-press" style={vvBtn(true)}>{tr('Ja, husk meg', 'Yes, remember me')}</button>
          </div>
        </div>}
        {step === 1 && <div key="s1" style={{ width: '100%', maxWidth: 330 }}>
          <div style={Object.assign({ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: ink }, vvLand(0))}>{tr('Hvor nær får VIBE komme?', 'How close may VIBE come?')}</div>
          <div style={Object.assign({ marginTop: 18 }, vvLand(1))}><VvPresencePicker value={lvl} onChange={setLvl} dark={dark} /></div>
          <div style={Object.assign({ display: 'flex', gap: 10, marginTop: 30 }, vvLand(2))}>
            <button onClick={() => finish(onSkip)} className="vibe-press" style={vvBtn(false)}>{tr('Ikke nå', 'Not now')}</button>
            <button onClick={() => setStep(2)} className="vibe-press" style={vvBtn(true)}>{tr('Fortsett', 'Continue')}</button>
          </div>
        </div>}
        {step === 2 && <div key="s2" style={{ maxWidth: 300 }}>
          <div style={Object.assign({ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: ink }, vvLand(1, 1.2))}>{tr('Jeg er her.', 'I am here.')}</div>
          <p style={Object.assign({ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: sub, margin: '12px 0 0' }, vvLand(2, 1.2))}>{tr('Stille, med mindre du vil noe annet.', 'Quiet, unless you want otherwise.')}</p>
          <div style={Object.assign({ display: 'flex', gap: 10, marginTop: 34 }, vvLand(4))}>
            <button onClick={() => finish(() => onDone(lvl))} className="vibe-press" style={vvBtn(true, { maxWidth: 220, margin: '0 auto' })}>{tr('Godt', 'Good')}</button>
          </div>
        </div>}
      </div>
    </div>
  );
}

/* ---- innstillingsskjerm: nærvær ---- */
function VvPresenceScreen({ mode = 'day', value, onChange, onBack, afterMoment, onAfterMoment }) {
  const dark = mode === 'night';
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <AmbientSky mode={mode} />
      <div style={{ position: 'absolute', top: 54, left: 22, zIndex: 5 }}><BackBtn onClick={onBack} dark={dark} /></div>
      <div style={{ position: 'absolute', inset: 0, padding: '116px 24px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Eyebrow>{tr('Veiviseren', 'The Guide')}</Eyebrow>
        <div style={Object.assign({ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: 'var(--ink)', marginTop: 10, textAlign: 'center' }, vvLand(0))}>{tr('Hvor nær får VIBE komme?', 'How close may VIBE come?')}</div>
        <div style={Object.assign({ width: '100%', marginTop: 18 }, vvLand(1))}><VvPresencePicker value={value || 'stille'} onChange={onChange} dark={dark} /></div>
        <div style={Object.assign({ width: '100%', marginTop: 34, display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px' }, vvGlass(), vvLand(2))}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr('Etter-øyeblikket', 'The after-moment')}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 2 }}>{tr('Én sann linje etter hver praksis', 'One true line after each practice')}</div>
          </div>
          <button onClick={() => onAfterMoment(!afterMoment)} aria-pressed={afterMoment} style={{ width: 46, height: 28, borderRadius: 14, border: 'none', cursor: 'pointer', position: 'relative', background: afterMoment ? 'var(--grad-brand)' : 'var(--hairline)', transition: 'background .6s ease' }}>
            <span style={{ position: 'absolute', top: 3, left: afterMoment ? 21 : 3, width: 22, height: 22, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,.2)', transition: 'left .6s ' + VV_EASE }} /></button>
        </div>
      </div>
    </div>
  );
}

/* ---- «DET VIBE HUSKER OM DEG» — tre rolige soner; lyset er tiden ---- */
const VV_MEMORY_SEED = {
  prefs: [
    { id: 'p1', t: ['Du foretrekker korte økter', 'You prefer short sessions'], by: 'vibe' },
    { id: 'p2', t: ['Søndagskveld-ritual', 'Sunday-evening ritual'], by: 'you' },
    { id: 'p3', t: ['Ingrids stemme før søvn', 'Ingrid’s voice before sleep'], by: 'vibe' }],
  threads: [
    { id: 't1', t: ['ro i morges', 'calm this morning'], life: 1 },
    { id: 't2', t: ['søvn som tema', 'sleep as a theme'], life: .55 },
    { id: 't3', t: ['pust før møter', 'breath before meetings'], life: .2 }],
  events: [
    { id: 'e1', t: ['12 pusteøkter denne måneden', '12 breathing sessions this month'] },
    { id: 'e2', t: ['Tre kvelder med lyd', 'Three evenings with sound'] },
    { id: 'e3', t: ['Episode 4 av «Ro i en travel hverdag»', 'Episode 4 of “Calm in a busy day”'] }],
};
function VvMemory({ mode = 'day', onBack, onPresence }) {
  const dark = mode === 'night';
  const [mem, setMem] = React.useState(() => JSON.parse(JSON.stringify(VV_MEMORY_SEED)));
  const [gone, setGone] = React.useState({});
  const [pinned, setPinned] = React.useState({});
  const [confirm, setConfirm] = React.useState(0);
  const [wipe, setWipe] = React.useState(false);
  const total = mem.prefs.length + mem.threads.length + mem.events.length;
  const remove = (zone, id) => setGone(g => Object.assign({}, g, { [id]: true }));
  const finish = (zone, id) => setMem(m => Object.assign({}, m, { [zone]: m[zone].filter(x => x.id !== id) }));
  const wipeAll = () => { setConfirm(0); setWipe(true); setTimeout(() => { setMem({ prefs: [], threads: [], events: [] }); setWipe(false); setGone({}); }, VV_REDUCE() ? 500 : 1700); };
  const all = [...mem.prefs.map(x => ['prefs', x]), ...mem.threads.map(x => ['threads', x]), ...mem.events.map(x => ['events', x])];
  const wipeIdx = (id) => all.findIndex(([, x]) => x.id === id);
  const Row = ({ zone, item, children }) => (
    <VvDissolvable gone={!!gone[item.id] || wipe} delay={wipe ? wipeIdx(item.id) * .09 : 0} onGone={() => finish(zone, item.id)} style={{ marginTop: 8 }}>
      <div style={Object.assign({ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 12px 13px 16px' }, vvGlass({ borderRadius: 16 }))}>
        <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
        <button onClick={() => remove(zone, item.id)} aria-label={tr('slett', 'delete')} className="vibe-press" style={{ width: 34, height: 34, borderRadius: '50%', border: 'none', cursor: 'pointer', background: 'color-mix(in srgb, var(--surface) 60%, transparent)', display: 'grid', placeItems: 'center' }}>
          <Icon name="x" size={14} color="var(--ink-3)" /></button>
      </div>
    </VvDissolvable>);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <AmbientSky mode={mode} />
      <div style={{ position: 'absolute', top: 54, left: 22, zIndex: 5 }}><BackBtn onClick={onBack} dark={dark} /></div>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '110px 22px 60px', zIndex: 1 }}>
        <div style={Object.assign({ display: 'flex', alignItems: 'center', gap: 16 }, vvLand(0))}>
          <VvOrb size={58} state="rest" warm={.3} />
          <div>
            <Eyebrow>{tr('Veiviseren', 'The Guide')}</Eyebrow>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: 'var(--ink)', marginTop: 4 }}>{tr('Det VIBE husker om deg', 'What VIBE remembers about you')}</div>
          </div>
        </div>
        {total === 0 && !wipe && <div style={Object.assign({ textAlign: 'center', marginTop: 80 }, vvLand(1))}>
          <div style={{ display: 'grid', placeItems: 'center' }}><VvOrb size={84} state="rest" /></div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', marginTop: 24 }}>{tr('Jeg husker ingenting ennå.', 'I don’t remember anything yet.')}</p>
        </div>}
        {mem.prefs.length > 0 && <div style={Object.assign({ marginTop: 30 }, vvLand(1))}>
          <Eyebrow>{tr('Det du foretrekker', 'What you prefer')}</Eyebrow>
          {mem.prefs.map(p => <Row key={p.id} zone="prefs" item={p}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr(p.t[0], p.t[1])}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 3 }}>{p.by === 'you' ? tr('Du sa det', 'You said it') : tr('VIBE la merke til det', 'VIBE noticed')}</div>
          </Row>)}
        </div>}
        {mem.threads.length > 0 && <div style={Object.assign({ marginTop: 28 }, vvLand(2))}>
          <Eyebrow>{tr('Tråden i dagene dine', 'The thread of your days')}</Eyebrow>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', margin: '6px 0 4px' }}>{tr('Lys som gradvis slukker. Fest en tråd for å beholde den.', 'Lights that slowly fade. Pin a thread to keep it.')}</p>
          {mem.threads.map((t, i) => { const life = pinned[t.id] ? 1 : t.life, c = VV_AURORA[(i + 1) % VV_AURORA.length]; return (
            <Row key={t.id} zone="threads" item={t}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className={pinned[t.id] ? '' : 'vv-thread'} style={{ width: 54, height: 3, borderRadius: 2, flex: '0 0 auto', background: c, '--lo': .25 + life * .5, '--hi': .35 + life * .65, opacity: .3 + life * .7,
                  boxShadow: `0 0 ${6 + life * 14}px ${c}`, filter: `saturate(${.6 + life * .6})`, transition: 'opacity 1.2s ease, box-shadow 1.2s ease' }} />
                <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)', opacity: .55 + life * .45, transition: 'opacity 1.2s ease' }}>{tr(t.t[0], t.t[1])}</span>
                <button onClick={() => setPinned(p => Object.assign({}, p, { [t.id]: !p[t.id] }))} aria-pressed={!!pinned[t.id]} aria-label={tr('fest tråden', 'pin thread')} className="vibe-press"
                  style={{ width: 30, height: 30, borderRadius: '50%', border: 'none', cursor: 'pointer', background: pinned[t.id] ? 'var(--pill-on)' : 'transparent', display: 'grid', placeItems: 'center', transition: 'background .6s ease' }}>
                  <Icon name="pin" size={14} color={pinned[t.id] ? 'var(--ink)' : 'var(--ink-3)'} /></button>
              </div>
            </Row>); })}
        </div>}
        {mem.events.length > 0 && <div style={Object.assign({ marginTop: 28 }, vvLand(3))}>
          <Eyebrow>{tr('Det du har gjort', 'What you have done')}</Eyebrow>
          {mem.events.map(e => <Row key={e.id} zone="events" item={e}><div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr(e.t[0], e.t[1])}</div></Row>)}
        </div>}
        <div style={Object.assign({ marginTop: 34, display: 'grid', gap: 8 }, vvLand(4))}>
          <button onClick={onPresence} className="vibe-press" style={vvBtn(false, { width: '100%' })}><Icon name="sliders-horizontal" size={16} color="var(--ink-2)" />{tr('Hvor nær får VIBE komme?', 'How close may VIBE come?')}</button>
          {total > 0 && (confirm === 0
            ? <button onClick={() => setConfirm(1)} className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 12, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Slett alt', 'Delete everything')}</button>
            : <div style={Object.assign({ padding: 16, textAlign: 'center' }, vvGlass(), vvLand(0, .7))}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, color: 'var(--ink)', lineHeight: '24px' }}>{confirm === 1 ? tr('Alt jeg husker, slukker. Sikker?', 'Everything I remember goes dark. Sure?') : tr('Dette kan ikke angres.', 'This cannot be undone.')}</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <button onClick={() => setConfirm(0)} className="vibe-press" style={vvBtn(false, { height: 44 })}>{tr('Behold', 'Keep')}</button>
                <button onClick={() => confirm === 1 ? setConfirm(2) : wipeAll()} className="vibe-press" style={vvBtn(true, { height: 44, background: 'linear-gradient(120deg,#8A8FD4,#6F69BE)' })}>{confirm === 1 ? tr('Ja, slett', 'Yes, delete') : tr('Slett alt nå', 'Delete all now')}</button>
              </div>
            </div>)}
        </div>
      </div>
    </div>
  );
}

/* ---- «HVORFOR»-AVSLØRINGEN — den stille justeringen, formulert som omsorg ---- */
function VvWhyCard({ onClose, onReset, top = 160 }) {
  const [gone, setGone] = React.useState(false);
  const close = (cb) => { setGone(true); setTimeout(cb, VV_REDUCE() ? 400 : 1000); };
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 60 }}>
      <div onClick={() => close(onClose)} style={{ position: 'absolute', inset: 0 }} />
      <VvDissolvable gone={gone} style={{ position: 'absolute', left: 22, right: 22, top }}>
        <div style={Object.assign({ padding: '16px 18px' }, vvGlass(), vvLand(0, .9))}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: 'var(--ink)' }}>{tr('Jeg holdt det rolig i dag.', 'I kept it calm today.')}</div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', margin: '8px 0 0' }}>{tr('Kroppen din har hatt en tung natt. Hjemmen er stilt mykere, og «Her og nå» er kortere.', 'Your body has had a heavy night. Home is set softer, and “Here and now” is shorter.')}</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
            <button onClick={() => close(onReset)} className="vibe-press" style={vvBtn(false, { height: 42, fontSize: 13, lineHeight: '20px' })}>{tr('Ikke i dag', 'Not today')}</button>
            <button onClick={() => close(onClose)} className="vibe-press" style={vvBtn(true, { height: 42, fontSize: 13, lineHeight: '20px' })}>{tr('Takk', 'Thanks')}</button>
          </div>
        </div>
      </VvDissolvable>
    </div>
  );
}

/* ---- ETTER-ØYEBLIKKET — stillhet → én sann linje → puls → resten lander ---- */
function VvAfterMoment({ line, onDone }) {
  const reduce = VV_REDUCE();
  const [ph, setPh] = React.useState(0); // 0 stillhet · 1 linje · 2 puls · 3 glir til side
  React.useEffect(() => {
    const T = reduce ? [400, 1400, 2400, 3000] : [1000, 2600, 4600, 5600];
    const ids = [setTimeout(() => setPh(1), T[0]), setTimeout(() => setPh(2), T[1]), setTimeout(() => setPh(3), T[2]), setTimeout(onDone, T[3])];
    return () => ids.forEach(clearTimeout);
  }, []);
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 20, background: 'var(--night, #0b0d18)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32, textAlign: 'center',
      opacity: ph === 3 ? 0 : 1, transition: 'opacity 1s ' + VV_EASE }}>
      <NatureBg scene="aurora" scrim="full" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <VvOrb size={78} state={ph === 2 ? 'suggest' : 'rest'} warm={.4} />
        <div style={{ minHeight: 60, marginTop: 28, fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: '#F4F2FA', maxWidth: 280,
          opacity: ph >= 1 ? 1 : 0, transform: ph >= 1 ? 'none' : 'translateY(10px)', transition: `opacity 1.4s ${VV_EASE}, transform 1.4s ${VV_EASE}`,
          animation: ph === 3 && !reduce ? 'vvSlideAside 1s ' + VV_EASE + ' both' : 'none' }}>{line}</div>
      </div>
    </div>
  );
}
const VV_AFTER_LINES = [
  ['Du pustet roligere mot slutten.', 'You breathed more slowly toward the end.'],
  ['Du kom tilbake. Det er hele øvelsen.', 'You came back. That is the whole practice.'],
  ['Du tok deg tid. Det holder.', 'You took your time. That is enough.']];

/* ---- DEN ÅPNE DØREN — terskelskjermen etter et varsel (kun Følgende) ---- */
function VvThreshold({ onLand, onNotNow }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#0b1326', animation: `vvLandSoft 1.2s ${VV_EASE} both` }}>
      <NatureBg scene="aurora" scrim="full" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(40,28,44,.7), rgba(11,19,38,.1) 60%)' }} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 28px 60px', textAlign: 'center' }}>
        <VvOrb size={92} state="recognize" warm={.8} />
        <div style={Object.assign({ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: '#F4F2FA', marginTop: 34, maxWidth: 300 }, vvLand(1, 1.2))}>{tr('Du tok deg tid til ro i morges.', 'You took time for calm this morning.')}</div>
        <p style={Object.assign({ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'rgba(244,242,250,.78)', margin: '12px 0 0', maxWidth: 280 }, vvLand(2, 1.2))}>{tr('Døren står åpen hvis du vil lande litt igjen.', 'The door is open if you want to land a little again.')}</p>
        <div style={Object.assign({ display: 'flex', gap: 10, marginTop: 40, width: '100%', maxWidth: 320 }, vvLand(3, 1.2))}>
          <button onClick={onNotNow} className="vibe-press" style={vvBtn(false, { background: 'rgba(255,255,255,.1)', color: '#F4F2FA', border: '1px solid rgba(255,255,255,.22)' })}>{tr('Ikke nå', 'Not now')}</button>
          <button onClick={onLand} className="vibe-press" style={vvBtn(true)}>{tr('Land litt', 'Land a little')}</button>
        </div>
      </div>
    </div>
  );
}

/* ---- LIVLINEN — når Veiviseren trår ned: alt slutter å bevege seg ---- */
function VvLifeline({ onClose }) {
  const [breathe, setBreathe] = React.useState(false);
  const reduce = VV_REDUCE();
  const Tile = ({ icon, title, sub, onClick, href }) => (
    <a href={href} onClick={onClick} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '18px 18px', borderRadius: 18, textDecoration: 'none', cursor: 'pointer',
      background: 'rgba(255,255,255,.86)', border: '1px solid rgba(255,255,255,.9)', boxShadow: '0 8px 22px -10px rgba(90,60,40,.3)', minHeight: 72 }}>
      <span style={{ width: 44, height: 44, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: '#F6E9DA' }}><Icon name={icon} size={20} color="#5A4638" /></span>
      <span style={{ flex: 1 }}>
        <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: '#3A2C24' }}>{title}</span>
        <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: '#7A6555', marginTop: 2 }}>{sub}</span>
      </span>
    </a>);
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 95, overflow: 'hidden', background: 'linear-gradient(180deg, #F3E3D2 0%, #EAD5C4 100%)', animation: `vvStillWarm ${reduce ? '.6s' : '2.4s'} ${VV_EASE} both` }}>
      {/* auroraen bremser til nesten stillstand — en varm, jevn tone */}
      <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'radial-gradient(60% 40% at 30% 20%, rgba(255,214,170,.5), transparent 70%), radial-gradient(50% 40% at 80% 70%, rgba(230,183,224,.25), transparent 70%)' }} />
      {breathe ? (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, animation: `vvLandSoft 1.2s ${VV_EASE} both` }}>
          <div style={{ '--brth-accent': '#E3B373' }}><BrthOrb phases={[['pust inn', 5], ['pust ut', 6]]} accent="#D9A66E" playing={true} /></div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: '#5A4638', marginTop: 28, textAlign: 'center' }}>{tr('Følg prikken. Ingen stemme, ingen tid.', 'Follow the dot. No voice, no clock.')}</p>
          <button onClick={() => setBreathe(false)} className="vibe-press" style={vvBtn(false, { marginTop: 30, width: 220, background: 'rgba(255,255,255,.7)', color: '#3A2C24', border: '1px solid rgba(255,255,255,.9)' })}>{tr('Tilbake', 'Back')}</button>
        </div>
      ) : (
        <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '70px 22px 30px' }}>
          <VvOrb size={84} state="still" />
          <div style={Object.assign({ width: '100%', marginTop: 30, padding: '22px 18px 18px', borderRadius: 24, background: 'rgba(255,250,244,.72)', border: '1px solid rgba(255,255,255,.9)', boxShadow: '0 20px 50px -20px rgba(90,60,40,.35)' }, vvLand(0, 1.4))}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: '#3A2C24', textAlign: 'center' }}>{tr('Det du kjenner nå er tungt å bære alene.', 'What you feel right now is heavy to carry alone.')}</div>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: '#7A6555', textAlign: 'center', margin: '10px 0 22px' }}>{tr('Det finnes mennesker som er våkne for deg akkurat nå.', 'There are people awake for you right now.')}</p>
            <div style={{ display: 'grid', gap: 10 }}>
              <Tile icon="phone" href="tel:116123" title={tr('Mental Helse · 116 123', 'Mental Helse · 116 123')} sub={tr('Ring direkte. Døgnåpent, gratis.', 'Call directly. Open 24/7, free.')} />
              <Tile icon="siren" href="tel:113" title={tr('113', '113')} sub={tr('Ved akutt fare for liv', 'In acute danger to life')} />
              <Tile icon="wind" onClick={(e) => { e.preventDefault(); setBreathe(true); }} title={tr('Bli her og pust', 'Stay here and breathe')} sub={tr('En langsom sirkel, uten stemme', 'A slow circle, without voice')} />
            </div>
          </div>
          <button onClick={onClose} className="vibe-press" style={vvBtn(false, { marginTop: 'auto', width: '100%', flex: '0 0 auto', marginTop: 28, background: 'rgba(255,255,255,.55)', color: '#3A2C24', border: '1px solid rgba(255,255,255,.9)' })}>{tr('Lukk', 'Close')}</button>
        </div>
      )}
    </div>
  );
}

/* ---- IN-APP-KORT: ritualforslag og veileder-ruting ---- */
function VvRitualCard({ onSave, onNo }) {
  const [gone, setGone] = React.useState(false);
  const [done, setDone] = React.useState(null);
  const reduce = VV_REDUCE();
  const STEPS = [
    { ic: 'wind', l: tr('pust', 'breath'), min: 5 },
    { ic: 'audio-lines', l: tr('lyd', 'sound'), min: 12 },
    { ic: 'moon', l: tr('søvn', 'sleep'), min: 20 }];
  const [on, setOn] = React.useState([true, true, true]);
  const [beat, setBeat] = React.useState(0);
  const [hover, setHover] = React.useState(-1);
  const [name, setName] = React.useState(tr('Søndagskveld', 'Sunday evening'));
  const [editing, setEditing] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const live = on.map((v, i) => v ? i : -1).filter(i => i >= 0);
  React.useEffect(() => {
    if (reduce || saved || !live.length) return;
    const t = setInterval(() => setBeat(b => b + 1), 1150);
    return () => clearInterval(t);
  }, [reduce, saved, live.length]);
  const activeIdx = live.length ? live[beat % live.length] : -1;
  const mins = live.reduce((s, i) => s + STEPS[i].min, 0);
  const pick = (cb) => { setGone(true); setDone(cb); };
  const save = () => { if (!live.length) return; setSaved(true); setTimeout(() => pick(onSave), 900); };
  const toggle = (i) => setOn(v => { const n = v.slice(); n[i] = !n[i]; return n; });
  return (
    <VvDissolvable gone={gone} onGone={() => done && done()} style={{ marginTop: 14 }}>
      <div style={Object.assign({ padding: '16px 16px 14px', position: 'relative', overflow: 'hidden' }, vvGlass(), vvLand(0, 1.1))}>
        <span aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(120% 70% at 12% 0%, color-mix(in srgb, var(--brand-violet) 13%, transparent), transparent 62%)', opacity: saved ? .9 : .55, transition: 'opacity .5s ease' }} />
        <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <VvOrb size={40} state={saved ? 'still' : 'suggest'} warm={saved ? .6 : .3} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr('Du gjør ofte pust → lyd → søvn på søndager. Skal jeg lagre det som Søndagskveld?', 'You often do breath → sound → sleep on Sundays. Shall I save it as Sunday evening?')}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 9 }}>
              {editing ? (
                <input autoFocus value={name} onChange={(e) => setName(e.target.value)} onBlur={() => setEditing(false)} onKeyDown={(e) => { if (e.key === 'Enter') setEditing(false); }}
                  style={{ font: 'inherit', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink)', padding: '5px 10px', borderRadius: 'var(--r-pill)', border: '1px solid color-mix(in srgb, var(--brand-violet) 45%, transparent)', background: 'color-mix(in srgb, var(--surface) 88%, transparent)', outline: 'none', maxWidth: 170 }} />
              ) : (
                <button onClick={() => setEditing(true)} className="vibe-press" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 11px', borderRadius: 'var(--r-pill)', cursor: 'text', border: '1px dashed color-mix(in srgb, var(--brand-violet) 38%, transparent)', background: 'color-mix(in srgb, var(--surface) 55%, transparent)', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink)' }}>
                  {name}<Icon name="pencil" size={11} color="var(--ink-3)" />
                </button>)}
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', fontVariantNumeric: 'tabular-nums' }}>{live.length ? `· ${mins} min` : tr('· ingen steg', '· no steps')}</span>
            </div>
          </div>
        </div>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 4, marginTop: 13 }}>
          {STEPS.map((s, i) => {
            const isOn = on[i], act = i === activeIdx && !saved, hov = i === hover;
            return <React.Fragment key={s.ic}>
              <button onClick={() => toggle(i)} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(-1)}
                aria-pressed={isOn}
                style={{ flex: '1 1 0', minWidth: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 5, padding: '6px 9px 6px 6px', borderRadius: 'var(--r-pill)', cursor: 'pointer',
                  background: isOn ? (act ? 'color-mix(in srgb, var(--brand-violet) 16%, var(--surface))' : 'color-mix(in srgb, var(--surface) 78%, transparent)') : 'color-mix(in srgb, var(--surface) 30%, transparent)',
                  border: `1px solid ${act ? 'color-mix(in srgb, var(--brand-violet) 45%, transparent)' : 'var(--hairline)'}`,
                  boxShadow: act ? '0 6px 18px -8px color-mix(in srgb, var(--brand-violet) 70%, transparent), inset 0 1px 0 rgba(255,255,255,.6)' : (hov && isOn ? '0 4px 12px -8px rgba(43,42,106,.4)' : 'none'),
                  opacity: isOn ? 1 : .42, filter: isOn ? 'none' : 'saturate(.3)',
                  transform: act ? 'translateY(-1.5px)' : (hov ? 'translateY(-1px)' : 'none'),
                  transition: 'all .42s ' + VV_EASE,
                  fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink)' }}>
                <span style={{ width: 18, height: 18, flex: '0 0 auto', borderRadius: '50%', display: 'grid', placeItems: 'center', background: act ? 'var(--grad-brand)' : 'color-mix(in srgb, var(--brand-violet) 12%, transparent)', transition: 'background .4s ease' }}>
                  <Icon name={isOn ? s.ic : 'plus'} size={11} color={act ? '#fff' : 'var(--brand-violet)'} /></span>
                {s.l}
              </button>
              {i < 2 && <span style={{ position: 'relative', flex: '0 0 auto', width: 12, height: 12, display: 'grid', placeItems: 'center', opacity: on[i] && on[i + 1] ? 1 : .3, transition: 'opacity .4s ease' }}>
                <Icon name="arrow-right" size={12} color="var(--ink-3)" />
                {!reduce && on[i] && on[i + 1] && !saved && <span aria-hidden style={{ position: 'absolute', width: 4, height: 4, borderRadius: '50%', background: 'var(--brand-violet)', animation: `vvSpark 1.15s ${VV_EASE} ${i * .18}s infinite` }} />}
              </span>}
            </React.Fragment>;
          })}
        </div>
        <div style={{ position: 'relative', display: 'flex', gap: 8, marginTop: 14 }}>
          <button onClick={() => pick(onNo)} className="vibe-press" style={vvBtn(false, { height: 42, fontSize: 13, lineHeight: '20px' })}>{tr('Nei takk', 'No thanks')}</button>
          <button onClick={save} disabled={!live.length} className="vibe-press"
            style={vvBtn(true, { height: 42, fontSize: 13, lineHeight: '20px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7, opacity: live.length ? 1 : .45, cursor: live.length ? 'pointer' : 'not-allowed', transition: 'all .4s ' + VV_EASE })}>
            {saved && <span style={{ display: 'inline-grid', placeItems: 'center', animation: `vvSavedIn .5s ${VV_EASE} both` }}><Icon name="check" size={15} color="#fff" /></span>}
            {saved ? tr('Lagret', 'Saved') : tr('Lagre', 'Save')}
          </button>
        </div>
      </div>
    </VvDissolvable>
  );
}
function VvGuideCard({ onOpen }) {
  return (
    <div onClick={onOpen} className="vibe-press" style={Object.assign({ display: 'flex', alignItems: 'center', gap: 13, padding: 12, marginTop: 12, cursor: 'pointer' }, vvGlass({ borderRadius: 18 }), vvLand(1, 1.1))}>
      <div style={{ width: 50, height: 50, borderRadius: '50%', overflow: 'hidden', flex: '0 0 auto', position: 'relative', boxShadow: '0 6px 14px rgba(24,40,72,.16)' }}>
        <Photo scene="forest" radius={25} style={{ position: 'absolute', inset: 0 }} />
        <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: '#fff', textShadow: '0 1px 8px rgba(0,0,0,.4)' }}>I</span>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr('Ingrid har en økt for akkurat dette.', 'Ingrid has a session for exactly this.')}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 2 }}>{tr('Ingrid Solberg · pustelærer', 'Ingrid Solberg · breath coach')}</div>
      </div>
      <Icon name="arrow-right" size={16} color="var(--ink-3)" />
    </div>
  );
}
