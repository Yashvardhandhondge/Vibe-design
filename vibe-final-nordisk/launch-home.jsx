/* ============================================================
   VIBE Launch — hjemskjermen etter lanseringsstrukturen:
   sentrert merke + hilsen → sesongfokus → fordeling (ringer) →
   «Hva trenger du akkurat nå?» → dagens ene praksis → Innblikk
   (reel-videoene) → fire enkle øvelser. Veiviseren (orben, stille
   justering, ritual/veileder-kort) møter brukeren der de er.
   Gjenbruker alt fra new-home.jsx — kun strukturen er ny.
   ============================================================ */
(function () {
  if (typeof document === 'undefined' || document.getElementById('lh-kf')) return;
  const st = document.createElement('style'); st.id = 'lh-kf';
  st.textContent =
    '@keyframes lhRise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}' +
    '@keyframes lhMark{0%{opacity:0;transform:scale(.7) rotate(-14deg)}60%{opacity:1;transform:scale(1.05) rotate(2deg)}100%{opacity:1;transform:scale(1) rotate(0)}}' +
    '@keyframes lhWord{from{opacity:0;letter-spacing:.9em}to{opacity:1;letter-spacing:.34em}}' +
    '@keyframes lhSeen{0%{opacity:0;filter:blur(6px);transform:translateY(6px)}100%{opacity:1;filter:blur(0);transform:none}}' +
    '@keyframes lhGlow{0%,100%{opacity:.35;transform:scale(.94)}50%{opacity:.7;transform:scale(1.08)}}' +
    '@keyframes lhOrbit{from{transform:rotate(0)}to{transform:rotate(360deg)}}' +
    '@keyframes lhOrbitDot{0%,100%{transform:scale(.7);opacity:.55}50%{transform:scale(1.15);opacity:1}}' +
    '@keyframes lhRipple{0%{transform:scale(.92);opacity:.55}70%{opacity:.12}100%{transform:scale(1.65);opacity:0}}' +
    '@keyframes lhEnter{0%{opacity:0;transform:scale(.6) rotate(-30deg)}65%{opacity:1;transform:scale(1.06) rotate(3deg)}100%{opacity:1;transform:none}}' +
    '@keyframes lhSeasonSweep{0%{transform:translateX(-140%) skewX(-12deg);opacity:0}12%{opacity:1}60%{transform:translateX(320%) skewX(-12deg);opacity:0}100%{transform:translateX(320%) skewX(-12deg);opacity:0}}' +
    '.lh-rise,.lh-mark,.lh-word,.lh-seen{opacity:1}' +
    '@media (prefers-reduced-motion: no-preference){' +
      '.lh-rise{animation:lhRise .9s var(--ease-calm) both}' +
      '.lh-seasonsweep{animation:lhSeasonSweep 9s var(--ease-calm) infinite}' +
      '.lh-mark{animation:lhMark 1.3s var(--ease-calm) both}' +
      '.lh-word{animation:lhWord 1.2s var(--ease-calm) .35s both}' +
      '.lh-seen{animation:lhSeen 1.1s var(--ease-calm) both}' +
      '.lh-glow{animation:lhGlow 7s ease-in-out infinite}' +
      '.lh-orbit{animation:lhOrbit 18s linear infinite}' +
      '.lh-orbit-dot{animation:lhOrbitDot 3.6s ease-in-out infinite}' +
      '.lh-ripple{animation:lhRipple 3.8s cubic-bezier(.2,.6,.3,1) infinite}' +
      '.lh-enter{animation:lhEnter 1.4s cubic-bezier(.34,1.35,.4,1) both}' +
      '.lh-star{animation:lhStar ease-in-out infinite}' +
      '.lh-drift{animation:lhDrift ease-in-out infinite alternate}' +
      '.lh-cloud{animation:lhCloud linear infinite}' +
      '.lh-sun{animation:lhSun 14s ease-in-out infinite}' +
      '.lh-veil{animation:lhVeil ease-in-out infinite alternate}}' +
    /* stjerner: rolig glimt (aldri av/på), skyer: langsom drift, sol: myk puls — ingen striper, ingen strobe */
    '@keyframes lhStar{0%,100%{opacity:var(--lo,.35);transform:scale(.9)}50%{opacity:var(--hi,.9);transform:scale(1.08)}}' +
    '@keyframes lhDrift{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(var(--dx,30px),var(--dy,-16px),0) scale(1.06)}}' +
    '@keyframes lhCloud{from{transform:translateX(-40%)}to{transform:translateX(520%)}}' +
    '@keyframes lhSun{0%,100%{transform:translate(-50%,-50%) scale(.96);opacity:.9}50%{transform:translate(-50%,-50%) scale(1.06);opacity:1}}' +
    '@keyframes lhVeil{from{transform:translateX(-4%) skewX(-3deg);opacity:var(--lo,.25)}to{transform:translateX(4%) skewX(3deg);opacity:var(--hi,.5)}}' +
    '@keyframes lhRain{from{transform:translate3d(0,-60px,0) rotate(var(--slant,8deg));opacity:0}8%{opacity:var(--o,.6)}92%{opacity:var(--o,.6)}to{transform:translate3d(var(--rx,-60px),var(--fh,820px),0) rotate(var(--slant,8deg));opacity:0}}' +
    '@media (prefers-reduced-motion: no-preference){.lh-rain{animation:lhRain linear infinite}}' +
    '.lh-rain{opacity:0}' +
    '.lh-star,.lh-drift,.lh-cloud,.lh-sun,.lh-veil,.lh-rain{will-change:transform,opacity}';
  document.head.appendChild(st);
})();

