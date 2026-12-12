/* VIBE Final — Innstillinger (åpnes fra Profil). Språk og visning, flyttet hit fra toppen av Hjem.
   Samme formspråk som resten av appen: glassfliser med kuppel, valgt flis får merkegradienten.
   Valg glir mykt over (lag som tones inn/ut, ingen hopp); språk- og modusskifte kryssfader hele skjermen. */
const FIS_EASE = 'cubic-bezier(.42,0,.18,1)';
const FIS_SPRING = 'cubic-bezier(.34,1.32,.5,1)';
if (typeof document !== 'undefined' && !document.getElementById('fis-kf')) { const st = document.createElement('style'); st.id = 'fis-kf'; st.textContent =
  '.fis-tile{outline:none;-webkit-tap-highlight-color:transparent;transform:translateZ(0);transition:transform .45s ' + FIS_SPRING + '}' +
  '.fis-tile:active{transform:scale(.975) translateZ(0);transition:transform .18s ' + FIS_EASE + '}' +
  '.fis-tile:focus-visible{outline:2px solid rgba(255,255,255,.7);outline-offset:2px}' +
  '.fiset-layer{will-change:opacity}' +
  '@keyframes fisTxt{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:none}}' +
  '@media (prefers-reduced-motion: no-preference){.fis-txt{display:inline-block;animation:fisTxt .5s ' + FIS_EASE + ' both}}' +
  '@media (prefers-reduced-motion: reduce){.fis-tile,.fis-tile:active,.fiset-layer{transition:none!important}}';
  document.head.appendChild(st); }
const FIS_TILE = (on) => ({ position: 'relative', cursor: 'pointer', borderRadius: 22, textAlign: 'left', width: '100%', isolation: 'isolate',
  border: '1px solid var(--fi-rim)', background: 'color-mix(in srgb, var(--surface) 92%, transparent)', color: on ? 'var(--on-brand)' : 'var(--ink)',
  boxShadow: '0 10px 20px -12px rgba(16,28,60,.3), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)',
  transition: 'color .5s ' + FIS_EASE });
