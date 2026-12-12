/* ============================================================
   VIBE Final — lytteformatet (2/2): spilleren og arkene «Bakgrunnslyder», «Lyttetid» og info.
   Tilstanden ligger i final-listen.jsx (fliGet/fliSet …), så avspillingen fortsetter når spilleren minimeres.
   ============================================================ */
const FLP_E = 'cubic-bezier(.42,0,.18,1)';
const FLP_ARR = 'cubic-bezier(.34,1.3,.5,1)';
const FLP_RM = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FLP_PEARL = 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)';
const flpMix = (c, p) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
const flpGlass = (s) => ({ width: s, height: s, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', padding: 0, position: 'relative', flex: '0 0 auto', color: '#ffffff',
  background: 'linear-gradient(180deg, #ffffff33, #ffffff0f), #0e122440', backdropFilter: 'blur(18px) saturate(1.4)', WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
  boxShadow: '0 12px 26px -14px #060a1699, inset 0 1px 0 #ffffff52, inset 0 -1px 2px #00000024' });
const flpPill = (on) => ({ height: 48, minWidth: 0, borderRadius: 999, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, padding: '0 12px',
  fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: '#ffffff', whiteSpace: 'nowrap', backdropFilter: 'blur(18px) saturate(1.4)', WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
  background: on ? 'linear-gradient(120deg, #96E8D252, #C0B0F56b 58%, #E6B7E057), #0e122433' : 'linear-gradient(180deg, #ffffff2e, #ffffff12), #0e122440',
  boxShadow: on ? '0 16px 30px -14px #8E6FD0, inset 0 1px 0 #ffffff80' : '0 12px 26px -14px #060a1699, inset 0 1px 0 #ffffff47', transition: `background .5s ${FLP_E}, box-shadow .5s ${FLP_E}` });
const flpPuck = (s) => ({ width: s, height: s, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', cursor: 'pointer', padding: 0, border: 'none', background: FLP_PEARL,
  boxShadow: '0 10px 18px -8px rgba(142,111,208,.7), 0 2px 5px rgba(16,28,60,.14), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(142,111,208,.2)' });
const flpTile = { boxShadow: '0 12px 22px -14px rgba(16,28,60,.3), 0 2px 5px rgba(16,28,60,.07), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' };

