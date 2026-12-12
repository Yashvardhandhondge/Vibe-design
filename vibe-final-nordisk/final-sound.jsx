/* VIBE Final — lydavspilling (FiSoundPlayer)
   Minimal: bildet/auroraen får hele flaten. Øverst kun hjerte og nedlasting,
   nederst tittel, én linje og tre kontroller (timer · spill · pust i takt).
   Lukkes ved å dra ned eller trykke på håndtaket. */
(function () {
  if (typeof document === 'undefined' || document.getElementById('fis-kf')) return;
  const st = document.createElement('style'); st.id = 'fis-kf';
  st.textContent =
    '@keyframes fisRise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}' +
    '@keyframes fisFade{from{opacity:0}to{opacity:1}}' +
    '@keyframes fisBreath{0%{transform:scale(.74);opacity:.5;animation-timing-function:cubic-bezier(.42,0,.18,1)}50%{transform:scale(1);opacity:1;animation-timing-function:cubic-bezier(.42,0,.18,1)}100%{transform:scale(.74);opacity:.5}}' +
    '@keyframes fisDrift{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(6%,4%,0) scale(1.08)}}' +
    '@keyframes fisHalo{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.32);opacity:0}}' +
    '@keyframes fisKen{from{transform:scale(1.04)}to{transform:scale(1.12) translate(-1.2%,-1%)}}' +
    '.fis-rise{animation:fisRise .9s cubic-bezier(.22,1,.36,1) both}.fis-fade{animation:fisFade .8s cubic-bezier(.42,0,.18,1) both}' +
    '.fis-breath{animation:fisBreath 10s infinite}.fis-drift{animation:fisDrift 40s ease-in-out infinite}.fis-ken{animation:fisKen 60s ease-in-out infinite alternate}.fis-halo{animation:fisHalo 4.2s cubic-bezier(.42,0,.18,1) infinite}' +
    '@media (prefers-reduced-motion: reduce){.fis-rise,.fis-fade,.fis-breath,.fis-drift,.fis-ken,.fis-halo{animation:none}}';
  document.head.appendChild(st);
})();

const FIS_TIMERS = [0, 15, 30, 60, 120];
const FIS_BREATH = [['pust inn', 5], ['pust ut', 5]];
/* frostet glasspuck: mørk tone under glasset gir kontrast på lyse bilder, lys topp-kant og myk skygge gir volum */
const fisBtn = (on, c) => ({ width: 50, height: 50, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', padding: 0,
  background: on ? `linear-gradient(180deg, ${c}66, ${c}33), rgba(14,18,36,.18)` : 'linear-gradient(180deg, rgba(255,255,255,.2), rgba(255,255,255,.06)), rgba(14,18,36,.22)',
  backdropFilter: 'blur(18px) saturate(1.4)', WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
  boxShadow: on ? `0 0 0 1px ${c}88, 0 12px 26px -10px ${c}cc, inset 0 1px 0 rgba(255,255,255,.4), inset 0 -1px 2px rgba(0,0,0,.12)`
    : '0 12px 26px -14px rgba(6,10,22,.6), inset 0 1px 0 rgba(255,255,255,.32), inset 0 -1px 2px rgba(0,0,0,.14)',
  transition: 'background .5s cubic-bezier(.42,0,.18,1), box-shadow .5s cubic-bezier(.42,0,.18,1)' });
const fisCap = (on) => ({ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', whiteSpace: 'nowrap',
  color: on ? '#fff' : 'rgba(255,255,255,.72)', textShadow: '0 1px 8px rgba(6,10,22,.45)', transition: 'color .4s' });

