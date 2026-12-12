/* ============================================================
   VIBE Final Nordisk — Utforsk, Månedens tema og naturhjulet
   Rekkefølge: VIBE-logo · «Utforsk» og søk · Fagpersoner og Kurs ·
   Live-økter og Lydlandskap · Månedens tema · Mer å utforske · bunnmeny.
   ============================================================ */
/* månedsfargene fra designdokumentet (januar → desember) */
const NK_MONTH_C = ['#5278C9', '#81A8D8', '#6F9796', '#869F56', '#A1B23E', '#FAD77B', '#E49C12', '#E6964F', '#BF592C', '#B64454', '#B64D9E', '#7144A9'];
if (typeof FY_MONTHS !== 'undefined') FY_MONTHS.forEach((m, i) => { m.c = NK_MONTH_C[i]; });

/* Naturhjulet: 12 like sektorer på 30°, ingen mellomrom, ingen kantlinjer, ingenting i midten.
   Desember og januar deler toppen; månedene følger kalenderen med klokken. Hjulet står stille. */
const nkWheelPt = (R, deg) => { const a = deg * Math.PI / 180; return [(100 + R * Math.sin(a)).toFixed(3), (100 - R * Math.cos(a)).toFixed(3)]; };
const nkSector = (i, R = 100) => { const [x0, y0] = nkWheelPt(R, i * 30 - .2), [x1, y1] = nkWheelPt(R, (i + 1) * 30 + .2); return `M100 100L${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}Z`; };
function NkWheel({ size = 240, sel, lens, onSel, labels = true, style }) {
  const pad = labels ? 34 : 0; const box = size + pad * 2;
  const dim = (i) => lens && typeof FY_MONTHS !== 'undefined' && !(FY_MONTHS[i].lenses || []).includes(lens);
  const S = [[tr('Vinter', 'Winter'), { left: 0, right: 0, top: 0, textAlign: 'center' }], [tr('Vår', 'Spring'), { right: 0, top: '50%', marginTop: -10, textAlign: 'right' }],
    [tr('Sommer', 'Summer'), { left: 0, right: 0, bottom: 0, textAlign: 'center' }], [tr('Høst', 'Autumn'), { left: 0, top: '50%', marginTop: -10, textAlign: 'left' }]];
  return (
    <div style={{ position: 'relative', width: labels ? '100%' : box, maxWidth: labels ? box + 56 : undefined, height: box, margin: '0 auto', ...style }}>
      {labels && S.map(([t, pos]) => <span key={t} style={{ ...NK_T.meta, color: 'var(--ink)', position: 'absolute', ...pos }}>{t}</span>)}
      <svg viewBox="0 0 200 200" width={size} height={size} role="group" aria-label={tr('Nordiske sesonger', 'Nordic seasons')} style={{ position: 'absolute', left: '50%', top: pad, marginLeft: -size / 2, display: 'block' }}>
        {NK_MONTH_C.map((c, i) => { const M = typeof FY_MONTHS !== 'undefined' ? FY_MONTHS[i] : null; const on = sel === i;
          return <path key={i} d={nkSector(i)} fill={c} opacity={dim(i) ? .32 : (sel == null || on ? 1 : .78)} role={onSel ? 'button' : undefined} tabIndex={onSel ? 0 : undefined} aria-pressed={onSel ? on : undefined}
            aria-label={M ? tr(M.no, M.en) : undefined} onClick={onSel ? (e) => onSel(i, { x: e.clientX, y: e.clientY }) : undefined} onKeyDown={onSel ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSel(i); } } : undefined}
            style={{ cursor: onSel ? 'pointer' : 'default', outline: 'none', transition: NK_RM ? 'none' : 'opacity .5s cubic-bezier(.42,0,.18,1)' }} />; })}
      </svg>
    </div>
  );
}
function NkMiniWheel({ size = 48, style }) {
  return <svg viewBox="0 0 200 200" width={size} height={size} aria-hidden="true" style={{ display: 'block', flex: '0 0 auto', ...style }}>{NK_MONTH_C.map((c, i) => <path key={i} d={nkSector(i)} fill={c} />)}</svg>;
}

