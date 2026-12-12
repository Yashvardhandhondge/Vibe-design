/* ============================================================
   VIBE — Video player (video.jsx)
   A simulated course-video player UI: cinematic 16:9 surface
   with a Nordic poster, play/scrub/seek controls, captions,
   speed, fullscreen, and an episode "up-next" / chapter list.
   Shared by both the MVP and Vibe Future prototypes.
   Reuses window globals (Icon, Photo). Unique Vp* names.
   ============================================================ */

const VP_EP_TITLES = ['Komme til ro', 'Pusten som anker', 'Kroppsskanning', 'Møte tanker', 'Mykne skuldrene',
  'Stillhet', 'Takknemlighet', 'Kveldsro', 'Naturlyder', 'Fokusøkt', 'Energi', 'Avslutning', 'Refleksjon', 'Videre'];
const VP_INTRO = 22;   /* every course video opens with a short branded intro; skippable in one tap */
const VP_CHAPTERS = [['Introduksjon', 0], ['Oppvarming', 0.12], ['Hoveddel', 0.34], ['Dyp praksis', 0.62], ['Nedtrapping', 0.84]];
const VP_CH_EN = { 'Introduksjon': 'Introduction', 'Oppvarming': 'Warm-up', 'Hoveddel': 'Main part', 'Dyp praksis': 'Deep practice', 'Nedtrapping': 'Wind-down' };

function vpFmt(s) {
  s = Math.max(0, Math.round(s));
  const m = Math.floor(s / 60), r = s % 60;
  return m + ':' + String(r).padStart(2, '0');
}
function vpDur(str) {
  const m = /(\d+)/.exec(str || '');
  return (m ? parseInt(m[1], 10) : 10) * 60;
}

/* Vibe Final (window.FI_POP): frostet glass-pucker på bildet, perlehvit spill-knapp, perlepucker på lys flate */
const vpGlass = (s) => ({ width: s, height: s, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', padding: 0, position: 'relative', flex: '0 0 auto',
  background: 'linear-gradient(180deg, rgba(255,255,255,.2), rgba(255,255,255,.06)), rgba(14,18,36,.22)', backdropFilter: 'blur(18px) saturate(1.4)', WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
  boxShadow: '0 12px 26px -14px rgba(6,10,22,.6), inset 0 1px 0 rgba(255,255,255,.32), inset 0 -1px 2px rgba(0,0,0,.14)' });