function FiSoundPlayer({ mode, onClose }) {
  const m = (mode && mode.kind) ? mode : (mode && SND_FIND(mode.id)) || SND_NATUR[0];
  const accent = SND_STATE[m.state].accent;
  const [playing, setPlaying] = React.useState(!(mode && mode.paused));
  const [breath, setBreath] = React.useState(false);
  const [phase, setPhase] = React.useState(0);
  const [ti, setTi] = React.useState(0);
  const [dl, setDl] = React.useState(false);
  const [bump, setBump] = React.useState(0);
  const cycleTimer = () => { setTi(i => (i + 1) % FIS_TIMERS.length); setBump(b => b + 1); try { navigator.vibrate && navigator.vibrate(6); } catch (e) {} };
  const [fav, setFav] = React.useState(() => vibeFavHas(m.id));
  React.useEffect(() => { const h = () => setFav(vibeFavHas(m.id)); window.addEventListener('vibefav', h); return () => window.removeEventListener('vibefav', h); }, [m.id]);
  const rootRef = React.useRef(null);
  const npRef = React.useRef({});
  npRef.current = { id: m.id, on: playing };
  React.useEffect(() => () => { sndNowSet(npRef.current.on ? npRef.current.id : null); }, []);
  const onPhase = React.useCallback((k) => { setPhase(k); try { navigator.vibrate && navigator.vibrate(10); } catch (e) {} }, []);

  /* dra ned for å lukke — flytter flaten direkte (ingen re-render) */
  const drag = React.useRef(null);
  const down = (e) => { if (e.target.closest('button')) return; drag.current = { y: e.clientY, dy: 0 }; };
  const move = (e) => {
    const d = drag.current; if (!d) return; d.dy = Math.max(0, e.clientY - d.y);
    if (d.dy > 6 && rootRef.current) { rootRef.current.style.transition = 'none'; rootRef.current.style.transform = `translateY(${d.dy * .6}px)`; }
  };
  const up = () => {
    const d = drag.current; drag.current = null; const el = rootRef.current; if (!d || !el) return;
    if (d.dy > 120) { onClose && onClose(); return; }
    el.style.transition = 'transform .5s cubic-bezier(.34,1.3,.5,1)'; el.style.transform = 'none';
  };

  const timer = FIS_TIMERS[ti];
  /* sovetimer: ringen viser valgt tid (full) og tømmes mot null; teller kun mens lyden spiller */
  const arc = React.useRef(null); const shown = React.useRef(0); const elapsed = React.useRef(0);
  const playRef = React.useRef(playing); playRef.current = playing;
  const [left, setLeft] = React.useState({ t: 0, m: 0 });
  React.useEffect(() => {
    elapsed.current = 0; let raf = 0, prev = performance.now(), last = -1; const C = 2 * Math.PI * 43;
    const loop = (now) => {
      const dt = Math.min(.1, (now - prev) / 1000); prev = now;
      if (playRef.current) elapsed.current += dt;
      let target = 0;
      if (timer) {
        const rem = Math.max(0, timer * 60 - elapsed.current); target = rem / (timer * 60);
        const mm = Math.ceil(rem / 60); if (mm !== last) { last = mm; setLeft({ t: timer, m: mm }); }
        if (rem <= 0) { setPlaying(false); setTi(0); }
      }
      shown.current += (target - shown.current) * Math.min(1, dt * 3.2);
      if (arc.current) arc.current.setAttribute('stroke-dashoffset', (C * (1 - shown.current)).toFixed(2));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf);
  }, [timer]);
  const leftMin = left.t === timer ? left.m : timer;
  const meta = { title: m.name, scene: m.scene || 'aurora', dur: '', cat: (['hvile', 'dypro'].includes(m.state) ? 'Søvn' : 'Lyd'), instr: m.line || '', role: '' };
  return (
    <div ref={rootRef} data-screen-label="Lyd – avspilling" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      style={{ position: 'absolute', inset: 0, background: '#090d20', color: '#fff', overflow: 'hidden', touchAction: 'pan-x', borderRadius: 'inherit' }}>
      {m.kind === 'natur'
        ? <div className="fis-ken" style={{ position: 'absolute', inset: 0, backgroundImage: `url("${photoURL(m.scene)}")`, backgroundSize: 'cover', backgroundPosition: 'center',
            animationPlayState: playing ? 'running' : 'paused', filter: playing ? 'none' : 'saturate(.8) brightness(.9)', transition: 'filter 1.2s cubic-bezier(.42,0,.18,1)', willChange: 'transform' }} />
        : <React.Fragment>
            <div style={{ position: 'absolute', inset: 0, background: sndAurora(accent) }} />
            <div className="fis-drift" style={{ position: 'absolute', width: '120%', height: '70%', left: '-10%', top: '8%', borderRadius: '50%', pointerEvents: 'none',
              background: `radial-gradient(closest-side, ${accent}40, transparent)`, animationPlayState: playing ? 'running' : 'paused' }} />
          </React.Fragment>}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'linear-gradient(180deg, rgba(8,12,24,.32) 0%, rgba(8,12,24,0) 20%, rgba(8,12,24,0) 42%, rgba(8,12,24,.5) 68%, rgba(9,13,32,.9) 100%)' }} />

      {/* håndtak · hjerte · nedlasting */}
      <button onClick={onClose} className="vibe-press fis-fade" aria-label={tr('Tilbake', 'Back')} style={{ ...fisBtn(false), position: 'absolute', top: 50, left: 22, width: 42, height: 42, zIndex: 10 }}>
        <Icon name="chevron-left" size={20} color="#fff" /></button>
      <div className="fis-fade" style={{ position: 'absolute', top: 50, right: 22, display: 'flex', gap: 10, zIndex: 10 }}>
        <FavHeart id={m.id} dark size={42} meta={meta} style={{ ...fisBtn(false), width: 42, height: 42, ...(fav ? { boxShadow: '0 0 0 1px rgba(232,99,126,.4), 0 12px 26px -10px rgba(232,99,126,.75), inset 0 1px 0 rgba(255,255,255,.32), inset 0 -1px 2px rgba(0,0,0,.14)' } : {}) }} />
        <button onClick={() => setDl(v => !v)} className="vibe-press" aria-label={dl ? tr('Lastet ned', 'Downloaded') : tr('Last ned', 'Download')} style={{ ...fisBtn(dl, accent), width: 42, height: 42 }}>
          <Icon name={dl ? 'check' : 'download'} size={18} color="#fff" /></button>
      </div>

      {/* pust i takt — samme glassboble som pusteseksjonen */}
      <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: breath ? 1 : 0, transition: 'opacity 1.2s cubic-bezier(.42,0,.18,1)',
        background: 'linear-gradient(180deg, rgba(8,12,24,.3) 0%, rgba(8,12,24,.2) 30%, rgba(8,12,24,.26) 55%, rgba(8,12,24,.2) 70%, rgba(9,13,32,0) 100%)' }} />
      {breath && window.FiBreathForm && <div className="fis-fade" style={{ position: 'absolute', left: 0, right: 0, top: 110, bottom: 268, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, pointerEvents: 'none' }}>
        <FiBreathForm phases={FIS_BREATH} accent={accent} playing={playing} box={false} onPhase={onPhase} />
        <div key={phase} className="fis-fade" style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', color: '#fff', textShadow: '0 2px 16px rgba(6,10,22,.4)', whiteSpace: 'nowrap', marginTop: 4 }}>
          {phase % 2 ? tr('Pust ut', 'Breathe out') : tr('Pust inn', 'Breathe in')}</div>
      </div>}

      {/* tittel og kontroller */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '0 28px 48px', textAlign: 'center', zIndex: 5 }}>
        <div className="fis-rise" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', letterSpacing: '-.005em', whiteSpace: 'nowrap', animationDelay: '.1s' }}>{tr(m.name, m.name_en)}</div>
        <div className="fis-rise" style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'rgba(255,255,255,.74)', marginTop: 8, textWrap: 'pretty', animationDelay: '.18s' }}>{tr(m.line, m.line_en)}</div>
        <div className="fis-rise" style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 32, marginTop: 30, animationDelay: '.28s' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 64 }}>
            <button onClick={cycleTimer} className="vibe-press" aria-label={tr('Lyttetid', 'Listening time')} style={fisBtn(false, accent)}>
              <span key={bump} className={bump ? 'fib-tick' : ''} style={{ display: 'grid', transformOrigin: '50% 56%' }}><Icon name="timer" size={19} color="#fff" /></span></button>
            <span key={'c' + ti} className={bump ? 'fib-cap' : ''} style={fisCap(false)}>{timer ? leftMin + ' min' : '∞'}</span>
          </div>
          <div style={{ position: 'relative', width: 74, height: 74, marginTop: -12, display: 'grid', placeItems: 'center' }}>
          <div key={'r' + bump} className={bump ? 'fib-ring' : ''} style={{ position: 'absolute', inset: -10, pointerEvents: 'none' }}>
          <svg aria-hidden width="94" height="94" viewBox="0 0 94 94" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)', opacity: timer ? 1 : 0, transition: 'opacity .6s cubic-bezier(.42,0,.18,1)' }}>
            <circle cx="47" cy="47" r="43" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="2" />
            <circle ref={arc} cx="47" cy="47" r="43" fill="none" stroke="rgba(255,255,255,.92)" strokeWidth="2.2" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 4px rgba(255,255,255,.55))' }} strokeDasharray={(2 * Math.PI * 43).toFixed(2)} strokeDashoffset={(2 * Math.PI * 43).toFixed(2)} />
          </svg></div>
          <button onClick={() => setPlaying(p => !p)} className="vibe-press" aria-label={playing ? tr('Pause', 'Pause') : tr('Spill', 'Play')}
            style={{ position: 'relative', width: 74, height: 74, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', padding: 0,
              background: 'radial-gradient(120% 120% at 32% 22%, #FFFFFF 0%, #F6F3FB 50%, #E4DEF2 100%)',
              boxShadow: `0 20px 40px -14px ${accent}, 0 10px 22px -12px rgba(6,10,22,.55), inset 0 1.5px 0 #fff, inset 0 -4px 8px rgba(120,100,180,.18)` }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#2B2A6A" aria-hidden style={{ marginLeft: playing ? 0 : 2 }}>{playing
              ? <g><rect x="6.5" y="5.5" width="3.6" height="13" rx="1.8" /><rect x="13.9" y="5.5" width="3.6" height="13" rx="1.8" /></g>
              : <path d="M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.4 0-1.8l-10-6.4C8.9 4.3 8 4.8 8 5.6z" />}</svg>
          </button></div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 64 }}>
            <button onClick={() => setBreath(b => !b)} className="vibe-press" aria-pressed={breath} aria-label={tr('Pust i takt', 'Breathe in time')} style={fisBtn(breath, accent)}>
              <Icon name="wind" size={19} color="#fff" /></button>
            <span style={fisCap(breath)}>{tr('Pust', 'Breathe')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FiSoundPlayer, fisBtn, fisCap });