/* ---------- VÆR — overskyet / regn / snø, lagt som dybdelag over dag- eller natthimmelen ----------
   Skydekket ligger i tre dybder (fjernt: stort, uskarpt, sakte — nært: skarpere, raskere),
   nedbøren i to–tre dybder. Solen/stjernene dempes av et værslør så lyset blir diffust. */
const LH_WEATHER = { 'Klar': null, 'Overskyet': 'overcast', 'Regn': 'rain', 'Snø': 'snow' };
/* flaten under himmelen følger været — aldri blå under et grått skydekke */
const lhGround = (kind, night) => !kind ? 'var(--cream)'
  : night ? ({ overcast: '#151C2E', rain: '#101624', snow: '#1B2438' })[kind]
  : ({ overcast: '#CBD3DE', rain: '#BCC6D3', snow: '#E4E9F0' })[kind];
function LhCloudDeck({ night, light }) {
  const far = night ? 'rgba(52,62,86,.9)' : (light ? 'rgba(206,214,226,.95)' : 'rgba(150,162,182,.95)');
  const mid = night ? 'rgba(66,78,104,.92)' : (light ? 'rgba(226,232,240,.96)' : 'rgba(176,188,206,.96)');
  const near = night ? 'rgba(84,96,122,.94)' : (light ? 'rgba(242,246,250,.98)' : 'rgba(204,214,228,.98)');
  return (
    <React.Fragment>
      {/* skytak — sammenhengende dekke i toppen, driver umerkelig */}
      <div className="lh-drift" style={{ position: 'absolute', left: '-30%', right: '-30%', top: '-14%', height: '46%', '--dx': '34px', '--dy': '6px', animationDuration: '70s',
        background: `radial-gradient(40% 70% at 12% 30%, ${far}, transparent 70%), radial-gradient(38% 66% at 42% 22%, ${mid}, transparent 70%), radial-gradient(44% 72% at 72% 34%, ${far}, transparent 70%), radial-gradient(36% 64% at 96% 20%, ${mid}, transparent 70%)`, filter: 'blur(18px)' }} />
      <div className="lh-drift" style={{ position: 'absolute', left: '-30%', right: '-30%', top: '-4%', height: '40%', '--dx': '-40px', '--dy': '10px', animationDuration: '92s', animationDelay: '-30s',
        background: `radial-gradient(34% 60% at 26% 44%, ${near}, transparent 70%), radial-gradient(40% 66% at 60% 30%, ${near}, transparent 70%), radial-gradient(30% 56% at 88% 48%, ${mid}, transparent 70%)`, filter: 'blur(12px)' }} />
      {/* frittdrivende skydekke — de nære sprites er sterkt uskarpe og lyse, så de leses som en jevn, lav skyhimmel */}
      {(() => { const f = night ? 'brightness(.5) saturate(.5) contrast(.7)' : (light ? 'brightness(1.12) saturate(.5) contrast(.6)' : 'brightness(1.02) saturate(.45) contrast(.62)'); return (
        <React.Fragment>
          <LhCloud top="-4%" size={520} op={.55} dur={300} delay={-80} blur={26} src={2} filter={f} />
          <LhCloud top="6%" size={620} op={.6} dur={240} delay={-40} blur={22} src={1} filter={f} flip />
          <LhCloud top="14%" size={560} op={.5} dur={200} delay={-100} blur={18} src={0} filter={f} />
          <LhCloud top="-8%" size={640} op={.5} dur={260} delay={-20} blur={24} src={1} filter={f} />
          <LhCloud top="20%" size={500} op={.45} dur={220} delay={-130} blur={20} src={2} filter={f} flip />
        </React.Fragment>); })()}
    </React.Fragment>
  );
}
function LhRain({ n, seed, h, blur, op, dur, tone, slant = 8 }) {
  const drops = React.useMemo(() => Array.from({ length: n }, (_, i) => ({
    left: (i * 47 + seed * 13 + 3) % 100, dur: dur[0] + ((i * 7 + seed) % 10) / 10 * (dur[1] - dur[0]), delay: -(((i * 3 + seed) % 20) / 10) * dur[1],
  })), [n, seed]);
  return (
    <React.Fragment>
      {drops.map((d, i) => (
        <span key={i} className="lh-rain" style={{ position: 'absolute', left: d.left + '%', top: 0, width: 1.5, height: h, borderRadius: 2,
          background: `linear-gradient(to bottom, transparent, ${tone})`, filter: blur ? `blur(${blur}px)` : 'none',
          '--o': op, '--slant': slant + 'deg', '--rx': -(820 * Math.tan(slant * Math.PI / 180)) + 'px', '--fh': '820px',
          animationDuration: d.dur + 's', animationDelay: d.delay + 's' }} />
      ))}
    </React.Fragment>
  );
}
function LhWeatherLayer({ kind, night }) {
  if (!kind) return null;
  const light = kind === 'snow';
  /* værslør: demper sol/stjerner og gjør lyset diffust */
  const veil = night
    ? (kind === 'rain' ? 'linear-gradient(180deg, rgba(6,10,22,.8), rgba(22,30,50,.7) 60%, rgba(30,40,62,.6))'
      : kind === 'snow' ? 'linear-gradient(180deg, rgba(26,34,58,.7), rgba(44,54,82,.6) 60%, rgba(60,72,100,.5))'
      : 'linear-gradient(180deg, rgba(10,16,30,.78), rgba(30,38,60,.7) 60%, rgba(40,50,74,.6))')
    : (kind === 'rain' ? 'linear-gradient(180deg, rgba(74,88,110,.9), rgba(122,138,160,.86) 55%, rgba(160,174,192,.8))'
      : kind === 'snow' ? 'linear-gradient(180deg, rgba(150,164,186,.88), rgba(196,206,220,.86) 55%, rgba(222,228,236,.8))'
      : 'linear-gradient(180deg, rgba(96,112,136,.9), rgba(150,164,184,.86) 55%, rgba(186,198,212,.8))');
  const rainTone = night ? 'rgba(190,210,240,.75)' : 'rgba(235,242,252,.85)';
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', inset: 0, background: veil }} />
      {/* diffust lys bak skydekket — solen/månen anes som en lysning */}
      <div style={{ position: 'absolute', left: '72%', top: '12%', width: 340, height: 340, transform: 'translate(-50%,-50%)', borderRadius: '50%',
        background: night ? 'radial-gradient(circle, rgba(200,214,240,.22), transparent 60%)' : (light ? 'radial-gradient(circle, rgba(255,255,255,.7), transparent 60%)' : 'radial-gradient(circle, rgba(255,250,240,.42), transparent 60%)'), filter: 'blur(10px)' }} />
      <LhCloudDeck night={night} light={light} />
      {kind === 'rain' && <React.Fragment>
        <LhRain n={26} seed={1} h={12} blur={.7} op={.3} dur={[2.2, 3]} tone={rainTone} slant={7} />
        <LhRain n={22} seed={2} h={18} blur={.3} op={.5} dur={[1.6, 2.2]} tone={rainTone} slant={8} />
        <LhRain n={14} seed={3} h={26} blur={0} op={.75} dur={[1.15, 1.5]} tone={rainTone} slant={9} />
        {/* våt dis nederst */}
        <div className="lh-veil" style={{ position: 'absolute', left: '-10%', right: '-10%', bottom: '40%', height: '30%', '--lo': .25, '--hi': .45, animationDuration: '40s',
          background: `radial-gradient(70% 100% at 50% 100%, ${night ? 'rgba(120,140,180,.5)' : 'rgba(255,255,255,.6)'}, transparent 74%)`, filter: 'blur(22px)' }} />
      </React.Fragment>}
      {kind === 'snow' && <React.Fragment>
        <FallingBits n={18} kind="snow" colors={['#FFFFFF', '#E6EDF7']} height={700} blur={2.2} sizeScale={1.7} durScale={2.4} swayScale={1.6} op={.45} />
        <FallingBits n={24} kind="snow" colors={['#FFFFFF', '#EEF3FA', '#DCE6F4']} height={700} blur={.6} sizeScale={1.1} durScale={1.7} swayScale={1.3} op={.8} />
        <FallingBits n={12} kind="snow" colors={['#FFFFFF']} height={700} sizeScale={1.5} durScale={1.15} swayScale={1.1} op={.98} />
      </React.Fragment>}
    </div>
  );
}