/* pusteboblen i matt, dempet utgave — samme boble som i pusteøvelsene, uten ramme og uten såpeboble-glans */
function NkBubble({ size = 48, still, style }) {
  return (
    <span aria-hidden="true" style={{ position: 'relative', width: size, height: size, flex: '0 0 auto', display: 'grid', placeItems: 'center', ...style }}>
      <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 50% 46%, rgba(201,195,239,.34) 0%, rgba(154,161,219,.5) 58%, rgba(113,133,171,.62) 100%)',
        animation: still || NK_RM ? 'none' : 'nkBreath 9s cubic-bezier(.42,0,.18,1) infinite' }} />
      <span style={{ position: 'absolute', inset: '26%', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,245,250,.42), rgba(245,245,250,0) 72%)' }} />
    </span>
  );
}

const NK_EXPLORE_TILES = [
  { dest: 'instructors', ic: 'users', img: 'explore-experts.jpg', t: ['Fagpersoner', 'Experts'] },
  { dest: 'courses', ic: 'book-open', img: 'explore-courses.jpg', pos: 'center 38%', t: ['Kurs', 'Courses'] },
  { tab: 'live', ic: 'radio', img: 'explore-live.jpg', pos: 'center 48%', t: ['Live-økter', 'Live sessions'] },
  { dest: 'sound', ic: 'audio-lines', img: 'explore-sound.jpg', t: ['Lydlandskap', 'Soundscapes'] },
];
/* Månedens tema-kortet: naturhjulet som lite symbol · «Månedens tema · November» · temaet · pil */
function NkThemeCard({ fy, onOpen, style }) {
  const M = FY_MONTHS[fy.month];
  return (
    <button onClick={onOpen} className="vibe-press" style={{ ...nkBtnReset, ...nkCard(), width: '100%', padding: 16, display: 'flex', alignItems: 'center', gap: 16, ...style }}>
      <NkMiniWheel size={48} />
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ ...NK_T.meta, display: 'block' }}>{tr('Månedens tema', 'Theme of the month')} · {tr(M.no, M.en)}</span>
        <span style={{ ...NK_T.h2, display: 'block' }}>{tr(M.t, M.te)}</span>
      </span>
      <Icon name="chevron-right" size={22} color="var(--ink)" />
    </button>
  );
}
function NkExploreScreen({ nav, onTab, member, fy }) {
  const go = nav || (() => {});
  return (
    <NkPage label="Utforsk">
      <div className="nk-rise"><NkLogo size={36} /></div>
      <div className="nk-rise" style={{ animationDelay: '.06s' }}><NkPageHead title={tr('Utforsk', 'Explore')} icon="search" iconLabel={tr('Søk', 'Search')} onIcon={() => go('search')} style={{ marginTop: 12 }} /></div>
      <div className="nk-rise" style={{ animationDelay: '.12s', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginTop: 16 }}>
        {NK_EXPLORE_TILES.map(k => (
          <button key={k.t[0]} onClick={() => k.tab ? onTab && onTab(k.tab) : go(k.dest)} className="vibe-press" style={{ ...nkBtnReset, position: 'relative', height: 132, borderRadius: 20, overflow: 'hidden', display: 'block' }}>
            <img src={(window.VIBE_ASSETS || 'assets/') + k.img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: k.pos || 'center' }} />
            <span aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,12,24,.1) 0%, rgba(8,12,24,.38) 48%, rgba(8,12,24,.84) 100%)' }} />
            <span style={{ position: 'absolute', left: 16, right: 12, bottom: 14, display: 'flex', flexDirection: 'column', gap: 6, color: '#F5F5FA' }}>
              <Icon name={k.ic} size={22} color="#F5F5FA" />
              <span style={{ ...NK_T.title, color: '#F5F5FA' }}>{tr(k.t[0], k.t[1])}</span>
            </span>
          </button>
        ))}
      </div>

      {fy && <div className="nk-rise" style={{ animationDelay: '.18s', marginTop: 12 }}><NkThemeCard fy={fy} onOpen={() => go('season')} /></div>}

      <NkHead>{tr('Mer å utforske', 'More to explore')}</NkHead>
      <button onClick={() => go('breath')} className="vibe-press" style={{ ...nkBtnReset, ...nkCard(), width: '100%', padding: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
        <NkBubble size={48} />
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ ...NK_T.title, display: 'block' }}>{tr('Pusteboble', 'Breath bubble')}</span>
          <span style={{ ...NK_T.meta, display: 'block' }}>{tr('Pusteteknikker og guidede økter', 'Breathing techniques and guided sessions')}</span>
        </span>
        <Icon name="chevron-right" size={22} color="var(--ink)" />
      </button>
    </NkPage>
  );
}

