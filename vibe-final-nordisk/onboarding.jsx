/* ============================================================
   VIBE — Auth & Onboarding (onboarding.jsx)
   LoginScreen (Vipps · Google · Apple · e-post/telefon) and a
   gamified, animated first-run OnboardingFlow (kjønn · alder · mål
   · oppsummering). Shared by both the MVP and Vibe Future shells.
   Reuses window globals (NatureBg, HigherSelfOrb, Icon, BackBtn).
   Unique Ob* names to avoid Babel global collisions.
   ============================================================ */

const ObTitle = ({ children, size = 30, italic, style }) => (
  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontStyle: italic ? 'normal' : 'normal',
    lineHeight: (size >= 25 ? '38px' : size >= 18 ? '28px' : size >= 14 ? '24px' : '20px'), fontSize: (size >= 25 ? 30 : size >= 18 ? 20 : size >= 14 ? 16 : 13), fontWeight: 500, letterSpacing: 0, ...style }}>{children}</div>
);
const ObEyb = ({ children, style }) => (
  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', letterSpacing: 0,
    textTransform: 'none', ...style }}>{children}</div>
);

/* ---- provider logos ---- */
const GoogleG = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 48 48" aria-hidden style={{ flex: '0 0 auto' }}>
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);
const AppleMark = ({ s = 18, color = '#fff' }) => (
  <svg width={s} height={s} viewBox="0 0 384 512" fill={color} aria-hidden style={{ flex: '0 0 auto' }}>
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
  </svg>
);
const VippsMark = ({ s = 24 }) => (
  <svg width={s} height={s} viewBox="0 0 512 512" aria-hidden style={{ flex: '0 0 auto', borderRadius: s * .28 }}>
    <rect width="512" height="512" rx="140" fill="#FF5B24" />
    <circle cx="312" cy="190" r="42" fill="#fff" />
    <path d="M112 272 Q256 432 400 272" stroke="#fff" strokeWidth="58" fill="none" strokeLinecap="round" />
  </svg>
);

/* ===================== LOGIN ===================== */
function LoginScreen({ onDone, intro }) {
  const go = onDone || (() => {});
  const [email, setEmail] = React.useState(false);
  const [introOn, setIntroOn] = React.useState(!!intro);
  React.useEffect(() => {
    if (!intro) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setIntroOn(false), reduce ? 260 : 2500);
    return () => clearTimeout(t);
  }, [intro]);

  const Provider = ({ logo, label }) => (
    <button onClick={() => go()} className="vibe-press" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 11,
      width: '100%', height: 54, cursor: 'pointer', borderRadius: 16, border: '1px solid rgba(255,255,255,.28)',
      background: 'linear-gradient(rgba(14,20,38,.30), rgba(14,20,38,.30)), rgba(255,255,255,.05)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', color: '#fff',
      fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: '0 8px 22px rgba(8,12,24,.18)' }}>
      {logo}<span>{label}</span>
    </button>
  );

  return (
    <div onClick={() => introOn && setIntroOn(false)} style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <NatureBg scene="aurora" scrim="full" moteTone="rgba(150,232,210,.6)" />
      <div style={{ position: 'absolute', top: 54, left: 24, zIndex: 6 }}><LangToggle dark /></div>
      <div className="vibe-scroll screen-rise" style={{ position: 'absolute', inset: 0, overflowY: introOn ? 'hidden' : 'auto', display: 'flex',
        flexDirection: 'column', padding: '0 28px 40px', color: '#fff' }}>
        {/* brand lockup — during intro it sits large & centred, then settles up into place */}
        <div style={{ flex: '1 0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 300,
          transform: introOn ? 'translateY(118px) scale(1.46)' : 'none', transformOrigin: 'center',
          transition: 'transform 1.25s var(--ease-calm)', willChange: 'transform' }}>
          <div style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
            <div className={introOn ? 'vibe-intro-glow' : 'vibe-glow-pulse'} aria-hidden="true" style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', pointerEvents: 'none',
              background: 'radial-gradient(circle, rgba(184,170,238,.5), rgba(150,232,210,.22) 46%, transparent 70%)', filter: 'blur(10px)' }} />
            <img className={intro && introOn ? 'vibe-intro-mark' : 'vibe-mark-breathe'} src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="" style={{ position: 'relative', width: 70, filter: 'drop-shadow(0 8px 26px rgba(154,161,219,.55))' }} />
          </div>
          <div className={intro ? 'vibe-intro-word' : undefined} style={{ fontFamily: 'var(--font-mark)', fontWeight: 400, letterSpacing: '.5em', textTransform: 'none',
            fontSize: 30, paddingLeft: '.5em', marginTop: 18 }}>VIBE</div>
          <div className={intro ? 'vibe-intro-tag' : undefined} style={{ fontFamily: 'var(--font-display)', fontStyle: 'normal', fontSize: 16, lineHeight: '24px', color: 'rgba(255,255,255,.86)', marginTop: 10 }}>
            {tr('Finn din flyt.', 'Find your flow.')}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', opacity: introOn ? 0 : 1, transform: introOn ? 'translateY(16px)' : 'none',
          transition: 'opacity .85s var(--ease-calm) .15s, transform .85s var(--ease-calm) .15s', pointerEvents: introOn ? 'none' : 'auto' }}>
        {!email ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Provider logo={<VippsMark s={23} />} label={tr('Fortsett med Vipps', 'Continue with Vipps')} />
            <Provider logo={<GoogleG s={20} />} label={tr('Fortsett med Google', 'Continue with Google')} />
            <Provider logo={<AppleMark s={19} />} label={tr('Fortsett med Apple', 'Continue with Apple')} />
            <button onClick={() => setEmail(true)} className="vibe-press" style={{ background: 'none', border: 'none', cursor: 'pointer',
              marginTop: 8, padding: 8, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'rgba(255,255,255,.82)',
              textDecoration: 'underline', textUnderlineOffset: 3 }}>{tr('Eller logg inn med e-post / telefon', 'Or sign in with email / phone')}</button>
            <button onClick={() => go()} className="vibe-press" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
              background: 'none', border: 'none', cursor: 'pointer', marginTop: 2, padding: 6, fontFamily: 'var(--font-ui)',
              fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'rgba(255,255,255,.92)' }}>
              <span>{tr('Fortsett uten å logge inn', 'Continue without signing in')}</span>
              <Icon name="arrow-right" size={15} color="rgba(255,255,255,.92)" />
            </button>
          </div>
        ) : (
          <div className="screen-rise" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 2 }}>
              <BackBtn onClick={() => setEmail(false)} />
              <ObTitle size={22} style={{ color: '#fff' }}>{tr('Logg inn', 'Sign in')}</ObTitle>
            </div>
            {[[tr('E-post eller telefon', 'Email or phone'), 'mail'], [tr('Passord', 'Password'), 'lock']].map(([ph, ic], i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 11, background: 'rgba(255,255,255,.14)', backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,.22)', borderRadius: 14, padding: '14px 16px' }}>
                <Icon name={ic} size={18} color="rgba(255,255,255,.8)" />
                <input type={ic === 'lock' ? 'password' : 'text'} placeholder={ph}
                  style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: '#fff' }} />
              </div>
            ))}
            <button onClick={() => go()} className="vibe-press" style={{ width: '100%', height: 52, marginTop: 4, border: 'none', cursor: 'pointer',
              borderRadius: 14, background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow)' }}>
              {tr('Logg inn', 'Sign in')}</button>
            <div style={{ textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.7)', marginTop: 2 }}>{tr('Glemt passord?', 'Forgot password?')}</div>
          </div>
        )}

        <div style={{ textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(255,255,255,.6)', lineHeight: '20px', marginTop: 22, maxWidth: 280, alignSelf: 'center' }}>
          {tr('Ved å fortsette godtar du VIBEs ', 'By continuing you accept VIBE’s ')}<span style={{ fontWeight: 500, color: 'rgba(255,255,255,.9)', cursor: 'pointer', textUnderlineOffset: 2 }}>{tr('vilkår', 'terms')}</span>{tr(' og ', ' and ')}<span style={{ fontWeight: 500, color: 'rgba(255,255,255,.9)', cursor: 'pointer', textUnderlineOffset: 2 }}>{tr('personvern', 'privacy policy')}</span>.</div>
        </div>
      </div>
    </div>
  );
}

