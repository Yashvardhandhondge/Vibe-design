/* ============================================================
   VIBE Final Nordisk — matte flater (erstatter glass v2)
   Samme API som glass.jsx, men uten kantlinjer, glans, skygger og
   pucker. Valgt tilstand er en dus blå-lilla flate, aldri skarp hvit.
   ============================================================ */
const GL = {
  dark:  { bg: 'rgba(255,255,255,.09)', bd: 'transparent', hi: '0 0 0 0 transparent', sh: '0 0 0 0 transparent', ink: '#F5F5FA', sub: '#C4CBDE', on: 'rgba(201,195,239,.28)' },
  light: { bg: 'var(--nk-card)', bd: 'transparent', hi: '0 0 0 0 transparent', sh: '0 0 0 0 transparent', ink: 'var(--ink)', sub: 'var(--ink-2)', on: 'var(--nk-active)' },
};
function glNight() {
  if (typeof document === 'undefined') return false;
  const st = document.querySelector('.stage');
  return !!st && st.getAttribute('data-vibe-mode') === 'night';
}
const glIsDark = (d) => (d === undefined || d === 'auto' ? glNight() : !!d);
const glBlur = () => ({ backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)' });
function glass(dark, extra) {
  const t = glIsDark(dark) ? GL.dark : GL.light;
  return Object.assign({ background: t.bg, border: 'none' }, glBlur(), extra || {});
}
const GL_TXT = { fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500 };
const GL_SUB = { fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 400 };

/* pille: tid / varighet / filter — bare tekst */
function GlassChip({ on, dark = true, icon, children, onClick, style }) {
  dark = glIsDark(dark); const t = dark ? GL.dark : GL.light;
  return (
    <button onClick={onClick} className="vibe-press" aria-pressed={!!on} style={Object.assign({ flex: '0 0 auto', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 44, cursor: 'pointer', whiteSpace: 'nowrap', outline: 'none',
      borderRadius: 'var(--r-pill)', padding: '10px 16px', transition: 'background .3s var(--ease-calm)' }, GL_TXT, glass(dark, { color: t.ink }), on ? { background: t.on } : {}, style || {})}>{children}</button>
  );
}
/* faner: aktiv fane har myk, dempet bakgrunn */
function GlassSeg({ value, options, onChange, dark, style }) {
  dark = glIsDark(dark); const t = dark ? GL.dark : GL.light;
  const idx = Math.max(0, options.findIndex(o => o.id === value)); const n = options.length;
  return (
    <div role="tablist" style={Object.assign({ position: 'relative', display: 'flex', padding: 4, borderRadius: 'var(--r-pill)' }, glass(dark), style || {})}>
      <div aria-hidden style={{ position: 'absolute', top: 4, bottom: 4, left: 4, width: `calc(${100 / n}% - ${8 / n}px)`, borderRadius: 'var(--r-pill)', background: t.on,
        transform: `translateX(${idx * 100}%)`, transition: 'transform .46s cubic-bezier(.42,0,.18,1)' }} />
      {options.map(o => (
        <button key={o.id} role="tab" aria-selected={o.id === value} onClick={() => onChange(o.id)} className="vibe-press" style={Object.assign({ position: 'relative', zIndex: 1, flex: 1, minHeight: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', border: 'none', background: 'transparent', borderRadius: 'var(--r-pill)', padding: '10px 12px', color: t.ink }, GL_TXT)}>{o.label}</button>
      ))}
    </div>
  );
}
function GlassBtn({ on, accent, icon, children, onClick, dark = true, full, style }) {
  dark = glIsDark(dark); const t = dark ? GL.dark : GL.light;
  return (
    <button onClick={onClick} className="vibe-press" style={Object.assign({ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', width: full ? '100%' : 'auto', outline: 'none', minHeight: 52,
      borderRadius: 'var(--r-pill)', padding: '14px 20px', color: t.ink, transition: 'background .35s var(--ease-calm)' }, GL_TXT, glass(dark), on ? { background: t.on } : {}, style || {})}>{children}</button>
  );
}
function GlassSlider({ value = 50, onChange, accent, dark = true, label, style }) {
  dark = glIsDark(dark); const pct = Math.max(0, Math.min(100, value));
  const fill = dark ? '#C9C3EF' : 'var(--nk-fill)';
  return (
    <div style={Object.assign({ position: 'relative', flex: 1, height: 44, display: 'flex', alignItems: 'center' }, style || {})}>
      <div style={{ position: 'absolute', left: 0, right: 0, height: 4, borderRadius: 2, background: dark ? 'rgba(255,255,255,.16)' : 'var(--nk-track)' }} />
      <div style={{ position: 'absolute', left: 0, width: pct + '%', height: 4, borderRadius: 2, background: fill }} />
      <div style={{ position: 'absolute', left: pct + '%', top: '50%', width: 18, height: 18, borderRadius: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none', background: dark ? '#F5F5FA' : 'var(--ink)' }} />
      {onChange && <input type="range" min="0" max="100" value={pct} onChange={e => onChange(+e.target.value)} aria-label={label} style={{ position: 'absolute', inset: 0, width: '100%', opacity: 0, cursor: 'pointer', margin: 0 }} />}
    </div>
  );
}
function GlassSwitch({ on, accent, onClick, dark = true }) {
  dark = glIsDark(dark);
  return (
    <button onClick={onClick} className="vibe-press" role="switch" aria-checked={!!on} style={{ position: 'relative', width: 52, height: 32, borderRadius: 999, flex: '0 0 auto', cursor: 'pointer', padding: 0, border: 'none',
      background: on ? '#6C75BC' : (dark ? 'rgba(255,255,255,.18)' : 'var(--nk-track)'), transition: 'background .3s var(--ease-calm)' }}>
      <span style={{ position: 'absolute', top: 4, left: 4, width: 24, height: 24, borderRadius: '50%', background: '#F5F5FA', transform: on ? 'translateX(20px)' : 'none', transition: 'transform .3s cubic-bezier(.42,0,.18,1)' }} /></button>
  );
}
function GlassRow({ icon, label, sub, right, dark = true, onClick, style }) {
  dark = glIsDark(dark); const t = dark ? GL.dark : GL.light;
  return (
    <div onClick={onClick} data-nk-row="" style={Object.assign({ display: 'flex', alignItems: 'center', gap: 14, minHeight: 52, padding: '8px 16px', borderRadius: 20, cursor: onClick ? 'pointer' : 'default' }, glass(dark), style || {})}>
      {icon && <Icon name={icon} size={22} color={t.ink} />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={Object.assign({ color: t.ink }, GL_TXT)}>{label}</div>
        {sub && <div style={Object.assign({ color: t.sub }, GL_SUB)}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}
function GlassPanel({ children, dark = true, style }) {
  dark = glIsDark(dark);
  return <div style={Object.assign({ borderRadius: 20, padding: 16 }, glass(dark, { background: dark ? 'rgba(19,27,51,.62)' : GL.light.bg }), style || {})}>{children}</div>;
}
/* lydlandskapskort: transparent, uten bilde eller symbol — tittel og én linje */
function GlassTile({ icon, label, sub, accent, dark = true, on, onClick, style }) {
  dark = glIsDark(dark); const t = dark ? GL.dark : GL.light;
  return (
    <button onClick={onClick} className="vibe-press" aria-pressed={on ? true : undefined} style={Object.assign({ textAlign: 'left', cursor: 'pointer', borderRadius: 20, padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: 84 },
      glass(dark), on ? { background: t.on } : {}, style || {})}>
      <span style={Object.assign({ display: 'block', color: t.ink, textWrap: 'pretty' }, GL_TXT)}>{label}</span>
      {sub && <span style={Object.assign({ display: 'block', color: t.sub, marginTop: 2 }, GL_SUB)}>{sub}</span>}
    </button>
  );
}
/* mediekort: bilde med diskret gradient bak teksten, fri avspillingstrekant */
function MediaCard({ visual, icon, tag, title, line, accent, onClick, height = 150, label, style }) {
  return (
    <div onClick={onClick} className="vibe-press" role="button" tabIndex={0} data-screen-label={label} style={Object.assign({ position: 'relative', width: '100%', height, borderRadius: 20, overflow: 'hidden', cursor: 'pointer', textAlign: 'left' }, style || {})}>
      {visual}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,12,24,0) 30%, rgba(8,12,24,.5) 64%, rgba(8,12,24,.84) 100%)' }} />
      <div style={{ position: 'absolute', left: 16, right: 60, bottom: 16, color: '#F5F5FA' }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 20, lineHeight: '28px', textWrap: 'balance' }}>{title}</div>
        {line && <div style={Object.assign({ color: '#F5F5FA', marginTop: 2 }, GL_SUB)}>{line}</div>}
      </div>
      <span aria-hidden style={{ position: 'absolute', right: 6, bottom: 8, width: 44, height: 44, display: 'grid', placeItems: 'center' }}>
        <svg viewBox="0 0 24 24" width={22} height={22} fill="#F5F5FA"><path d="M8 5v14l11-7z" /></svg></span>
    </div>
  );
}
const FiPopMediaCard = MediaCard;
function GlassStats({ items, dark, style }) {
  dark = glIsDark(dark); const t = dark ? GL.dark : GL.light;
  return (
    <div style={Object.assign({ display: 'grid', gridTemplateColumns: `repeat(${items.length},1fr)`, gap: 8, borderRadius: 20, padding: 16 }, glass(dark), style || {})}>
      {items.map(([n, label], k) => (
        <div key={k} style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 30, lineHeight: '38px', fontWeight: 400, color: t.ink }}>{n}</div>
          <div style={Object.assign({ color: t.sub, marginTop: 2 }, GL_SUB)}>{label}</div>
        </div>
      ))}
    </div>
  );
}
function GlassListRow({ thumb, title, sub, right, current, accent, dark, onClick, style }) {
  dark = glIsDark(dark); const t = dark ? GL.dark : GL.light;
  return (
    <div onClick={onClick} className={onClick ? 'vibe-press' : ''} style={Object.assign({ display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderRadius: 20, cursor: onClick ? 'pointer' : 'default' },
      glass(dark), current ? { background: t.on } : {}, style || {})}>
      {thumb}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={Object.assign({ color: t.ink, textWrap: 'pretty' }, GL_TXT)}>{title}</div>
        {sub && <div style={Object.assign({ color: t.sub, marginTop: 2 }, GL_SUB)}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}
/* tidligere «dome»: nå bare en sentrert plass til symbolet, uten flate */
function glDome(tint, size = 46) {
  return { width: size, height: size, display: 'grid', placeItems: 'center', position: 'relative', flex: '0 0 auto' };
}

Object.assign(window, { glDome, GlassListRow, glNight, glIsDark, GL, glass, glBlur, GlassChip, GlassSeg, GlassBtn, GlassSlider, GlassSwitch, GlassRow, GlassPanel, GlassTile, MediaCard, FiPopMediaCard, GlassStats });