const vpPill = (on) => ({ ...vpGlass(0), width: 'auto', height: 26, padding: '0 11px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 6,
  fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', whiteSpace: 'nowrap', color: on ? '#fff' : 'rgba(255,255,255,.62)' });
const vpPearl = (on) => on
  ? { border: 'none', background: 'var(--grad-brand)', boxShadow: '0 8px 18px -6px rgba(110,90,200,.7), inset 0 1.5px 0 rgba(255,255,255,.7), inset 0 -3px 6px rgba(43,42,106,.25)' }
  : { border: 'none', background: 'radial-gradient(120% 120% at 32% 22%, #FFFFFF 0%, #F6F3FB 50%, #E4DEF2 100%)', boxShadow: '0 8px 16px -6px rgba(8,12,24,.45), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(120,100,180,.2)' };
const vpPearlLight = { border: 'none', background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
  boxShadow: '0 10px 20px -8px rgba(110,90,200,.45), 0 3px 6px -2px rgba(16,28,60,.12), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(120,100,180,.18)', backdropFilter: 'none', WebkitBackdropFilter: 'none' };

function VideoPlayer({ video = {}, onBack, onPlayNext, onFinish, nav }) {
  const FI = typeof window !== 'undefined' && !!window.FI_POP;
  const v = { title: 'Morgenfokus', instr: 'Ingrid Solberg', role: 'pustelærer', scene: 'forest',
    dur: '12 min', cat: 'Yoga', ...video };
  const total = vpDur(v.dur);
  const isSeries = !!(v.series && v.n);
  const epNum = v.epNum || 1;

  /* gjenopptak fra låst skjerm: samme posisjon og tilstand, bildet er der med en gang */
  const resumeRef = React.useRef(video.resumeAt != null ? { at: video.resumeAt, paused: !!video.resumePaused } : null);
  const [t, setT] = React.useState(() => (resumeRef.current ? resumeRef.current.at : 0));
  const [playing, setPlaying] = React.useState(() => !(resumeRef.current && resumeRef.current.paused));
  const [drag, setDrag] = React.useState(false);
  const trackRef = React.useRef(null);
  const [ui, setUi] = React.useState(true);     // controls visible
  const [fs, setFs] = React.useState(false);     // theater / fullscreen
  const [cc, setCc] = React.useState(true);      // captions
  const [rate, setRate] = React.useState(1);     // playback speed
  const [dl, setDl] = React.useState(false);     // downloaded
  const [dling, setDling] = React.useState(false); // downloading (animating)
  const startDl = () => { if (dl || dling) return; setDling(true); setTimeout(() => { setDling(false); setDl(true); }, 1200); };
  const [buffering, setBuffering] = React.useState(() => !resumeRef.current);
  const doneRef = React.useRef(false);
  const hideRef = React.useRef(null);
  // fullscreen = landscape: measure the screen so we can rotate the surface 90° to fill it
  const fsRef = React.useRef(null);
  const [fsDim, setFsDim] = React.useState({ w: 0, h: 0 });
  const [fsOn, setFsOn] = React.useState(false);   // expanded (rotated) state — drives the transition
  const fsTimer = React.useRef(null);
  React.useLayoutEffect(() => {
    if (!fs) return;
    const measure = () => { const el = fsRef.current; if (el) { const r = el.getBoundingClientRect(); setFsDim({ w: r.width, h: r.height }); } };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [fs]);
  // when the overlay mounts, flip to the expanded state on the next frame so CSS transitions the rotation in
  React.useEffect(() => {
    if (!fs) return;
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setFsOn(true)));
    return () => cancelAnimationFrame(r);
  }, [fs]);
  const toggleFs = () => {
    if (fsTimer.current) clearTimeout(fsTimer.current);
    if (!fs) { setFs(true); }
    else { setFsOn(false); fsTimer.current = setTimeout(() => setFs(false), 480); }
  };

  // brief simulated buffering on mount / source change
  React.useEffect(() => {
    const rs = resumeRef.current; resumeRef.current = null; doneRef.current = false;
    if (rs) { setBuffering(false); setT(Math.min(rs.at, total)); setPlaying(!rs.paused); return; }
    setBuffering(true); setT(0); setPlaying(true);
    const b = setTimeout(() => setBuffering(false), 900);
    return () => clearTimeout(b);
  }, [v.title]);

  // simulated playback clock (paused while scrubbing so the thumb follows the finger)
  React.useEffect(() => {
    if (!playing || buffering || drag) return;
    const id = setInterval(() => setT(p => Math.min(total, p + 1 * rate)), 360);
    return () => clearInterval(id);
  }, [playing, buffering, total, rate, drag]);
  // reaching the end completes the session → calm ceremony (where "Del øyeblikket" lives)
  React.useEffect(() => {
    if (t >= total && total > 0) {
      setPlaying(false);
      if (!doneRef.current && onFinish) {
        doneRef.current = true;
        onFinish({ kind: 'video', id: v.title, name: s2title(v.title), name_en: s2title(v.title), scene: v.scene, icon: 'circle-play', accent: '#8E88DE' }, Math.round(total / 60));
      }
    }
  }, [t, total]);

  // auto-hide controls while playing
  const poke = () => {
    setUi(true);
    clearTimeout(hideRef.current);
    if (playing && !drag) hideRef.current = setTimeout(() => setUi(false), 2600);
  };
  React.useEffect(() => { poke(); return () => clearTimeout(hideRef.current); }, [playing]); // eslint-disable-line

  const pct = total ? (t / total) * 100 : 0;
  const fracFromX = (clientX) => {
    const el = trackRef.current; if (!el) return 0;
    const r = el.getBoundingClientRect();
    return Math.min(1, Math.max(0, (clientX - r.left) / r.width));
  };
  const scrubDown = (e) => {
    e.stopPropagation();
    setDrag(true);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}
    setT(fracFromX(e.clientX) * total); poke();
  };
  const scrubMove = (e) => { if (drag) { setT(fracFromX(e.clientX) * total); poke(); } };
  const scrubUp = () => { setDrag(false); poke(); };
  const skip = (d) => { setT(p => Math.min(total, Math.max(0, p + d))); poke(); };
  /* intro: course episodes only. Standalone sessions, sleep and library items go
     straight to content. Netflix-style — one tap jumps past it. */
  const hasIntro = isSeries || !!v.series || v.intro === true;
  const introEnd = hasIntro ? Math.min(VP_INTRO, total) : 0;
  const inIntro = hasIntro && !buffering && t < introEnd;
  const skipIntro = (e) => { e.stopPropagation(); setT(introEnd); poke(); };
  const nextRate = () => setRate(r => (r === 1 ? 1.5 : r === 1.5 ? 2 : r === 2 ? 0.75 : 1));

  const playEp = (k) => onPlayNext && onPlayNext({ ...v, title: isSeries ? s2title(VP_EP_TITLES[k - 1] || 'Episode ' + k) : v.title, epNum: k });

  const episodes = isSeries
    ? Array.from({ length: v.n }, (_, i) => ({ k: i + 1, t: VP_EP_TITLES[i] || 'Episode ' + (i + 1), d: (8 + (i % 7)) + ' min' }))
    : [];

  /* ---- video surface ---- */
  const surface = (
    <div onClick={() => { setUi(u => !u); poke(); }} style={{ position: 'relative', width: '100%',
      height: fs ? '100%' : 'min(56vw, 240px)', background: '#000', overflow: 'hidden', flex: '0 0 auto', cursor: 'pointer' }}>
      <Photo scene={v.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 90% at 50% 40%, transparent 40%, rgba(0,0,0,.4))' }} />

      {/* buffering spinner */}
      {buffering && (
        <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
          <span className="vibe-navspin" style={{ display: 'grid' }}><Icon name="loader" size={34} color="rgba(255,255,255,.9)" /></span>
        </div>
      )}

      {/* HD + LIVE-style badges */}
      {!FI && <div style={{ position: 'absolute', top: 12, right: 14, display: 'flex', gap: 7, opacity: ui ? 1 : 0, transition: 'opacity .3s' }}>
        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: '.06em', color: '#fff',
          background: 'rgba(255,255,255,.18)', border: '1px solid rgba(255,255,255,.3)', borderRadius: 5, padding: '3px 7px' }}>HD</span>
      </div>}

      {/* top controls */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: fs ? '46px 14px 12px' : '12px 14px', zIndex: 6, display: 'flex', alignItems: 'center', gap: 12,
        background: 'linear-gradient(to bottom, rgba(0,0,0,.55), transparent)', opacity: ui ? 1 : 0, transition: 'opacity .3s' }}>
        <button onClick={(e) => { e.stopPropagation(); onBack && onBack(); }} className="vibe-press" aria-label={tr('Lukk', 'Close')} style={FI ? vpGlass(38) : { width: 34, height: 34, borderRadius: '50%',
          border: 'none', cursor: 'pointer', background: 'rgba(0,0,0,.34)', display: 'grid', placeItems: 'center' }}>
          <Icon name="chevron-down" size={20} color="#fff" /></button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: '#fff', whiteSpace: 'normal', overflow: 'hidden', textOverflow: 'clip' }}>{s2title(v.title)}</div>
          {isSeries && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.75)' }}>{v.series} · ep. {epNum}</div>}
        </div>
        {FI
          ? <div style={{ display: 'flex', gap: 8, flex: '0 0 auto' }}>
              <button onClick={(e) => e.stopPropagation()} className="vibe-press" aria-label={tr('Cast', 'Cast')} style={vpGlass(34)}><Icon name="cast" size={16} color="#fff" /></button>
              <button onClick={(e) => e.stopPropagation()} className="vibe-press" aria-label={tr('Innstillinger', 'Settings')} style={vpGlass(34)}><Icon name="settings" size={16} color="#fff" /></button>
            </div>
          : <React.Fragment><Icon name="cast" size={18} color="#fff" /><Icon name="settings" size={18} color="#fff" /></React.Fragment>}
      </div>

      {/* center transport */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30,
        opacity: ui && !buffering ? 1 : 0, transition: 'opacity .3s', pointerEvents: ui && !buffering ? 'auto' : 'none' }}>
        <button onClick={(e) => { e.stopPropagation(); skip(-10); }} className="vibe-press" aria-label={tr('10 sek tilbake', 'Back 10 s')} style={FI ? vpGlass(46) : { background: 'none', border: 'none', cursor: 'pointer', position: 'relative', display: 'grid', placeItems: 'center' }}>
          <Icon name="rotate-ccw" size={FI ? 23 : 28} color="#fff" /><span style={FI ? { ...vpSkipNum, fontSize: 13, lineHeight: '20px' } : vpSkipNum}>10</span></button>
        {FI
          ? <div style={{ position: 'relative', width: 64, height: 64, display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
              <span aria-hidden style={{ position: 'absolute', inset: -6, borderRadius: '50%', background: 'rgba(255,255,255,.1)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.26)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', pointerEvents: 'none' }} />
              <button onClick={(e) => { e.stopPropagation(); setPlaying(p => !p); }} className="vibe-press" aria-label={playing ? tr('Pause', 'Pause') : tr('Spill', 'Play')}
                style={{ position: 'relative', width: 64, height: 64, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', padding: 0,
                  background: 'radial-gradient(120% 120% at 32% 22%, #FFFFFF 0%, #F6F3FB 50%, #E4DEF2 100%)',
                  boxShadow: '0 18px 36px -14px #8E6FD0, 0 10px 22px -12px rgba(6,10,22,.55), inset 0 1.5px 0 #fff, inset 0 -4px 8px rgba(120,100,180,.18)' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#2B2A6A" aria-hidden style={{ marginLeft: playing ? 0 : 2 }}>{playing
                  ? <g><rect x="6.5" y="5.5" width="3.6" height="13" rx="1.8" /><rect x="13.9" y="5.5" width="3.6" height="13" rx="1.8" /></g>
                  : <path d="M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.4 0-1.8l-10-6.4C8.9 4.3 8 4.8 8 5.6z" />}</svg>
              </button>
            </div>
          : <GlossyPlayButton playing={playing} size={64} glyph={24} onClick={(e) => { e.stopPropagation(); setPlaying(p => !p); }} />}
        <button onClick={(e) => { e.stopPropagation(); skip(10); }} className="vibe-press" aria-label={tr('10 sek frem', 'Forward 10 s')} style={FI ? vpGlass(46) : { background: 'none', border: 'none', cursor: 'pointer', position: 'relative', display: 'grid', placeItems: 'center' }}>
          <Icon name="rotate-cw" size={FI ? 23 : 28} color="#fff" /><span style={FI ? { ...vpSkipNum, fontSize: 13, lineHeight: '20px' } : vpSkipNum}>10</span></button>
      </div>

      {/* intro title card — sits over the poster for the opening seconds */}
      {inIntro && (
        <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none',
          background: 'linear-gradient(180deg, rgba(12,10,30,.5), rgba(12,10,30,.72))', opacity: ui ? .55 : 1, transition: 'opacity .3s' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-mark)', fontSize: fs ? 30 : 20, fontWeight: 500, letterSpacing: '.3em', color: '#fff', textIndent: '.3em' }}>VIBE</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.6)', marginTop: 7 }}>{v.cat}</div>
          </div>
        </div>
      )}

      {/* skip-intro button — stays reachable even when the controls have auto-hidden */}
      {inIntro && (
        <button onClick={skipIntro} className="vibe-press" style={{ position: 'absolute', right: 14, bottom: ui ? (fs ? 92 : 78) : 20, zIndex: 8,
          display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', padding: '10px 18px 10px 14px', borderRadius: 'var(--r-pill)',
          background: 'rgba(255,255,255,.16)', backdropFilter: 'blur(14px) saturate(1.3)', WebkitBackdropFilter: 'blur(14px) saturate(1.3)',
          border: '1px solid rgba(255,255,255,.3)',
          boxShadow: '0 10px 26px -10px rgba(8,12,24,.6), inset 0 1px 0 rgba(255,255,255,.34)',
          fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: '.01em', color: '#fff', transition: 'bottom .3s' }}>
          <Icon name="skip-forward" size={15} color="rgba(255,255,255,.92)" />{tr('Hopp over intro', 'Skip intro')}</button>
      )}

      {/* bottom scrubber */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: FI ? '8px 14px 10px' : '14px 14px 10px',
        background: 'linear-gradient(to top, rgba(0,0,0,.62), transparent)', opacity: ui ? 1 : 0, transition: 'opacity .3s' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: '#fff', minWidth: 34 }}>{vpFmt(t)}</span>
          <div ref={trackRef} onPointerDown={scrubDown} onPointerMove={scrubMove} onPointerUp={scrubUp} onPointerCancel={scrubUp}
            style={{ flex: 1, height: 22, display: 'flex', alignItems: 'center', cursor: 'pointer', touchAction: 'none' }}>
            <div style={{ position: 'relative', width: '100%', height: drag ? 6 : 4, borderRadius: 3, background: 'rgba(255,255,255,.2)', transition: 'height .15s' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: (total ? (introEnd / total) * 100 : 0) + '%', borderRadius: 3, background: 'rgba(255,255,255,.34)' }} />
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: pct + '%', borderRadius: 3, background: FI ? 'var(--grad-brand)' : 'var(--accent)' }} />
              <div style={{ position: 'absolute', left: pct + '%', top: '50%', width: drag ? 21 : 17, height: drag ? 21 : 17, marginLeft: drag ? -10.5 : -8.5, marginTop: drag ? -10.5 : -8.5,
                borderRadius: '50%', background: FI ? 'radial-gradient(120% 120% at 32% 22%, #FFFFFF 0%, #F6F3FB 55%, #E4DEF2 100%)' : 'var(--accent)',
                boxShadow: FI
                  ? (drag ? '0 0 0 6px rgba(255,255,255,.2), 0 0 14px rgba(192,176,245,.7), 0 2px 8px rgba(8,12,24,.5)' : '0 0 0 4px rgba(255,255,255,.16), 0 0 10px rgba(192,176,245,.55), 0 2px 6px rgba(8,12,24,.45)')
                  : (drag ? '0 0 0 6px rgba(155,150,224,.3), inset 0 1px 1.5px rgba(255,255,255,.7), 0 2px 8px rgba(20,18,48,.5)' : '0 0 0 4px rgba(155,150,224,.28), inset 0 1px 1.5px rgba(255,255,255,.7), 0 2px 6px rgba(20,18,48,.5)'), transition: 'width .15s, height .15s, box-shadow .15s, margin .15s' }} />
            </div>
          </div>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.8)', minWidth: 34, textAlign: 'right' }}>{vpFmt(total)}</span>
          <button onClick={(e) => { e.stopPropagation(); toggleFs(); }} className="vibe-press" aria-label={tr('Fullskjerm', 'Fullscreen')} style={FI ? vpGlass(28) : { background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'grid' }}>
            <Icon name={fs ? 'minimize' : 'maximize'} size={FI ? 14 : 17} color="#fff" /></button>
        </div>
        {/* secondary controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: FI ? 8 : 16, marginTop: FI ? 6 : 8 }}>
          <button onClick={(e) => { e.stopPropagation(); setCc(c => !c); }} className="vibe-press" aria-pressed={cc} style={FI ? vpPill(cc) : { display: 'inline-flex', alignItems: 'center', gap: 5,
            background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500,
            color: cc ? '#fff' : 'rgba(255,255,255,.55)' }}>
            <Icon name="captions" size={FI ? 14 : 16} color={cc ? '#fff' : 'rgba(255,255,255,.55)'} />{tr('Tekst', 'Captions')}</button>
          <button onClick={(e) => { e.stopPropagation(); nextRate(); }} className="vibe-press" aria-label={tr('Hastighet', 'Speed')} style={FI ? { ...vpPill(true), minWidth: 44, justifyContent: 'center', textTransform: 'none', letterSpacing: '.02em', fontWeight: 500 } : { background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff' }}>{rate}×</button>
          <span style={{ flex: 1 }} />
          {isSeries && epNum < v.n && (
            <button onClick={(e) => { e.stopPropagation(); playEp(epNum + 1); }} className="vibe-press" style={FI ? vpPill(true) : { display: 'inline-flex', alignItems: 'center', gap: 5,
              background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff' }}>
              {tr('Neste', 'Next')}<Icon name="skip-forward" size={FI ? 13 : 15} color="#fff" /></button>
          )}
        </div>
      </div>


    </div>
  );

  if (fs) {
    return (
      <div ref={fsRef} style={{ position: 'absolute', inset: 0, background: '#000', overflow: 'hidden',
        opacity: fsOn ? 1 : 0, transition: 'opacity .42s ease' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', width: fsDim.h || '100%', height: fsDim.w || '100%',
          transform: `translate(-50%,-50%) rotate(${fsOn ? 90 : 78}deg) scale(${fsOn ? 1 : 0.9})`,
          transformOrigin: 'center', transition: 'transform .52s cubic-bezier(.22,1,.36,1)',
          display: 'flex', alignItems: 'center' }}>{surface}</div>
      </div>
    );
  }

  return (
    <div style={{ position: 'absolute', inset: 0, background: 'var(--cream)', color: 'var(--ink)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: FI ? 52 : 44, flex: '0 0 auto' }} />
      {FI
        ? <div style={{ position: 'relative', flex: '0 0 auto', margin: '0 12px', padding: 6, borderRadius: 26, background: 'color-mix(in srgb, var(--surface) 70%, transparent)', border: '1px solid var(--fi-rim)',
            boxShadow: '0 28px 44px -20px rgba(110,90,200,.6), 0 12px 22px -12px rgba(16,28,60,.38), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' }}>
            <div style={{ position: 'relative', borderRadius: 21, overflow: 'hidden', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>{surface}</div></div>
        : surface}
      {/* details + up-next */}
      {FI && window.FiVpDetails ? <FiVpDetails v={v} isSeries={isSeries} epNum={epNum} episodes={episodes} playEp={playEp} dl={dl} dling={dling} startDl={startDl}
        chapters={VP_CHAPTERS} chEn={VP_CH_EN} pct={pct} total={total} onChapter={(f) => { setT(f * total); setPlaying(true); }} nav={nav} /> :
      <div className="vibe-scroll" style={{ flex: 1, overflowY: 'auto', padding: '18px 22px 30px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none', color: 'var(--brand-violet)' }}>
              {isSeries ? v.series + tr(' · episode ', ' · episode ') + epNum + tr(' av ', ' of ') + v.n : s2cat(v.cat) + tr(' · video', ' · video')}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: 'var(--ink)', marginTop: 7, lineHeight: '38px' }}>{s2title(v.title)}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: '0 0 auto', marginTop: 2 }}>
            <FavHeart id={v.title} size={FI ? 44 : 42} meta={{ title: v.title, scene: v.scene, dur: v.dur || '', cat: 'Kurs', instr: v.instr, role: v.role || 'instruktør' }} style={FI ? vpPearlLight : undefined} />
            <button onClick={startDl} className="vibe-press" aria-label={dl ? tr('Lastet ned', 'Downloaded') : tr('Last ned', 'Download')} style={{ width: 42, height: 42, borderRadius: '50%', flex: '0 0 auto', cursor: 'pointer', display: 'grid', placeItems: 'center',
              background: dl ? 'rgba(111,105,190,.16)' : 'var(--surface)', border: '1px solid ' + (dl ? 'var(--brand-lavender)' : 'var(--hairline)'),
              backdropFilter: 'blur(20px) saturate(1.3)', WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
              boxShadow: 'var(--sh-sm)', transition: 'background .3s var(--ease-calm)', ...(FI ? { ...vpPearlLight, width: 44, height: 44 } : {}) }}>
              {dl
                ? <span className="dl-check"><Icon name="check" size={18} color="var(--brand-violet)" /></span>
                : dling
                  ? <span className="dl-bounce"><Icon name="download" size={18} color="var(--ink-2)" /></span>
                  : <Icon name="download" size={18} color="var(--ink-2)" />}</button>
          </div>
        </div>

        {/* instructor card */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 13, marginTop: 16, padding: '12px 14px 12px 12px', borderRadius: 22, ...glass(false) }}>
          <span style={{ width: 46, height: 46, borderRadius: '50%', flex: '0 0 auto', background: 'var(--grad-brand)', display: 'grid', placeItems: 'center', position: 'relative',
            color: 'var(--on-brand)', fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow), inset 0 1.5px 0 rgba(255,255,255,.6), inset 0 -3px 6px rgba(43,42,106,.18)' }}>
            <span aria-hidden style={{ position: 'absolute', left: 10, top: 6, width: 15, height: 7, borderRadius: '50%', background: 'rgba(255,255,255,.7)', filter: 'blur(2px)' }} />
            <span style={{ position: 'relative' }}>{v.instr.split(' ').map(w => w[0]).slice(0, 2).join('')}</span></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)', whiteSpace: 'normal', overflow: 'hidden', textOverflow: 'clip' }}>{v.instr}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{v.role ? s2role(v.role) : tr('instruktør', 'instructor')}</div>
          </div>
          <span style={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', background: 'rgba(255,255,255,.85)', border: '1px solid rgba(255,255,255,.95)', boxShadow: '0 4px 10px -4px rgba(16,44,88,.25)' }}>
            <Icon name="chevron-right" size={15} color="var(--ink-2)" /></span>
        </div>

        {typeof FlSafety !== 'undefined' && <FlSafety align="left" style={{ marginTop: 16 }} />}
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', margin: '18px 0 4px' }}>
          {tr('En rolig videoøkt du følger steg for steg. Finn en behagelig posisjon, og la ', 'A calm video session you follow step by step. Find a comfortable position, and let ')}{v.instr.split(' ')[0]}{tr(' lede deg gjennom.', ' guide you through.')}</p>

        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', margin: '24px 0 12px' }}>
          {isSeries ? tr('Neste i serien', 'Next in the series') : tr('Kapitler', 'Chapters')}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {isSeries
            ? episodes.map((e) => {
                const cur = e.k === epNum;
                return (
                  <GlassListRow key={e.k} current={cur} onClick={cur ? undefined : () => playEp(e.k)} title={e.k + '. ' + s2title(e.t)} sub={cur ? tr('Spilles nå', 'Now playing') : e.d}
                    thumb={<div style={{ position: 'relative', width: 66, height: 58, borderRadius: 14, flex: '0 0 auto', boxShadow: '0 8px 18px -6px rgba(24,40,72,.3)' }}>
                      <Photo scene={v.scene} radius={14} style={{ position: 'absolute', inset: 0 }} />
                      <span style={{ position: 'absolute', inset: 0, margin: 'auto', width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center',
                        background: cur ? 'var(--grad-brand)' : 'rgba(255,255,255,.92)', border: '1px solid rgba(255,255,255,.7)', boxShadow: cur ? 'var(--sh-glow)' : '0 4px 10px rgba(8,12,24,.25)', ...(FI ? vpPearl(cur) : {}) }}>
                        {FI
                          ? <svg viewBox="0 0 24 24" width={22} height={22} fill={cur ? '#fff' : '#2B2A6A'} aria-hidden style={{ marginLeft: cur ? 0 : 1.5 }}>{cur
                              ? <g><rect x="6.5" y="5.5" width="3.6" height="13" rx="1.8" /><rect x="13.9" y="5.5" width="3.6" height="13" rx="1.8" /></g>
                              : <path d="M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.4 0-1.8l-10-6.4C8.9 4.3 8 4.8 8 5.6z" />}</svg>
                          : <svg viewBox="0 0 24 24" width={22} height={22} fill={cur ? '#fff' : '#10142A'} style={{ marginLeft: cur ? 0 : 1 }}><path d={cur ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M8 5v14l11-7z'} /></svg>}</span>
                    </div>}
                    right={cur
                      ? <span aria-hidden="true" style={{ display: 'flex', alignItems: 'flex-end', gap: 2.5, height: 15, marginRight: 8, flex: '0 0 auto' }}>
                          {[0, 1, 2].map(b => <span key={b} className="vibe-eq" style={{ width: 3, height: '100%', borderRadius: 2, background: 'var(--brand-violet)', transformOrigin: 'bottom', animationDelay: (b * 0.18) + 's' }} />)}
                        </span>
                      : <Icon name="chevron-right" size={17} color="var(--ink-3)" style={{ marginRight: 4 }} />} />
                );
              })
            : VP_CHAPTERS.map(([name, f], i) => {
                const active = pct >= f * 100 && (i === VP_CHAPTERS.length - 1 || pct < VP_CHAPTERS[i + 1][1] * 100);
                return (
                  <GlassListRow key={name} current={active} onClick={() => { setT(f * total); setPlaying(true); }} title={tr(name, VP_CH_EN[name])} style={{ padding: '11px 12px' }}
                    thumb={<span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: active ? 'var(--brand-violet)' : 'var(--ink-3)', width: 42, flex: '0 0 auto' }}>{vpFmt(f * total)}</span>}
                    right={<span style={{ width: 32, height: 32, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: active ? 'var(--grad-brand)' : 'rgba(255,255,255,.9)', boxShadow: active ? 'var(--sh-glow)' : '0 4px 10px -4px rgba(16,44,88,.25)', ...(FI ? (active ? vpPearl(true) : vpPearlLight) : {}) }}>
                      {FI
                        ? <svg viewBox="0 0 24 24" width={22} height={22} fill={active ? '#fff' : '#2B2A6A'} aria-hidden style={{ marginLeft: 1.5 }}><path d="M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.4 0-1.8l-10-6.4C8.9 4.3 8 4.8 8 5.6z" /></svg>
                        : <svg viewBox="0 0 24 24" width={22} height={22} fill={active ? '#fff' : '#10142A'} style={{ marginLeft: 1 }}><path d="M8 5v14l11-7z" /></svg>}</span>} />
                );
              })}
        </div>
      </div>}
    </div>
  );
}
const vpSkipNum = { position: 'absolute', fontSize: 13, lineHeight: '20px', fontFamily: 'var(--font-ui)', fontWeight: 500, color: '#fff', top: '54%', left: '50%', transform: 'translate(-50%,-50%)' };

Object.assign(window, { VideoPlayer });
