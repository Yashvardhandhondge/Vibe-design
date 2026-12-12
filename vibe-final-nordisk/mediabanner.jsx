/* ============================================================
   VIBE — Media banner (mediabanner.jsx)
   A hero banner that is EITHER a static photo (default) OR a
   pre-recorded video of the experience, with tap-to-fullscreen
   playback. A small prototype toggle flips between the two so we
   can demo both (events with and without a recording).
   Shared by event detail (Future) and course detail (MVP+Future).
   Reuses window globals (Photo, Icon, PlayButton). Mb* names.
   ============================================================ */

function MbFmt(s) { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60), r = s % 60; return m + ':' + String(r).padStart(2, '0'); }

/* ---- fullscreen player overlay (simulated recording) ---- */
function MbFullscreen({ scene, title, onClose }) {
  const total = 174;
  const [t, setT] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [ui, setUi] = React.useState(true);
  React.useEffect(() => { if (!playing) return; const id = setInterval(() => setT(p => Math.min(total, p + 1)), 360); return () => clearInterval(id); }, [playing]);
  React.useEffect(() => { if (t >= total) setPlaying(false); }, [t]);
  const pct = total ? (t / total) * 100 : 0;
  const seek = (e) => { const r = e.currentTarget.getBoundingClientRect(); setT(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * total); };

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 60, background: '#000', overflow: 'hidden' }}
      onClick={() => setUi(u => !u)}>
      <Photo scene={scene} kenburns style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 90% at 50% 40%, transparent 38%, rgba(0,0,0,.5))' }} />

      {/* top bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12,
        background: 'linear-gradient(to bottom, rgba(0,0,0,.55), transparent)', opacity: ui ? 1 : 0, transition: 'opacity .3s' }}>
        <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="vibe-press" style={{ width: 36, height: 36, borderRadius: '50%', border: 'none', cursor: 'pointer',
          background: 'rgba(0,0,0,.4)', display: 'grid', placeItems: 'center' }}><Icon name="x" size={20} color="#fff" /></button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: '#fff', whiteSpace: 'normal', overflow: 'hidden', textOverflow: 'clip' }}>{title}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.7)' }}>{tr('Opptak fra eventet', 'Recording from the event')}</div>
        </div>
        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: '.06em', color: '#fff',
          background: 'rgba(255,255,255,.18)', border: '1px solid rgba(255,255,255,.3)', borderRadius: 5, padding: '3px 7px' }}>HD</span>
      </div>

      {/* center transport */}
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', opacity: ui ? 1 : 0, transition: 'opacity .3s', pointerEvents: ui ? 'auto' : 'none' }}>
        <button onClick={(e) => { e.stopPropagation(); setPlaying(p => !p); }} className="vibe-press" style={{ width: 64, height: 64, borderRadius: '50%', border: 'none', cursor: 'pointer',
          background: 'rgba(255,255,255,.95)', display: 'grid', placeItems: 'center', boxShadow: '0 8px 24px rgba(0,0,0,.34)' }}>
          {playing
            ? <svg viewBox="0 0 24 24" width="26" height="26" fill="#14182c"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            : <svg viewBox="0 0 24 24" width="26" height="26" fill="#14182c"><path d="M8 5v14l11-7z" /></svg>}
        </button>
      </div>

      {/* bottom scrubber */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '16px 16px 22px', display: 'flex', alignItems: 'center', gap: 11,
        background: 'linear-gradient(to top, rgba(0,0,0,.62), transparent)', opacity: ui ? 1 : 0, transition: 'opacity .3s' }}>
        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: '#fff', minWidth: 34 }}>{MbFmt(t)}</span>
        <div onClick={(e) => { e.stopPropagation(); seek(e); }} style={{ flex: 1, height: 14, display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <div style={{ position: 'relative', width: '100%', height: 4, borderRadius: 2, background: 'rgba(255,255,255,.3)' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: pct + '%', borderRadius: 2, background: 'var(--grad-brand)' }} />
            <div style={{ position: 'absolute', left: pct + '%', top: '50%', width: 12, height: 12, marginLeft: -6, marginTop: -6, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 5px rgba(0,0,0,.5)' }} />
          </div>
        </div>
        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.8)', minWidth: 34, textAlign: 'right' }}>{MbFmt(total)}</span>
        <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="vibe-press" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'grid' }}>
          <Icon name="minimize" size={17} color="#fff" /></button>
      </div>
    </div>
  );
}

/* ---- the banner ---- */
function MediaBanner({ scene, video, height = 280, scrim, title, showToggle, onToggle, children }) {
  const [fs, setFs] = React.useState(false);
  const defaultScrim = 'linear-gradient(to top, var(--cream) 1%, rgba(10,14,28,.2) 44%, rgba(10,14,28,.42))';
  return (
    <div style={{ position: 'relative', height }}>
      <Photo scene={scene} kenburns style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', inset: 0, background: scrim || defaultScrim }} />

      {/* video affordances */}
      {video && (
        <div onClick={() => setFs(true)} style={{ position: 'absolute', inset: 0, zIndex: 2, cursor: 'pointer' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9 }}>
            <button onClick={() => setFs(true)} className="vibe-press" aria-label={tr('Se opptak', 'Watch recording')} style={{ position: 'relative', width: 64, height: 64, borderRadius: '50%', border: 'none', cursor: 'pointer',
              display: 'grid', placeItems: 'center',
              background: 'radial-gradient(120% 120% at 50% 22%, rgba(255,255,255,.42), rgba(255,255,255,.16) 56%, rgba(255,255,255,.08) 100%)',
              backdropFilter: 'blur(14px) saturate(1.4)', WebkitBackdropFilter: 'blur(14px) saturate(1.4)',
              boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,.6), inset 0 -6px 14px rgba(255,255,255,.08), 0 14px 34px -8px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.28)' }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="#fff" style={{ marginLeft: 3, filter: 'drop-shadow(0 1px 2px rgba(0,0,0,.4))' }}><path d="M8 5v14l11-7z" /></svg>
            </button>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 'var(--r-pill)',
              background: 'rgba(0,0,0,.4)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,.25)',
              fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff' }}>
              <Icon name="video" size={13} color="#fff" />{tr('Se opptak · 2:54', 'Watch recording · 2:54')}</span>
          </div>
        </div>
      )}

      {/* prototype toggle: video ↔ bilde */}
      {showToggle && (
        <div style={{ position: 'absolute', top: 98, right: 16, zIndex: 6, display: 'flex', gap: 2, padding: 3, borderRadius: 'var(--r-pill)',
          background: 'rgba(0,0,0,.34)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,.28)' }}>
          {[['Video', 'video', true], ['Bilde', 'image', false]].map(([label, ic, isVid]) => {
            const on = !!video === isVid;
            const lbl = tr(label, label === 'Video' ? 'Video' : 'Image');
            return (
              <button key={label} onClick={(e) => { e.stopPropagation(); onToggle && onToggle(isVid); }} className="vibe-press" title={lbl}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 5, cursor: 'pointer', border: 'none', borderRadius: 'var(--r-pill)', padding: '6px 11px',
                  background: on ? '#fff' : 'transparent', color: on ? 'var(--ink)' : 'rgba(255,255,255,.85)',
                  fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500 }}>
                <Icon name={ic} size={13} color={on ? 'var(--ink)' : 'rgba(255,255,255,.85)'} />{lbl}</button>
            );
          })}
        </div>
      )}

      {children}

      {fs && <MbFullscreen scene={scene} title={title} onClose={() => setFs(false)} />}
    </div>
  );
}

Object.assign(window, { MediaBanner, MbFullscreen });