/* ---------- Månedens tema: det store naturhjulet med årstidene utenfor ---------- */
function NkWheelView({ fy, sel, setSel, lens, setLens, onPick, onBack }) {
  const M = FY_MONTHS[sel]; const active = fy.month;
  const order = typeof FY_LENS_ORDER !== 'undefined' ? FY_LENS_ORDER : Object.keys(FY_LENSES);
  return (
    <div className="vibe-scroll" data-fy-scroll="" data-screen-label="Månedens tema" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 20px 40px' }}>
      <FiTopBar title={tr('Månedens tema', 'Theme of the month')} onBack={onBack} />
      <h1 style={{ ...NK_T.h1, marginTop: 16 }}>{tr('Nordiske sesonger', 'Nordic seasons')}</h1>
      <p style={{ ...NK_T.body, margin: '8px 0 0', textWrap: 'pretty' }}>{tr('Følg årets rytme. Hver måned inviterer vi deg til små pauser, inspirert av naturens skiftende sesonger.', 'Follow the rhythm of the year. Each month we invite you to small pauses, inspired by nature’s shifting seasons.')}</p>
      <NkWheel size={232} sel={sel} lens={lens} onSel={(i) => setSel(i)} style={{ marginTop: 24 }} />
      <div style={{ ...nkCard(), marginTop: 24, padding: 16 }}>
        <div style={NK_T.meta}>{sel === active ? tr('Månedens tema', 'Theme of the month') : tr('Tema', 'Theme')} · {tr(M.no, M.en)}</div>
        <div style={{ ...NK_T.h2, marginTop: 2 }}>{tr(M.t, M.te)}</div>
        {M.nat && <div style={{ ...NK_T.body, marginTop: 8, textWrap: 'pretty' }}>{M.nat}</div>}
        <button onClick={(e) => onPick(sel, { x: e.clientX, y: e.clientY })} className="vibe-press" style={{ ...nkBtnReset, ...NK_T.title, color: 'var(--on-brand)', background: 'var(--grad-brand)', width: '100%', minHeight: 48, marginTop: 16, borderRadius: 999, textAlign: 'center', display: 'grid', placeItems: 'center' }}>
          {tr('Se tema og øvelser', 'See theme and practices')}</button>
      </div>
      {/* linsene — tekstfilter utenfor hjulet */}
      <NkHead>{tr('Vis måneder etter livsområde', 'Show months by life area')}</NkHead>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <NkPillBtn on={!lens} onClick={() => setLens(null)}>{tr('Alle', 'All')}</NkPillBtn>
        {order.map(id => <NkPillBtn key={id} on={lens === id} onClick={() => setLens(lens === id ? null : id)}>{tr(FY_LENSES[id].no, FY_LENSES[id].en)}</NkPillBtn>)}
      </div>
    </div>
  );
}
function NkPillBtn({ on, onClick, children, style }) {
  return <button onClick={onClick} className="vibe-press" aria-pressed={!!on} style={{ ...nkBtnReset, minHeight: 44, padding: '0 16px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap',
    background: on ? 'var(--nk-active)' : 'var(--nk-card)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', ...NK_T.link, transition: NK_RM ? 'none' : 'background .4s cubic-bezier(.42,0,.18,1)', ...style }}>{children}</button>;
}

Object.assign(window, { NK_MONTH_C, NkWheel, NkMiniWheel, NkBubble, NkThemeCard, NkExploreScreen, NkWheelView, NkPillBtn });
/* overstyr de gamle hjulene: gullkanter, stjerner, akvarell og orben i midten utgår */
window.FyWheelView = NkWheelView;
window.FyFlood = function FyFlood() { return null; };
window.FyWheel3D = function FyWheel3D({ size = 68 }) { return <NkMiniWheel size={size} />; };
window.FyMiniWheel = function FyMiniWheel({ size = 52, onClick, style }) { return <span onClick={onClick} style={{ display: 'inline-block', cursor: onClick ? 'pointer' : 'default', ...style }}><NkMiniWheel size={Math.max(44, size)} /></span>; };
window.FyHomeCard = function FyHomeCard({ fy, onOpen }) { return <NkThemeCard fy={fy} onOpen={onOpen} style={{ marginTop: 12 }} />; };
