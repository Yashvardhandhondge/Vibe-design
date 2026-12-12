/* ============================================================
   VIBE — Glass v2 primitives  ·  glass.jsx
   The current generation of controls: frosted glass with a top
   highlight, soft lifted shadow, inverse "on" state (white on dark
   scenes, ink on light), generous radii. Used by Lyd, Pust, Søvn, Kurs.
   ============================================================ */

const GL = {
  dark:  { bg: 'rgba(255,255,255,.13)', bd: 'rgba(255,255,255,.22)', hi: 'inset 0 1px 0 rgba(255,255,255,.32)', sh: '0 16px 36px -20px rgba(8,12,24,.5)', ink: 'rgba(255,255,255,.92)', sub: 'rgba(255,255,255,.7)' },
  light: { bg: 'rgba(255,255,255,.62)', bd: 'rgba(255,255,255,.92)', hi: 'inset 0 1px 0 rgba(255,255,255,.85)', sh: '0 14px 34px -18px rgba(20,28,48,.16)', ink: 'var(--ink)', sub: 'var(--ink-3)' },
};
/* night = the app-level theme flag on .stage; 'auto' (default on surfaces that live on
   themed cream backgrounds) follows it, so light glass never sits bright on a dark screen */
function glNight() {
  if (typeof document === 'undefined') return false;
  const st = document.querySelector('.stage');
  return !!st && st.getAttribute('data-vibe-mode') === 'night';
}
const glIsDark = (d) => (d === undefined || d === 'auto' ? glNight() : !!d);
const glBlur = (px = 18) => ({ backdropFilter: `blur(${px}px) saturate(1.35)`, WebkitBackdropFilter: `blur(${px}px) saturate(1.35)` });
/* base glass surface style */
function glass(dark, extra) {
  const t = glIsDark(dark) ? GL.dark : GL.light;
  return Object.assign({ background: t.bg, border: '1px solid ' + t.bd, boxShadow: t.sh + ', ' + t.hi }, glBlur(18), extra || {});
}

/* ---- chip: timer / duration / filter ---- */
function GlassChip({ on, dark = true, icon, children, onClick, style }) {
  dark = glIsDark(dark);
  const t = dark ? GL.dark : GL.light;
  const onStyle = dark
    ? { background: 'linear-gradient(180deg, rgba(255,255,255,.96), rgba(228,233,247,.9))', border: '1px solid rgba(255,255,255,.7)', color: '#10142A', boxShadow: '0 14px 28px -16px rgba(8,12,24,.55), inset 0 1px 0 rgba(255,255,255,.9)' }
    : { background: 'linear-gradient(180deg, color-mix(in srgb, var(--ink) 80%, #8A93C8), var(--ink))', border: '1px solid transparent', color: 'var(--cream)', boxShadow: '0 16px 32px -18px rgba(20,28,48,.45), inset 0 1px 0 rgba(255,255,255,.22)' };
  return (
    <button onClick={onClick} className="vibe-press" style={Object.assign({
      flex: '0 0 auto', display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'pointer', whiteSpace: 'nowrap', outline: 'none',
      fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, borderRadius: 'var(--r-pill)', padding: icon ? '10px 16px 10px 12px' : '10px 16px',
      transition: 'background .3s var(--ease-calm), color .3s var(--ease-calm), box-shadow .3s var(--ease-calm)' },
      glass(dark, { color: t.ink }), on ? onStyle : {}, style || {})}>
      {icon && <Icon name={icon} size={15} color={on ? (dark ? '#10142A' : 'var(--cream)') : t.ink} />}{children}</button>
  );
}

