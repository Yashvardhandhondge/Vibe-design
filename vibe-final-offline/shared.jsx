/* ============================================================
   VIBE App UI Kit — shared primitives
   Exposes components on window for the screens file + index.
   ============================================================ */
const { useState, useEffect, useRef } = React;

/* ---- Icon: robust Lucide wrapper (React-opaque inner HTML) ---- */
function Icon({ name, size = 22, color, style }) {
  const ref = useRef(null);
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, [name]);
  return (
    <span ref={ref} className="vibe-ic"
      style={{ width: size, height: size, color, ...style }}
      dangerouslySetInnerHTML={{ __html: `<i data-lucide="${name}"></i>` }} />
  );
}

/* ---- Nordic nature scenes (layered, misty, muted) ----
   Atmospheric stand-ins for real Nordic photography: a soft sky, a pale
   mist band on the horizon, and a darker landmass/water below, with a
   gentle vignette. Cool, calm, desaturated. Drop a real photo via the
   `slotId` prop (image-slot) to replace any scene. */
const SCENES = {
  // dawn over the fjord — cool, luminous (Morgenfokus / bevegelse)
  yoga:     'radial-gradient(120% 60% at 50% 104%, #0C1020 0%, transparent 56%), radial-gradient(85% 50% at 62% 20%, rgba(214,238,248,.6), transparent 62%), linear-gradient(170deg, #bfe0e6 0%, #8fc0d6 36%, #4f7fb0 64%, #1f3a6e 100%)',
  // misty Nordic spruce forest
  forest:   'radial-gradient(120% 55% at 50% 106%, #0a1f24 0%, transparent 56%), radial-gradient(70% 40% at 58% 18%, rgba(206,230,230,.5), transparent 60%), linear-gradient(176deg, #9fc2c0 0%, #5f8f93 38%, #2f5f68 68%, #143038 100%)',
  // blue hour / dusk over water (Kveldsro)
  sunset:   'radial-gradient(120% 60% at 50% 104%, #0b0e28 0%, transparent 58%), radial-gradient(90% 46% at 56% 30%, rgba(240,210,176,.38), transparent 60%), linear-gradient(176deg, #6f7fc0 0%, #51589e 40%, #2e2a6a 70%, #14123c 100%)',
  // aurora night — northern light (Søvn / restitusjon)
  rest:     'radial-gradient(100% 52% at 30% 22%, rgba(90,232,224,.42), transparent 56%), radial-gradient(90% 50% at 74% 16%, rgba(80,160,210,.34), transparent 56%), linear-gradient(180deg, #10184a 0%, #0c1230 52%, #080a1c 100%)',
  // deep teal soundscape / candlelit still (Lyd)
  bowl:     'radial-gradient(120% 55% at 50% 104%, #07171c 0%, transparent 55%), radial-gradient(80% 46% at 58% 30%, rgba(90,232,224,.3), transparent 60%), linear-gradient(170deg, #2f6f72 0%, #1c4f57 42%, #103238 72%, #07171c 100%)',
  // snow-dusted fjord peaks in mist (player)
  mountain: 'radial-gradient(140% 62% at 50% 104%, #0c1230 0%, transparent 60%), radial-gradient(85% 44% at 66% 14%, rgba(224,240,248,.6), transparent 60%), linear-gradient(178deg, #cfe2ec 0%, #aecbe0 36%, #6f93b8 58%, #3a5688 80%, #1b2c5a 100%)',
  // glacial still lake, low mist
  lake:     'radial-gradient(120% 55% at 50% 102%, #122a40 0%, transparent 58%), radial-gradient(92% 40% at 50% 46%, rgba(228,242,246,.6), transparent 60%), linear-gradient(180deg, #bcd6dd 0%, #93bcc8 44%, #5c8aa0 60%, #2c5068 100%)',
};
/* real Nordic photography (path-flexible: set window.VIBE_ASSETS per page) */
const ASSET = () => (typeof window !== 'undefined' && window.VIBE_ASSETS) || '../../assets/';
const SCENE_PHOTO = {
  forest: 'nordic-forest.jpg', yoga: 'nordic-forest.jpg', bowl: 'nordic-fjord.jpg',
  lake: 'nordic-fjord.jpg', mountain: 'nordic-fjord.jpg', fjord: 'nordic-fjord.jpg',
  sunset: 'nordic-aurora.jpg', rest: 'nordic-aurora.jpg', aurora: 'nordic-aurora.jpg',
};
function Photo({ scene = 'forest', children, style, radius, slotId, placeholder, kenburns }) {
  const file = SCENE_PHOTO[scene] || SCENE_PHOTO.forest;
  const src = ASSET() + file;
  const hasSlot = slotId && typeof window !== 'undefined'
    && window.customElements && window.customElements.get('image-slot');
  return (
    <div style={{
      position: 'relative', background: SCENES[scene] || SCENES.forest,
      backgroundSize: 'cover', borderRadius: radius, overflow: 'hidden', ...style
    }}>
      {hasSlot
        ? React.createElement('image-slot', {
            id: slotId, fit: 'cover', src,
            placeholder: placeholder || tr('slipp inn et nordisk naturbilde', 'drop in a Nordic nature photo'),
            style: { position: 'absolute', inset: 0, width: '100%', height: '100%' }
          })
        : <div className={kenburns ? 'vibe-kenburns' : undefined} style={{
            position: 'absolute', inset: 0, backgroundImage: `url("${src}")`,
            backgroundSize: 'cover', backgroundPosition: 'center' }} />}
      {/* photographic depth: faint top sheen */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'linear-gradient(180deg, rgba(255,255,255,.06), transparent 24%)' }} />
      {children}
    </div>
  );
}

