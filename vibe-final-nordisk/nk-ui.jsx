/* ============================================================
   VIBE Final Nordisk — felles komponenter (designsystem 26.11.2026)
   Lastes etter alle andre moduler. Nederst overstyres de gamle
   glass-/puck-primitivene, så underskjermene får samme uttrykk.
   ============================================================ */
const NK_RM = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const NK_F = 'var(--font-ui)';
/* fire størrelser, to vekter, faste linjehøyder */
const NK_T = {
  h1: { fontFamily: NK_F, fontSize: 30, lineHeight: '38px', fontWeight: 500, color: 'var(--ink)', margin: 0 },
  greet: { fontFamily: NK_F, fontSize: 30, lineHeight: '38px', fontWeight: 400, color: 'var(--ink)' },
  num: { fontFamily: NK_F, fontSize: 30, lineHeight: '38px', fontWeight: 400, color: 'var(--ink)', fontVariantNumeric: 'tabular-nums' },
  h2: { fontFamily: NK_F, fontSize: 20, lineHeight: '28px', fontWeight: 500, color: 'var(--ink)' },
  greet2: { fontFamily: NK_F, fontSize: 20, lineHeight: '28px', fontWeight: 400, color: 'var(--ink)' },
  title: { fontFamily: NK_F, fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)' },
  body: { fontFamily: NK_F, fontSize: 16, lineHeight: '24px', fontWeight: 400, color: 'var(--ink)' },
  meta: { fontFamily: NK_F, fontSize: 13, lineHeight: '20px', fontWeight: 400, color: 'var(--ink-2)' },
  link: { fontFamily: NK_F, fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink)' },
};
const nkCard = (extra) => ({ background: 'var(--nk-card)', borderRadius: 20, backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', ...(extra || {}) });
const nkBtnReset = { border: 'none', background: 'none', padding: 0, margin: 0, cursor: 'pointer', color: 'inherit', font: 'inherit', textAlign: 'left' };

/* ---------- uttrykk: årstid etter måned, dag/kveld etter tidsrom, visning fra Innstillinger ---------- */
const NK_SEASON_BY_MONTH = ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'];
const nkSeason = (d) => NK_SEASON_BY_MONTH[(d || new Date()).getMonth()];
const NK_UTTRYKK = { 'Vinter': 'winter', 'Vår': 'spring', 'Sommer': 'summer', 'Høst': 'autumn', 'Kveld og natt': 'night' };
const nkExpr = () => { const st = typeof document !== 'undefined' && document.querySelector('.stage'); return (st && st.getAttribute('data-nk')) || 'night'; };
const NK_SET = { view: 'auto', subs: new Set() };   /* auto · day · night */
function nkSetView(v) { NK_SET.view = v; NK_SET.subs.forEach(f => f()); }
function useNkSet() { const [, f] = React.useState(0); React.useEffect(() => { const fn = () => f(n => n + 1); NK_SET.subs.add(fn); return () => NK_SET.subs.delete(fn); }, []); return NK_SET; }
/* hilsen etter lokal tid — «God kveld» gjelder også om natten */
function nkGreeting(timeSlot) {
  const G = [['God morgen', 'Good morning'], ['God dag', 'Good day'], ['God kveld', 'Good evening']];
  const BY = { tidligmorgen: 0, formiddag: 0, middag: 1, ettermiddag: 1, tidligkveld: 2, kveld: 2, natt: 2 };
  const forced = typeof NH_SLOT_LABEL !== 'undefined' && NH_SLOT_LABEL[timeSlot];
  if (forced) return G[BY[forced]];
  const h = new Date().getHours();
  return G[h >= 5 && h < 10 ? 0 : h >= 10 && h < 17 ? 1 : 2];
}

/* ---------- bakgrunnen: årstidens matte gradient, med naturbildet øverst på hovedsidene om dagen ---------- */
function NkBackdrop({ photo }) {
  const e = nkExpr(); const season = ['winter', 'spring', 'summer', 'autumn'].includes(e) ? e : null;
  const on = !!(photo && season);
  return (
    <div className="nk-bd" data-photo={on ? '1' : '0'} aria-hidden="true">
      {season && <div className="nk-bd-img" style={{ backgroundImage: `url("vibe-final-nordisk/img/season-${season}.jpg")`, opacity: on ? 1 : 0, transition: NK_RM ? 'none' : 'opacity .6s cubic-bezier(.42,0,.18,1)' }} />}
      {season && <div className="nk-bd-wash" style={{ opacity: on ? 1 : 0, transition: NK_RM ? 'none' : 'opacity .6s cubic-bezier(.42,0,.18,1)' }} />}
    </div>
  );
}

/* ---------- Fokus · Ro · Energi — godkjente symboler (symbolreferansen), 1,5 px strek, avrundede ender ---------- */
const NK_FOKUS = (() => {
  const R = [[0, 12.1], [60, 12.1], [90, 12.8], [120, 13.5], [150, 14], [180, 14.5], [270, 15.4], [360, 16.8], [390, 17.3]];
  const r = (t) => { for (let i = 1; i < R.length; i++) if (t <= R[i][0]) { const [a, ra] = R[i - 1], [b, rb] = R[i]; return ra + (rb - ra) * (t - a) / (b - a); } return 17.3; };
  const pt = (start, t) => { const p = (start - t) * Math.PI / 180, q = r(t); return (20 + q * Math.sin(p)).toFixed(2) + ' ' + (20 - q * Math.cos(p)).toFixed(2); };
  const seg = (start, a, b) => { let d = 'M' + pt(start, a); for (let t = a + 4; t < b; t += 4) d += 'L' + pt(start, t); return d + 'L' + pt(start, b); };
  const arms = [];
  [180, 0].forEach(start => { arms.push({ d: seg(start, 0, 196), o: 1, cap: 'round' });
    for (let t = 196; t < 388; t += 8) arms.push({ d: seg(start, t, t + 8.6), o: Math.max(.12, 1 - (t - 190) / 215), cap: 'butt' }); });
  return arms;
})();
function NkNeedIcon({ need, size = 40, color = 'currentColor', style }) {
  const p = { fill: 'none', stroke: color, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' };
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" style={{ display: 'block', flex: '0 0 auto', overflow: 'visible', ...style }}>
      {need === 'ro' ? <g {...p}><path d="M.9 14.9C9 14.9 13.2 9.3 20 9.3s11 5.6 19.1 5.6" vectorEffect="non-scaling-stroke" /><path d="M5.8 23h28.4" vectorEffect="non-scaling-stroke" /><path d="M11.8 30.7h16.4" vectorEffect="non-scaling-stroke" /></g>
        : need === 'energi' ? <g {...p}><path d="M.9 30.85h38.2" vectorEffect="non-scaling-stroke" /><path d="M8 30.85a12 12 0 0 1 24 0" vectorEffect="non-scaling-stroke" /><path d="M20 9.15v4.9" vectorEffect="non-scaling-stroke" /><path d="M9.32 20.17 5.65 16.5" vectorEffect="non-scaling-stroke" /><path d="M30.68 20.17l3.67-3.67" vectorEffect="non-scaling-stroke" /></g>
        : <g>{NK_FOKUS.map((a, i) => <path key={i} d={a.d} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap={a.cap} strokeLinejoin="round" strokeOpacity={a.o} vectorEffect="non-scaling-stroke" />)}<circle cx="20" cy="20" r="1.9" fill={color} /></g>}
    </svg>
  );
}

/* ---------- medietype: video · lyd · live (hentes fra innholdet) ---------- */
function nkMedia(x) {
  x = x || {};
  if (x.media) return x.media;
  if (x.status === 'live' || x.status === 'upcoming') return 'live';
  if (x.ic === 'headphones') return 'lyd'; if (x.ic === 'video') return 'video';
  if (x.dest === 'sound' || x.kind === 'sound' || (x.tags && (x.tags.includes('lyd') || x.tags.includes('natur')))) return 'lyd';
  if (x.dest === 'breathplay' || x.kind === 'breath') return 'video';
  if (x.fmt) return x.fmt === 'listen' ? 'lyd' : 'video';
  const t = Array.isArray(x.t) ? x.t[0] : (x.title || x.t);
  try { return typeof fliIs === 'function' && fliIs({ title: t, cat: x.cat }) ? 'lyd' : 'video'; } catch (e) { return 'video'; }
}
const NK_MEDIA = { video: ['video', 'Video', 'Video'], lyd: ['headphones', 'Lyd', 'Audio'], live: ['radio', 'Live', 'Live'] };
function NkMediaIcon({ of, kind, color = 'var(--ink)' }) {
  const k = kind || nkMedia(of); const m = NK_MEDIA[k] || NK_MEDIA.video;
  return <span role="img" aria-label={tr(m[1], m[2])} style={{ display: 'grid', placeItems: 'center', flex: '0 0 auto' }}><Icon name={m[0]} size={22} color={color} /></span>;
}
/* kategori som tekst */
function nkCat(x) {
  if (!x) return '';
  if (x.catLabel) return x.catLabel;
  try { const k = ftType(x); return k === 'lyd' ? tr('Lydlandskap', 'Soundscape') : (ftName(k) || ''); } catch (e) { return ''; }
}
const nkJoin = (...a) => a.filter(Boolean).join(' · ');

/* ---------- byggeklosser ---------- */
function NkLogo({ onTap, onHold, size = 40, style }) {
  const night = typeof glNight === 'function' && glNight();
  const src = (night ? (window.VIBE_MARK || window.VIBE_MARK_LIGHT) : (window.VIBE_MARK_LIGHT || window.VIBE_MARK)) || 'assets/vibe-mark.png';
  const hold = React.useRef(null), held = React.useRef(false);
  const down = () => { held.current = false; if (onHold) hold.current = setTimeout(() => { held.current = true; onHold(); }, 600); };
  const up = () => clearTimeout(hold.current);
  const inner = <React.Fragment>
    <img src={src} alt="" style={{ width: size, height: size, display: 'block' }} />
    <span style={{ fontFamily: 'var(--font-mark)', fontSize: 16, lineHeight: '20px', letterSpacing: '.42em', paddingLeft: '.42em', color: 'var(--ink)' }}>VIBE</span>
  </React.Fragment>;
  const box = { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, margin: '0 auto', ...style };
  return onTap
    ? <button onClick={() => { if (!held.current) onTap(); }} onPointerDown={down} onPointerUp={up} onPointerLeave={up} className="vibe-press" aria-label={tr('VIBE – vis kategorier. Hold inne for Veiviseren', 'VIBE – show categories. Hold for the Guide')} style={{ ...nkBtnReset, ...box, minWidth: 88, minHeight: 44 }}>{inner}</button>
    : <div role="img" aria-label="VIBE" style={box}>{inner}</div>;
}
function NkPage({ children, style, label }) {
  return <div className="vibe-scroll" data-screen-label={label} style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '52px 20px 124px', ...style }}>{children}</div>;
}
/* sidetittel + ett funksjonssymbol øverst til høyre (uten ramme, 44 px trykkflate) */
function NkPageHead({ title, icon, iconLabel, onIcon, style }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 44, ...style }}>
      <h1 style={NK_T.h1}>{title}</h1>
      {icon && <button onClick={onIcon} className="vibe-press" aria-label={iconLabel} style={{ ...nkBtnReset, width: 44, height: 44, marginRight: -11, display: 'grid', placeItems: 'center', flex: '0 0 auto' }}><Icon name={icon} size={22} color="var(--ink)" /></button>}
    </div>
  );
}
function NkHead({ children, action, onAction, style }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, margin: '28px 0 12px', minHeight: 28, ...style }}>
      <h2 style={{ ...NK_T.h2, margin: 0 }}>{children}</h2>
      {action && <button onClick={onAction} className="vibe-press" style={{ ...nkBtnReset, ...NK_T.link, minHeight: 44, margin: '-8px 0', padding: '0 0 0 12px', display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap' }}>{action}</button>}
    </div>
  );
}
/* fri avspillingstrekant — 44 px trykkflate, ingen puck */
function NkPlay({ onClick, color = 'var(--ink)', label, style }) {
  const g = <svg viewBox="0 0 24 24" width={22} height={22} fill={color} aria-hidden="true" style={{ display: 'block' }}><path d="M8 5v14l11-7z" /></svg>;
  return onClick
    ? <button onClick={(e) => { e.stopPropagation(); onClick(); }} className="vibe-press" aria-label={label || tr('Spill av', 'Play')} style={{ ...nkBtnReset, width: 44, height: 44, display: 'grid', placeItems: 'center', flex: '0 0 auto', ...style }}>{g}</button>
    : <span aria-hidden="true" style={{ width: 44, height: 44, display: 'grid', placeItems: 'center', flex: '0 0 auto', ...style }}>{g}</span>;
}
/* øvelseskort: bilde · kategori og varighet · tittel · fagperson. Medietype øverst til høyre. */
function NkSessionCard({ scene, img, cat, dur, title, who, media, note, progress, onClick, onPlay, width, imgH = 104, style }) {
  return (
    <div onClick={onClick} role="button" tabIndex={0} className="vibe-press" style={{ ...nkCard(), width, overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column', ...style }}>
      <div style={{ position: 'relative', height: imgH, flex: '0 0 auto' }}>
        {img ? <img src={img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} /> : <Photo scene={scene || 'forest'} style={{ position: 'absolute', inset: 0 }} />}
        {media && <span aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(205deg, rgba(8,12,24,.55) 0%, rgba(8,12,24,0) 46%)' }} />}
        {media && <span style={{ position: 'absolute', top: 12, right: 12 }}><NkMediaIcon kind={media} color="#F5F5FA" /></span>}
        {progress > 0 && <span aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 3, background: 'rgba(245,245,250,.3)' }}><span style={{ display: 'block', height: '100%', width: Math.round(progress * 100) + '%', background: '#C9C3EF' }} /></span>}
      </div>
      <div style={{ padding: '12px 16px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={NK_T.meta}>{nkJoin(cat, dur, note)}</div>
        <div style={{ ...NK_T.title, marginTop: 2, textWrap: 'pretty' }}>{title}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2, minHeight: 20 }}>
          <div style={{ ...NK_T.meta, flex: 1, minWidth: 0 }}>{who ? tr('Med', 'With') + ' ' + who : ''}</div>
          {onPlay && <NkPlay onClick={onPlay} style={{ margin: '-12px -11px -12px 0' }} />}
        </div>
      </div>
    </div>
  );
}
/* horisontalt listekort: bilde til venstre · kategori · tittel · «Med … · varighet» · høyre */
function NkListCard({ scene, img, thumb = 64, cat, title, sub, sub2, right, onClick, style }) {
  return (
    <div onClick={onClick} role="button" tabIndex={0} className="vibe-press" style={{ ...nkCard(), display: 'flex', alignItems: 'center', gap: 12, padding: 12, cursor: 'pointer', ...style }}>
      <span style={{ position: 'relative', width: thumb, height: thumb, borderRadius: 14, overflow: 'hidden', flex: '0 0 auto' }}>
        {img ? <img src={img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} /> : <Photo scene={scene || 'forest'} style={{ position: 'absolute', inset: 0 }} />}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        {cat && <div style={NK_T.meta}>{cat}</div>}
        <div style={{ ...NK_T.title, textWrap: 'pretty' }}>{title}</div>
        {sub && <div style={NK_T.meta}>{sub}</div>}
        {sub2 && <div style={NK_T.meta}>{sub2}</div>}
      </div>
      {right}
    </div>
  );
}
/* fagperson: rundt bilde uten ramme. Uten ekte portrett: nøytral rund plassholder (aldri initialer). */
function NkPortrait({ src, size = 64, style }) {
  return (
    <span data-nk-keep="" style={{ position: 'relative', width: size, height: size, borderRadius: '50%', overflow: 'hidden', flex: '0 0 auto', display: 'block', background: 'var(--nk-card-2)', ...style }}>
      {src ? <img src={src} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        : <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true" style={{ display: 'block' }}><circle cx="32" cy="25" r="11" fill="var(--nk-track)" /><path d="M10 64c2-15 11-22 22-22s20 7 22 22z" fill="var(--nk-track)" /></svg>}
    </span>
  );
}
function NkPerson({ name, src, onClick, size = 64 }) {
  return (
    <button onClick={onClick} className="vibe-press" style={{ ...nkBtnReset, width: size + 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <NkPortrait src={src} size={size} />
      <span style={{ ...NK_T.meta, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{name}</span>
    </button>
  );
}
/* menyrad: 52 px, ett symbol, tekst 16/400, sekundær info 13/400, diskret pil, ingen skillelinjer */
function NkMenuRow({ icon, label, value, onClick, chevron = true, style }) {
  return (
    <div onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined} className={onClick ? 'vibe-press' : ''} data-nk-row="" style={{ display: 'flex', alignItems: 'center', gap: 14, minHeight: 52, padding: '0 12px 0 16px', cursor: onClick ? 'pointer' : 'default', ...style }}>
      {icon && <Icon name={icon} size={22} color="var(--ink)" />}
      <span style={{ ...NK_T.body, flex: 1, minWidth: 0 }}>{label}</span>
      {value ? <span style={{ ...NK_T.meta, whiteSpace: 'nowrap' }}>{value}</span> : null}
      {chevron && <Icon name="chevron-right" size={22} color="var(--ink-2)" />}
    </div>
  );
}
function NkDots({ n, i, onJump }) {
  if (n < 2) return null;
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, height: 20, marginTop: 6 }}>
      {Array.from({ length: n }, (_, k) => <button key={k} onClick={() => onJump && onJump(k)} aria-label={tr('Gå til kort ', 'Go to card ') + (k + 1)} style={{ ...nkBtnReset, height: 20, display: 'grid', placeItems: 'center' }}>
        <span style={{ display: 'block', height: 6, width: k === i ? 18 : 6, borderRadius: 3, background: k === i ? 'var(--nk-fill)' : 'var(--nk-track)', transition: NK_RM ? 'none' : 'width .5s cubic-bezier(.42,0,.18,1), background .5s' }} /></button>)}
    </div>
  );
}
/* horisontal karusell med snap + indeks */
function useNkCarousel(n, resetKey) {
  const ref = React.useRef(null), raf = React.useRef(0); const [i, setI] = React.useState(0);
  const step = () => { const el = ref.current; return el && el.firstElementChild ? el.firstElementChild.offsetWidth + 12 : 280; };
  const onScroll = () => { if (raf.current) return; raf.current = requestAnimationFrame(() => { raf.current = 0; const el = ref.current; if (el) setI(Math.max(0, Math.min(n - 1, Math.round(el.scrollLeft / step())))); }); };
  const jump = (k) => { const el = ref.current; if (el) el.scrollTo({ left: k * step(), behavior: NK_RM ? 'auto' : 'smooth' }); };
  React.useEffect(() => { const el = ref.current; if (el) el.scrollTo({ left: 0 }); setI(0); }, [resetKey]);
  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return { ref, onScroll, i, jump };
}

/* ---------- bunnmenyen: fem punkter, tekst under alle, dus blå-lilla markering ---------- */
const NK_TABS = [
  { id: 'home', label: ['Hjem', 'Home'] },
  { id: 'explore', icon: 'compass', label: ['Utforsk', 'Explore'] },
  { id: 'sleep', icon: 'moon', label: ['Søvn', 'Sleep'] },
  { id: 'live', icon: 'radio', label: ['Live', 'Live'] },
  { id: 'profile', icon: 'user', label: ['Meg', 'Me'] },
];
function NkTabBar({ active, onChange }) {
  const night = typeof glNight === 'function' && glNight();
  const mark = (night ? (window.VIBE_MARK || window.VIBE_MARK_LIGHT) : (window.VIBE_MARK_LIGHT || window.VIBE_MARK)) || 'assets/vibe-mark.png';
  return (
    <nav aria-label={tr('Hovedmeny', 'Main menu')} style={{ position: 'absolute', left: 12, right: 12, bottom: 22, zIndex: 20, display: 'flex', gap: 2, padding: 6, borderRadius: 24,
      background: 'var(--nk-bar)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}>
      {NK_TABS.map(t => { const on = t.id === active; const lbl = tr(t.label[0], t.label[1]); return (
        <button key={t.id} onClick={() => onChange(t.id)} className="vibe-press" aria-current={on ? 'page' : undefined} style={{ ...nkBtnReset, flex: '1 1 0', minWidth: 44, minHeight: 52, borderRadius: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2,
          background: on ? 'var(--nk-active)' : 'transparent', transition: NK_RM ? 'none' : 'background .4s cubic-bezier(.42,0,.18,1)' }}>
          <span style={{ width: 22, height: 22, display: 'grid', placeItems: 'center' }}>
            {t.id === 'home' ? <img src={mark} alt="" style={{ width: 22, height: 22, display: 'block' }} /> : <Icon name={t.icon} size={22} color="var(--ink)" />}</span>
          <span style={{ fontFamily: NK_F, fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{lbl}</span>
        </button>); })}
    </nav>
  );
}

Object.assign(window, { NK_RM, NK_T, nkCard, nkBtnReset, nkSeason, NK_UTTRYKK, nkExpr, NK_SET, nkSetView, useNkSet, nkGreeting, NkBackdrop, NkNeedIcon, nkMedia, NkMediaIcon, nkCat, nkJoin,
  NkLogo, NkPage, NkPageHead, NkHead, NkPlay, NkSessionCard, NkListCard, NkPortrait, NkPerson, NkMenuRow, NkDots, useNkCarousel, NkTabBar, NK_TABS });

/* ============================================================
   Overstyring av eldre primitiver (brukes av underskjermene)
   ============================================================ */
/* den levende himmelen utgår: samme matte bakgrunn overalt */
window.FiSky = function FiSky() { return <NkBackdrop photo />; };
window.LhSky = function LhSky() { return null; };
window.AmbientSky = function AmbientSky() { return null; };
window.FiTabBar = NkTabBar;
window.FiHead = function FiHead({ children, action, onAction, style }) { return <NkHead action={action} onAction={onAction} style={style}>{children}</NkHead>; };
window.FiThumb = function FiThumb({ scene, size = 56, radius = 14, children }) {
  return <span style={{ position: 'relative', width: size, height: size, borderRadius: radius, overflow: 'hidden', flex: '0 0 auto' }}><Photo scene={scene} style={{ position: 'absolute', inset: 0 }} />{children}</span>;
};
window.FiPlay = function FiPlay({ size = 32, c, icon }) {
  return <span style={{ width: 44, height: 44, display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
    {icon ? <Icon name={icon} size={22} color="var(--ink)" /> : <svg viewBox="0 0 24 24" width={22} height={22} fill="var(--ink)" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>}</span>;
};
window.FiRow = function FiRow({ scene, title, sub, meta, right, onClick, thumb = 64, style }) {
  return <NkListCard scene={scene} thumb={Math.max(56, thumb)} title={title} sub={sub} sub2={meta} right={right} onClick={onClick} style={style} />;
};
/* topplinje på underskjermer: fri tilbakepil · sentrert tittel */
window.FiTopBar = function FiTopBar({ title, onBack, right, style }) {
  return (
    <div style={{ position: 'relative', paddingTop: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 44, ...style }}>
      <button onClick={onBack} className="vibe-press" aria-label={tr('Tilbake', 'Back')} style={{ ...nkBtnReset, position: 'absolute', left: -11, top: 48, width: 44, height: 44, display: 'grid', placeItems: 'center' }}><Icon name="chevron-left" size={22} color="var(--ink)" /></button>
      <div style={{ ...NK_T.h2, textAlign: 'center', padding: '0 44px', minHeight: 44, display: 'grid', placeItems: 'center' }}>{title}</div>
      {right && <div style={{ position: 'absolute', right: -11, top: 48, minWidth: 44, minHeight: 44, display: 'grid', placeItems: 'center' }}>{right}</div>}
    </div>
  );
};
/* én tilbakeknapp overalt: fri pil, 44 px trykkflate, ingen puck */
window.BackBtn = function BackBtn({ onClick, dark }) {
  return <button onClick={onClick} className="vibe-press" aria-label={tr('Tilbake', 'Back')} style={{ ...nkBtnReset, width: 44, height: 44, marginLeft: -11, display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
    <Icon name="chevron-left" size={22} color={dark === false ? 'var(--ink)' : '#F5F5FA'} /></button>;
};
/* naturscener bak spillere og fullskjermsflater: mørk flate i nattpaletten, naturbildet skinner svakt gjennom */
window.NatureBg = function NatureBg({ scene = 'fjord', children, style }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#131B33', ...style }}>
      <Photo scene={scene} style={{ position: 'absolute', inset: 0, opacity: .45 }} />
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(27,36,61,.72) 0%, rgba(19,27,51,.84) 50%, rgba(11,19,38,.95) 100%)' }} />
      {children}
    </div>
  );
};
/* praksistyper vises som tekst — typeikonene utgår */
window.FtIcon = function FtIcon() { return null; };
window.FtMeta = function FtMeta({ of, dur, tail, light, compact, color, style }) {
  let name = ''; try { const k = ftType(of); name = k === 'lyd' ? tr('Lydlandskap', 'Soundscape') : (ftHas(k) ? ftName(k) : ''); } catch (e) {}
  return <span style={{ color: color || (light ? '#F5F5FA' : 'var(--ink-2)'), ...style }}>{nkJoin(name, dur, tail ? tr('Med', 'With') + ' ' + tail : null)}</span>;
};
function NkTypePill({ type, on, done, onClick }) {
  if (typeof FT === 'undefined' || !FT[type]) return null;
  return (
    <button onClick={onClick} className="vibe-press" aria-pressed={!!on} style={{ ...nkBtnReset, flex: '0 0 auto', minHeight: 44, padding: '10px 16px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap',
      background: on ? 'var(--nk-active)' : 'var(--nk-card)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', ...NK_T.link, transition: NK_RM ? 'none' : 'background .4s cubic-bezier(.42,0,.18,1)' }}>
      {ftName(type)}{done ? tr(' · Gjort', ' · Done') : ''}</button>
  );
}
window.FtPill = NkTypePill; window.FtDot = NkTypePill;
window.FtHead = function FtHead({ type, done }) { return <div style={NK_T.title}>{ftName(type)}{done ? tr(' · Gjort', ' · Done') : ''}</div>; };
window.FtCheck = function FtCheck() { return null; };
/* behovssymbolene: de godkjente, rolige symbolene overalt */
window.LnGlyph = function LnGlyph({ need, c, size = 22 }) { return <NkNeedIcon need={need} size={Math.max(22, size)} color="currentColor" />; };
window.LnSparks = function LnSparks() { return null; };
window.LnChip = function LnChip({ on, c, ic, small, onClick, children }) {
  return <button onClick={onClick} className="vibe-press" aria-pressed={!!on} style={{ ...nkBtnReset, flex: '0 0 auto', minHeight: 44, padding: '10px 16px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap',
    background: on ? 'var(--nk-active)' : 'var(--nk-card)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', ...NK_T.link, transition: NK_RM ? 'none' : 'background .4s cubic-bezier(.42,0,.18,1)' }}>{children}</button>;
};
window.FiNeedTiles = function FiNeedTiles({ m, onPick }) { return <NkNeedCards onPick={onPick} />; };
function NkNeedCards({ onPick, sel }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 }}>
      {['fokus', 'ro', 'energi'].map(n => { const N = LN_NEEDS[n]; return (
        <button key={n} onClick={() => onPick(n)} className="vibe-press" aria-pressed={sel ? sel === n : undefined} style={{ ...nkBtnReset, ...nkCard(sel === n ? { background: 'var(--nk-active)' } : null), minHeight: 112, padding: '20px 8px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, color: 'var(--ink)' }}>
          <NkNeedIcon need={n} size={40} />
          <span style={{ fontFamily: NK_F, fontSize: 16, lineHeight: '24px', fontWeight: 500, letterSpacing: '.5px', color: 'var(--ink)' }}>{tr(N.t[0], N.t[1])}</span>
        </button>); })}
    </div>
  );
}
Object.assign(window, { NkTypePill, NkNeedCards });