/* LhStars / LhCloud / LhNightSky / LhDaySky bor i launch-sky.jsx (lastes etter denne) */
/* himmelen ligger FAST bak alt — kun modulene ruller over den (ekte dybde) */
function LhSky({ mode, fadeTop, soft, weather }) {
  const w = LH_WEATHER[weather] || null;
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <div className="vibe-sky-fade" style={{ position: 'absolute', inset: 0, opacity: mode === 'night' ? 1 : 0 }}><LhNightSky fadeTop={fadeTop} weather={w} /></div>
      <div className="vibe-sky-fade" style={{ position: 'absolute', inset: 0, opacity: mode === 'night' ? 0 : 1 }}><LhDaySky fadeTop={fadeTop} weather={w} /></div>
      {/* soft: de andre seksjonene — himmelen som dyp tønn bak innholdet, teksten holder kontrast */}
      {soft && <div style={{ position: 'absolute', inset: 0, background: `color-mix(in srgb, ${lhGround(w, mode === 'night')} ${mode === 'night' ? 42 : 58}%, transparent)`, transition: 'background .7s var(--ease-calm)' }} />}
    </div>
  );
}
/* dag ⇄ natt — kun to valg */
function LhModeSwitch({ mode, onChange, day }) {
  const idx = mode === 'night' ? 1 : 0;
  const grad = idx ? 'linear-gradient(140deg,#C9D6F2,#8FA9DC)' : 'linear-gradient(140deg,#FFE08A,#F2A93C)';
  return (
    <div role="radiogroup" aria-label={tr('Dag eller natt', 'Day or night')} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 2, padding: 3,
      borderRadius: 'var(--r-pill)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
      border: `1px solid ${day ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.22)'}`, background: day ? 'rgba(255,255,255,.5)' : 'rgba(12,20,44,.5)',
      boxShadow: '0 8px 20px -10px rgba(10,20,50,.45)' }}>
      <div aria-hidden style={{ position: 'absolute', top: 3, left: 3, width: 30, height: 30, borderRadius: '50%', background: grad, boxShadow: '0 2px 7px rgba(0,0,0,.28)',
        transform: `translateX(${idx * 32}px)`, transition: 'transform .42s cubic-bezier(.45,1.08,.45,1), background .35s var(--ease-calm)' }} />
      {[['day', 'sun'], ['night', 'moon']].map(([key, ic]) => {
        const on = (mode === 'night') === (key === 'night');
        return (
          <button key={key} onClick={() => onChange(key)} className="vibe-press" role="radio" aria-checked={on} aria-label={key}
            style={{ position: 'relative', zIndex: 1, width: 30, height: 30, borderRadius: '50%', border: 'none', cursor: 'pointer', padding: 0, display: 'grid', placeItems: 'center', background: 'transparent' }}>
            <Icon name={ic} size={15} color={on ? '#fff' : (day ? 'rgba(20,35,64,.55)' : 'rgba(255,255,255,.6)')} style={{ transition: 'color .3s var(--ease-calm)' }} />
          </button>
        );
      })}
    </div>
  );
}