/* ---- segmented control with sliding thumb ---- */
function GlassSeg({ value, options, onChange, dark, style }) {
  dark = glIsDark(dark);
  const t = dark ? GL.dark : GL.light;
  const idx = Math.max(0, options.findIndex(o => o.id === value));
  const n = options.length;
  const thumb = dark
    ? { background: 'linear-gradient(180deg, rgba(255,255,255,.97), rgba(226,231,246,.92))', boxShadow: '0 14px 28px -16px rgba(8,12,24,.55), inset 0 -2px 4px rgba(120,130,170,.18)' }
    : { background: 'linear-gradient(180deg, color-mix(in srgb, var(--ink) 80%, #8A93C8), var(--ink))', boxShadow: '0 16px 30px -18px rgba(20,28,48,.42), inset 0 1px 0 rgba(255,255,255,.22), inset 0 -3px 6px rgba(0,0,0,.28)' };
  const onInk = dark ? '#10142A' : 'var(--cream)';
  return (
    <div style={Object.assign({ position: 'relative', display: 'flex', padding: 4, borderRadius: 'var(--r-pill)' }, glass(dark), style || {})}>
      <div aria-hidden style={Object.assign({ position: 'absolute', top: 4, bottom: 4, left: 4, width: `calc(${100 / n}% - ${8 / n}px)`, borderRadius: 'var(--r-pill)',
        transform: `translateX(${idx * 100}%)`, transition: 'transform .46s cubic-bezier(.45,1.08,.45,1)' }, thumb)} />
      {options.map(o => {
        const on = o.id === value;
        return (
          <button key={o.id} onClick={() => onChange(o.id)} className="vibe-press" style={{ position: 'relative', zIndex: 1, flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            cursor: 'pointer', border: 'none', background: 'transparent', borderRadius: 'var(--r-pill)', padding: '11px 12px',
            fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: on ? onInk : t.ink, transition: 'color .3s var(--ease-calm)' }}>
            {o.icon && <Icon name={o.icon} size={16} color={on ? onInk : t.sub} />}{o.label}</button>
        );
      })}
    </div>
  );
}

/* ---- secondary glass button (Pust i takt, Fullfør økt …) ---- */
function GlassBtn({ on, accent = '#8E88DE', icon, children, onClick, dark = true, full, style }) {
  dark = glIsDark(dark);
  const t = dark ? GL.dark : GL.light;
  return (
    <button onClick={onClick} className="vibe-press" style={Object.assign({
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9, cursor: 'pointer', width: full ? '100%' : 'auto', outline: 'none',
      borderRadius: 'var(--r-pill)', padding: '15px 20px', fontFamily: 'var(--font-ui)', fontSize: 14.5, fontWeight: 600, color: t.ink,
      transition: 'background .35s var(--ease-calm), box-shadow .35s var(--ease-calm), border-color .35s var(--ease-calm)' },
      glass(dark),
      on ? { background: `color-mix(in srgb, ${accent} 46%, rgba(255,255,255,.1))`, border: `1px solid color-mix(in srgb, ${accent} 70%, #fff)`, boxShadow: `0 14px 30px -12px ${accent}, inset 0 1px 0 rgba(255,255,255,.45)` } : {},
      style || {})}>
      {icon && <Icon name={icon} size={17} color={t.ink} />}{children}</button>
  );
}

/* ---- slider with glowing thumb (volume, progress) ---- */
function GlassSlider({ value = 50, onChange, accent = '#8E88DE', dark = true, label, style }) {
  dark = glIsDark(dark);
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div style={Object.assign({ position: 'relative', flex: 1, height: 28, display: 'flex', alignItems: 'center' }, style || {})}>
      <div style={{ position: 'absolute', left: 0, right: 0, height: 5, borderRadius: 3, background: dark ? 'rgba(255,255,255,.16)' : 'rgba(20,28,48,.1)', boxShadow: 'inset 0 1px 1px rgba(0,0,0,.18)' }} />
      <div style={{ position: 'absolute', left: 0, width: pct + '%', height: 5, borderRadius: 3, background: `linear-gradient(90deg, color-mix(in srgb, ${accent} 70%, #fff), ${accent})`, boxShadow: `0 0 10px ${accent}66` }} />
      <div style={{ position: 'absolute', left: pct + '%', top: '50%', width: 20, height: 20, borderRadius: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none',
        background: 'radial-gradient(120% 120% at 50% 25%, #FFFFFF 0%, #EDEEF8 70%)',
        boxShadow: `0 0 0 5px color-mix(in srgb, ${accent} 30%, transparent), 0 3px 8px rgba(8,12,24,.4), inset 0 -1px 2px rgba(120,130,170,.35)` }} />
      {onChange && <input type="range" min="0" max="100" value={pct} onChange={e => onChange(+e.target.value)} aria-label={label}
        style={{ position: 'absolute', inset: 0, width: '100%', opacity: 0, cursor: 'pointer', margin: 0 }} />}
    </div>
  );
}