function FlpSkip({ fwd }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <g transform={fwd ? 'translate(24 0) scale(-1 1)' : undefined}><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" /><path d="M3.5 4v4.4h4.4" /></g>
      <text x="12.2" y="15" textAnchor="middle" fontSize="7" fontWeight="700" fill="#ffffff" stroke="none" fontFamily="var(--font-ui)">15</text>
    </svg>
  );
}
function FlpPlayPause({ playing }) {
  const g = (on) => ({ position: 'absolute', inset: 0, opacity: on ? 1 : 0, transform: on ? 'scale(1)' : 'scale(.5)', transition: FLP_RM ? 'none' : `opacity .22s ease, transform .4s ${FLP_ARR}` });
  return (
    <span style={{ position: 'relative', width: 30, height: 30, display: 'block', marginLeft: playing ? 0 : 3, transition: `margin .3s ${FLP_E}` }}>
      <svg viewBox="0 0 24 24" fill="#2B2A6A" style={g(!playing)} aria-hidden><path d="M6.8 4.3v15.4c0 .95 1.04 1.53 1.85 1.03l12.3-7.7a1.2 1.2 0 0 0 0-2.06L8.65 3.27C7.84 2.77 6.8 3.35 6.8 4.3z" /></svg>
      <svg viewBox="0 0 24 24" fill="#2B2A6A" style={g(playing)} aria-hidden><rect x="5.6" y="4" width="4.4" height="16" rx="1.6" /><rect x="14" y="4" width="4.4" height="16" rx="1.6" /></svg>
    </span>
  );
}
function FlpEq({ on, color = '#ffffff' }) {
  return <span aria-hidden style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 2.5, height: 14, flex: '0 0 auto' }}>
    {[0, 1, 2, 3].map(b => <span key={b} className="flp-eq" data-fi-keep="" style={{ width: 2.5, height: '100%', borderRadius: 2, background: color, animationDelay: (b * -.31) + 's', animationDuration: (1.3 + (b % 2) * .4) + 's', animationPlayState: on ? 'running' : 'paused' }} />)}</span>;
}
if (typeof document !== 'undefined' && !document.getElementById('flp-css')) {
  const st = document.createElement('style'); st.id = 'flp-css';
  st.textContent = `@keyframes flpSpark{0%{transform:translate(-50%,-50%) scale(1);opacity:1}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(.2);opacity:0}}
@keyframes flpSwap{0%{opacity:0;transform:translateY(5px)}100%{opacity:1;transform:none}}
@keyframes flpPop{0%{transform:scale(.82)}55%{transform:scale(1.1)}100%{transform:scale(1)}}
@keyframes flpSheen{0%,62%{transform:translateX(-140%)}100%{transform:translateX(340%)}}
.flp-opt{outline:none;-webkit-tap-highlight-color:transparent}.flp-opt:focus-visible{box-shadow:0 0 0 3px color-mix(in srgb,var(--brand-violet) 30%,transparent)}
@media (prefers-reduced-motion: reduce){.flp-opt *{animation:none!important}}`;
  document.head.appendChild(st);
}
const flpNight = () => typeof document !== 'undefined' && !!document.querySelector('.stage[data-vibe-mode="night"]');
const flpIc = () => (flpNight() ? '#DCD3FF' : '#6E58B8');
if (typeof document !== 'undefined' && !document.getElementById('flp-css3')) {
  const st = document.createElement('style'); st.id = 'flp-css3';
  st.textContent = '@keyframes flpRipple{0%{transform:scale(.3);opacity:.95}100%{transform:scale(8);opacity:0}}@keyframes flpFlash{0%{transform:scale(.2);opacity:.85}100%{transform:scale(3.4);opacity:0}}';
  document.head.appendChild(st);
}
/* splash ved valg — en myk ring og et lysglimt som brer seg, og gnister i nordlysfargene */
function FlpSparks({ k }) {
  const bits = React.useMemo(() => Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + (k % 4) * .4; const r = 34 + (i % 2) * 10; return { dx: Math.cos(a) * r + 'px', dy: Math.sin(a) * r + 'px', d: (i % 3) * .03, c: ['#E6B7E0', '#C0B0F5', '#F6B17A', '#96E8D2'][i % 4] }; }), [k]);
  if (!k || FLP_RM) return null;
  return <span key={k} aria-hidden style={{ position: 'absolute', left: '50%', top: '50%', width: 0, height: 0, pointerEvents: 'none', zIndex: 3 }}>
    <span data-fi-keep="" style={{ position: 'absolute', left: -16, top: -16, width: 32, height: 32, borderRadius: '50%', background: 'radial-gradient(closest-side, #ffffffd9, #E6B7E080 55%, #E6B7E000)', animation: 'flpFlash .7s cubic-bezier(.2,.7,.3,1) both' }} />
    <span data-fi-keep="" style={{ position: 'absolute', left: -7, top: -7, width: 14, height: 14, borderRadius: '50%', boxShadow: '0 0 0 1.5px #E6B7E0, 0 0 10px #C0B0F5', animation: 'flpRipple .85s cubic-bezier(.2,.7,.3,1) both' }} />
    {bits.map((s, i) => <span key={i} data-fi-keep="" style={{ position: 'absolute', left: 0, top: 0, width: 6, height: 6, borderRadius: '50%', background: s.c, boxShadow: '0 0 10px ' + s.c, '--dx': s.dx, '--dy': s.dy, animation: `flpSpark .75s cubic-bezier(.2,.7,.3,1) ${s.d}s both` }} />)}
  </span>;
}
function FlpSlider({ value, onChange, dim, label }) {
  const ref = React.useRef(null); const [on, setOn] = React.useState(false);
  const at = (x) => { const r = ref.current.getBoundingClientRect(); return Math.min(1, Math.max(0, (x - r.left) / r.width)); };
  return (
    <div ref={ref} role="slider" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value * 100)} tabIndex={0} className="flp-opt"
      onPointerDown={(e) => { setOn(true); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {} onChange(at(e.clientX)); }}
      onPointerMove={(e) => { if (on) onChange(at(e.clientX)); }} onPointerUp={() => setOn(false)} onPointerCancel={() => setOn(false)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') onChange(Math.min(1, value + .05)); if (e.key === 'ArrowLeft') onChange(Math.max(0, value - .05)); }}
      style={{ position: 'relative', flex: 1, minWidth: 0, height: 32, cursor: 'pointer', touchAction: 'none', borderRadius: 16 }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 13, height: 6, borderRadius: 99, background: 'color-mix(in srgb, var(--ink-3) 22%, transparent)', overflow: 'hidden' }}>
        <div data-fi-keep="" style={{ position: 'absolute', inset: 0, borderRadius: 99, transformOrigin: '0 50%', transform: `scaleX(${value})`, transition: on ? 'none' : `transform .3s ${FLP_E}, opacity .5s ${FLP_E}`,
          background: 'linear-gradient(90deg, #96E8D2, #C0B0F5 55%, #E6B7E0)', opacity: dim ? .35 : 1 }} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 16, height: 0, transform: `translateX(${value * 100}%)`, transition: on ? 'none' : `transform .3s ${FLP_E}` }}>
        <span data-fi-keep="" style={{ position: 'absolute', left: -11, top: -11, width: 22, height: 22, borderRadius: '50%', background: FLP_PEARL,
          boxShadow: dim ? '0 4px 10px -4px rgba(16,28,60,.35), inset 0 1.5px 0 #fff' : '0 0 0 4px color-mix(in srgb, #C0B0F5 30%, transparent), 0 6px 14px -4px #8E6FD0, inset 0 1.5px 0 #fff',
          transform: on ? 'scale(1.18)' : 'none', transition: `transform .3s ${FLP_ARR}, box-shadow .5s ${FLP_E}` }} />
      </div>
    </div>
  );
}