/* dato-pillen — ekte dato, norsk/engelsk */
function lhDate() {
  try { return new Date().toLocaleDateString(window.LANG === 'en' ? 'en-GB' : 'nb-NO', { day: 'numeric', month: 'long' }); }
  catch (e) { return ''; }
}

/* ---------- sesongfokus — periodens indre tema, levende symbol + ukesti ---------- */
function LhSeasonBanner({ onOpen, minimal }) {
  const v = '#8E6FD0';
  const night = glNight();
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const Eye = (typeof LsEye !== 'undefined' ? LsEye : window.LsEye);
  const WEEK = 4, WEEKS = 8, LEVEL = 2;
  return (
    <div onClick={onOpen} className="vibe-press lh-rise" style={{ animationDelay: '.25s', marginTop: 14, padding: 1.5, cursor: 'pointer',
      borderRadius: 26, position: 'relative', overflow: 'hidden',
      background: `linear-gradient(135deg, ${v}66, #E6B7E055 40%, #96E8D244 70%, ${v}55)`,
      boxShadow: `0 22px 46px -24px ${v}88, 0 4px 12px rgba(43,42,106,.08)` }}>
      <div style={{ position: 'relative', borderRadius: 25, overflow: 'hidden', padding: minimal ? '14px 14px' : '15px 14px 13px', ...glass('auto'),
        background: night
          ? 'linear-gradient(140deg, rgba(34,26,56,.92), rgba(24,20,44,.92))'
          : `radial-gradient(120% 130% at 0% 100%, ${v}26, transparent 62%), radial-gradient(90% 120% at 100% 0%, #F6B17A22, transparent 60%), var(--surface)` }}>
        {/* langsomt lyssveip — periodens puls */}
        {!reduce && <span aria-hidden className="lh-seasonsweep" style={{ position: 'absolute', top: '-40%', bottom: '-40%', width: '45%', pointerEvents: 'none',
          background: `linear-gradient(100deg, transparent, ${night ? 'rgba(200,180,255,.14)' : 'rgba(255,255,255,.55)'}, transparent)` }} />}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 13 }}>
          {/* symbolet — samme levende øye som på periodeskjermen */}
          <div style={{ position: 'relative', width: 62, height: 62, flex: '0 0 auto', display: 'grid', placeItems: 'center' }}>
            <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', padding: 1.2,
              background: 'conic-gradient(from 0deg, #96E8D2, #B6D4F4, #C0B0F5, #E6B7E0, #F6B17A, #96E8D2)',
              WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', maskComposite: 'exclude',
              opacity: .75, animation: reduce ? 'none' : 'lsOrbit 26s linear infinite' }} />
            <span aria-hidden style={{ position: 'absolute', inset: 4, borderRadius: '50%', background: night ? 'rgba(255,255,255,.07)' : 'radial-gradient(circle at 50% 28%, #fff, #F4F0FC 70%)',
              border: `1px solid ${night ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.9)'}`, boxShadow: `0 10px 22px -12px ${v}aa, inset 0 1px 0 rgba(255,255,255,.9)` }} />
            {Eye ? <Eye level={LEVEL} size={50} glow={false} style={{ position: 'relative' }} />
              : <Icon name="eye" size={21} color={night ? '#C9B8F5' : v} style={{ position: 'relative' }} />}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: night ? '#C9B8F5' : v, whiteSpace: 'nowrap' }}>{tr('Sesongfokus', 'Season focus')}</span>
              {!minimal && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap',
                background: `color-mix(in srgb, ${v} 14%, transparent)`, border: `1px solid color-mix(in srgb, ${v} 28%, transparent)`,
                fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: night ? '#C9B8F5' : v }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: v, boxShadow: `0 0 7px ${v}`, animation: reduce ? 'none' : 'lsHalo 6s ease-in-out infinite' }} />{tr('Observere', 'Observe')}</span>}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--ink)', margin: '4px 0 3px', lineHeight: '28px' }}>{tr('Det indre øyet', 'The inner eye')}</div>
            <p style={{ margin: 0, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>
              {tr('Denne perioden retter vi blikket innover.', 'This period we turn our gaze inward.')}</p>
          </div>
          <span style={{ width: 32, height: 32, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', alignSelf: 'center',
            background: 'var(--grad-brand)', boxShadow: `0 10px 22px -10px ${v}cc` }}>
            <Icon name="chevron-right" size={15} color="#fff" /></span>
        </div>
        {/* ukestien — åtte uker, fire bak deg; ingen tellere, bare lys */}
        {!minimal && <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 5, marginTop: 12 }}>
          {Array.from({ length: WEEKS }, (_, i) => {
            const past = i < WEEK - 1, now = i === WEEK - 1;
            return <span key={i} style={{ flex: 1, height: now ? 5 : 3.5, borderRadius: 3,
              background: now ? 'var(--grad-brand)' : past ? `color-mix(in srgb, ${v} 55%, transparent)` : `color-mix(in srgb, var(--ink-3) 16%, transparent)`,
              boxShadow: now ? `0 0 12px ${v}aa` : 'none',
              animation: now && !reduce ? 'lsHalo 7s ease-in-out infinite' : 'none' }} />;
          })}
          <span style={{ marginLeft: 4, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{tr(`uke ${WEEK}/${WEEKS}`, `week ${WEEK}/${WEEKS}`)}</span>
        </div>}
      </div>
    </div>
  );
}

