/* VIBE Final — Live-økter: oversikt (tab), «Se alle» med Kommende/Tidligere.
   Detalj, påmelding og live-rommet er de eksisterende LiveCourseDetail / LiveRoom. */
/* én datakilde for kommende økter — hero, liste, «Se alle» og hjem leser alle herfra (tweaks: live nå / ingen kommende) */
const FI_LIVE_UP = () => { const tw = window.FT_TW || {}; if (tw.liveNone) return []; const all = FU_LIVE.filter(l => l.status !== 'recorded'); return tw.liveNow === false ? all.filter(l => l.status !== 'live') : all; };
const FI_LIVE_PAST = () => [
  ...FU_LIVE.filter(l => l.status === 'recorded').map(l => ({ id: l.id, live: l, t: fuLiveTitle(l), who: FU_INSTR(l.instr), scene: l.scene, dur: l.dur, when: fuLiveDate(l), genre: FU_INSTR(l.instr).genre })),
  ...FU_INSTRUCTORS.flatMap(i => i.videos.slice(0, 1).map(v => ({ id: i.id + v.t, t: fVid(v.t), who: i, scene: v.scene, dur: v.dur, when: tr('Tidligere', 'Earlier'), genre: v.genre, v }))),
];
function FiLiveRow({ l, onOpen }) {
  const i = FU_INSTR(l.instr);
  return (
    <FiRow scene={l.scene} thumb={60} title={fuLiveTitle(l)} sub={tr('Med', 'With') + ' ' + i.name.split(' ')[0] + ' · ' + l.dur} meta={fuLiveDate(l) + (l.time ? ' · ' + l.time : '') + ' · ' + fGenre(i.genre)} onClick={onOpen}
      right={<span style={{ marginRight: 4 }}><FiPlay size={32} icon={l.status === 'live' ? 'radio' : 'calendar'} /></span>} />
  );
}
function FiLiveEmpty({ next, go }) {
  const [notify, setNotify] = React.useState(false);
  const ni = next && FU_INSTR(next.instr);
  return (
    <div className="lh-rise" style={{ animationDelay: '.1s', marginTop: 18, ...FFRAME, borderRadius: 20, padding: 0, background: 'transparent', border: '1px solid var(--fi-rim)', boxShadow: '0 28px 44px -18px rgba(142,111,208,.45), 0 12px 22px -12px rgba(16,28,60,.3), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' }}>
      <div style={{ position: 'relative', height: 228, borderRadius: 21, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 18px',
        background: 'linear-gradient(165deg, rgba(255,255,255,.78), rgba(238,234,250,.62))', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.9), inset 0 -10px 24px rgba(192,176,245,.18)' }}>
        <span aria-hidden style={{ position: 'absolute', width: 260, height: 260, left: '50%', top: -40, marginLeft: -130, borderRadius: '50%', background: 'radial-gradient(circle, rgba(192,176,245,.42), rgba(182,212,244,.2) 45%, transparent 70%)', animation: 'filvGlow 10s cubic-bezier(.42,0,.18,1) infinite', pointerEvents: 'none' }} />
        <span style={{ position: 'relative', width: 52, height: 52, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto',
          background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', boxShadow: '0 14px 24px -10px rgba(142,111,208,.6), 0 3px 8px rgba(20,28,48,.12), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(142,111,208,.18)' }}>
          <span aria-hidden style={{ position: 'absolute', inset: -1, borderRadius: '50%', border: '1.5px solid rgba(142,111,208,.4)', animation: 'filvRing 10s cubic-bezier(.42,0,.18,1) infinite' }} />
          <Icon name="radio" size={20} color="var(--nk-accent)" /></span>
        <div style={{ position: 'relative', fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginTop: 12, whiteSpace: 'nowrap' }}>{tr('Ingen live akkurat nå', 'Nothing live right now')}</div>
        <div style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', marginTop: 5, maxWidth: 270, textWrap: 'balance' }}>
          {next ? <>{tr('Neste:', 'Next:')} <b style={{ fontWeight: 500, color: 'var(--ink)' }}>{fuLiveTitle(next)}</b> · {fuLiveDate(next)}{next.time ? ' ' + next.time : ''} {tr('med', 'with')} {ni.name.split(' ')[0]}</> : tr('Nye live-økter kommer snart.', 'New live sessions are coming soon.')}</div>
        <div style={{ position: 'relative', display: 'flex', gap: 8, marginTop: 14 }}>
          <button onClick={() => setNotify(n => !n)} className="vibe-press" style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 7, padding: '10px 16px', borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, whiteSpace: 'nowrap', transition: 'all .5s cubic-bezier(.42,0,.18,1)',
            ...(notify ? { border: '1px solid var(--fi-rim)', background: 'var(--surface)', color: 'var(--ink)', boxShadow: '0 12px 22px -12px rgba(142,111,208,.6), inset 0 1px 0 #fff' } : { border: 'none', background: 'var(--grad-brand)', color: 'var(--on-brand)', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.45)' }) }}>
            <Icon name={notify ? 'check' : 'bell'} size={14} color={notify ? 'var(--nk-accent)' : 'var(--on-brand)'} />{notify ? tr('Du får varsel', 'You’ll be notified') : tr('Varsle meg', 'Notify me')}</button>
          <button onClick={() => go('liveall', { view: 'past' })} className="vibe-press" style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6, padding: '10px 14px', borderRadius: 'var(--r-pill)', border: '1px solid var(--fi-rim)', background: 'var(--surface)', color: 'var(--ink)', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, whiteSpace: 'nowrap', boxShadow: '0 12px 22px -14px rgba(16,28,60,.4), inset 0 1px 0 #fff' }}>
            {tr('Se opptak', 'Watch recordings')}<Icon name="chevron-right" size={14} color="var(--ink-2)" /></button>
        </div>
      </div>
    </div>
  );
}
(() => { if (document.getElementById('filv-kf')) return; const s = document.createElement('style'); s.id = 'filv-kf';
  s.textContent = '@keyframes filvGlow{0%,100%{opacity:.7;transform:scale(.94)}50%{opacity:1;transform:scale(1.06)}}@keyframes filvRing{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:0;transform:scale(1.35)}}@media (prefers-reduced-motion: reduce){[style*="filv"]{animation:none!important}}';
  document.head.appendChild(s); })();
function FiLiveScreen({ nav, onBack, member, onJoin, empty }) {
  const go = nav || (() => {});
  /* hero og liste leser fra samme kilde: finnes det en kommende økt, står den i begge — ellers viser begge tomtilstanden */
  const up = FI_LIVE_UP();
  const hero = up[0]; const hi = hero && FU_INSTR(hero.instr);
  return (
    <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '56px 22px 110px' }}>
      <div className="lh-rise" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: 'var(--ink)', lineHeight: '38px' }}>{tr('Live-økter', 'Live sessions')}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', marginTop: 6 }}>{tr('Direkte økter med fagpersoner og andre.', 'Live sessions with experts and others.')}</div>
        </div>
        <button onClick={() => go('liveall')} className="vibe-press" aria-label={tr('Kalender', 'Calendar')} style={{ cursor: 'pointer', width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', ...glass('auto'), background: 'var(--surface)' }}>
          <Icon name="calendar" size={18} color="var(--ink-2)" /></button>
      </div>

      {/* neste live — hero (eller tom tilstand når ingenting er live) */}
      {!hero ? <FiLiveEmpty next={null} go={go} /> :
      <div className="lh-rise" onClick={() => go('livecourse', { id: hero.id })} style={{ animationDelay: '.1s', marginTop: 18, cursor: 'pointer', ...FFRAME, borderRadius: 20, padding: 0, background: 'transparent', border: '1px solid var(--fi-rim)', boxShadow: '0 28px 44px -18px rgba(70,120,60,.6), 0 12px 22px -12px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' }}>
        <div style={{ position: 'relative', height: 228, borderRadius: 21, overflow: 'hidden', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>
          <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 21, zIndex: 3, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.14), transparent 40%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
          <Photo scene={hero.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.88) 0%, rgba(8,12,24,.42) 52%, rgba(8,12,24,.1) 100%)' }} />
          <div style={{ position: 'absolute', top: 12, left: 12 }}><LiveBadge status={hero.status} size="sm" /></div>
          <div style={{ position: 'absolute', left: 16, right: 16, bottom: 14, color: '#fff' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', textShadow: '0 1px 14px rgba(0,0,0,.4)', whiteSpace: 'normal', overflow: 'hidden', textOverflow: 'clip' }}>{fuLiveTitle(hero)}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.86)', marginTop: 4, whiteSpace: 'nowrap' }}>{tr('Med', 'With')} {hi.name.split(' ')[0]} · {hero.dur} · {fuLiveDate(hero)}{hero.time ? ' · ' + hero.time : ''}</div>
            <span className="vibe-press" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, marginTop: 12, padding: '10px 18px', borderRadius: 'var(--r-pill)', background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.45)', whiteSpace: 'nowrap' }}>
              {tr('Se detaljer', 'See details')}<Icon name="chevron-right" size={14} color="var(--on-brand)" /></span>
          </div>
        </div>
      </div>}

      {/* fagpersoner */}
      <div className="lh-rise" style={{ animationDelay: '.2s' }}>
        <FiHead action={tr('Se alle', 'See all')} onAction={() => go('instructors')}>{tr('Fagpersoner', 'Experts')}</FiHead>
        <div className="vibe-scroll" style={{ display: 'flex', gap: 14, overflowX: 'auto', margin: '0 -22px', padding: '2px 22px 6px' }}>
          {FU_INSTRUCTORS.map(i => (
            <div key={i.id} onClick={() => go('instructor', { id: i.id })} className="vibe-press" style={{ flex: '0 0 auto', width: 66, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              <span style={{ position: 'relative', width: 58, height: 58, borderRadius: '50%', overflow: 'hidden', border: '3px solid rgba(255,255,255,.92)', boxShadow: `0 16px 26px -10px ${FU_GENRE_ACCENT[i.genre] || 'var(--brand-violet)'}, 0 6px 12px -6px rgba(16,28,60,.35), 0 0 0 1px rgba(255,255,255,.5)` }}>
                <Photo scene={i.scene} style={{ position: 'absolute', inset: 0 }} />
                <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'linear-gradient(to bottom, rgba(255,255,255,.22), transparent 50%)', boxShadow: 'inset 0 -4px 8px rgba(8,14,30,.25)' }} /></span>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{i.name.split(' ')[0]}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', whiteSpace: 'nowrap', marginTop: -4 }}>{fGenre(i.genre)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* kommende */}
      <div className="lh-rise" style={{ animationDelay: '.3s' }}>
        <FiHead action={tr('Se alle', 'See all')} onAction={() => go('liveall')}>{tr('Kommende økter', 'Upcoming sessions')}</FiHead>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {!up.length ? <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 24, ...glass('auto'), background: 'var(--surface)' }}>
            <span style={{ width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', boxShadow: '0 12px 20px -10px rgba(142,111,208,.6), 0 2px 6px rgba(20,28,48,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -3px 6px rgba(142,111,208,.16)' }}>
              <Icon name="calendar" size={18} color="var(--nk-accent)" /></span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr('Ingen kommende økter', 'No upcoming sessions')}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', marginTop: 3, textWrap: 'pretty' }}>{tr('Nye økter vises her når de er lagt ut.', 'New sessions appear here once they are published.')}</div>
            </div>
          </div>
          : up.map(l => <FiLiveRow key={l.id} l={l} onOpen={() => go('livecourse', { id: l.id })} />)}
        </div>
        <button onClick={() => go('liveall', { view: 'past' })} className="vibe-press" style={fiPop({ marginTop: 12, width: '100%', cursor: 'pointer', padding: '12px 16px', borderRadius: 'var(--r-pill)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...glass('auto'), background: 'var(--surface)', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)' })}>
          {tr('Se alle økter', 'See all sessions')}<Icon name="chevron-right" size={16} color="var(--ink-2)" /></button>
      </div>
    </div>
  );
}

/* ---------- Se alle: Kommende · Tidligere (opptak samlet) ---------- */
function FiLiveAll({ nav, onBack, view: view0 }) {
  const go = nav || (() => {});
  const [view, setView] = React.useState(view0 === 'past' ? 'past' : 'up');
  const [g, setG] = React.useState(null);
  const up = FI_LIVE_UP().filter(l => !g || FU_INSTR(l.instr).genre === g);
  const past = FI_LIVE_PAST().filter(p => !g || p.genre === g);
  const openPast = (p) => p.live ? go('livecourse', { id: p.live.id }) : go('video', { title: p.t, scene: p.scene, cat: p.genre, dur: p.dur, instr: p.who.name, role: p.who.role });
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 22px 28px' }}>
        <div className="lh-rise"><FiTopBar title={tr('Live-økter', 'Live sessions')} onBack={onBack} right={<span style={{ width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', ...glass('auto'), background: 'var(--surface)' }}><Icon name="calendar" size={17} color="var(--ink-2)" /></span>} /></div>
        {/* to faner — lysstrek under den valgte */}
        <div className="lh-rise" style={{ animationDelay: '.08s', display: 'flex', marginTop: 18, borderBottom: '1px solid var(--hairline)' }}>
          {[['up', tr('Kommende', 'Upcoming')], ['past', tr('Tidligere', 'Earlier')]].map(([v, l]) => {
            const on = view === v;
            return <button key={v} onClick={() => setView(v)} className="vibe-press" style={{ flex: 1, border: 'none', background: 'none', cursor: 'pointer', padding: '10px 0 11px', position: 'relative', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: on ? 500 : 500, color: on ? 'var(--ink)' : 'var(--ink-3)', transition: 'color .3s' }}>
              {l}<span aria-hidden style={{ position: 'absolute', left: '22%', right: '22%', bottom: -1, height: 2.5, borderRadius: 2, background: 'var(--grad-brand)', opacity: on ? 1 : 0, transform: on ? 'scaleX(1)' : 'scaleX(.4)', transition: 'opacity .3s, transform .45s var(--ease-calm)', boxShadow: on ? '0 0 10px rgba(142,111,208,.6)' : 'none' }} /></button>;
          })}
        </div>
        <div className="vibe-scroll lh-rise" style={{ animationDelay: '.14s', display: 'flex', gap: 8, overflowX: 'auto', margin: '14px -22px 0', padding: '4px 22px 12px' }}>
          <FChip small on={!g} onClick={() => setG(null)}>{tr('Alle', 'All')}</FChip>
          {FU_GENRES.map(x => <FChip key={x} small ic={FU_GENRE_ICON[x]} c={FU_GENRE_ACCENT[x]} on={g === x} onClick={() => setG(g === x ? null : x)}>{fGenre(x)}</FChip>)}
        </div>
        <div key={view + (g || '')} style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
          {view === 'up'
            ? up.map((l, k) => <div key={l.id} className="lh-rise" style={{ animationDelay: (.1 + k * .05) + 's' }}><FiLiveRow l={l} onOpen={() => go('livecourse', { id: l.id })} /></div>)
            : past.map((p, k) => <div key={p.id} className="lh-rise" style={{ animationDelay: (.1 + k * .05) + 's' }}>
                <FiRow scene={p.scene} thumb={60} title={p.t} sub={tr('Med', 'With') + ' ' + p.who.name.split(' ')[0] + ' · ' + p.dur} meta={p.when + ' · ' + fGenre(p.genre)} onClick={() => openPast(p)}
                  right={<span style={{ marginRight: 4 }}><FiPlay size={32} /></span>} /></div>)}
          {((view === 'up' && !up.length) || (view === 'past' && !past.length)) && <div style={{ textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 30 }}>{view === 'up' ? tr('Ingen kommende økter', 'No upcoming sessions') : tr('Ingen økter her ennå.', 'No sessions here yet.')}</div>}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FiLiveScreen, FiLiveAll, FiLiveRow });