/* ---------- arket «Bakgrunnslyder»: musikk og naturlyd, hver med sitt volum ---------- */
function FlpBgSheet({ s, pm, leaving, onClose }) {
  const L = fliLists(); const NEED = window.LN_NEEDS || {};
  const [burst, setBurst] = React.useState({ k: 0, id: null });
  const lastM = React.useRef(Math.max(0, L.music.findIndex(x => x[0] === s.music)));
  const lastN = React.useRef(Math.max(0, L.nature.findIndex(x => x[0] === s.nature)));
  const mi = L.music.findIndex(x => x[0] === s.music); if (mi >= 0) lastM.current = mi;
  const ni = L.nature.findIndex(x => x[0] === s.nature); if (ni >= 0) lastN.current = ni;
  const choose = (key, id, on) => { if (!on) setBurst(b => ({ k: b.k + 1, id })); try { navigator.vibrate && navigator.vibrate(6); } catch (e) {} fliBg({ [key]: on ? null : id }); };
  const rise = (d) => ({ animation: FLP_RM ? 'none' : `fliRise .7s ${FLP_E} ${d}s both` });
  const panel = { position: 'relative', borderRadius: 26, padding: '14px 14px 10px', marginTop: 16,
    background: 'var(--fli-pane)',
    boxShadow: '0 18px 34px -22px color-mix(in srgb, var(--brand-violet) 70%, transparent), 0 4px 12px -8px rgba(16,28,60,.16), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo), inset 0 0 0 1px var(--fli-rim)' };
  const glide = FLP_RM ? 'none' : `transform .6s ${FLP_ARR}, opacity .45s ${FLP_E}`;
  const hl = (n, idx, on, gap) => ({ position: 'absolute', top: 0, left: 0, height: '100%', width: `calc((100% - ${(n - 1) * gap}px) / ${n})`, borderRadius: 'inherit', pointerEvents: 'none', overflow: 'hidden',
    background: 'var(--grad-brand)', boxShadow: '0 16px 28px -12px #8E6FD0, inset 0 1.5px 0 #ffffff99, inset 0 -3px 6px #2B2A6A33',
    transform: `translateX(calc(${idx} * (100% + ${gap}px))) scale(${on ? 1 : .86})`, opacity: on ? 1 : 0, transition: glide });
  const sheen = <span aria-hidden data-fi-keep="" style={{ position: 'absolute', top: '-40%', bottom: '-40%', left: 0, width: '45%', background: 'linear-gradient(100deg, #ffffff00, #ffffff73, #ffffff00)', animation: FLP_RM ? 'none' : 'flpSheen 5s ease-in-out infinite', display: FLP_RM ? 'none' : 'block' }} />;
  const head = (icon, label, val) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 2px' }}>
      <span style={{ ...flpPuck(32), cursor: 'default' }}><Icon name={icon} size={15} color={flpIc()} /></span>
      <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', whiteSpace: 'nowrap', flex: 1 }}>{label}</span>
      <span key={val || 'av'} style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, whiteSpace: 'nowrap', padding: '4px 10px', borderRadius: 999,
        color: val ? (flpNight() ? '#ECE7FF' : 'var(--nk-accent)') : 'var(--ink-3)', background: val ? (flpNight() ? 'color-mix(in srgb, var(--brand-violet) 42%, transparent)' : 'color-mix(in srgb, var(--brand-violet) 14%, transparent)') : 'transparent', animation: FLP_RM ? 'none' : `flpSwap .45s ${FLP_E} both` }}>{val || tr('Av', 'Off')}</span>
    </div>);
  const vol = (label, v, on, key) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, padding: '0 4px' }}>
      <Icon name="volume-1" size={15} color="var(--ink-3)" />
      <FlpSlider value={v} dim={!on} label={tr('Volum, ', 'Volume, ') + label} onChange={(x) => fliBg({ [key]: x })} />
      <Icon name="volume-2" size={15} color="var(--ink-3)" />
    </div>);
  const mName = mi >= 0 ? tr(L.music[mi][1], L.music[mi][2]) : null;
  const nName = ni >= 0 ? tr(L.nature[ni][1], L.nature[ni][2]) : null;
  return (
    <FiSheetShell solid leaving={leaving} onScrim={onClose} maxH="90%">
      <div className="vibe-scroll" style={{ position: 'relative', overflowY: 'auto', padding: '12px 18px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '0 2px', ...rise(.04) }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)' }}>{tr('Bakgrunnslyder', 'Background sounds')}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', marginTop: 3 }}>{tr('Begge kan spilles samtidig.', 'Both can play at the same time.')}</div>
          </div>
          <button onClick={onClose} aria-label={tr('Lukk', 'Close')} className="vibe-press flp-opt" style={flpPuck(36)}><Icon name="x" size={16} color={flpNight() ? '#E4DEFF' : '#5A5878'} /></button>
        </div>

        {!pm && <div style={{ ...panel, ...rise(.1) }}>
          {head('music', tr('Musikk', 'Music'), mName)}
          <div role="radiogroup" aria-label={tr('Musikk', 'Music')} style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, marginTop: 12, height: 86, borderRadius: 22 }}>
            <span aria-hidden data-fi-keep="" style={hl(3, lastM.current, mi >= 0, 8)}>{sheen}</span>
            {L.music.map(([id, no, en]) => { const on = s.music === id; const N = NEED[id] || {}; const c = N.c || '#8E6FD0'; return (
              <button key={id} role="radio" aria-checked={on} onClick={() => choose('music', id, on)} className="vibe-press flp-opt" style={{ position: 'relative', borderRadius: 22, border: 'none', cursor: 'pointer', padding: 0,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 7, background: on ? 'transparent' : 'var(--fli-tile)',
                boxShadow: on ? 'none' : '0 12px 22px -14px rgba(60,50,120,.45), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo), inset 0 0 0 1px var(--fli-rim)', transition: `background .45s ${FLP_E}, box-shadow .45s ${FLP_E}` }}>
                <span key={on ? 'on' : 'off'} style={{ width: 34, height: 34, borderRadius: '50%', display: 'grid', placeItems: 'center', background: FLP_PEARL,
                  boxShadow: on ? '0 6px 14px -4px #2B2A6A66, inset 0 1.5px 0 #fff' : `0 6px 12px -6px ${flpMix(c, 70)}, inset 0 1.5px 0 #fff, inset 0 -2px 4px ${flpMix(c, 22)}`,
                  animation: on && !FLP_RM ? `flpPop .55s ${FLP_ARR} both` : 'none' }}>
                  {typeof LnGlyph === 'function' ? <LnGlyph need={id} c={flpNight() ? `color-mix(in srgb, ${c} 45%, #ffffff)` : `color-mix(in srgb, ${c} 62%, #2B2A6A)`} size={19} /> : <Icon name={N.ic || 'music'} size={17} color={c} />}</span>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: on ? 500 : 500, color: on ? 'var(--on-brand)' : 'var(--ink)', whiteSpace: 'nowrap', transition: `color .4s ${FLP_E}` }}>{tr(no, en)}</span>
                {burst.id === id && <FlpSparks k={burst.k} />}
              </button>); })}
          </div>
          {vol(tr('Musikk', 'Music'), s.musicVol, !!s.music, 'musicVol')}
        </div>}

        <div style={{ ...panel, ...rise(pm ? .1 : .16) }}>
          {head('leaf', tr('Naturlyder', 'Nature sounds'), nName)}
          <div role="radiogroup" aria-label={tr('Naturlyder', 'Nature sounds')} style={{ position: 'relative', marginTop: 12 }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 58, borderRadius: 19, pointerEvents: 'none' }}>
              <span aria-hidden data-fi-keep="" style={hl(5, lastN.current, ni >= 0, 6)}>{sheen}</span>
            </div>
            <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 6 }}>
              {L.nature.map(([id, no, en, ic]) => { const on = s.nature === id; return (
                <button key={id} role="radio" aria-checked={on} onClick={() => choose('nature', id, on)} className="vibe-press flp-opt" style={{ position: 'relative', border: 'none', background: 'none', padding: 0, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, minWidth: 0, borderRadius: 19 }}>
                  <span style={{ position: 'relative', width: '100%', height: 58, borderRadius: 19, display: 'grid', placeItems: 'center' }}>
                    <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 19, background: 'var(--fli-tile)', opacity: on ? 0 : 1, transform: on ? 'scale(.9)' : 'none',
                      boxShadow: '0 12px 22px -14px rgba(60,50,120,.45), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo), inset 0 0 0 1px var(--fli-rim)', transition: `opacity .4s ${FLP_E}, transform .5s ${FLP_ARR}` }} />
                    <span key={on ? 'on' : 'off'} style={{ position: 'relative', display: 'grid', placeItems: 'center', animation: on && !FLP_RM ? `flpPop .55s ${FLP_ARR} both` : 'none' }}>
                      <Icon name={ic} size={22} color={on ? '#2B2A6A' : flpIc()} /></span>
                    {burst.id === id && <FlpSparks k={burst.k} />}
                  </span>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: on ? 500 : 500, color: on ? 'var(--ink)' : 'var(--ink-2)', whiteSpace: 'nowrap', transition: `color .4s ${FLP_E}` }}>{tr(no, en)}</span>
                </button>); })}
            </div>
          </div>
          {vol(tr('Naturlyder', 'Nature sounds'), s.natureVol, !!s.nature, 'natureVol')}
        </div>
      </div>
    </FiSheetShell>
  );
}