/* ===================== GAMIFIED ONBOARDING ===================== */
/* one-time injection of the playful motion vocabulary used below */
(function () {
  if (typeof document === 'undefined' || document.getElementById('ob-gamify-styles')) return;
  const s = document.createElement('style');
  s.id = 'ob-gamify-styles';
  s.textContent = `
    @keyframes obSpark { 0% { opacity:1; transform:translate(0,0) scale(1); } 100% { opacity:0; transform:translate(var(--tx,0),var(--ty,0)) scale(.3); } }
    @keyframes obPing  { 0% { opacity:.5; transform:scale(.35); } 75% { opacity:0; } 100% { opacity:0; transform:scale(1.9); } }
    @keyframes obPop   { 0% { opacity:0; transform:scale(.4); } 62% { opacity:1; transform:scale(1.14); } 100% { transform:scale(1); } }
    @keyframes obRiseIn{ from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:none; } }
    @media (prefers-reduced-motion: no-preference) {
      .ob-pop { animation: obPop .5s var(--ease-calm) both; }
      .ob-rise { animation: obRiseIn .5s var(--ease-calm) both; }
    }`;
  document.head.appendChild(s);
})();

const OB_GENDERS = [
  { id: 'Kvinne', ic: 'venus' }, { id: 'Mann', ic: 'mars' },
  { id: 'Ikke-binær', ic: 'venus-and-mars' }, { id: 'Ønsker ikke å oppgi', ic: 'circle-dashed' },
];
const OB_GOALS = [
  { id: 'Mindre stress', ic: 'wind', c: '#8167C2' },
  { id: 'Bedre søvn', ic: 'moon', c: '#5B57A6' },
  { id: 'Mer indre ro', ic: 'waves', c: '#4FA3B5' },
  { id: 'Mer energi', ic: 'sun', c: '#E3A857' },
  { id: 'Bedre fokus', ic: 'target', c: '#4F6BD0' },
];
const OB_WEARABLES = [
  { id: 'apple', name: 'Apple Watch', ic: 'watch', c: '#3B3C51' },
  { id: 'oura', name: 'Oura Ring', ic: 'circle-dot', c: '#6F69BE' },
  { id: 'whoop', name: 'WHOOP', ic: 'activity', c: '#5B57A6' },
  { id: 'garmin', name: 'Garmin', ic: 'watch', c: '#4F6BD0' },
  { id: 'fitbit', name: 'Fitbit', ic: 'heart-pulse', c: '#4FA3B5' },
  { id: 'samsung', name: 'Galaxy Watch', ic: 'watch', c: '#8167C2' },
];
const OB_GENDER_EN = { 'Kvinne': 'Woman', 'Mann': 'Man', 'Ikke-binær': 'Non-binary', 'Ønsker ikke å oppgi': 'Prefer not to say' };
const OB_GOAL_EN = { 'Mindre stress': 'Less stress', 'Bedre søvn': 'Better sleep', 'Mer indre ro': 'More inner calm', 'Mer energi': 'More energy', 'Bedre fokus': 'Better focus' };

/* ---- a one-shot radial spark burst, replayed whenever `trigger` changes ---- */
function ObBurst({ trigger, color = '#C0B0F5', count = 10 }) {
  const [on, setOn] = React.useState(0);
  React.useEffect(() => {
    if (!trigger) return;
    setOn(trigger);
    const t = setTimeout(() => setOn(0), 660);
    return () => clearTimeout(t);
  }, [trigger]);
  if (!on) return null;
  return (
    <div key={on} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', display: 'grid', placeItems: 'center', zIndex: 6 }}>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2, d = 24 + (i % 3) * 11;
        return <span key={i} style={{ position: 'absolute', width: 6, height: 6, borderRadius: '50%', background: color,
          boxShadow: `0 0 8px ${color}`, '--tx': Math.cos(a) * d + 'px', '--ty': Math.sin(a) * d + 'px',
          animation: 'obSpark .64s var(--ease-calm) forwards' }} />;
      })}
    </div>
  );
}

