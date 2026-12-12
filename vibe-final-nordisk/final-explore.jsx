/* VIBE Final — Utforsk: fire fotofliser (Fagpersoner · Kurs · Live-økter · Lyd),
   Årshjulet, og resten av appens seksjoner som rolige rader. + Fagpersoner-listen. */
const FI_TILE_TINT = { fjord: 'rgba(70,100,170,.62)', forest: 'rgba(70,120,60,.58)', aurora: 'rgba(40,150,130,.6)' };
/* egne, fylte ikoner til utforsk-flisene — to toner, leses tydelig på 16 px */
/* utforsk-ikonene — monoline i samme strek og vekt som praksistypene, én farge */
function FiTileIc({ id, c }) {
  const p = { width: 19, height: 19, viewBox: '0 0 24 24', 'aria-hidden': true, fill: 'none', stroke: c, strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', style: { display: 'block' } };
  if (id === 'instructors') return <svg {...p}><circle cx="9.2" cy="8.4" r="3.3" /><path d="M3.4 19.2c.7-3.3 3-5.1 5.8-5.1s5.1 1.8 5.8 5.1" /><path d="M15.4 5.4a3.1 3.1 0 0 1 0 6" /><path d="M17.6 14.4c1.7.6 2.8 2.2 3.2 4.6" /></svg>;
  if (id === 'courses') return <svg {...p}><path d="M12 6.6C10.2 5.3 7.6 4.8 3.6 5v12.6c4-.2 6.6.3 8.4 1.6" /><path d="M12 6.6c1.8-1.3 4.4-1.8 8.4-1.6v12.6c-4-.2-6.6.3-8.4 1.6z" /><path d="M12 6.6v12.6" /></svg>;
  if (id === 'live') return <svg {...p}><circle cx="12" cy="12" r="1.9" fill={c} stroke="none" /><path d="M8.6 8.6a4.8 4.8 0 0 0 0 6.8M15.4 8.6a4.8 4.8 0 0 1 0 6.8" /><path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8" /></svg>;
  return <svg {...p}><path d="M3.5 10.5v3M7.75 7.5v9M12 4v16M16.25 8v8M20.5 10.5v3" /></svg>;
}
const FI_EXPLORE_TILES = [
  { dest: 'instructors', ic: 'users', scene: 'fjord', img: 'explore-experts.jpg', t: ['Fagpersoner', 'Experts'] },
  { dest: 'courses', ic: 'book-open', scene: 'forest', img: 'explore-courses.jpg', pos: 'center 38%', t: ['Kurs', 'Courses'] },
  { tab: 'live', ic: 'radio', scene: 'aurora', img: 'explore-live.jpg', pos: 'center 48%', t: ['Live-økter', 'Live sessions'] },
  { dest: 'sound', ic: 'audio-lines', scene: 'fjord', img: 'explore-sound.jpg', t: ['Lyd', 'Sound'] },
];
const FI_EXPLORE_MORE = [
  { dest: 'breath', ic: 'wind', c: '#4FA3B5', t: ['Pusteboble', 'Breath bubble'], d: ['Pusteteknikker og guidede økter', 'Breathing techniques and guided sessions'] },
];
if (typeof document !== 'undefined' && !document.getElementById('fi-explore-kf')) { const st = document.createElement('style'); st.id = 'fi-explore-kf'; st.textContent = '@keyframes fiTileWob{0%{scale:1 1}28%{scale:1.06 .93}52%{scale:.97 1.035}74%{scale:1.015 .99}100%{scale:1 1}}'; document.head.appendChild(st); }
function FiExploreScreen({ nav, onTab, member, fy }) {
  const go = nav || (() => {});
  const [wob, setWob] = React.useState(null);
  const tapTile = (k) => {
    const fire = () => k.tab ? onTab && onTab(k.tab) : go(k.dest);
    const rm = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) return fire();
    setWob(k.t[0]); setTimeout(fire, 420);
  };
  return (
    <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '56px 22px 110px' }}>
      <div className="lh-rise" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: 'var(--ink)', lineHeight: '38px' }}>{tr('Utforsk', 'Explore')}</div>
        </div>
        <button onClick={() => go('search')} className="vibe-press" aria-label={tr('Søk', 'Search')} style={{ cursor: 'pointer', width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', ...glass('auto'), background: 'var(--surface)' }}>
          <Icon name="search" size={18} color="var(--ink-2)" /></button>
      </div>

      <div className="lh-rise" style={{ animationDelay: '.1s', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 18 }}>
        {FI_EXPLORE_TILES.map((k, i) => (
          <div key={k.t[0]} onClick={() => tapTile(k)} onAnimationEnd={(e) => { if (e.animationName === 'fiTileWob') setWob(null); }} className="vibe-press" role="button" tabIndex={0} style={{ cursor: 'pointer', ...FFRAME, borderRadius: 20, padding: 0, background: 'transparent', transform: 'translateY(-2px)', animation: wob === k.t[0] ? 'fiTileWob .72s cubic-bezier(.42,0,.18,1)' : 'none',
            boxShadow: `0 26px 44px -18px ${FI_TILE_TINT[k.scene] || 'rgba(60,80,140,.6)'}, 0 12px 22px -12px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.12), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` }}>
            <div style={{ position: 'relative', height: 158, borderRadius: 19, overflow: 'hidden', boxShadow: '0 8px 16px -8px rgba(8,14,30,.55)' }}>
              {k.img ? <img src={(window.VIBE_ASSETS || 'assets/') + k.img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: k.pos || 'center' }} /> : <Photo scene={k.scene} style={{ position: 'absolute', inset: 0 }} />}
              <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 19, zIndex: 2, pointerEvents: 'none', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
              <span aria-hidden style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '42%', zIndex: 2, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.16), transparent)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.86) 0%, rgba(8,12,24,.36) 50%, rgba(8,12,24,.12) 100%)' }} />
              <div style={{ position: 'absolute', left: 12, right: 12, bottom: 12, color: '#fff' }}>
                <span style={{ width: 36, height: 36, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
                  boxShadow: `0 10px 18px -8px ${FI_TILE_TINT[k.scene] || 'rgba(110,90,200,.6)'}, 0 3px 7px rgba(8,12,24,.35), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(120,100,180,.2)` }}>
                  <FiTileIc id={k.dest || k.tab} c="var(--ft-ic, #5B4BA8)" /></span>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', marginTop: 9, textShadow: '0 1px 10px rgba(0,0,0,.35)', whiteSpace: 'nowrap' }}>{tr(k.t[0], k.t[1])}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="lh-rise" style={{ animationDelay: '.2s' }}>{fy && typeof FyHomeCard !== 'undefined' ? <FyHomeCard fy={fy} compact onOpen={() => go('season')} /> : null}</div>

      <div className="lh-rise" style={{ animationDelay: '.3s', marginTop: 22 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginBottom: 10 }}>{tr('Mer å utforske', 'More to explore')}</div>
        <div style={fiPop({ borderRadius: 22, overflow: 'hidden', ...glass('auto'), background: 'var(--surface)', boxShadow: '0 14px 32px -20px rgba(20,28,48,.3), inset 0 1px 0 rgba(255,255,255,.5)' })}>
          {FI_EXPLORE_MORE.map((r, i) => (
            <div key={r.dest} onClick={() => go(r.dest)} className="vibe-press" role="button" tabIndex={0} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '11px 14px 11px 12px', cursor: 'pointer', borderTop: i ? '1px solid var(--hairline-2)' : 'none' }}>
              <FPuck icon={r.ic} c={r.c} size={36} iconSize={16} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr(r.t[0], r.t[1])}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(r.d[0], r.d[1])}</div>
              </div>
              <Icon name="chevron-right" size={17} color="var(--ink-3)" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Fagpersoner — hele teamet, filtrert på fag ---------- */