/* ---------- arket «Lyttetid»: hvor lenge lyden skal spille ---------- */
function FlpLtSheet({ s, pm, leaving, onClose }) {
  const opts = fliLtOptions(s); const L = fliLists();
  const cur = s.lt.mode === 'min' ? s.lt.min : s.lt.mode;
  const [pick, setPick] = React.useState(cur);
  const [burst, setBurst] = React.useState({ k: 0, id: null });
  const bg = !!(s.music || s.nature);
  const base = opts.some(o => o.id === 'session') ? 'session' : opts[0].id;
  const sel = (bg || pick === 'session') && opts.some(o => o.id === pick) ? pick : base;
  const wide = opts.filter(o => !o.min), mins = opts.filter(o => o.min);
  const pr = fliPrefs();
  const musicOn = () => fliBg({ music: pr.lastMusic || s.item.mood || 'ro' });
  const natureOn = () => fliBg({ nature: pr.lastNature || 'hav' });
  /* lengre lyttetid trenger en bakgrunnslyd: velges en lengre tid uten lyd, slås den sist brukte på */
  const choose = (id) => { setPick(id); if (id !== sel) setBurst(x => ({ k: x.k + 1, id })); try { navigator.vibrate && navigator.vibrate(6); } catch (e) {}
    if (id !== 'session' && !bg) (pm ? natureOn : musicOn)(); };
  const rise = (d) => ({ animation: FLP_RM ? 'none' : `fliRise .7s ${FLP_E} ${d}s both` });
  const opt = (on, fill) => ({ position: 'relative', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'var(--font-ui)', whiteSpace: 'nowrap',
    background: on ? (fill ? 'var(--grad-brand)' : 'transparent') : 'var(--fli-tile)', color: on ? 'var(--on-brand)' : 'var(--ink)',
    boxShadow: on ? (fill ? '0 16px 28px -12px #8E6FD0, inset 0 1.5px 0 #ffffff99, inset 0 -3px 6px #2B2A6A33' : 'none') : '0 12px 22px -14px rgba(60,50,120,.45), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo), inset 0 0 0 1px var(--fli-rim)',
    transition: `background .45s ${FLP_E}, box-shadow .45s ${FLP_E}, color .35s ${FLP_E}` });
  /* én markering som glir mellom valgene — måles mot knappen som er valgt */
  const btn = React.useRef({}); const moved = React.useRef(false); const [box, setBox] = React.useState(null);
  const measure = () => { const el = btn.current[sel]; if (!el) return;
    const nb = { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight, r: typeof sel === 'number' ? 20 : 24 };
    setBox(o => (o && o.x === nb.x && o.y === nb.y && o.w === nb.w && o.h === nb.h ? o : nb)); };
  React.useLayoutEffect(() => { measure(); const r = requestAnimationFrame(measure); const t = setTimeout(() => { moved.current = true; }, 120); return () => { cancelAnimationFrame(r); clearTimeout(t); }; });
  const check = <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ animation: FLP_RM ? 'none' : `fliLand .5s ${FLP_ARR} both` }}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
  const mName = s.music ? (L.music.find(x => x[0] === s.music) || [])[1] : null; const mEn = s.music ? (L.music.find(x => x[0] === s.music) || [])[2] : null;
  const nName = s.nature ? (L.nature.find(x => x[0] === s.nature) || [])[1] : null; const nEn = s.nature ? (L.nature.find(x => x[0] === s.nature) || [])[2] : null;
  const chip = (on) => ({ ...opt(on, true), flex: '1 1 0', minWidth: 0, height: 44, borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontSize: 16, lineHeight: '24px', fontWeight: 500, transform: 'none' });
  return (
    <FiSheetShell solid leaving={leaving} onScrim={onClose} maxH="92%">
      <div className="vibe-scroll" style={{ position: 'relative', overflowY: 'auto', padding: '14px 18px 22px', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 11, ...rise(.04) }}>
          <span style={{ ...flpPuck(38), cursor: 'default' }}><Icon name="headphones" size={18} color={flpIc()} /></span>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', color: 'var(--ink)' }}>{tr('Lyttetid', 'Listening time')}</span>
        </div>
        <div style={{ marginTop: 9, ...rise(.07) }}><span style={{ display: 'inline-block', padding: '5px 14px', borderRadius: 999, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap',
          background: 'linear-gradient(120deg, color-mix(in srgb, #E6B7E0 46%, var(--surface)), color-mix(in srgb, #C0B0F5 46%, var(--surface)))' }}>{tr('Mer lyd. Mindre skjerm.', 'More sound. Less screen.')}</span></div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', margin: '11px auto 0', maxWidth: 250, textWrap: 'balance', ...rise(.1) }}>{tr('Hvor lenge ønsker du at lyden skal spille?', 'How long would you like the sound to play?')}</div>

        <div role="radiogroup" aria-label={tr('Lyttetid', 'Listening time')} style={{ position: 'relative', marginTop: 16, ...rise(.14) }}>
          {box && <span aria-hidden data-fi-keep="" style={{ position: 'absolute', left: 0, top: 0, width: box.w, height: box.h, borderRadius: box.r, overflow: 'hidden', pointerEvents: 'none',
            background: 'var(--grad-brand)', boxShadow: '0 16px 28px -12px #8E6FD0, inset 0 1.5px 0 #ffffff99, inset 0 -3px 6px #2B2A6A33', transform: `translate3d(${box.x}px, ${box.y}px, 0)`,
            transition: moved.current && !FLP_RM ? `transform .6s ${FLP_ARR}, width .5s ${FLP_E}, height .5s ${FLP_E}, border-radius .5s ${FLP_E}` : 'none' }}>
            <span aria-hidden data-fi-keep="" style={{ position: 'absolute', top: '-40%', bottom: '-40%', left: 0, width: '45%', background: 'linear-gradient(100deg, #ffffff00, #ffffff73, #ffffff00)', animation: FLP_RM ? 'none' : 'flpSheen 5s ease-in-out infinite', display: FLP_RM ? 'none' : 'block' }} /></span>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {wide.map(o => { const on = o.id === sel; return (
              <button key={o.id} ref={(el) => { btn.current[o.id] = el; }} role="radio" aria-checked={on} onClick={() => choose(o.id)} className="vibe-press flp-opt" style={{ ...opt(on, !box), display: 'flex', alignItems: 'center', height: 48, padding: '0 16px 0 20px', borderRadius: 24, textAlign: 'left', fontSize: 16, lineHeight: '24px', fontWeight: on ? 500 : 500 }}>
                <span style={{ flex: 1, minWidth: 0 }}>{o.label}</span>{on && check}
                {burst.id === o.id && <FlpSparks k={burst.k} />}
              </button>); })}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8, marginTop: 8 }}>
            {mins.map(o => { const on = o.id === sel; return (
              <button key={o.id} ref={(el) => { btn.current[o.id] = el; }} role="radio" aria-checked={on} aria-label={o.label} onClick={() => choose(o.id)} className="vibe-press flp-opt" style={{ ...opt(on, !box), height: 60, borderRadius: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                <span key={on ? 'on' : 'off'} style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', animation: on && !FLP_RM ? `flpPop .55s ${FLP_ARR} both` : 'none' }}>{o.min}</span>
                <span style={{ fontSize: 13, lineHeight: '20px', fontWeight: 500, opacity: on ? 1 : .72 }}>min</span>
                {burst.id === o.id && <FlpSparks k={burst.k} />}
              </button>); })}
          </div>
        </div>

        {/* lyden som fortsetter etter veiledningen */}
        <div style={{ marginTop: 16, ...rise(.18) }}>
          {!bg && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', marginBottom: 10, textWrap: 'balance' }}>{tr('Slå på musikk eller naturlyd for å lytte lenger.', 'Turn on music or a nature sound to listen longer.')}</div>}
          <div style={{ display: 'flex', gap: 8 }}>
            {!pm && <button onClick={() => { if (!s.music) setBurst(x => ({ k: x.k + 1, id: 'chip-m' })); s.music ? fliBg({ music: null }) : musicOn(); }} aria-pressed={!!s.music} className="vibe-press flp-opt" style={chip(!!s.music)}>
              {burst.id === 'chip-m' && <FlpSparks k={burst.k} />}<Icon name="music" size={15} color="currentColor" /><span>{tr('Musikk', 'Music')}{mName ? ' · ' + tr(mName, mEn) : ''}</span></button>}
            <button onClick={() => { if (!s.nature) setBurst(x => ({ k: x.k + 1, id: 'chip-n' })); s.nature ? fliBg({ nature: null }) : natureOn(); }} aria-pressed={!!s.nature} className="vibe-press flp-opt" style={chip(!!s.nature)}>
              {burst.id === 'chip-n' && <FlpSparks k={burst.k} />}<Icon name="leaf" size={15} color="currentColor" /><span>{tr('Naturlyd', 'Nature')}{nName ? ' · ' + tr(nName, nEn) : ''}</span></button>
          </div>
        </div>

        <button onClick={() => { fliLt(sel); onClose(); }} className="vibe-press flp-opt" style={{ width: '100%', height: 54, marginTop: 16, border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
          background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', whiteSpace: 'nowrap',
          boxShadow: '0 20px 34px -14px #8E6FD0, 0 6px 14px -6px rgba(43,42,106,.35), inset 0 1.5px 0 rgba(255,255,255,.5), inset 0 -3px 6px rgba(60,40,120,.18)', ...rise(.22) }}>
          <svg viewBox="0 0 24 24" width={22} height={22} fill="var(--on-brand)" aria-hidden><path d="M8 5v14l11-7z" /></svg>{tr('Start lyttetid', 'Start listening time')}</button>
      </div>
    </FiSheetShell>
  );
}

/* ---------- info: beskrivelse og veileder ---------- */
function FlpInfoSheet({ s, leaving, onClose, nav }) {
  const it = s.item;
  return (
    <FiSheetShell solid leaving={leaving} onScrim={onClose} maxH="80%">
      <div className="vibe-scroll" style={{ position: 'relative', overflowY: 'auto', padding: '14px 20px 26px' }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{it.typeName}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginTop: 6, textWrap: 'balance' }}>{fliT(it.title)}</div>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', margin: '12px 0 0', textWrap: 'pretty' }}>{fliDesc(it)}</p>
        <div style={{ marginTop: 32 }}><FcoGuide name={it.instr} role={it.role} scene={it.scene} nav={nav} /></div>
      </div>
    </FiSheetShell>
  );
}