/* ---------- ukens fordeling — tre ringer (SVG-bue, tydelig farge, trykkbar) ---------- */
function LhRing({ value, c, c2, label, ic, onClick }) {
  const S = 72, SW = 7, R = S / 2 - SW / 2 - 6, C = 2 * Math.PI * R;
  const id = 'lhr' + label.replace(/\W/g, '');
  const night = glNight();
  const dome = night ? 'radial-gradient(120% 120% at 32% 24%, rgba(96,112,158,.6) 0%, rgba(38,50,84,.85) 60%, rgba(24,33,58,.92) 100%)' : 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)';
  const hi = night ? 'rgba(255,255,255,.3)' : '#fff';
  return (
    <button className="vibe-press" aria-label={label} onClick={onClick} style={{ background: 'transparent', border: 'none', padding: 0, cursor: onClick ? 'pointer' : 'default', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9 }}>
      <span style={{ position: 'relative', width: S, height: S, display: 'grid', placeItems: 'center', borderRadius: '50%', background: dome,
        border: night ? '1px solid rgba(255,255,255,.22)' : 'none',
        boxShadow: night ? `0 14px 28px -12px rgba(4,8,20,.8), inset 0 1.5px 0 ${hi}, inset 0 -4px 8px rgba(0,0,0,.35)` : `0 13px 24px -11px ${c}99, 0 3px 7px rgba(43,42,106,.16), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -4px 8px ${c}22` }}>
        <span aria-hidden className="lh-glow" style={{ position: 'absolute', inset: -12, borderRadius: '50%', background: `radial-gradient(circle, ${c}3a, transparent 70%)`, pointerEvents: 'none' }} />
        <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
          <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
          {/* inngravert spor: mørk kant øverst, lys kant nederst */}
          <circle cx={S / 2} cy={S / 2 - .8} r={R} fill="none" stroke={night ? 'rgba(0,0,0,.35)' : 'rgba(43,42,106,.16)'} strokeWidth={SW} />
          <circle cx={S / 2} cy={S / 2 + .9} r={R} fill="none" stroke={night ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.95)'} strokeWidth={SW} />
          <circle cx={S / 2} cy={S / 2} r={R} fill="none" stroke={night ? 'rgba(255,255,255,.12)' : '#E6E1EF'} strokeWidth={SW - 1.6} />
          <circle cx={S / 2} cy={S / 2} r={R} fill="none" stroke={`url(#${id})`} strokeWidth={SW - 1.6} strokeLinecap="round"
            strokeDasharray={`${C * Math.max(.02, value / 100)} ${C}`} style={{ transition: 'stroke-dasharray 1.2s var(--ease-calm)', filter: `drop-shadow(0 1px 2px ${c}88)` }} />
        </svg>
        {/* hevet kjerne-puck */}
        <span style={{ position: 'relative', width: S - SW * 2 - 16, height: S - SW * 2 - 16, borderRadius: '50%', display: 'grid', placeItems: 'center', background: dome,
          boxShadow: night ? `0 5px 10px -4px rgba(0,0,0,.5), inset 0 1.5px 0 ${hi}, inset 0 -3px 6px rgba(0,0,0,.3)` : `0 5px 10px -4px rgba(43,42,106,.28), inset 0 1.5px 0 #fff, inset 0 -3px 6px ${c}26` }}>
          {!night && <span aria-hidden style={{ position: 'absolute', left: 8, top: 5, width: 13, height: 6, borderRadius: '50%', background: 'rgba(255,255,255,.9)', filter: 'blur(2px)' }} />}
          <span className="vibe-ringnum" style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: night ? '#fff' : 'var(--on-light)', letterSpacing: '-.02em', textShadow: night ? 'none' : '0 1px 0 rgba(255,255,255,.8)' }}>{value}</span>
        </span>
        {/* puck-ikon nederst på ringen */}
        <span style={{ position: 'absolute', bottom: -5, left: '50%', marginLeft: -11, width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center',
          background: dome, border: night ? '1px solid rgba(255,255,255,.22)' : 'none', boxShadow: night ? `0 5px 10px -4px rgba(0,0,0,.5), inset 0 1px 0 ${hi}` : `0 5px 10px -4px ${c}aa, 0 2px 4px rgba(43,42,106,.14), inset 0 1px 0 #fff, inset 0 -2px 4px ${c}30` }}>
          <Icon name={ic} size={11} color={night ? `color-mix(in srgb, ${c} 55%, #fff)` : c} /></span>
      </span>
      <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: '.04em', color: 'var(--ink-2)', marginTop: 3 }}>{label}</span>
    </button>
  );
}
function LhStates({ onPick }) {
  const pick = (n) => onPick && onPick(n);
  return (
    <div className="lh-rise" style={{ animationDelay: '.4s', marginTop: 26 }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start', padding: '0 2px' }}>
        <LhRing value={15} c="#4F6BD0" c2="#8FA0F0" ic="target" label={tr('fokus', 'focus')} onClick={() => pick('fokus')} />
        <LhRing value={75} c="#2F9BB0" c2="#7FD6E0" ic="waves" label={tr('ro', 'calm')} onClick={() => pick('ro')} />
        <LhRing value={10} c="#E39A3B" c2="#F6CF7E" ic="sun" label={tr('energi', 'energy')} onClick={() => pick('energi')} />
      </div>
      <div style={{ textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', letterSpacing: '.1em', color: 'var(--ink-3)', marginTop: 12 }}>
        {tr('Din fordeling denne uken · trykk for å velge', 'Your balance this week · tap to choose')}</div>
    </div>
  );
}

/* ---------- filterpiller (tid) ---------- */
const LH_TIMES = ['1–3 min', '3–6 min', '6–10 min', '10+ min'];
function LhPillRow({ options, value, onChange, mc, labels, icons }) {
  return (
    <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
      {options.map(o => {
        const on = o === value;
        const lbl = labels ? labels[o] : o;
        const ic = icons ? icons[o] : null;
        return (
          <button key={o} onClick={() => onChange(o)} className="vibe-press" style={{ cursor: 'pointer', padding: ic ? '6px 16px 6px 7px' : '9px 17px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap',
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: on ? 'var(--grad-brand)' : 'var(--surface)', color: on ? 'var(--on-brand)' : 'var(--ink-2)',
            border: on ? '1px solid transparent' : '1px solid var(--hairline)',
            boxShadow: on ? `0 12px 26px -10px ${mc}88, inset 0 1px 0 rgba(255,255,255,.4)` : 'var(--sh-xs)',
            fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: on ? 500 : 500, transition: 'background .4s, box-shadow .4s, color .4s' }}>
            {ic && <span style={{ width: 26, height: 26, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', position: 'relative',
              background: glNight() ? 'rgba(255,255,255,.14)' : on ? `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)` : `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, ${ic.c} 10%, #fff) 56%, color-mix(in srgb, ${ic.c} 22%, #fff) 100%)`,
              boxShadow: on ? `0 5px 12px -3px rgba(43,42,106,.45), inset 0 1px 0 rgba(255,255,255,.95), inset 0 -2px 4px ${ic.c}33` : `0 4px 10px -4px ${ic.c}66, inset 0 1px 0 rgba(255,255,255,.95)`, transition: 'background .4s, box-shadow .4s' }}>
              <Icon name={ic.ic} size={13} color={ic.c} /></span>}
            {lbl}</button>
        );
      })}
    </div>
  );
}

/* ---------- fire enkle øvelser ---------- */
const LH_CATS = [
  { dest: 'breath',  ic: 'wind',        c: '#4FA3B5', t: ['Tilstedeværelse', 'Presence'], d: ['Pust · Meditasjon', 'Breath · Meditation'] },
  { dest: 'sleep',   ic: 'moon',        c: '#8E6FD0', t: ['Søvn', 'Sleep'],               d: ['Dyp hvile · Hypnose', 'Deep rest · Hypnosis'] },
  { dest: 'courses', ic: 'person-standing', c: '#C77FA8', t: ['Bevegelse', 'Movement'],   d: ['Flyt · Stretching', 'Flow · Stretching'] },
  { dest: 'sound',   ic: 'audio-lines', c: '#E3A857', t: ['Lyd', 'Sound'],                d: ['Mantra · Frekvenser', 'Mantra · Frequencies'] },
];
function LhCatGrid({ go, m }) {
  return (
    <div className="lh-rise" style={{ animationDelay: '.7s', marginTop: 28 }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginBottom: 12 }}>{tr('Våre kategorier', 'Our categories')}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {LH_CATS.map(k => (
          <button key={k.dest} onClick={() => go(k.dest, { nhFilter: m })} className="vibe-press" style={{ border: '1px solid var(--hairline)', cursor: 'pointer', textAlign: 'left',
            position: 'relative', overflow: 'hidden', borderRadius: 20, padding: '16px 16px 18px', display: 'flex', flexDirection: 'column', gap: 14,
            background: `radial-gradient(130% 90% at 100% 100%, ${k.c}22, transparent 62%), var(--surface)`,
            boxShadow: `0 18px 36px -18px ${k.c}66, var(--sh-sm), inset 0 1px 0 rgba(255,255,255,.7)` }}>
            {/* pucken — hevet, lyssatt ovenfra, glyfen sitter i en farget skål */}
            <span style={glDome(k.c, 50)}>
              <span aria-hidden style={{ position: 'absolute', inset: 4, borderRadius: '50%', background: `radial-gradient(circle at 50% 38%, ${k.c}30, ${k.c}0e 70%)`,
                boxShadow: glNight() ? 'none' : `inset 0 2px 4px ${k.c}33, inset 0 -1px 0 rgba(255,255,255,.8)` }} />
              <Icon name={k.ic} size={21} color={glNight() ? `color-mix(in srgb, ${k.c} 55%, #fff)` : k.c} style={{ position: 'relative' }} /></span>
            <span>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--ink)', lineHeight: '28px' }}>{tr(k.t[0], k.t[1])}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', lineHeight: '20px', marginTop: 5 }}>{tr(k.d[0], k.d[1])}</div>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- LAUNCH-HJEMSKJERMEN ---------- */
function LaunchHomeScreen({ nav, mode = 'day', onSetMode, connected = false, onConnect, timeSlot = 'Auto', weekday = 'Auto', vv, weather = 'Klar' }) {
  const go = nav || (() => {});
  const V = vv || {};
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rootRef = React.useRef(null);
  const innRef = React.useRef(null);
  const slot = nhSlot(timeSlot, weekday);
  /* behovet: tidstabellen velger utgangspunkt, brukeren overstyrer (én økt) */
  const NEED = ['ro', 'fokus', 'energi'];
  const [m, setM] = React.useState(() => NH_SESSION.mode || (NEED.includes(slot.mode) ? slot.mode : 'ro'));
  React.useEffect(() => { if (!NH_SESSION.mode) setM(NEED.includes(slot.mode) ? slot.mode : 'ro'); }, [slot.id + slot.mode]);
  const pick = (id) => { NH_SESSION.mode = id; setM(id); };
  const [tm, setTm] = React.useState(() => NH_SESSION.time || '3–6 min');
  const pickTm = (t) => { NH_SESSION.time = t; setTm(t); };
  const mc = (NH_INTENTS.find(x => x.id === m) || NH_INTENTS[0]).c;
  /* orben: hilsen ⇄ kategorier (som i Vibe New) */
  const [orbHint, setOrbHint] = React.useState(() => !NH_SESSION.orbHint);
  React.useEffect(() => { if (!orbHint) return; NH_SESSION.orbHint = true; const id = setTimeout(() => setOrbHint(false), 5000); return () => clearTimeout(id); }, []);
  const [cats, setCats] = React.useState(() => !!NH_SESSION.headerCats);
  const [catsClosing, setCatsClosing] = React.useState(false);
  const [catOffs, setCatOffs] = React.useState(null);
  const closeTimer = React.useRef(null);
  React.useEffect(() => () => clearTimeout(closeTimer.current), []);
  const HDR = 372, ORB_TOP = 112;
  const toggleCats = () => {
    try { navigator.vibrate && navigator.vibrate(6); } catch (e) {}
    setOrbHint(false);
    if (!cats) {
      clearTimeout(closeTimer.current); setCatsClosing(false);
      const W = rootRef.current ? rootRef.current.clientWidth : 390;
      const oc = { x: W / 2, y: ORB_TOP + 27 };
      setCatOffs(NH_PETALS.map((p, i) => ({ fx: oc.x - (22 + (W - 44) * ((i + .5) / 4)), fy: oc.y - (HDR - 66) })));
      setCats(true); NH_SESSION.headerCats = true;
    } else if (!catsClosing) {
      setCatsClosing(true); NH_SESSION.headerCats = false;
      closeTimer.current = setTimeout(() => { setCats(false); setCatsClosing(false); }, reduce ? 80 : 560);
    }
  };
  const showText = !cats || catsClosing;
  /* «Vis meg øvelser» — ruller ned til Innblikk (samme behov), ingen mellomskjerm */
  const showPractices = () => {
    const el = rootRef.current, t = innRef.current; if (!el || !t) return;
    el.scrollTo({ top: t.offsetTop - 14, behavior: reduce ? 'auto' : 'smooth' });
  };
  const [now, setNow] = React.useState(0);
  const startPrax = () => { setNow(k => k + 1); setTimeout(() => go(slot.prax.dest, { id: slot.prax.id }), 470); };
  const day = mode !== 'night';
  const onSky = '#fff';
  const onSkySub = day ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.84)';
  /* tekst over den dype himmelen: tydelig skygge så den leses som et lag over */
  const skyShadow = day ? '0 1px 2px rgba(16,44,88,.28), 0 2px 12px rgba(16,44,88,.18)' : '0 1px 3px rgba(0,0,0,.45), 0 2px 14px rgba(0,0,0,.35)';
  const greet = slot.greet[0].charAt(0).toUpperCase() + slot.greet[0].slice(1);
  const greetEn = slot.greet[1].charAt(0).toUpperCase() + slot.greet[1].slice(1);
  const slotName = { tidligmorgen: ['tidlig morgen', 'early morning'], formiddag: ['formiddag', 'morning'], middag: ['midt på dagen', 'midday'], ettermiddag: ['ettermiddag', 'afternoon'], tidligkveld: ['tidlig kveld', 'early evening'], kveld: ['kveld', 'evening'], natt: ['natt', 'night'] }[slot.id] || ['nå', 'now'];
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)',
      filter: slot.night ? 'brightness(.84) saturate(.9)' : 'none', transition: 'filter 1.2s var(--ease-calm)' }}>
      {/* fast bakgrunn: dyp himmel + ambient — ruller aldri */}
      <LhSky mode={mode} fadeTop={HDR - 110} weather={weather} />
      <AmbientSky mode={mode} />
      <div aria-hidden className="nh-breathe" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 380, pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(92% 74% at 50% 16%, rgba(255,255,255,.6), transparent 72%)', mixBlendMode: 'soft-light' }} />
    <div ref={rootRef} className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 96, zIndex: 1 }}>
      <div style={{ position: 'relative', height: HDR }}>
        {/* sentrert merke + hilsen — viker mykt når orben blomstrer til kategorier */}
        <div aria-hidden={!showText} style={{ position: 'absolute', left: 22, right: 22, top: 216, textAlign: 'center',
          opacity: showText ? 1 : 0, transform: showText ? 'none' : 'translateY(-12px) scale(.985)',
          filter: showText ? 'none' : 'blur(7px)', pointerEvents: showText ? 'auto' : 'none',
          transition: 'opacity .5s var(--ease-calm), transform .62s var(--ease-calm), filter .5s var(--ease-calm)', transitionDelay: showText ? '.15s' : '0s' }}>
          <div className="lh-seen" style={{ position: 'relative', animationDelay: '.55s', marginTop: 0 }}>
            <div style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: '.2em', color: '#fff', textShadow: skyShadow }}>{lhDate()}</div>
            <Serif size={27} style={{ position: 'relative', color: onSky, textShadow: skyShadow, transition: 'none', lineHeight: 1.12, marginTop: 5, whiteSpace: 'nowrap' }}>{tr(greet + ', Malin', greetEn + ', Malin')}</Serif>
            <div onClick={() => go('session', { title: tr('Din daglige praksis', 'Your daily practice'), instr: 'Ingrid Solberg', role: tr('pustelærer', 'breath coach'), scene: 'forest', dur: '10 min', cat: tr('Daglig praksis', 'Daily practice') })} className="vibe-press" role="button" tabIndex={0}
              style={{ display: 'flex', alignItems: 'center', gap: 13, marginTop: 18, padding: '13px 14px 13px 13px', borderRadius: 24, textAlign: 'left', cursor: 'pointer', ...glass('auto'),
              background: 'var(--surface)', boxShadow: '0 18px 40px -22px rgba(4,10,26,.6), inset 0 1px 0 rgba(255,255,255,.35)' }}>
              <span style={glDome(mc, 46)}>
                <NhOrbMark size={24} idle /></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)' }}>{tr('Veiviseren', 'Your guide')}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, fontWeight: 500, color: 'var(--ink)', lineHeight: '24px', marginTop: 3 }}>
                  {tr('10 minutter igjen av din daglige praksis', '10 minutes left of your daily practice')}</div>
              </div>
              <span style={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', background: 'var(--surface-soft)', border: '1px solid var(--hairline)' }}>
                <Icon name="chevron-right" size={15} color="var(--ink-2)" /></span></div>
          </div>
        </div>
        {cats && <NhHeaderCats mc={mc} offs={catOffs} closing={catsClosing} reduce={reduce} onPick={(p) => go(p.dest, { nhFilter: m })} />}
        <div style={{ position: 'absolute', left: 0, right: 0, top: ORB_TOP - 100, height: 0 }}>
          <NhHeaderOrb center mc={mc} open={cats && !catsClosing} hint={orbHint} warm={V.adjusted && !V.whySeen} onLongPress={V.onMemory}
            onToggle={() => { if (V.adjusted && !V.whySeen && V.onWhy) { V.onWhy(); return; } toggleCats(); }} />
        </div>
        <div style={{ position: 'absolute', top: 50, left: 22, right: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 2 }}>
          <LangToggle dark={mode === 'night'} />
          <LhModeSwitch mode={mode} onChange={onSetMode} day={day} />
        </div>
      </div>

      <div style={{ padding: '0 22px', position: 'relative', zIndex: 1 }}>
        <LhSeasonBanner onOpen={() => go('season')} />
        <LhStates onPick={(n) => go('need', { need: n })} />

        {/* Veiviseren: ritualforslag / veileder-ruting — lander bare når det finnes et mønster */}
        {V.ritual && <VvRitualCard onSave={() => V.onRitual('save')} onNo={() => V.onRitual('no')} />}
        <div className="lh-rise" style={{ animationDelay: '.5s', marginTop: 8 }}></div>

        {/* INNBLIKK — reel-videoene fra veilederne */}
        <div ref={innRef} className="lh-rise" style={{ animationDelay: '.6s', paddingBottom: 8 }}>
          <NhInnblikk m={m} go={go} night={slot.night} bare />
        </div>

        <LhCatGrid go={go} m={m} />
      </div>
    </div>
    </div>
  );
}

Object.assign(window, { LaunchHomeScreen, LhRing, LhSeasonBanner, LhStates, LhCatGrid, LhSky, LhModeSwitch, LhWeatherLayer, lhGround, LH_WEATHER });