/* ---- Gradient pill CTA ---- */
function GradButton({ children, full, onClick, style }) {
  return (
    <button onClick={onClick} className="vibe-press" style={{
      border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontWeight: 600,
      fontSize: 15, color: 'var(--on-brand)', background: 'var(--grad-brand)',
      borderRadius: 'var(--r-pill)', padding: '14px 26px', width: full ? '100%' : 'auto',
      boxShadow: 'var(--sh-glow), inset 0 1.5px 0 rgba(255,255,255,.55), inset 0 -3px 8px rgba(43,42,106,.18)', ...style
    }}>{children}</button>
  );
}

/* ---- Mood / filter pill ---- */
function Pill({ children, active, dot, icon, iconColor, small, onClick }) {
  return (
    <button onClick={onClick} className="vibe-press" style={{
      display: 'inline-flex', alignItems: 'center', gap: small ? 5 : 7, cursor: 'pointer', flex: '0 0 auto',
      fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: small ? 12.5 : 13.5,
      borderRadius: 'var(--r-pill)', padding: icon ? (small ? '6px 12px 6px 9px' : '7px 15px 7px 11px') : (small ? '6px 12px' : '8px 15px'),
      padding: icon ? (small ? '4px 12px 4px 5px' : '5px 15px 5px 6px') : (small ? '7px 12px' : '8px 15px'),
      background: active ? 'var(--grad-brand)' : 'var(--surface)',
      border: active ? '1px solid transparent' : '1px solid var(--hairline)',
      boxShadow: active ? `0 12px 24px -10px color-mix(in srgb, ${iconColor || 'var(--brand-violet)'} 66%, transparent), inset 0 1px 0 rgba(255,255,255,.4)` : 'var(--sh-xs)',
      color: active ? 'var(--on-brand)' : 'var(--ink-2)', fontWeight: active ? 600 : 500, whiteSpace: 'nowrap', transition: 'background .35s, box-shadow .35s, color .35s'
    }}>
      {icon
        ? <span style={{ width: small ? 24 : 26, height: small ? 24 : 26, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto',
            background: active ? 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)' : `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, ${iconColor || 'var(--brand-violet)'} 10%, #fff) 56%, color-mix(in srgb, ${iconColor || 'var(--brand-violet)'} 24%, #fff) 100%)`,
            boxShadow: active ? '0 5px 12px -3px rgba(43,42,106,.45), inset 0 1px 0 rgba(255,255,255,.95)' : `0 4px 10px -4px color-mix(in srgb, ${iconColor || 'var(--brand-violet)'} 48%, transparent), inset 0 1px 0 rgba(255,255,255,.95), inset 0 -2px 4px color-mix(in srgb, ${iconColor || 'var(--brand-violet)'} 14%, transparent)` }}>
            <Icon name={icon} size={13} color={iconColor || 'var(--brand-violet)'} /></span>
        : dot && <span style={{ width: 8, height: 8, borderRadius: '50%',
            background: active ? 'var(--brand-violet)' : 'var(--ink-3)' }} />}
      {children}
    </button>
  );
}