/* ---------- «Neste i serien»: alle øktene i serien stiger opp fra bunnen ---------- */
function FlpSeries({ s, open, onClose }) {
  const it = s.item; const epNum = it.epNum || 1;
  const play = (k) => {
    if (k === epNum) return onClose();
    const e = it.eps[k - 1];
    fliStart(fliItem({ title: e.t, series: it.series, scat: it.scat, instr: it.instr, role: it.role, scene: it.scene, dur: e.d, epNum: k, n: it.n, course: it.course, fmt: 'listen' }), s.variant !== 'mix' ? s.variant : fliVariantDefault());
    setTimeout(onClose, 380);
  };
  const row = (i) => ({ animation: open && !FLP_RM ? `fliRise .6s ${FLP_E} ${.14 + i * .05}s both` : 'none' });
  return (
    <React.Fragment>
      <div aria-hidden onClick={onClose} style={{ position: 'absolute', inset: 0, zIndex: 5, pointerEvents: open ? 'auto' : 'none' }} />
      <div role="dialog" aria-label={tr('Neste i serien', 'Next in the series')} aria-hidden={!open} data-fi-keep=""
        style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '62%', zIndex: 6, display: 'flex', flexDirection: 'column', borderRadius: '30px 30px 0 0',
          background: 'linear-gradient(180deg, #1a1e3acc, #0b0e1cf2 46%)', backdropFilter: 'blur(24px) saturate(1.3)', WebkitBackdropFilter: 'blur(24px) saturate(1.3)',
          boxShadow: '0 -24px 50px -20px #060a16cc, inset 0 1px 0 #ffffff2e', pointerEvents: open ? 'auto' : 'none',
          transform: open ? 'none' : 'translateY(104%)', transition: FLP_RM ? 'none' : `transform .62s ${open ? FLP_ARR : FLP_E}` }}>
        <button onClick={onClose} className="vibe-press" style={{ flex: '0 0 auto', alignSelf: 'center', height: 52, padding: '6px 16px 0', border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
          fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: '#ffffffc7', whiteSpace: 'nowrap' }}>
          {tr('Neste i serien', 'Next in the series')}<span style={{ display: 'grid', transform: 'rotate(180deg)' }}><Icon name="chevron-down" size={16} color="#ffffffc7" /></span></button>
        <div style={{ flex: '0 0 auto', padding: '0 24px 12px', display: 'flex', alignItems: 'baseline', gap: 8, ...row(0) }}>
          <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: '#ffffff', whiteSpace: 'normal', overflow: 'hidden', textOverflow: 'clip' }}>{fliT(it.series)}</span>
          <span style={{ flex: '0 0 auto', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#ffffffb3', whiteSpace: 'nowrap' }}>{tr('Økt ', 'Session ')}{epNum}{tr(' av ', ' of ')}{it.n || it.eps.length}</span>
        </div>
        <div className="vibe-scroll" style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '0 14px 30px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {it.eps.map((e, i) => { const k = i + 1; const cur = k === epNum; const done = typeof fliDoneHas === 'function' && fliDoneHas(it.series, k); return (
            <button key={k} onClick={() => play(k)} tabIndex={open ? 0 : -1} className="vibe-press" style={{ flex: '0 0 auto', display: 'flex', alignItems: 'center', gap: 13, width: '100%', padding: 7, border: 'none', borderRadius: 20, cursor: 'pointer', textAlign: 'left', color: '#ffffff',
              background: cur ? 'linear-gradient(120deg, #96E8D22e, #C0B0F547 58%, #E6B7E033)' : 'transparent', boxShadow: cur ? 'inset 0 1px 0 #ffffff40, 0 14px 26px -16px #8E6FD0' : 'none', ...row(i + 1) }}>
              <span style={{ position: 'relative', width: 58, height: 58, borderRadius: 15, overflow: 'hidden', flex: '0 0 auto', boxShadow: '0 8px 16px -10px #060a16' }}>
                <Photo scene={it.scene} style={{ position: 'absolute', inset: 0 }} />
                <span data-fi-keep="" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', background: '#0a0c1c4d' }}>
                  {cur ? <FlpEq on={s.playing} /> : <svg viewBox="0 0 24 24" width={22} height={22} fill="#ffffff" aria-hidden><path d="M8 5v14l11-7z" /></svg>}</span>
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: '24px', color: '#ffffff', whiteSpace: 'normal', overflow: 'hidden', textOverflow: 'clip' }}>{k}. {fliT(e.t)}</span>
                <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#ffffffb3', marginTop: 4, whiteSpace: 'nowrap' }}>{cur ? tr('Spilles nå', 'Now playing') : e.d}</span>
              </span>
              {done && !cur && <span aria-label={tr('Fullført', 'Completed')} style={{ width: 24, height: 24, borderRadius: '50%', flex: '0 0 auto', marginRight: 6, display: 'grid', placeItems: 'center', background: 'var(--grad-brand)', boxShadow: 'inset 0 1.5px 0 #ffffff99' }}>
                <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12.5 4.5 4.5L19 7.5" /></svg></span>}
            </button>); })}
        </div>
      </div>
    </React.Fragment>
  );
}