/* ---- pill switch ---- */
function GlassSwitch({ on, accent = '#8E88DE', onClick, dark = true }) {
  dark = glIsDark(dark);
  return (
    <button onClick={onClick} className="vibe-press" aria-pressed={!!on} style={{ position: 'relative', width: 52, height: 31, borderRadius: 999, flex: '0 0 auto', cursor: 'pointer', padding: 0,
      background: on ? `linear-gradient(180deg, color-mix(in srgb, ${accent} 80%, #fff), ${accent})` : (dark ? 'rgba(255,255,255,.14)' : 'rgba(20,28,48,.12)'),
      border: '1px solid ' + (on ? 'transparent' : (dark ? 'rgba(255,255,255,.28)' : 'rgba(20,28,48,.08)')),
      boxShadow: on ? `0 8px 18px -8px ${accent}, inset 0 1px 0 rgba(255,255,255,.45)` : 'inset 0 1px 2px rgba(0,0,0,.18)',
      transition: 'background .3s var(--ease-calm), box-shadow .3s var(--ease-calm)' }}>
      <span style={{ position: 'absolute', top: 2.5, left: 2.5, width: 24, height: 24, borderRadius: '50%', background: 'linear-gradient(180deg, #fff, #F0F1F8)',
        transform: on ? 'translateX(21px)' : 'translateX(0)', transition: 'transform .3s cubic-bezier(.45,1.1,.45,1)',
        boxShadow: '0 1px 2px rgba(8,12,24,.35), 0 3px 8px rgba(8,12,24,.28)' }} /></button>
  );
}