/* ---- the living "Vibe-kjerne": grows in size, brightness, rings and
   orbiting goal-coloured motes as the onboarding progresses ---- */
function VibeCore({ level = 0, motes = [], size = 66, talking = false }) {
  const lvl = Math.min(level, 5);
  const glow = 0.32 + lvl * 0.12;
  const orbit = size * 0.82;
  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'grid', placeItems: 'center' }}>
      <div className="vibe-breathe" style={{ position: 'absolute', width: size * 1.55, height: size * 1.55, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(192,176,245,${glow}), rgba(230,183,224,${glow * 0.6}) 50%, transparent 72%)`, filter: 'blur(5px)' }} />
      {lvl >= 1 && <div className="vibe-navspin" style={{ position: 'absolute', width: size * 1.06, height: size * 1.06, borderRadius: '50%',
        background: 'conic-gradient(from 0deg, rgba(154,161,219,0), rgba(192,176,245,.5), rgba(230,183,224,.3), rgba(154,161,219,0))',
        filter: 'blur(5px)', opacity: .72, animationDuration: '12s' }} />}
      {lvl >= 2 && <div className="vibe-navspin" style={{ position: 'absolute', width: size * 0.96, height: size * 0.96, borderRadius: '50%',
        border: '1px solid rgba(111,105,190,.4)', animationDuration: '20s', animationDirection: 'reverse' }} />}
      {motes.map((c, i) => (
        <div key={i} className="vibe-navspin" style={{ position: 'absolute', width: orbit, height: orbit,
          animationDuration: (7 + i * 1.7) + 's', animationDelay: -(i * 1.4) + 's', animationDirection: i % 2 ? 'reverse' : 'normal' }}>
          <span style={{ position: 'absolute', top: -3, left: '50%', transform: 'translateX(-50%)', width: 7, height: 7, borderRadius: '50%',
            background: c, boxShadow: `0 0 9px ${c}` }} />
        </div>
      ))}
      <img className={talking ? 'vibe-pulse' : 'vibe-float'} src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt=""
        style={{ width: size * 0.56, position: 'relative', opacity: 0.68 + lvl * 0.07,
          filter: `drop-shadow(0 4px 14px rgba(120,110,200,${.28 + lvl * .08})) saturate(${.7 + lvl * .12})` }} />
    </div>
  );
}

function OnboardingFlow({ onComplete }) {
  const [step, setStep] = React.useState(0);          // 0 kjønn · 1 alder · 2 mål · 3 wearable · 4 oppsummering
  const [gender, setGender] = React.useState(null);
  const [age, setAge] = React.useState(28);
  const [goals, setGoals] = React.useState([]);
  const [wearable, setWearable] = React.useState(null);   // device id once connected
  const [pairing, setPairing] = React.useState(null);     // null | {dev, phase:'scan'|'done'}
  const [burst, setBurst] = React.useState({ k: 0, id: null, c: '#C0B0F5' });
  const [fill, setFill] = React.useState(8);
  const total = 4;

  const next = () => setStep(s => s + 1);
  const back = () => { if (pairing) { setPairing(null); return; } setStep(s => Math.max(0, s - 1)); };
  const fire = (id, c) => setBurst({ k: Date.now(), id, c });
  const pickGender = (id) => { setGender(id); fire(id, '#C0B0F5'); setTimeout(next, 520); };
  const toggleGoal = (x) => {
    setGoals(g => g.includes(x.id) ? g.filter(v => v !== x.id) : [...g, x.id]);
    if (!goals.includes(x.id)) fire(x.id, x.c);
  };

  const moteColors = goals.map(g => (OB_GOALS.find(x => x.id === g) || {}).c).filter(Boolean);
  const coreLevel = step >= 4 ? 5 : step;

  const LINES = [tr('La oss vekke din Vibe.', 'Let’s awaken your Vibe.'), tr('Fint — jeg blir kjent med deg.', 'Lovely — getting to know you.'), tr('Velg det som kaller på deg.', 'Choose what calls to you.'),
    wearable ? tr('Nå kjenner jeg pulsen din.', 'Now I can feel your pulse.') : tr('Siste steg — la oss koble til kroppen din.', 'Last step — let’s connect to your body.')];

  /* device pairing → scan, then connect */
  React.useEffect(() => {
    if (!pairing || pairing.phase !== 'scan') return;
    const t = setTimeout(() => { setPairing(p => p && { ...p, phase: 'done' }); setWearable(pairing.dev.id); }, 1700);
    return () => clearTimeout(t);
  }, [pairing]);

  /* finishing screen → animate the fill bar, then hand off */
  React.useEffect(() => {
    if (step !== 4) return;
    const f = setTimeout(() => setFill(100), 140);
    const t = setTimeout(() => onComplete && onComplete({ gender, age, goals, wearable }), 3400);
    return () => { clearTimeout(f); clearTimeout(t); };
  }, [step]);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <AmbientSky mode="day" />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '54px 26px 28px' }}>
        {/* progress · energy beads */}
        {step < 4 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            {step > 0 || pairing ? <BackBtn onClick={back} dark={false} /> : <span style={{ width: 40 }} />}
            <div style={{ flex: 1, display: 'flex', gap: 6 }}>
              {Array.from({ length: total }, (_, i) => (
                <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: 'var(--cream-deep)', overflow: 'hidden', position: 'relative' }}>
                  <div style={{ position: 'absolute', inset: 0, borderRadius: 3, background: 'var(--grad-brand)',
                    transform: i <= step ? 'scaleX(1)' : 'scaleX(0)', transformOrigin: 'left', transition: 'transform .55s var(--ease-calm)' }} />
                </div>
              ))}
            </div>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-3)', width: 34, textAlign: 'right' }}>{Math.min(step + 1, total)}/{total}</span>
          </div>
        )}

        {/* the evolving companion + its reactive line — present on every question step */}
        {step < 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, marginBottom: 14 }}>
            <VibeCore level={coreLevel} motes={moteColors} size={62} talking={!!pairing && pairing.phase === 'scan'} />
            <div key={step + (wearable || '')} className="ob-rise" style={{ fontFamily: 'var(--font-display)', fontStyle: 'normal', fontSize: 16, lineHeight: '24px',
              color: 'var(--brand-violet)', letterSpacing: '-.005em' }}>{LINES[step]}</div>
          </div>
        )}

        <div key={step} className="screen-swap" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          {/* ---- STEP 0 · KJØNN ---- */}
          {step === 0 && <>
            <ObTitle size={26} style={{ color: 'var(--ink)', textAlign: 'center' }}>{tr('Hvordan identifiserer du deg?', 'How do you identify?')}</ObTitle>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 22 }}>
              {OB_GENDERS.map(x => {
                const on = gender === x.id;
                return (
                  <button key={x.id} onClick={() => pickGender(x.id)} className="vibe-press" style={{ position: 'relative', cursor: 'pointer', borderRadius: 20, padding: '20px 14px',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 11, background: on ? 'var(--grad-brand-soft)' : 'var(--surface)',
                    border: on ? '1.5px solid var(--brand-lavender)' : '1px solid var(--hairline)', boxShadow: on ? '0 12px 30px -10px rgba(150,134,201,.4)' : 'var(--sh-sm)',
                    transform: on ? 'translateY(-2px)' : 'none', transition: 'all .35s var(--ease-calm)' }}>
                    <span style={{ width: 48, height: 48, borderRadius: '50%', display: 'grid', placeItems: 'center',
                      background: on ? 'var(--grad-brand)' : 'var(--c-guide-bg)', transition: 'background .35s' }}>
                      <Icon name={x.ic} size={22} color={on ? 'var(--on-brand)' : 'var(--brand-violet)'} /></span>
                    <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, color: 'var(--ink)', textAlign: 'center', lineHeight: '24px' }}>{tr(x.id, OB_GENDER_EN[x.id])}</span>
                    <ObBurst trigger={burst.id === x.id ? burst.k : 0} color={burst.c} />
                  </button>
                );
              })}
            </div>
          </>}

          {/* ---- STEP 1 · ALDER ---- */}
          {step === 1 && <>
            <ObTitle size={26} style={{ color: 'var(--ink)', textAlign: 'center' }}>{tr('Hvor gammel er du?', 'How old are you?')}</ObTitle>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
              <div className="vibe-float" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px',
                background: 'var(--grad-brand)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{age}</div>
              <div style={{ width: '100%', maxWidth: 282 }}>
                <input type="range" min="16" max="80" value={age} onChange={e => setAge(+e.target.value)}
                  style={{ width: '100%', accentColor: '#8E6FD0', height: 6 }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 8 }}>
                  <span>16</span><span>80</span></div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {[20, 30, 40, 50].map(a => (
                  <button key={a} onClick={() => setAge(a)} className="vibe-press" style={{ cursor: 'pointer', padding: '7px 15px', borderRadius: 'var(--r-pill)',
                    fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', border: '1px solid var(--hairline)',
                    background: 'var(--surface)', color: 'var(--ink-2)' }}>{a}+</button>
                ))}
              </div>
            </div>
            <button onClick={next} className="vibe-press" style={{ width: '100%', height: 54, border: 'none', cursor: 'pointer', borderRadius: 15,
              background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow)' }}>{tr('Neste', 'Next')}</button>
          </>}

          {/* ---- STEP 2 · MÅL ---- */}
          {step === 2 && <>
            <ObTitle size={26} style={{ color: 'var(--ink)', textAlign: 'center' }}>{tr('Hva ønsker du å oppnå?', 'What do you want to achieve?')}</ObTitle>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 5, textAlign: 'center' }}>{tr('Hvert valg gir kjernen din farge.', 'Each choice colours your core.')}</div>
            <div className="vibe-scroll" style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14, overflowY: 'auto', flex: 1, paddingBottom: 6 }}>
              {OB_GOALS.map(x => {
                const on = goals.includes(x.id);
                return (
                  <button key={x.id} onClick={() => toggleGoal(x)} className="vibe-press" style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer',
                    borderRadius: 18, padding: '13px 16px', background: on ? `color-mix(in srgb, ${x.c} 12%, var(--surface))` : 'var(--surface)',
                    border: on ? `1.5px solid ${x.c}` : '1px solid var(--hairline)', boxShadow: on ? `0 12px 28px -10px ${x.c}55` : 'var(--sh-sm)',
                    transform: on ? 'translateY(-1px)' : 'none', transition: 'all .3s var(--ease-calm)' }}>
                    <span style={{ width: 44, height: 44, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
                      background: on ? x.c : `${x.c}1f`, transition: 'background .3s' }}>
                      <Icon name={x.ic} size={21} color={on ? '#fff' : x.c} /></span>
                    <span style={{ flex: 1, textAlign: 'left', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr(x.id, OB_GOAL_EN[x.id])}</span>
                    <span style={{ width: 24, height: 24, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto',
                      border: on ? 'none' : '2px solid var(--hairline)', background: on ? x.c : 'transparent', transition: 'all .3s' }}>
                      {on && <Icon name="check" size={14} color="#fff" />}</span>
                    <ObBurst trigger={burst.id === x.id ? burst.k : 0} color={burst.c} />
                  </button>
                );
              })}
            </div>
            <button onClick={next} disabled={!goals.length} className="vibe-press" style={{ width: '100%', height: 54, border: 'none', cursor: goals.length ? 'pointer' : 'default',
              borderRadius: 15, background: goals.length ? 'var(--grad-brand)' : 'var(--cream-deep)', color: goals.length ? 'var(--on-brand)' : 'var(--ink-3)',
              fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: goals.length ? 'var(--sh-glow)' : 'none', transition: 'all .3s', marginTop: 6 }}>
              {goals.length ? tr('Fortsett · ' + goals.length + ' valgt', 'Continue · ' + goals.length + ' selected') : tr('Velg minst ett', 'Pick at least one')}</button>
          </>}

          {/* ---- STEP 3 · WEARABLE ---- */}
          {step === 3 && !pairing && <>
            <ObTitle size={26} style={{ color: 'var(--ink)', textAlign: 'center' }}>{tr('Koble til wearable', 'Connect a wearable')}</ObTitle>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', marginTop: 5, textAlign: 'center', lineHeight: '20px', maxWidth: 270, alignSelf: 'center' }}>
              {tr('Vibe leser søvn, puls og hvile automatisk — og tilpasser øktene dine i sanntid.', 'Vibe reads sleep, pulse and rest automatically — and adapts your sessions in real time.')}</div>
            <div className="vibe-scroll" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 11, marginTop: 16, overflowY: 'auto', flex: 1, paddingBottom: 4 }}>
              {OB_WEARABLES.map(d => {
                const linked = wearable === d.id;
                return (
                  <button key={d.id} onClick={() => setPairing({ dev: d, phase: 'scan' })} className="vibe-press" style={{ cursor: 'pointer', borderRadius: 18, padding: '16px 12px',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, background: 'var(--surface)',
                    border: linked ? `1.5px solid ${d.c}` : '1px solid var(--hairline)', boxShadow: linked ? `0 12px 28px -12px ${d.c}66` : 'var(--sh-sm)' }}>
                    <span style={{ width: 46, height: 46, borderRadius: 14, display: 'grid', placeItems: 'center', background: `${d.c}1a` }}>
                      <Icon name={d.ic} size={22} color={d.c} /></span>
                    <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)', textAlign: 'center' }}>{d.name}</span>
                    {linked && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--positive)' }}>
                      <Icon name="check" size={11} color="var(--positive)" />{tr('Tilkoblet', 'Connected')}</span>}
                  </button>
                );
              })}
            </div>
            <button onClick={next} className="vibe-press" style={{ width: '100%', height: 54, border: 'none', cursor: 'pointer', borderRadius: 15, marginTop: 8,
              background: wearable ? 'var(--grad-brand)' : 'var(--cream-deep)', color: wearable ? 'var(--on-brand)' : 'var(--ink-2)',
              fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: wearable ? 'var(--sh-glow)' : 'none', transition: 'all .3s' }}>
              {wearable ? tr('Fortsett', 'Continue') : tr('Hopp over for nå', 'Skip for now')}</button>
          </>}

          {/* ---- STEP 3 · WEARABLE — PAIRING ---- */}
          {step === 3 && pairing && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 4 }}>
              <div style={{ position: 'relative', width: 168, height: 168, display: 'grid', placeItems: 'center' }}>
                {pairing.phase === 'scan' && [0, 1, 2].map(i => (
                  <span key={i} style={{ position: 'absolute', width: 168, height: 168, borderRadius: '50%', border: `1.5px solid ${pairing.dev.c}`,
                    animation: 'obPing 1.7s var(--ease-calm) infinite', animationDelay: (i * 0.45) + 's' }} />
                ))}
                <span className={pairing.phase === 'done' ? 'ob-pop' : ''} style={{ position: 'relative', width: 92, height: 92, borderRadius: '50%', display: 'grid', placeItems: 'center',
                  background: pairing.phase === 'done' ? 'var(--positive)' : `${pairing.dev.c}1a`,
                  boxShadow: pairing.phase === 'done' ? '0 14px 34px -10px rgba(46,158,143,.6)' : 'none', transition: 'background .4s' }}>
                  <Icon name={pairing.phase === 'done' ? 'check' : pairing.dev.ic} size={40} color={pairing.phase === 'done' ? '#fff' : pairing.dev.c} />
                </span>
                {pairing.phase === 'done' && <ObBurst trigger={pairing.dev.id + 'done'} color={pairing.dev.c} count={12} />}
              </div>

              {pairing.phase === 'scan' ? <>
                <ObTitle size={23} style={{ color: 'var(--ink)', marginTop: 22 }}>{tr('Søker etter ', 'Searching for ')}{pairing.dev.name}</ObTitle>
                <div style={{ display: 'flex', gap: 5, marginTop: 12 }}>
                  {[0, 1, 2].map(i => <span key={i} className="vibe-dot" style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--brand-violet)', animationDelay: (i * 0.18) + 's' }} />)}
                </div>
              </> : <>
                <ObTitle size={23} style={{ color: 'var(--ink)', marginTop: 22 }}>{pairing.dev.name}{tr(' tilkoblet', ' connected')}</ObTitle>
                <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', marginTop: 8, maxWidth: 250, lineHeight: '20px' }}>
                  {tr('Henter puls, søvn og hvile — Vibe stemmer øktene etter dagsformen din.', 'Fetching pulse, sleep and rest — Vibe tunes your sessions to your daily form.')}</p>
                <button onClick={() => { setPairing(null); next(); }} className="vibe-press" style={{ marginTop: 24, padding: '15px 40px', border: 'none', cursor: 'pointer', borderRadius: 15,
                  background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow)' }}>{tr('Fortsett', 'Continue')}</button>
              </>}
            </div>
          )}

          {/* ---- STEP 4 · OPPSUMMERING ---- */}
          {step === 4 && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
              <VibeCore level={5} motes={moteColors} size={138} talking />
              <ObTitle size={27} italic style={{ color: 'var(--ink)', marginTop: 22, maxWidth: 280 }}>{tr('Din Vibe er vekket.', 'Your Vibe is awake.')}</ObTitle>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, color: 'var(--ink-2)', marginTop: 10, maxWidth: 290, lineHeight: '24px' }}>
                {tr('Vi stemmer øktene dine etter ', 'We’ll tune your sessions to ')}{goals.length ? goals.map(g => tr(g, OB_GOAL_EN[g]).toLowerCase()).join(', ') : tr('dine behov', 'your needs')}.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 16, maxWidth: 300 }}>
                {goals.map(g => {
                  const gd = OB_GOALS.find(x => x.id === g) || {};
                  return (
                    <span key={g} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 13px', borderRadius: 'var(--r-pill)',
                      background: `color-mix(in srgb, ${gd.c} 14%, transparent)`, border: `1px solid ${gd.c}`, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: gd.c }}>
                      <Icon name={gd.ic} size={13} color={gd.c} />{tr(g, OB_GOAL_EN[g])}</span>
                  );
                })}
                {wearable && (() => {
                  const d = OB_WEARABLES.find(x => x.id === wearable) || {};
                  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 13px', borderRadius: 'var(--r-pill)',
                    background: `color-mix(in srgb, ${d.c} 14%, transparent)`, border: `1px solid ${d.c}`, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: d.c }}>
                    <Icon name={d.ic} size={13} color={d.c} />{d.name}</span>;
                })()}
              </div>
              <div style={{ width: 200, height: 5, borderRadius: 3, background: 'var(--cream-deep)', overflow: 'hidden', marginTop: 28 }}>
                <div style={{ height: '100%', borderRadius: 3, background: 'var(--grad-brand)', width: fill + '%', transition: 'width 3.1s var(--ease-calm)' }} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ===================== ONBOARDING CEREMONY =====================
   A short, tactile, gamified "stemningssettende" ritual shown right
   after login — no forms, no questions. Three beats:
     1) Pust deg inn  — hold-to-breathe; the aurora brightens on inhale
        and releases on exhale, with haptics + a swelling ambient tone.
     2) Hva Vibe er    — a calm sentence between breaths.
     3) Velkommen inn  — the aurora blooms; you step into the app.
   ============================================================ */
(function () {
  if (typeof document === 'undefined' || document.getElementById('ob-ceremony-styles')) return;
  const s = document.createElement('style');
  s.id = 'ob-ceremony-styles';
  s.textContent = `
    @keyframes cerDriftA { 0%,100% { transform: translate(-7%,2%) rotate(-8deg) scaleY(1); } 50% { transform: translate(9%,-4%) rotate(-4deg) scaleY(1.1); } }
    @keyframes cerDriftB { 0%,100% { transform: translate(6%,-2%) rotate(7deg) scaleY(1.06); } 50% { transform: translate(-8%,3%) rotate(3deg) scaleY(.94); } }
    @keyframes cerDriftC { 0%,100% { transform: translate(-3%,3%) rotate(-3deg); } 50% { transform: translate(7%,-3%) rotate(4deg); } }
    @keyframes cerHint   { 0%,100% { opacity:.55; } 50% { opacity:1; } }
    @keyframes cerBloom  { 0% { opacity:0; transform:scale(.5); } 60% { opacity:.9; } 100% { opacity:.7; transform:scale(1); } }
    @keyframes cerFadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:none; } }
    @keyframes obSheetUp { from { transform:translateY(105%); } to { transform:none; } }
    @keyframes obScrimIn { from { opacity:0; } to { opacity:1; } }
    @keyframes wvCapIn { from { opacity:0; transform:translateY(5px); } to { opacity:1; transform:none; } }
    @media (prefers-reduced-motion: no-preference) {
      .cer-fade { animation: cerFadeUp .9s var(--ease-calm) both; }
    }`;
  document.head.appendChild(s);
})();

const haptic = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} };

/* slow, blurred aurora curtains over night — brightness driven by --b (0..1) */
function CeremonyAurora() {
  const motes = React.useMemo(() => Array.from({ length: 22 }, (_, i) => {
    const a = (i / 22) * Math.PI * 2, r = 70 + (i * 53 % 78);
    return { x: Math.cos(a) * r, y: Math.sin(a) * r, s: 2 + (i % 3), o: .4 + (i % 4) * .14 };
  }), []);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden',
      background: 'radial-gradient(120% 90% at 50% 18%, #18204a 0%, #0e1330 48%, #080a1c 100%)' }}>
      {/* brightness/saturation reacts to the breath */}
      <div style={{ position: 'absolute', inset: '-12%', filter: 'saturate(calc(.55 + 1.1 * var(--b))) brightness(calc(.72 + .6 * var(--b)))',
        transition: 'filter .12s linear' }}>
        <div style={{ position: 'absolute', left: '4%', top: '-22%', width: '46%', height: '150%', borderRadius: '50%',
          mixBlendMode: 'screen', filter: 'blur(34px)', animation: 'cerDriftA 17s ease-in-out infinite',
          background: 'linear-gradient(180deg, transparent, rgba(90,232,224,.55) 38%, rgba(120,210,222,.32) 62%, transparent)' }} />
        <div style={{ position: 'absolute', left: '34%', top: '-26%', width: '40%', height: '156%', borderRadius: '50%',
          mixBlendMode: 'screen', filter: 'blur(38px)', animation: 'cerDriftB 21s ease-in-out infinite',
          background: 'linear-gradient(180deg, transparent, rgba(192,176,245,.6) 40%, rgba(168,164,227,.3) 66%, transparent)' }} />
        <div style={{ position: 'absolute', left: '58%', top: '-20%', width: '44%', height: '150%', borderRadius: '50%',
          mixBlendMode: 'screen', filter: 'blur(34px)', animation: 'cerDriftC 24s ease-in-out infinite',
          background: 'linear-gradient(180deg, transparent, rgba(154,161,219,.55) 38%, rgba(230,183,224,.3) 64%, transparent)' }} />
      </div>
      {/* central glow that pulls in with the breath */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: 380, height: 380, transform: 'translate(-50%,-50%)',
        borderRadius: '50%', pointerEvents: 'none', filter: 'blur(8px)', opacity: 'calc(.12 + .7 * var(--b))', transition: 'opacity .12s linear',
        background: 'radial-gradient(circle, rgba(204,230,250,.7), rgba(160,170,235,.4) 42%, transparent 70%)' }} />
      {/* light motes — the container scales inward on inhale, outward on exhale */}
      <div className="vibe-navspin" style={{ position: 'absolute', top: '50%', left: '50%', width: 0, height: 0, animationDuration: '38s' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, transform: 'translate(-50%,-50%) scale(calc(1.18 - .52 * var(--b)))',
          opacity: 'calc(.22 + .72 * var(--b))', transition: 'transform .12s linear, opacity .12s linear' }}>
          {motes.map((m, i) => (
            <span key={i} style={{ position: 'absolute', left: m.x, top: m.y, width: m.s, height: m.s, borderRadius: '50%',
              background: 'rgba(220,236,255,' + m.o + ')', boxShadow: '0 0 6px rgba(180,210,255,.7)' }} />
          ))}
        </div>
      </div>
    </div>
  );
}

const CER_BREATH = [['pust inn', 5], ['pust ut', 5]];   // stable ref so the orb's clock never churns

function OnboardingCeremony({ onComplete }) {
  const [screen, setScreen] = React.useState('breath');   // breath · about · welcome
  const [cycle, setCycle] = React.useState(0);
  const [phase, setPhase] = React.useState(0);            // 0 = pust inn · 1 = pust ut
  const TARGET = 3;

  const rootRef = React.useRef(null);
  const bRef = React.useRef(0);          // breath 0..1 (drives the reactive aurora)
  const modeRef = React.useRef('breath');
  const targetRef = React.useRef(0.36);
  const doneRef = React.useRef(false);
  const startedRef = React.useRef(false); // skip the very first phase callback
  const lastPhaseRef = React.useRef(-1);  // only count a real exhale→inhale transition
  const audioRef = React.useRef(null);
  const rafRef = React.useRef(null);

  const finishBreath = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    haptic([14, 60, 24]);
    modeRef.current = 'settle'; targetRef.current = 0.34;
    setTimeout(() => setScreen('about'), 420);
  };

  const ensureAudio = () => {
    if (audioRef.current) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
      const ctx = new Ctx();
      const g = ctx.createGain(); g.gain.value = 0.0001;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 540;
      const o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = 110;
      const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 164.81;
      o1.connect(lp); o2.connect(lp); lp.connect(g); g.connect(ctx.destination);
      o1.start(); o2.start();
      audioRef.current = { ctx, g, o1, o2 };
    } catch (e) {}
  };

  React.useEffect(() => {
    ensureAudio();
    const start = performance.now();
    const PER = 10000;                                  // coherent 5·5 — matches the app's breath section
    const tick = (now) => {
      if (modeRef.current === 'breath') {
        const t = ((now - start) % PER) / PER;          // 0..1 through the cycle
        bRef.current = t < 0.5 ? t * 2 : (1 - t) * 2;   // triangle: brighten on inhale, release on exhale
      } else {
        bRef.current = bRef.current + (targetRef.current - bRef.current) * 0.05;
      }
      if (rootRef.current) rootRef.current.style.setProperty('--b', bRef.current.toFixed(3));
      const a = audioRef.current; if (a) { try { a.g.gain.value = 0.0001 + bRef.current * 0.05; } catch (e) {} }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      const a = audioRef.current; if (a) { try { a.o1.stop(); a.o2.stop(); a.ctx.close(); } catch (e) {} audioRef.current = null; }
    };
  }, []);

  // the app's BrthOrb owns the breath clock + the dot orbiting the ring; it reports each phase change here
  const handlePhase = React.useCallback((k) => {
    setPhase(k);
    haptic(8);
    // a completed cycle = exhale (1) → inhale (0)
    if (k === 0 && lastPhaseRef.current === 1) {
      setCycle(c => { const nc = c + 1; if (nc >= TARGET) finishBreath(); return nc; });
    }
    lastPhaseRef.current = k;
  }, []);

  const goWelcome = () => { modeRef.current = 'settle'; targetRef.current = 0.92; haptic([12, 40, 90]); skip(); };
  const skip = () => { doneRef.current = true; onComplete && onComplete(); };

  const titles = [tr('Pust med oss et øyeblikk.', 'Breathe with us for a moment.'), tr('Bra. Én gang til.', 'Good. Once more.'), tr('Nydelig — siste pust.', 'Beautiful — last breath.')];

  return (
    <div ref={rootRef} style={{ position: 'absolute', inset: 0, overflow: 'hidden', color: '#fff', '--b': 0, touchAction: 'none', userSelect: 'none' }}>
      <CeremonyAurora />
      <div style={{ position: 'absolute', top: 54, left: 22, zIndex: 6 }}><LangToggle dark /></div>

      {/* ---------- SCREEN 1 · PUST ---------- */}
      {screen === 'breath' && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', padding: '60px 30px', textAlign: 'center' }}>
          <div className="cer-fade" style={{ position: 'absolute', top: 122, left: 0, right: 0, padding: '0 36px',
            fontFamily: 'var(--font-display)', fontStyle: 'normal', fontSize: 20, lineHeight: '28px', letterSpacing: '-.01em',
            color: '#fff', textShadow: '0 2px 18px rgba(10,16,40,.6)' }}>{titles[Math.min(cycle, TARGET - 1)]}</div>

          {/* breathing orb — the exact component from the app's breath section: full guide track, phase ticks, the dot orbiting the ring, the breathing brand mark */}
          <BrthOrb phases={CER_BREATH} accent="#7F93D6" playing onPhase={handlePhase} />

          <div className="cer-fade" style={{ position: 'absolute', bottom: 132, left: 0, right: 0,
            fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, letterSpacing: '.02em', color: 'rgba(255,255,255,.92)' }}>{phase === 0 ? tr('Pust inn …', 'Breathe in …') : tr('Pust ut …', 'Breathe out …')}</div>

          {/* breath progress dots */}
          <div style={{ position: 'absolute', bottom: 96, left: 0, right: 0, display: 'flex', gap: 8, justifyContent: 'center' }}>
            {Array.from({ length: TARGET }, (_, i) => (
              <span key={i} style={{ width: 7, height: 7, borderRadius: '50%', transition: 'all .5s var(--ease-calm)',
                background: i < cycle ? '#BFE9FF' : 'rgba(255,255,255,.28)',
                boxShadow: i < cycle ? '0 0 8px rgba(160,220,255,.8)' : 'none', transform: i < cycle ? 'scale(1.25)' : 'none' }} />
            ))}
          </div>
        </div>
      )}

      {/* ---------- SCREEN 2 · HVA VIBE ER ---------- */}
      {screen === 'about' && (
        <div key="about" style={{ position: 'absolute', inset: 0, zIndex: 3, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', padding: '60px 38px', textAlign: 'center' }}>
          <img src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="" className="vibe-float cer-fade"
            style={{ width: 52, opacity: .9, filter: 'drop-shadow(0 6px 22px rgba(150,180,255,.55))', animationDelay: '.05s' }} />
          <div className="cer-fade" style={{ marginTop: 26, fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px',
            letterSpacing: '-.01em', maxWidth: 300, textShadow: '0 2px 18px rgba(10,16,40,.5)', animationDelay: '.25s' }}>
            {tr('Vibe er pusterommet ditt — for ', 'Vibe is your breathing room — for ')}<span style={{ fontStyle: 'normal', color: '#CBE6FF' }}>{tr('ro', 'calm')}</span>{tr(', bedre søvn og en roligere hverdag.', ', better sleep and a gentler everyday.')}</div>
          <button onClick={goWelcome} className="vibe-press cer-fade" style={{ marginTop: 40, padding: '16px 50px', border: 'none', cursor: 'pointer',
            borderRadius: 'var(--r-pill)', background: 'rgba(255,255,255,.92)', color: 'var(--ink)', fontFamily: 'var(--font-ui)', fontWeight: 500,
            fontSize: 16, lineHeight: '24px', boxShadow: '0 14px 38px rgba(140,170,240,.45)', animationDelay: '.5s' }}>{tr('Gå inn', 'Step inside')}</button>
        </div>
      )}

      {/* discreet skip — breath + about only */}
      {screen !== 'welcome' && (
        <button onClick={skip} style={{ position: 'absolute', top: 54, right: 22, zIndex: 5, background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'rgba(255,255,255,.72)', padding: 8 }}>{tr('Hopp over', 'Skip')}</button>
      )}
    </div>
  );
}

/* ---- elegant bottom-sheet inviting the user to connect a wearable
   (Vibe Future only — shown a beat after landing in the app) ---- */
function WearablePrompt({ onConnect, onLater }) {
  const [leaving, setLeaving] = React.useState(false);
  const close = (cb) => { setLeaving(true); setTimeout(() => cb && cb(), 360); };
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 70, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={() => close(onLater)} style={{ position: 'absolute', inset: 0, background: 'rgba(12,16,32,.46)',
        backdropFilter: 'blur(2px)', opacity: leaving ? 0 : 1, transition: 'opacity .36s var(--ease-calm)', animation: 'obScrimIn .36s var(--ease-calm)' }} />
      <div style={{ position: 'relative', borderTopLeftRadius: 28, borderTopRightRadius: 28, overflow: 'hidden',
        background: 'var(--cream-hi)', boxShadow: '0 -18px 50px rgba(16,28,60,.3)',
        transform: leaving ? 'translateY(105%)' : 'none', transition: 'transform .36s var(--ease-calm)', animation: 'obSheetUp .5s var(--ease-calm)' }}>
        {/* drag handle */}
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 42, height: 5, borderRadius: 3,
          zIndex: 3, background: 'rgba(120,120,150,.28)' }} />
        {/* aurora cap — softer, richer, fading into the sheet */}
        <div style={{ position: 'relative', height: 150, overflow: 'hidden',
          background: 'linear-gradient(165deg, #20284f 0%, #2c2c63 48%, #3a2b5c 100%)' }}>
          <div style={{ position: 'absolute', left: '4%', top: '-46%', width: '52%', height: '188%', borderRadius: '50%', mixBlendMode: 'screen',
            filter: 'blur(30px)', background: 'linear-gradient(180deg, transparent, rgba(120,224,220,.6), transparent)', animation: 'cerDriftA 16s ease-in-out infinite' }} />
          <div style={{ position: 'absolute', left: '40%', top: '-50%', width: '50%', height: '192%', borderRadius: '50%', mixBlendMode: 'screen',
            filter: 'blur(32px)', background: 'linear-gradient(180deg, transparent, rgba(192,176,245,.7), transparent)', animation: 'cerDriftB 20s ease-in-out infinite' }} />
          <div style={{ position: 'absolute', left: '64%', top: '-44%', width: '46%', height: '184%', borderRadius: '50%', mixBlendMode: 'screen',
            filter: 'blur(30px)', background: 'linear-gradient(180deg, transparent, rgba(230,183,224,.5), transparent)', animation: 'cerDriftC 23s ease-in-out infinite' }} />
          {/* watch glyph — app-standard frosted-glass disc */}
          <div style={{ position: 'absolute', bottom: 22, left: '50%', transform: 'translateX(-50%)', width: 70, height: 70, borderRadius: '50%',
            display: 'grid', placeItems: 'center',
            background: 'radial-gradient(circle, rgba(255,255,255,.1) 0%, rgba(255,255,255,.05) 58%, transparent 80%)',
            backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)',
            border: '1px solid rgba(255,255,255,.3)',
            boxShadow: 'inset 0 1px 14px rgba(255,255,255,.28), 0 8px 24px rgba(8,12,24,.26)' }}>
            <Icon name="watch" size={28} color="#fff" />
          </div>
          {/* soft blend into the sheet so the edge isn't hard */}
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 46,
            background: 'linear-gradient(to bottom, transparent, var(--cream-hi))' }} />
        </div>
        <div style={{ padding: '18px 26px 34px' }}>
          <ObTitle size={23} style={{ color: 'var(--ink)', textAlign: 'center' }}>{tr('Koble til wearablen din', 'Connect your wearable')}</ObTitle>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', marginTop: 9, textAlign: 'center', maxWidth: 300, marginLeft: 'auto', marginRight: 'auto' }}>
            {tr('Se hvordan Vibe påvirker kroppen din — søvn, puls og hvile, samlet ett sted.', 'See how Vibe affects your body — sleep, pulse and rest, all in one place.')}</p>
          <button onClick={() => close(onConnect)} className="vibe-press" style={{ width: '100%', height: 54, marginTop: 22, border: 'none', cursor: 'pointer',
            borderRadius: 15, background: 'linear-gradient(120deg, #8A8FD4 0%, #6F69BE 52%, #8E6FD0 100%)', color: '#fff',
            fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', letterSpacing: '.01em', boxShadow: '0 12px 30px -8px rgba(111,105,190,.6)' }}>
            {tr('Koble til', 'Connect')}</button>
          <button onClick={() => close(onLater)} className="vibe-press" style={{ width: '100%', marginTop: 6, padding: 13, border: 'none', cursor: 'pointer',
            background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Kanskje senere', 'Maybe later')}</button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { LoginScreen, OnboardingFlow, OnboardingCeremony, WearablePrompt, OB_GOALS });