/* fagpersonkort i samme språk som «Anbefalt til deg»: glassramme, 3D-skygge i fagfargen, foto med lyssveip */
function FiInstrRow({ i, onClick, right }) {
  const c = (window.FU_GENRE_ACCENT && FU_GENRE_ACCENT[i.genre]) || 'var(--brand-violet)';
  const ic = (window.FU_GENRE_ICON && FU_GENRE_ICON[i.genre]) || 'sparkles';
  const mix = (p) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
  const pill = { display: 'inline-flex', alignItems: 'center', borderRadius: 'var(--r-pill)', background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.26)', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff', whiteSpace: 'nowrap' };
  return (
    <div onClick={onClick} className="vibe-press" style={{ position: 'relative', cursor: 'pointer', borderRadius: 20, padding: 0, background: 'transparent', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)',
      boxShadow: `0 24px 48px -22px ${mix(60)}, 0 6px 18px rgba(20,28,48,.12), inset 0 1px 0 rgba(255,255,255,.6)` }}>
      <div style={{ position: 'relative', height: 132, borderRadius: 19, overflow: 'hidden' }}>
        <Photo scene={i.scene || 'forest'} kenburns style={{ position: 'absolute', inset: 0 }} />
        <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '36%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.28), transparent)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.84) 4%, rgba(8,12,24,.28) 52%, rgba(8,12,24,.1) 72%, rgba(8,12,24,.22))' }} />
        <div style={{ position: 'absolute', top: 10, left: 10, right: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <span style={{ ...pill, gap: 6, padding: '3px 11px 3px 3px' }}>
            <span style={{ width: 20, height: 20, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', boxShadow: `0 3px 8px -2px ${mix(70)}, 0 1px 2px rgba(20,28,48,.28), inset 0 1px 0 rgba(255,255,255,.95)` }}>
              <Icon name={ic} size={11} color={c} /></span>
            {(typeof fGenre === 'function' ? fGenre(i.genre) : i.genre).toLowerCase()}</span>
          {i.city && <span style={{ ...pill, gap: 5, padding: '4px 10px' }}><Icon name="map-pin" size={11} color="rgba(255,255,255,.85)" />{i.city}</span>}
        </div>
        <div style={{ position: 'absolute', left: 14, right: 12, bottom: 12, color: '#fff', display: 'flex', alignItems: 'flex-end', gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 500, lineHeight: '24px', letterSpacing: '-.005em', textShadow: '0 1px 12px rgba(0,0,0,.35)', whiteSpace: 'normal', overflow: 'hidden', textOverflow: 'clip' }}>{i.name}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.86)', marginTop: 4, whiteSpace: 'nowrap' }}>{fRole(i.role)}{i.since ? ' · ' + tr('siden ', 'since ') + i.since : ''}</div>
          </div>
          {right || <span style={{ width: 34, height: 34, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.4)', boxShadow: '0 8px 20px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.4)' }}>
            <Icon name="chevron-right" size={16} color="#fff" /></span>}
        </div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: '9px 6px 3px' }}>
        {i.specialties.map(x => <span key={x} style={{ flex: '0 0 auto', whiteSpace: 'nowrap', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-2)', padding: '5px 10px', borderRadius: 'var(--r-pill)',
          background: `linear-gradient(180deg, rgba(255,255,255,.75), ${mix(10)})`, boxShadow: `0 4px 10px -6px ${mix(70)}, inset 0 1px 0 rgba(255,255,255,.9)` }}>{fSpec(x)}</span>)}
      </div>
    </div>
  );
}
function FiInstructors({ nav, onBack }) {
  const go = nav || (() => {});
  const [g, setG] = React.useState(null);
  const list = FU_INSTRUCTORS.filter(i => !g || i.genre === g);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 22px 28px' }}>
        <div className="lh-rise"><FiTopBar title={tr('Fagpersoner', 'Experts')} onBack={onBack} /></div>
        <div className="vibe-scroll lh-rise" style={{ animationDelay: '.08s', display: 'flex', gap: 8, overflowX: 'auto', margin: '16px -22px 0', padding: '4px 22px 12px' }}>
          <FChip small on={!g} onClick={() => setG(null)}>{tr('Alle', 'All')}</FChip>
          {FU_GENRES.map(x => <FChip key={x} small ic={FU_GENRE_ICON[x]} c={FU_GENRE_ACCENT[x]} on={g === x} onClick={() => setG(g === x ? null : x)}>{fGenre(x)}</FChip>)}
        </div>
        <div key={g || 'all'} style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 8 }}>
          {list.map((i, k) => <div key={i.id} className="lh-rise" style={{ animationDelay: (.12 + k * .05) + 's' }}><FiInstrRow i={i} onClick={() => go('instructor', { id: i.id })} /></div>)}
          {!list.length && <div style={{ textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 30 }}>{tr('Ingen fagpersoner i denne kategorien ennå.', 'No experts in this category yet.')}</div>}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FiExploreScreen, FiInstrRow });