/* ---- Circular play button ---- */
function PlayButton({ size = 46, dark, onClick }) {
  return (
    <button onClick={onClick} className="vibe-press" style={{
      width: size, height: size, borderRadius: '50%', border: 'none', cursor: 'pointer',
      background: dark ? 'rgba(255,255,255,.94)' : 'rgba(255,255,255,.22)',
      backdropFilter: dark ? 'none' : 'blur(12px)', WebkitBackdropFilter: dark ? 'none' : 'blur(12px)',
      outline: dark ? 'none' : '1px solid rgba(255,255,255,.45)', outlineOffset: -1,
      boxShadow: dark ? '0 6px 18px rgba(0,0,0,.25)' : '0 8px 22px rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.4)',
      display: 'grid', placeItems: 'center'
    }}>
      <svg viewBox="0 0 24 24" width={size * .36} height={size * .36} style={{ marginLeft: dark ? 0 : 2, filter: dark ? 'none' : 'drop-shadow(0 1px 6px rgba(0,0,0,.35))' }}
        fill={dark ? '#0C1020' : '#fff'}><path d="M8 5v14l11-7z" /></svg>
    </button>
  );
}

/* ---- Morphing play ⇄ pause glyph (crossfade + scale/rotate) ----
   Two stacked SVGs that swap with a soft spring-eased transition. */
function PlayPauseGlyph({ playing, size = 25, color = '#fff' }) {
  const base = {
    position: 'absolute', inset: 0, margin: 'auto', width: size, height: size,
    transition: 'opacity .2s ease, transform .26s cubic-bezier(.34,1.3,.5,1)'
  };
  return (
    <span style={{ position: 'relative', width: size, height: size, display: 'inline-block',
      filter: 'drop-shadow(0 1px 1px rgba(40,34,90,.45))' }}>
      {/* play triangle */}
      <svg viewBox="0 0 24 24" fill={color} style={{ ...base, marginLeft: 2,
        opacity: playing ? 0 : 1, transform: playing ? 'scale(.7)' : 'scale(1)' }}>
        <path d="M8 5v14l11-7z" />
      </svg>
      {/* pause bars — stay upright (no rotation) so no sideways "=" ever shows mid-swap */}
      <svg viewBox="0 0 24 24" fill={color} style={{ ...base,
        opacity: playing ? 1 : 0, transform: playing ? 'scale(1)' : 'scale(.7)' }}>
        <rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />
      </svg>
    </span>
  );
}

/* ---- Glossy 3D orb style derived from any accent colour ----
   Builds a translucent frosted-glass orb tinted with the section's accent, so
   the theme colour reads through the glass and the glowing background shows
   through. */