/* glød under valgt flis — fast skygge på eget lag, bare opasiteten animeres */
function FisGlow({ on, tint }) {
  return <span aria-hidden className="fiset-layer" style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', pointerEvents: 'none', zIndex: -1,
    boxShadow: `0 24px 38px -16px ${tint}cc, 0 0 0 1px rgba(255,255,255,.3)`, opacity: on ? 1 : 0, transition: `opacity .55s ${FIS_EASE}` }} />;
}
/* merkegradienten som eget lag — tones inn/ut i stedet for å bytte bakgrunn brått */
function FisFill({ on }) {
  return <span aria-hidden className="fiset-layer" style={{ position: 'absolute', inset: -1, borderRadius: 'inherit', background: 'var(--grad-brand)', pointerEvents: 'none',
    boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,.5)', opacity: on ? 1 : 0, transition: `opacity .5s ${FIS_EASE}` }} />;
}
function FisDome({ on, tint, size, children }) {
  return (
    <span data-fi-keep="" style={glDome(tint, size)}>
      <span aria-hidden data-fi-keep="" className="fiset-layer" style={{ position: 'absolute', inset: -1, borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
        boxShadow: `0 8px 16px -6px rgba(43,42,106,.45), inset 0 1.5px 0 #fff, inset 0 -3px 6px ${tint}33`,
        opacity: on ? 1 : 0, transition: `opacity .5s ${FIS_EASE}` }} />
      <span style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>{children}</span>
    </span>
  );
}
function FisCheck({ on }) {
  return (
    <span aria-hidden data-fi-keep="" className="fiset-layer" style={{ position: 'absolute', top: 10, right: 10, willChange: 'transform, opacity', width: 24, height: 24, borderRadius: '50%', display: 'grid', placeItems: 'center', zIndex: 2,
      background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', boxShadow: '0 5px 12px -3px rgba(43,42,106,.5), inset 0 1px 0 #fff',
      opacity: on ? 1 : 0, transform: on ? 'scale(1)' : 'scale(.4)', transition: on ? `opacity .35s ${FIS_EASE} .12s, transform .6s ${FIS_SPRING} .12s` : `opacity .25s ${FIS_EASE}, transform .3s ${FIS_EASE}` }}>
      <Icon name="check" size={13} color="#5B42B0" /></span>
  );
}
const FisT = ({ children }) => <span key={window.__vibeLang} className="fis-txt">{children}</span>;
function FisHead({ children, sub }) {
  return (
    <div style={{ margin: '0 0 12px' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, color: 'var(--ink)', lineHeight: 1.15 }}><FisT>{children}</FisT></div>
      {sub && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', marginTop: 3 }}><FisT>{sub}</FisT></div>}
    </div>
  );
}
/* liten forhåndsvisning av himmelen i hvert uttrykk */
function FisSky({ kind }) {
  const night = kind === 'night', win = kind === 'winter', spr = kind === 'spring';
  const stars = [[14, 22, 1.6], [30, 12, 1.2], [52, 30, 1.4], [68, 16, 1.1], [82, 34, 1.5], [44, 48, 1], [22, 54, 1.2], [74, 52, 1]];
  return (
    <div style={{ position: 'relative', zIndex: 1, height: 80, borderRadius: 16, overflow: 'hidden', boxShadow: '0 10px 18px -8px rgba(8,14,30,.55)',
      background: spr ? 'radial-gradient(60% 55% at 16% 10%, rgba(255,252,222,.95), transparent 62%), linear-gradient(180deg, #8FCDBF 0%, #B9DFC2 46%, #DCEBBE 78%, #EEF0CF 100%)' : win ? 'linear-gradient(180deg, #8FA6E2 0%, #B3B2E6 42%, #DDB8DC 74%, #EBCFDF 100%)'
        : night ? 'radial-gradient(90% 70% at 30% 110%, rgba(80,190,180,.28), transparent 60%), linear-gradient(180deg, #0B1326 0%, #16213E 60%, #1E2A4F 100%)'
        : 'radial-gradient(70% 60% at 78% 18%, rgba(255,240,200,.75), transparent 60%), linear-gradient(180deg, #7FB4E6 0%, #A9CDF0 58%, #D6EAFA 100%)' }}>
      {night && stars.map(([x, y, r], i) => <span key={i} aria-hidden style={{ position: 'absolute', left: x + '%', top: y + '%', width: r * 2, height: r * 2, borderRadius: '50%', background: '#fff', opacity: .55 + (i % 3) * .15 }} />)}
      {!night && !win && !spr && <span aria-hidden style={{ position: 'absolute', left: '58%', bottom: -14, width: 120, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,.7)', filter: 'blur(10px)' }} />}
      {!win && !spr && <span aria-hidden style={{ position: 'absolute', top: 16, right: 18, width: 20, height: 20, borderRadius: '50%',
        background: night ? 'radial-gradient(circle at 38% 36%, #F4F1E8, #C9C6BC 70%, #A9A69E)' : 'radial-gradient(circle, #FFF6D8 0%, #FFE08A 55%, #F2B64A 100%)',
        boxShadow: night ? '0 0 14px rgba(220,225,255,.45)' : '0 0 22px rgba(255,214,120,.85)' }} />}
      {spr && <React.Fragment>
        <span aria-hidden style={{ position: 'absolute', left: '-10%', right: '-10%', bottom: 8, height: 30, borderRadius: '50% 50% 0 0 / 100% 100% 0 0', background: 'linear-gradient(180deg, #A9CC94, #8DBA78)', opacity: .8 }} />
        <span aria-hidden style={{ position: 'absolute', left: '22%', right: '-30%', bottom: -6, height: 34, borderRadius: '50% 50% 0 0 / 100% 100% 0 0', background: 'linear-gradient(180deg, #9CCB72, #79B055)' }} />
        <span aria-hidden style={{ position: 'absolute', left: '-30%', right: '48%', bottom: -10, height: 30, borderRadius: '50% 50% 0 0 / 100% 100% 0 0', background: 'linear-gradient(180deg, #86BC63, #6AA34A)' }} />
        {[[44, 18, 12], [60, 30, 18], [76, 46, 11]].map(([x, y, r], i) => <span key={i} aria-hidden style={{ position: 'absolute', left: x + '%', top: y + '%', width: r, height: r, borderRadius: '50%', border: '1px solid rgba(255,255,255,.75)', background: 'rgba(255,255,255,.16)' }} />)}
      </React.Fragment>}
      {win && <React.Fragment>
        <span aria-hidden style={{ position: 'absolute', left: 0, right: 0, bottom: 12, height: 26, opacity: .7, background: 'linear-gradient(180deg, #EEE7F5, #C6C0E3)',
          clipPath: 'polygon(0 72%, 12% 42%, 22% 58%, 36% 20%, 48% 50%, 60% 32%, 74% 60%, 86% 28%, 100% 52%, 100% 100%, 0 100%)' }} />
        <span aria-hidden style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 32, background: 'linear-gradient(155deg, #FFFFFF 0%, #ECE6F4 42%, #B8B2D8 100%)',
          clipPath: 'polygon(0 58%, 16% 22%, 28% 48%, 44% 6%, 58% 44%, 70% 26%, 84% 54%, 100% 32%, 100% 100%, 0 100%)' }} />
        <span aria-hidden style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, background: 'linear-gradient(0deg, rgba(234,226,243,.95), transparent)' }} />
        {[[18, 20], [40, 34], [64, 14], [80, 40], [30, 52]].map(([x, y], i) => <span key={i} aria-hidden style={{ position: 'absolute', left: x + '%', top: y + '%', width: 3, height: 3, borderRadius: '50%', background: '#fff', opacity: .8 }} />)}
      </React.Fragment>}
      <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 16, pointerEvents: 'none', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
    </div>
  );
}
function FiSettings({ mode, onSetMode, onBack }) {
  const [lang, setLang] = window.useLang();
  const night = mode === 'night';
  const tint = '#8E6FD0';
  const langs = [['no', 'NO', 'Norsk'], ['en', 'EN', 'English']];
  const modes = [['day', 'sun', tr('Lys', 'Light'), '#E6A23C'], ['night', 'moon', tr('Mørk', 'Dark'), '#7C8FD8'], ['winter', 'snowflake', tr('Vinter', 'Winter'), '#A48BD8'], ['spring', 'sprout', tr('Vår', 'Spring'), '#6FAE55']];
  const cur = ['night', 'winter', 'spring'].includes(mode) ? mode : 'day';
  const pickLang = (k) => { if ((lang === 'en') !== (k === 'en')) setLang(k); };
  return (
    <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 22px 60px' }}>
      <div className="lh-rise"><FiTopBar title={<FisT>{tr('Innstillinger', 'Settings')}</FisT>} onBack={onBack} /></div>

      <div className="lh-rise" style={{ animationDelay: '.1s', marginTop: 26 }}>
        <FisHead sub={tr('Teksten i hele appen', 'Text across the whole app')}>{tr('Språk', 'Language')}</FisHead>
        <div role="radiogroup" aria-label={tr('Språk', 'Language')} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {langs.map(([k, code, label]) => { const on = (lang === 'en') === (k === 'en');
            return (
              <button key={k} role="radio" aria-checked={on} onClick={() => pickLang(k)} data-no-press="" className="fis-tile" style={{ ...FIS_TILE(on), padding: '16px 10px 14px' }}>
                <FisGlow on={on} tint={tint} />
                <FisFill on={on} />
                <FisCheck on={on} />
                <span style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                  <FisDome on={on} tint={tint} size={48}>
                    <span style={{ fontFamily: 'var(--font-mark)', fontSize: 13, fontWeight: 600, letterSpacing: '.14em', paddingLeft: '.14em', color: on ? '#4A3E9A' : 'var(--brand-violet)', transition: `color .55s ${FIS_EASE}` }}>{code}</span></FisDome>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap' }}>{label}</span>
                </span>
              </button>
            ); })}
        </div>
      </div>

      <div className="lh-rise" style={{ animationDelay: '.2s', marginTop: 30 }}>
        <FisHead sub={tr('Himmelen og fargene bak alt innhold', 'The sky and colours behind everything')}>{tr('Visning', 'Appearance')}</FisHead>
        <div role="radiogroup" aria-label={tr('Visning', 'Appearance')} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {modes.map(([k, ic, label, c]) => { const on = k === cur;
            return (
              <button key={k} role="radio" aria-checked={on} onClick={() => on || onSetMode(k)} data-no-press="" className="fis-tile" style={{ ...FIS_TILE(on), padding: 6 }}>
                <FisGlow on={on} tint={c} />
                <FisFill on={on} />
                <FisCheck on={on} />
                <FisSky kind={k} />
                <span style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10, padding: '11px 6px 6px' }}>
                  <FisDome on={on} tint={c} size={34}><Icon name={ic} size={16} color={on ? '#5B42B0' : c} style={{ transition: `color .55s ${FIS_EASE}` }} /></FisDome>
                  <span style={{ minWidth: 0 }}>
                    <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, lineHeight: 1.2, whiteSpace: 'nowrap' }}><FisT>{label}</FisT></span>
                    
                  </span>
                </span>
              </button>
            ); })}
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { FiSettings });