/* ---- settings-style row: icon · label · control ---- */
function GlassRow({ icon, label, sub, right, dark = true, onClick, style }) {
  dark = glIsDark(dark);
  const t = dark ? GL.dark : GL.light;
  return (
    <div onClick={onClick} style={Object.assign({ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px 10px 10px', borderRadius: 18, cursor: onClick ? 'pointer' : 'default' }, glass(dark), style || {})}>
      {icon && <span style={{ width: 36, height: 36, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
        background: dark ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.9)', border: '1px solid ' + t.bd, boxShadow: t.hi }}>
        <Icon name={icon} size={17} color={t.ink} /></span>}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: t.ink }}>{label}</div>
        {sub && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: t.sub, marginTop: 1 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

/* ---- panel: frosted sheet for grouped controls ---- */
function GlassPanel({ children, dark = true, style }) {
  dark = glIsDark(dark);
  return <div style={Object.assign({ borderRadius: 28, padding: 18 }, glass(dark, { background: dark ? 'rgba(14,18,36,.38)' : GL.light.bg }), glBlur(24), style || {})}>{children}</div>;
}

/* ---- 2-col tile: icon on a tinted glass disc + label ---- */
function GlassTile({ icon, label, sub, accent = '#8E88DE', dark = true, on, onClick, style, fac }) {
  dark = glIsDark(dark);
  const t = dark ? GL.dark : GL.light;
  return (
    <button onClick={onClick} className="vibe-press" style={Object.assign({ textAlign: 'left', cursor: 'pointer', borderRadius: 22, padding: '14px 14px 13px', display: 'flex', flexDirection: 'column', gap: 12, minHeight: 104 },
      glass(dark), on ? { background: 'rgba(255,255,255,.94)', color: '#10142A' } : {}, style || {})}>
      <span style={{ width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center',
        background: `radial-gradient(120% 120% at 35% 25%, color-mix(in srgb, ${accent} 30%, rgba(255,255,255,.55)), color-mix(in srgb, ${accent} 65%, rgba(255,255,255,.1)))`,
        border: '1px solid rgba(255,255,255,.45)', boxShadow: `0 8px 18px -8px ${accent}, inset 0 1px 0 rgba(255,255,255,.7)` }}>
        <FacM it={fac} tone="bare" size={18} c="#fff"><Icon name={icon} size={18} color="#fff" /></FacM></span>
      <span>
        <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, lineHeight: 1.2, color: on ? '#10142A' : t.ink }}>{label}</span>
        {sub && <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 11.5, color: on ? 'rgba(16,20,42,.6)' : t.sub, marginTop: 3 }}>{sub}</span>}
      </span>
    </button>
  );
}

/* Vibe Final: samme «pop» som Anbefalt-kortene — glassramme, innfelt bilde med egen skygge, lyskant, lyssveip, dyp skygge i kortets farge */
function FiPopMediaCard({ visual, icon, tag, title, line, accent, onClick, height, label, style, fac }) {
  const bare = window.FI_BARE;
  const sh = 'color-mix(in srgb, ' + accent + ' 72%, transparent)';
  return (
    <div onClick={onClick} className="vibe-press" role="button" tabIndex={0} data-screen-label={label} style={Object.assign({ position: 'relative', width: '100%', borderRadius: 26, padding: 6, cursor: 'pointer', textAlign: 'left',
      background: 'color-mix(in srgb, var(--surface) 66%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--fi-rim)',
      boxShadow: '0 28px 44px -18px ' + sh + ', 0 12px 22px -12px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' }, style || {})}>
      <div style={{ position: 'relative', height: height - 12, borderRadius: 21, overflow: 'hidden', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>
        {visual}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(120deg, ' + accent + ' -30%, transparent 55%)', opacity: .35, mixBlendMode: 'soft-light' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,12,24,.14) 0%, rgba(8,12,24,.02) 34%, rgba(8,12,24,.46) 64%, rgba(8,12,24,.86) 100%)' }} />
        <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '36%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.32), transparent)', pointerEvents: 'none' }} />
        <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 21, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.14), transparent 40%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
        {icon && !bare && <span style={{ position: 'absolute', top: 12, left: 12, width: 36, height: 36, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.32)', ...glBlur(12) }}><Icon name={icon} size={16} color="#fff" /></span>}
        {tag && !bare && <span style={{ position: 'absolute', top: 13, right: 12, padding: '6px 12px', borderRadius: 999, background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.32)', ...glBlur(12), fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#fff', whiteSpace: 'nowrap' }}>{tag}</span>}
        <div style={{ position: 'absolute', left: 16, right: 72, bottom: 14, color: '#fff' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 22, lineHeight: 1.08, letterSpacing: '-.005em', textShadow: '0 2px 12px rgba(8,12,24,.5)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', textWrap: 'balance' }}>{title}</div>
          {line && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'rgba(255,255,255,.86)', marginTop: 4, textShadow: '0 1px 8px rgba(8,12,24,.5)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{line}</div>}
        </div>
        <span style={{ position: 'absolute', right: 12, bottom: 12, width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center',
          background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', boxShadow: '0 10px 20px -6px ' + sh + ', 0 3px 7px rgba(8,12,24,.3), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(120,110,170,.2)' }}>
          <FacM it={fac} tone="bare" size={17} c="#10142A"><svg viewBox="0 0 24 24" width={16} height={16} fill="#10142A" style={{ marginLeft: 2 }}><path d="M8 5v14l11-7z" /></svg></FacM></span>
        <FacF it={fac} light style={{ position: 'absolute', top: 19, left: icon && !bare ? 56 : 12, zIndex: 2 }} />
      </div>
    </div>
  );
}

/* ---- media card: full-bleed visual, editorial caption, glass badges ---- */
function MediaCard({ visual, icon, tag, title, line, accent = '#8E88DE', onClick, height = 150, label, style, fac }) {
  if (typeof window !== 'undefined' && window.FI_POP) return <FiPopMediaCard {...{ visual, icon, tag, title, line, accent, onClick, height, label, style, fac }} />;
  return (
    <button onClick={onClick} className="vibe-press" data-screen-label={label}
      style={(window.fiFrame || (x => x))(Object.assign({ display: 'block', position: 'relative', width: '100%', height, padding: 0, cursor: 'pointer', borderRadius: 26, overflow: 'hidden', textAlign: 'left',
        border: '1px solid rgba(255,255,255,.28)', boxShadow: '0 22px 44px -20px rgba(8,12,24,.55), 0 2px 6px rgba(8,12,24,.12)' }, style || {}), 'color-mix(in srgb, ' + accent + ' 65%, transparent)')}>
      {visual}
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(120deg, ${accent} -30%, transparent 55%)`, opacity: .35, mixBlendMode: 'soft-light' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,12,24,.18) 0%, rgba(8,12,24,.02) 34%, rgba(8,12,24,.46) 64%, rgba(8,12,24,.86) 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: 26, boxShadow: 'inset 0 1px 0 rgba(255,255,255,.3)', pointerEvents: 'none' }} />
      {icon && !window.FI_BARE && <span style={{ position: 'absolute', top: 14, left: 14, width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center',
        background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.32)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.4)', ...glBlur(12) }}>
        <Icon name={icon} size={17} color="#fff" /></span>}
      {tag && !window.FI_BARE && <span style={{ position: 'absolute', top: 15, right: 14, padding: '6px 12px', borderRadius: 999,
        background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.32)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.4)', ...glBlur(12),
        fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#fff', whiteSpace: 'nowrap' }}>{tag}</span>}
      <div style={{ position: 'absolute', left: 18, right: 74, bottom: 16, color: '#fff' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 22, lineHeight: 1.08, letterSpacing: '-.005em', textShadow: '0 2px 12px rgba(8,12,24,.5)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', textWrap: 'balance' }}>{title}</div>
        {line && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'rgba(255,255,255,.86)', marginTop: 4, textShadow: '0 1px 8px rgba(8,12,24,.5)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{line}</div>}
      </div>
      <span style={{ position: 'absolute', right: 14, bottom: 14, width: 46, height: 46, borderRadius: '50%', display: 'grid', placeItems: 'center',
        background: 'linear-gradient(180deg, rgba(255,255,255,.98), rgba(236,238,248,.96))', boxShadow: '0 10px 22px -8px rgba(8,12,24,.6), inset 0 -2px 4px rgba(120,130,170,.2)' }}>
        <svg viewBox="0 0 24 24" width={17} height={17} fill="#10142A" style={{ marginLeft: 2 }}><path d="M8 5v14l11-7z" /></svg></span>
    </button>
  );
}

/* ---- stat strip: n columns in one glass panel with hairline dividers ---- */
function GlassStats({ items, dark, style }) {
  dark = glIsDark(dark);
  const t = dark ? GL.dark : GL.light;
  return (
    <div style={Object.assign({ display: 'grid', gridTemplateColumns: `repeat(${items.length},1fr)`, borderRadius: 22, padding: '14px 0' }, glass(dark), style || {})}>
      {items.map(([n, label], k) => (
        <div key={k} style={{ textAlign: 'center', borderLeft: k ? '1px solid ' + (dark ? 'rgba(255,255,255,.14)' : 'rgba(20,28,48,.08)') : 'none' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, lineHeight: 1, color: t.ink }}>{n}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: t.sub, marginTop: 7 }}>{label}</div>
        </div>
      ))}
    </div>
  );
}

/* ---- list row: thumb · title · sub · trailing; current = tinted glass w/ accent ring ---- */
function GlassListRow({ thumb, title, sub, right, current, accent = 'var(--brand-violet)', dark, onClick, style }) {
  dark = glIsDark(dark);
  const t = dark ? GL.dark : GL.light;
  return (
    <div onClick={onClick} className={onClick ? 'vibe-press' : ''} style={Object.assign({ display: 'flex', alignItems: 'center', gap: 13, padding: 10, borderRadius: 20, cursor: onClick ? 'pointer' : 'default' },
      glass(dark), dark ? { border: '1px solid rgba(255,255,255,.07)', boxShadow: '0 18px 34px -16px rgba(0,0,0,.6), 0 6px 14px -8px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.08)' } : {},
      current ? (dark
        ? { background: `radial-gradient(120% 140% at 0% 50%, color-mix(in srgb, ${accent} 30%, transparent), transparent 65%), rgba(44,50,96,.72)`, border: `1px solid color-mix(in srgb, ${accent} 30%, transparent)`, boxShadow: `0 18px 34px -14px rgba(0,0,0,.6), 0 0 30px -10px color-mix(in srgb, ${accent} 70%, transparent), inset 0 1px 0 rgba(255,255,255,.12)` }
        : { background: `linear-gradient(120deg, color-mix(in srgb, ${accent} 14%, rgba(255,255,255,.75)), rgba(255,255,255,.72))`, border: `1px solid color-mix(in srgb, ${accent} 40%, #fff)`, boxShadow: `0 14px 30px -14px color-mix(in srgb, ${accent} 60%, transparent), inset 0 1px 0 rgba(255,255,255,.9)` }) : {}, style || {})}>
      {thumb}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, fontWeight: 600, color: current ? (dark ? '#fff' : accent) : t.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>
        {sub && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: t.sub, marginTop: 2 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

/* ---- brand "dome" disc (icon / mark holder) — light by day, deep glass at night ---- */
function glDome(tint = '#8E88DE', size = 46) {
  const night = glNight();
  return night
    ? { width: size, height: size, borderRadius: '50%', display: 'grid', placeItems: 'center', position: 'relative', flex: '0 0 auto',
        background: `radial-gradient(120% 120% at 32% 24%, rgba(96,112,158,.55) 0%, rgba(38,50,84,.72) 60%, rgba(24,33,58,.8) 100%)`,
        border: '1px solid rgba(255,255,255,.26)',
        boxShadow: `0 12px 26px -12px rgba(4,8,20,.8), inset 0 1.5px 0 rgba(255,255,255,.35), inset 0 -3px 8px rgba(0,0,0,.35), 0 0 22px -10px ${tint}` }
    : { width: size, height: size, borderRadius: '50%', display: 'grid', placeItems: 'center', position: 'relative', flex: '0 0 auto',
        background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F7F9FE 55%, #E6EBF7 100%)',
        border: '1px solid rgba(255,255,255,.9)',
        boxShadow: `0 10px 22px -10px ${tint}99, 0 2px 6px rgba(43,42,106,.12), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(120,130,190,.16)` };
}

Object.assign(window, { glDome, GlassListRow, glNight, glIsDark, GL, glass, glBlur, GlassChip, GlassSeg, GlassBtn, GlassSlider, GlassSwitch, GlassRow, GlassPanel, GlassTile, MediaCard, FiPopMediaCard, GlassStats });