function glossyOrb(accent = '#6F6AD0') {
  return {
    background: `radial-gradient(120% 120% at 50% 20%, color-mix(in srgb, ${accent} 22%, rgba(255,255,255,.62)) 0%, color-mix(in srgb, ${accent} 42%, rgba(255,255,255,.22)) 54%, color-mix(in srgb, ${accent} 58%, rgba(255,255,255,.10)) 100%)`,
    backdropFilter: 'blur(16px) saturate(1.5)', WebkitBackdropFilter: 'blur(16px) saturate(1.5)',
    boxShadow: `inset 0 1.5px 0 rgba(255,255,255,.7), inset 0 -7px 14px color-mix(in srgb, ${accent} 30%, transparent), 0 14px 32px -8px rgba(8,12,24,.45), 0 0 0 1px color-mix(in srgb, ${accent} 38%, rgba(255,255,255,.35))`
  };
}

/* ---- Glossy circular play/pause button that adopts the section accent ---- */
function GlossyPlayButton({ playing, accent = '#6F6AD0', size = 62, glyph = 24, onClick, ariaLabel }) {
  return (
    <button onClick={onClick} className="vibe-press" aria-label={ariaLabel || (playing ? tr('pause', 'pause') : tr('spill av', 'play'))}
      style={{ width: size, height: size, borderRadius: '50%', flex: '0 0 auto',
        border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', ...glossyOrb(accent) }}>
      <PlayPauseGlyph playing={playing} size={glyph} />
    </button>
  );
}

/* ---- Energy ring (gradient arc + soft glow) ---- */
function EnergyRing({ value = 72, color = 'var(--ring-fokus)', c2, label, size = 64, glow }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <div style={{
        position: 'relative', width: size, height: size, borderRadius: '50%',
        background: `conic-gradient(from -90deg, ${color}, ${c2 || color} ${value}%, var(--ring-track) ${value}%)`,
        display: 'grid', placeItems: 'center',
        boxShadow: `0 7px 16px -5px ${glow || 'rgba(43,42,106,.30)'}, inset 0 2px 4px rgba(255,255,255,.5), inset 0 -3px 6px rgba(20,18,40,.22)`,
        filter: glow ? `drop-shadow(0 2px 6px ${glow})` : 'none'
      }}>
        {/* glossy rim highlight — reads the ring as a raised 3D torus */}
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', pointerEvents: 'none',
          background: 'linear-gradient(152deg, rgba(255,255,255,.55), rgba(255,255,255,0) 44%)', mixBlendMode: 'soft-light' }} />
        {/* domed core puck, lifted above the ring */}
        <div style={{
          position: 'absolute', width: size - 15, height: size - 15, borderRadius: '50%',
          background: 'var(--ring-core, #FBF7F1)',
          boxShadow: 'inset 0 2px 3px rgba(255,255,255,.9), inset 0 -3px 7px rgba(40,34,60,.14), 0 4px 9px rgba(43,42,106,.20)'
        }} />
        <span className="vibe-ringnum" style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontWeight: 700,
          fontSize: size * .27, color: 'var(--ring-ink, var(--ink))', textShadow: '0 1px 0 rgba(255,255,255,.65)' }}>{value}</span>
      </div>
      {label && <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)' }}>{label}</span>}
    </div>
  );
}