/* ============================================================
   Spilleren
   ============================================================ */
function FiListenPlayer({ params, onClose, nav }) {
  const s = useFli();
  const pm = fliPremixed();
  const [sheet, setSheet] = React.useState(null);
  const [leaving, setLeaving] = React.useState(false);
  const [share, setShare] = React.useState(false);
  const [drag, setDrag] = React.useState(null);
  const [list, setList] = React.useState(false);
  const trackRef = React.useRef(null);
  React.useEffect(() => { const p = params || {}; const cur = fliGet();
    if (!cur || p.resumeAt != null || (p.title && cur.item.title !== p.title)) fliStart(fliItem(p.title ? p : null), fliVariantDefault(), { at: p.resumeAt, paused: p.resumePaused }); }, []);
  /* ferdig mikset: musikken ligger i opptaket, så musikklaget er av */
  React.useEffect(() => { const cur = fliGet(); if (pm && cur && cur.music) fliBg({ music: null, nature: cur.nature || (cur.phase === 'after' ? 'hav' : null) }); }, [pm]);
  const it = s ? s.item : fliItem(params && params.title ? params : null);
  const [fav, toggleFav] = useFliFav(it);
  if (!s) return <div data-fi-keep="" style={{ position: 'absolute', inset: 0, background: '#0b0e1c' }} />;

  const after = s.phase === 'after';
  const hasEps = !!(it.eps && it.eps.length > 1);
  const bgOn = !!(s.music || s.nature);
  const frac = drag != null ? drag : Math.min(1, s.t / s.total);
  const openSheet = (k) => { setLeaving(false); setSheet(k); };
  const closeSheet = () => { setLeaving(true); setTimeout(() => { setSheet(null); setLeaving(false); }, 330); };
  const fracAt = (x) => { const r = trackRef.current.getBoundingClientRect(); return Math.min(1, Math.max(0, (x - r.left) / r.width)); };
  const sDown = (e) => { try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {} setDrag(fracAt(e.clientX)); };
  const sMove = (e) => { if (drag != null) setDrag(fracAt(e.clientX)); };
  const sUp = () => { if (drag != null) { fliSeek(drag * s.total); setDrag(null); } };
  const glide = drag != null || FLP_RM ? 'none' : 'transform .26s linear';
  const side = { opacity: after ? 0 : 1, transform: after ? 'scale(.8)' : 'none', pointerEvents: after ? 'none' : 'auto', transition: `opacity .6s ${FLP_E}, transform .6s ${FLP_E}` };
  const swap = (on) => ({ position: 'absolute', inset: 0, opacity: on ? 1 : 0, transform: on || FLP_RM ? 'none' : 'translateY(8px)', pointerEvents: on ? 'auto' : 'none', transition: `opacity .7s ${FLP_E}, transform .7s ${FLP_E}` });

  return (
    <div data-fli="" data-fi-keep="" data-screen-label="Lyttespiller" style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#0b0e1c', color: '#ffffff' }}>
      <Photo scene={it.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
      <div aria-hidden data-fi-keep="" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, #0a0c1c80 0%, #0a0c1c26 24%, #0a0c1c73 54%, #0a0c1cf5 100%)' }} />
      {/* lyden puster: glød i pustetempo, stilner i pause */}
      <div aria-hidden className="flp-breath" data-fi-keep="" style={{ position: 'absolute', left: '50%', top: 268, width: 360, height: 360, margin: '-180px 0 0 -180px', borderRadius: '50%', pointerEvents: 'none',
        animationPlayState: s.playing && !s.ending ? 'running' : 'paused', opacity: s.playing && !s.ending ? 1 : .4, transition: `opacity 1.4s ${FLP_E}`,
        background: 'radial-gradient(closest-side, #C0B0F547, #96E8D221 55%, #96E8D200)' }} />

      <div style={{ position: 'absolute', inset: 0, opacity: s.ending ? 0 : 1, transition: `opacity 2s ${FLP_E}` }}>
        <div style={{ position: 'absolute', top: 54, left: 20, right: 20, display: 'flex', alignItems: 'center', gap: 10, animation: FLP_RM ? 'none' : `fliRise .7s ${FLP_E} .05s both` }}>
          <button onClick={onClose} aria-label={tr('Minimer', 'Minimise')} className="vibe-press" data-fi-keep="" style={flpGlass(42)}><Icon name="chevron-down" size={20} color="#ffffff" /></button>
          <span style={{ flex: 1 }} />
          <button onClick={toggleFav} aria-pressed={fav} aria-label={fav ? tr('Fjern fra favoritter', 'Remove from favourites') : tr('Legg til i favoritter', 'Add to favourites')} className="vibe-press" data-fi-keep="" style={flpGlass(42)}><FliHeart on={fav} color="#ffffff" /></button>
          <button onClick={() => setShare(true)} aria-label={tr('Mer', 'More')} className="vibe-press" data-fi-keep="" style={flpGlass(42)}><FliDots /></button>
        </div>

        <div style={{ position: 'absolute', left: 22, right: 22, bottom: hasEps ? 14 : 42, animation: FLP_RM ? 'none' : `fliRise .8s ${FLP_E} .2s both` }}>
          <div style={{ opacity: list ? 0 : 1, transform: list && !FLP_RM ? 'translateY(-18px)' : 'none', pointerEvents: list ? 'none' : 'auto', transition: `opacity .5s ${FLP_E}, transform .62s ${FLP_E}` }}>
          <div style={{ position: 'relative', height: 56 }}>
            {/* veiledningen: fremdrift */}
            <div style={swap(!after)}>
              <div ref={trackRef} onPointerDown={sDown} onPointerMove={sMove} onPointerUp={sUp} onPointerCancel={sUp} role="slider" aria-label={tr('Posisjon', 'Position')} aria-valuemin={0} aria-valuemax={Math.round(s.total)} aria-valuenow={Math.round(frac * s.total)}
                style={{ position: 'relative', height: 30, cursor: 'pointer', touchAction: 'none' }}>
                <div data-fi-keep="" style={{ position: 'absolute', left: 0, right: 0, top: 13, height: 4, borderRadius: 99, background: '#ffffff38', overflow: 'hidden' }}>
                  <div data-fi-keep="" style={{ position: 'absolute', inset: 0, borderRadius: 99, transformOrigin: '0 50%', transform: `scaleX(${frac})`, transition: glide, background: 'linear-gradient(90deg,#96E8D2,#B6D4F4,#C0B0F5,#E6B7E0)' }} />
                </div>
                <div style={{ position: 'absolute', left: 0, right: 0, top: 15, height: 0, transform: `translateX(${frac * 100}%)`, transition: glide }}>
                  <span data-fi-keep="" style={{ position: 'absolute', left: -8, top: -8, width: 16, height: 16, borderRadius: '50%', background: '#ffffff', boxShadow: '0 0 0 5px #ffffff2e, 0 0 16px #C0B0F5b3, 0 4px 10px #060a1680',
                    transform: drag != null ? 'scale(1.3)' : 'none', transition: `transform .25s ${FLP_E}` }} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, fontVariantNumeric: 'tabular-nums', color: '#ffffffc7', marginTop: 2 }}>
                <span>{fliFmt(frac * s.total)}</span><span>{fliFmt(s.total)}</span>
              </div>
            </div>
            {/* etter veiledningen: bakgrunnslydene fortsetter alene */}
            <div aria-live="polite" style={{ ...swap(after), pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <FlpEq on={after && s.playing} color="#C0B0F5" />
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: '#ffffff', whiteSpace: 'nowrap' }}>{fliAfterLine(s)}</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 14 }}>
            <button onClick={() => fliSeek(s.t - 15)} aria-label={tr('15 sekunder tilbake', 'Back 15 seconds')} tabIndex={after ? -1 : 0} className="vibe-press" data-fi-keep="" style={{ ...flpGlass(48), ...side }}><FlpSkip /></button>
            <button onClick={() => openSheet('info')} aria-label={tr('Om økten', 'About the session')} tabIndex={after ? -1 : 0} className="vibe-press" data-fi-keep="" style={{ ...flpGlass(40), ...side }}><Icon name="info" size={18} color="#ffffff" /></button>
            <button onClick={() => fliSet({ playing: !s.playing })} aria-label={s.playing ? tr('Pause', 'Pause') : tr('Spill av', 'Play')} className="vibe-press" data-fi-keep=""
              style={{ width: 76, height: 76, borderRadius: '50%', border: 'none', padding: 0, cursor: 'pointer', display: 'grid', placeItems: 'center', position: 'relative', flex: '0 0 auto', background: 'radial-gradient(120% 120% at 32% 22%, #FFFFFF 0%, #F6F3FB 50%, #E4DEF2 100%)',
                boxShadow: '0 22px 44px -16px #8E6FD0, 0 10px 22px -12px #060a168c, inset 0 1.5px 0 #fff, inset 0 -4px 8px #7864b42e' }}>
              <span aria-hidden className="flp-ring" data-fi-keep="" style={{ position: 'absolute', inset: 0, borderRadius: '50%', boxShadow: '0 0 0 1.5px #ffffff8c', pointerEvents: 'none', animationPlayState: s.playing ? 'running' : 'paused', visibility: s.playing ? 'visible' : 'hidden' }} />
              <FlpPlayPause playing={s.playing} />
            </button>
            <span aria-hidden style={{ width: 40, flex: '0 0 auto' }} />
            <button onClick={() => fliSeek(s.t + 15)} aria-label={tr('15 sekunder fram', 'Forward 15 seconds')} tabIndex={after ? -1 : 0} className="vibe-press" data-fi-keep="" style={{ ...flpGlass(48), ...side }}><FlpSkip fwd /></button>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 26 }}>
            <button onClick={() => openSheet('bg')} className="vibe-press" data-fi-keep="" style={{ ...flpPill(bgOn), flex: '1.08 1 0' }}>
              {bgOn ? <FlpEq on={s.playing} /> : <Icon name="audio-lines" size={16} color="#ffffff" />}<span>{tr('Bakgrunnslyder', 'Background')}</span></button>
            <button onClick={() => openSheet('lt')} className="vibe-press" data-fi-keep="" style={{ ...flpPill(s.lt.mode !== 'session'), flex: '1 1 0' }}>
              <Icon name="headphones" size={16} color="#ffffff" /><span>{fliLtLabel(s)}</span></button>
          </div>
          {hasEps && <button onClick={() => setList(true)} aria-expanded={list} className="vibe-press" data-fi-keep="" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, margin: '12px auto 0', height: 40, padding: '0 16px', border: 'none', background: 'none', cursor: 'pointer',
            fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: '#ffffffc7', whiteSpace: 'nowrap' }}>
            {tr('Neste i serien', 'Next in the series')}<Icon name="chevron-down" size={16} color="#ffffffc7" /></button>}
          </div>
        </div>
      </div>
      {hasEps && <FlpSeries s={s} open={list} onClose={() => setList(false)} />}

      {sheet === 'bg' && <FlpBgSheet s={s} pm={pm} leaving={leaving} onClose={closeSheet} />}
      {sheet === 'lt' && <FlpLtSheet s={s} pm={pm} leaving={leaving} onClose={closeSheet} />}
      {sheet === 'info' && <FlpInfoSheet s={s} leaving={leaving} onClose={closeSheet} nav={nav} />}
      {share && typeof FiShareSheet !== 'undefined' && <FiShareSheet item={{ kind: 'okt', title: it.title, instr: it.instr, scene: it.scene, meta: it.min + ' min' + tr(' · lytteøkt', ' · listening session') }} onClose={() => setShare(false)} />}
    </div>
  );
}

Object.assign(window, { FiListenPlayer });