/* ---- Bottom tab bar ---- */
const TAB_EN = { home: 'home', explore: 'explore', guide: 'your guide', progress: 'progress', profile: 'profile' };
const TABS = [
  { id: 'home', icon: 'house', label: 'hjem' },
  { id: 'explore', icon: 'compass', label: 'utforsk' },
  { id: 'guide', icon: 'sparkles', label: 'din veiviser' },
  { id: 'progress', icon: 'chart-line', label: 'fremgang' },
  { id: 'profile', icon: 'user', label: 'profil' },
];
function TabBar({ active, onChange }) {
  const night = !!(window.glNight && window.glNight());
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'center',
      padding: '0 16px 26px', zIndex: 20, pointerEvents: 'none'
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 3, pointerEvents: 'auto', borderRadius: 32, padding: '8px 10px',
        ...(window.glass ? window.glass('auto') : { background: 'rgba(255,255,255,.9)', border: '1px solid rgba(255,255,255,.75)' }),
        background: night ? 'rgba(22,30,54,.62)' : 'rgba(255,255,255,.72)',
        backdropFilter: 'blur(26px) saturate(1.4)', WebkitBackdropFilter: 'blur(26px) saturate(1.4)',
        boxShadow: night ? '0 22px 48px -20px rgba(0,0,0,.8), inset 0 1px 0 rgba(255,255,255,.22)' : '0 22px 48px -22px rgba(30,40,70,.45), inset 0 1px 0 rgba(255,255,255,.95)'
      }}>
        {TABS.map((t, i) => {
          const on = active === t.id;
          const lbl = tr(t.label, TAB_EN[t.id]);
          const showDiv = i > 0 && active !== t.id && active !== TABS[i - 1].id;
          return (
            <React.Fragment key={t.id}>
              <span style={{ width: 1, height: 20, background: night ? 'rgba(255,255,255,.14)' : 'rgba(20,28,48,.1)',
                opacity: showDiv ? 1 : 0, transition: 'opacity .25s' }} />
              <button onClick={() => onChange(t.id)} className="vibe-press" aria-label={lbl} title={lbl}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                  width: 50, height: 50, display: 'grid', placeItems: 'center' }}>
                {on ? (
                  /* aktiv: merkegradient-pebble med glass-høylys, hvit glyf */
                  <span style={{ position: 'relative', width: 48, height: 48, borderRadius: 18, display: 'grid', placeItems: 'center', overflow: 'hidden',
                    background: 'var(--grad-brand)',
                    boxShadow: '0 12px 26px -10px rgba(111,105,190,.75), 0 2px 6px rgba(43,42,106,.18), inset 0 1.5px 0 rgba(255,255,255,.7), inset 0 -4px 8px rgba(43,42,106,.22)' }}>
                    <span aria-hidden style={{ position: 'absolute', left: 8, top: 4, width: 22, height: 9, borderRadius: '50%', background: 'rgba(255,255,255,.75)', filter: 'blur(2.5px)' }} />
                    {t.id === 'home'
                      ? <img src={window.VIBE_MARK || window.VIBE_MARK_LIGHT || '../../assets/vibe-mark.png'} alt="" style={{ width: 26, height: 26, position: 'relative', filter: 'brightness(0) invert(1) drop-shadow(0 1px 2px rgba(43,42,106,.35))' }} />
                      : <Icon name={t.icon} size={22} color="#fff" style={{ position: 'relative', filter: 'drop-shadow(0 1px 2px rgba(43,42,106,.35))' }} />}
                  </span>
                ) : (t.id === 'home'
                  ? <img src={(night ? (window.VIBE_MARK || window.VIBE_MARK_LIGHT) : (window.VIBE_MARK_LIGHT || window.VIBE_MARK)) || '../../assets/vibe-logo.png'} alt="" style={{ width: 25, height: 25, opacity: night ? .8 : .7 }} />
                  : <Icon name={t.icon} size={22} color={night ? 'rgba(255,255,255,.7)' : 'var(--ink-3)'} />)}
              </button>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

/* ---- Phone frame ---- */
function PhoneFrame({ children, dark }) {
  return (
    <div style={{
      width: 380, height: 800, borderRadius: 52, padding: 12,
      background: 'linear-gradient(160deg,#2b2b30,#15151a)',
      boxShadow: '0 40px 90px rgba(40,36,58,.32), 0 8px 24px rgba(0,0,0,.18)',
      position: 'relative', flex: '0 0 auto'
    }}>
      <div style={{
        position: 'relative', width: '100%', height: '100%', borderRadius: 42,
        overflow: 'hidden', background: dark ? 'var(--night)' : 'var(--cream)'
      }} data-phone-screen="">
        {/* dynamic island */}
        <div style={{
          position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)',
          width: 112, height: 30, borderRadius: 16, background: '#111', zIndex: 50, pointerEvents: 'none'
        }} />
        {/* status bar */}
        <div style={{
          position: 'absolute', top: 16, left: 0, right: 0, padding: '0 30px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 40, pointerEvents: 'none',
          fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13,
          color: dark ? '#fff' : 'var(--ink)'
        }}>
          <span>9:41</span>
          <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <Icon name="signal" size={15} /><Icon name="wifi" size={15} /><Icon name="battery-full" size={17} />
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ---- Scrollable screen body (leaves room for status + tab bar) ---- */
function ScreenBody({ children, dark, pad = 22 }) {
  return (
    <div className="vibe-scroll" style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      paddingTop: 54, paddingBottom: 96, overflowY: 'auto',
      paddingLeft: pad, paddingRight: pad, color: dark ? 'var(--ink-on-dark)' : 'var(--ink)'
    }}>{children}</div>
  );
}

/* ---- Favorites store (localStorage) + animated heart toggle ----
   Saved items power the bibliotek "Favoritter" filter. Any screen can drop a
   <FavHeart id meta /> to let the user save/unsave during playback. */
const VIBE_FAV_KEY = 'vibe_favs_v1';
function vibeFavLoad() { try { return JSON.parse(localStorage.getItem(VIBE_FAV_KEY)) || {}; } catch (e) { return {}; } }
function vibeFavHas(id) { return !!vibeFavLoad()[id]; }
function vibeFavList() { return Object.values(vibeFavLoad()); }
function vibeFavToggle(id, meta) {
  const f = vibeFavLoad();
  if (f[id]) delete f[id]; else f[id] = Object.assign({ id: id, savedAt: Date.now() }, meta || {});
  try { localStorage.setItem(VIBE_FAV_KEY, JSON.stringify(f)); } catch (e) {}
  window.dispatchEvent(new CustomEvent('vibefav', { detail: { id: id } }));
  return !!f[id];
}
const VIBE_FAV_COLOR = '#E8637E';

function FavHeart({ id, meta, size = 42, dark, style }) {
  const [fav, setFav] = React.useState(() => vibeFavHas(id));
  const [pop, setPop] = React.useState(0);
  React.useEffect(() => {
    const h = () => setFav(vibeFavHas(id));
    setFav(vibeFavHas(id));
    window.addEventListener('vibefav', h);
    return () => window.removeEventListener('vibefav', h);
  }, [id]);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toggle = (e) => {
    if (e) e.stopPropagation();
    const now = vibeFavToggle(id, meta);
    setFav(now);
    if (now && !reduce) setPop(p => p + 1);
  };
  const outline = dark ? 'rgba(255,255,255,.92)' : 'var(--ink-2)';
  return (
    <button onClick={toggle} className="vibe-press" aria-pressed={fav} aria-label={fav ? tr('Fjern favoritt', 'Remove favourite') : tr('Lagre som favoritt', 'Save as favourite')}
      style={{ position: 'relative', width: size, height: size, borderRadius: '50%', flex: '0 0 auto', cursor: 'pointer',
        display: 'grid', placeItems: 'center', border: '1px solid ' + (dark ? 'rgba(255,255,255,.25)' : 'var(--hairline)'),
        background: fav ? (dark ? 'rgba(232,99,126,.22)' : 'rgba(232,99,126,.16)') : (dark ? 'rgba(255,255,255,.16)' : 'var(--surface)'),
        backdropFilter: 'blur(20px) saturate(1.3)', WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
        boxShadow: dark ? 'none' : 'var(--sh-sm)', transition: 'background .3s var(--ease-calm)', ...style }}>
      {pop > 0 && (
        <React.Fragment key={pop}>
          <span aria-hidden="true" className="fav-ring" style={{ position: 'absolute', inset: -1, borderRadius: '50%', border: '2px solid ' + VIBE_FAV_COLOR, pointerEvents: 'none' }} />
          {[0, 1, 2, 3, 4, 5].map(i => (
            <span key={i} aria-hidden="true" className="fav-spark" style={{ position: 'absolute', left: '50%', top: '50%', width: 5, height: 5, borderRadius: '50%', background: VIBE_FAV_COLOR, pointerEvents: 'none',
              '--dx': Math.round(Math.cos(i / 6 * 6.2832) * (size * 0.72)) + 'px', '--dy': Math.round(Math.sin(i / 6 * 6.2832) * (size * 0.72)) + 'px' }} />
          ))}
        </React.Fragment>
      )}
      <svg key={'h' + pop + fav} viewBox="0 0 24 24" width={Math.round(size * 0.5)} height={Math.round(size * 0.5)} className={fav && pop > 0 ? 'fav-pop' : ''}
        fill={fav ? VIBE_FAV_COLOR : 'none'} stroke={fav ? VIBE_FAV_COLOR : outline} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    </button>
  );
}

Object.assign(window, {
  Icon, Photo, GradButton, Pill, PlayButton, PlayPauseGlyph, GlossyPlayButton, glossyOrb, EnergyRing, TabBar, PhoneFrame, ScreenBody, TABS, SCENES,
  SCENE_PHOTO, ASSET, FavHeart, vibeFavHas, vibeFavList, vibeFavToggle
});

/* Vibe Final: «pop»-løft for kort og ikonpucker. Aktivt kun når window.FI_POP er satt (Vibe Final.html) — andre prototyper uendret. */
function fiPop(st, tint, keepBg) {
  if (typeof window === 'undefined' || !window.FI_POP) return st;
  const t = tint || 'color-mix(in srgb, var(--brand-violet) 42%, transparent)';
  return { ...st, border: '1px solid var(--fi-rim)',
    ...(keepBg ? {} : { background: 'color-mix(in srgb, var(--surface) 80%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)' }),
    boxShadow: 'var(--fi-drop), 0 22px 38px -20px ' + t + ', 0 10px 20px -12px rgba(16,28,60,.3), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' };
}
function fiPuck(st, c) {
  if (typeof window === 'undefined' || !window.FI_POP) return st;
  const k = c || 'var(--brand-violet)';
  return { ...st, border: 'none', background: 'var(--fi-puck)',
    boxShadow: 'var(--fi-puck-drop), 0 8px 16px -6px color-mix(in srgb, ' + k + ' 60%, transparent), inset 0 1.5px 0 var(--fi-hi), inset 0 -3px 6px color-mix(in srgb, ' + k + ' 20%, transparent)' };
}
Object.assign(window, { fiPop, fiPuck });

/* Vibe Final: fullbilde-kort får glassramme (tykk lys kant) + dyp skygge i fargen */
function fiFrame(st, tint) {
  if (typeof window === 'undefined' || !window.FI_POP) return st;
  const t = tint || 'rgba(70,100,170,.62)';
  return { ...st, border: '6px solid var(--fi-frame)', backgroundClip: 'padding-box',
    boxShadow: 'var(--fi-drop), 0 28px 44px -18px ' + t + ', 0 12px 22px -12px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.1), 0 0 0 1px var(--fi-ring), inset 0 1px 0 var(--fi-phi)' };
}
window.fiFrame = fiFrame;

/* innholdslås (final-access.jsx): trygge innpakninger. Uten låsen vises barna uendret, og facIt gir null */
const FacM = (p) => (typeof window !== 'undefined' && window.FacMark) ? React.createElement(window.FacMark, p) : (p.children || null);
const FacF = (p) => (typeof window !== 'undefined' && window.FacFree) ? React.createElement(window.FacFree, p) : null;
const facIt = (s, e) => (typeof window !== 'undefined' && window.facOf && window.facOn && window.facOn()) ? window.facOf(s, e) : null;
Object.assign(window, { FacM, FacF, facIt });
