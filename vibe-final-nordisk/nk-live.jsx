/* ============================================================
   VIBE Final Nordisk — Live
   Rekkefølge: VIBE-logo · «Live-økter» og kalender · fremhevet live-økt ·
   Fagpersoner · Kommende økter · «Se alle tidligere live-økter» · bunnmeny.
   ============================================================ */
function NkLiveHero({ l, go }) {
  const i = FU_INSTR(l.instr); const live = l.status === 'live';
  return (
    <div onClick={() => go('livecourse', { id: l.id })} role="button" tabIndex={0} className="vibe-press" style={{ position: 'relative', height: 264, borderRadius: 20, overflow: 'hidden', cursor: 'pointer' }}>
      <Photo scene={l.scene} style={{ position: 'absolute', inset: 0 }} />
      <span aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,12,24,.18) 0%, rgba(8,12,24,.5) 44%, rgba(8,12,24,.88) 100%)' }} />
      <div style={{ position: 'absolute', left: 16, right: 16, bottom: 16, color: '#F5F5FA' }}>
        <div style={{ ...NK_T.link, color: '#F5F5FA' }}>{live ? tr('Live nå', 'Live now') : tr('Live', 'Live')} · {l.place ? tr('Fysisk', 'In person') : tr('Digitalt', 'Digital')}</div>
        <div style={{ ...NK_T.h2, color: '#F5F5FA', marginTop: 2, textWrap: 'balance' }}>{fuLiveTitle(l)}</div>
        <div style={{ ...NK_T.meta, color: '#F5F5FA', marginTop: 2 }}>{tr('Med', 'With')} {i.name.split(' ')[0]} · {l.dur}</div>
        <div style={{ ...NK_T.meta, color: '#F5F5FA' }}>{nkJoin(fuLiveDate(l), l.time)}</div>
        <span style={{ ...NK_T.title, color: '#151D35', background: '#C9C3EF', display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '0 20px', borderRadius: 999, marginTop: 12 }}>{tr('Se detaljer', 'See details')}</span>
      </div>
    </div>
  );
}
function NkLiveEmptyHero({ go }) {
  const [notify, setNotify] = React.useState(false);
  return (
    <div style={{ ...nkCard(), padding: 16 }}>
      <div style={NK_T.h2}>{tr('Ingen live akkurat nå', 'Nothing live right now')}</div>
      <div style={{ ...NK_T.body, marginTop: 4 }}>{tr('Nye live-økter kommer snart.', 'New live sessions are coming soon.')}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
        <button onClick={() => setNotify(n => !n)} aria-pressed={notify} className="vibe-press" style={{ ...nkBtnReset, ...NK_T.title, color: 'var(--on-brand)', background: 'var(--grad-brand)', minHeight: 44, padding: '0 20px', borderRadius: 999, display: 'inline-flex', alignItems: 'center' }}>{notify ? tr('Du får varsel', 'You’ll be notified') : tr('Varsle meg', 'Notify me')}</button>
        <button onClick={() => go('liveall', { view: 'past' })} className="vibe-press" style={{ ...nkBtnReset, ...NK_T.title, background: 'var(--nk-card-2)', minHeight: 44, padding: '0 20px', borderRadius: 999, display: 'inline-flex', alignItems: 'center' }}>{tr('Se opptak', 'Watch recordings')}</button>
      </div>
    </div>
  );
}
/* kommende økt: bilde · tittel · «Med Anette · 30 min» · «Fre 12. februar · 20:00 · Bevegelse» · kalender uten ramme */
function NkUpcomingCard({ l, go }) {
  const i = FU_INSTR(l.instr); const [saved, setSaved] = React.useState(false);
  return <NkListCard scene={l.scene} title={fuLiveTitle(l)} sub={tr('Med', 'With') + ' ' + i.name.split(' ')[0] + ' · ' + l.dur} sub2={nkJoin(fuLiveDate(l), l.time, fGenre(i.genre))} onClick={() => go('livecourse', { id: l.id })}
    right={<button onClick={(e) => { e.stopPropagation(); setSaved(s => !s); }} aria-pressed={saved} aria-label={saved ? tr('Lagt i kalenderen', 'Added to calendar') : tr('Legg i kalenderen', 'Add to calendar')} className="vibe-press"
      style={{ ...nkBtnReset, width: 44, height: 44, marginRight: -8, display: 'grid', placeItems: 'center', flex: '0 0 auto' }}><Icon name={saved ? 'calendar-check' : 'calendar'} size={22} color="var(--ink)" /></button>} />;
}
function NkLiveScreen({ nav }) {
  const go = nav || (() => {});
  const up = nkLiveUp(); const hero = up[0];
  return (
    <NkPage label="Live">
      <div className="nk-rise"><NkLogo size={36} /></div>
      <div className="nk-rise" style={{ animationDelay: '.06s' }}><NkPageHead title={tr('Live-økter', 'Live sessions')} icon="calendar" iconLabel={tr('Kalender', 'Calendar')} onIcon={() => go('liveall')} style={{ marginTop: 12 }} /></div>
      <div className="nk-rise" style={{ animationDelay: '.12s', marginTop: 16 }}>{hero ? <NkLiveHero l={hero} go={go} /> : <NkLiveEmptyHero go={go} />}</div>

      <NkHead action={tr('Se alle', 'See all')} onAction={() => go('instructors')}>{tr('Fagpersoner', 'Experts')}</NkHead>
      <div className="nk-hscroll" style={{ gap: 12 }}>
        {FU_INSTRUCTORS.map(i => <NkPerson key={i.id} name={i.name.split(' ')[0]} src={i.photo} onClick={() => go('instructor', { id: i.id })} />)}
      </div>

      <NkHead action={tr('Se alle', 'See all')} onAction={() => go('liveall')}>{tr('Kommende økter', 'Upcoming sessions')}</NkHead>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {!up.length ? <div style={{ ...nkCard(), padding: 16 }}>
          <div style={NK_T.title}>{tr('Ingen kommende økter', 'No upcoming sessions')}</div>
          <div style={{ ...NK_T.meta, marginTop: 2 }}>{tr('Nye økter vises her når de er lagt ut.', 'New sessions appear here once they are published.')}</div>
        </div> : up.map(l => <NkUpcomingCard key={l.id} l={l} go={go} />)}
        <button onClick={() => go('liveall', { view: 'past' })} className="vibe-press" style={{ ...nkBtnReset, ...nkCard(), width: '100%', minHeight: 56, padding: '0 12px 0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <span style={NK_T.title}>{tr('Se alle tidligere live-økter', 'See all earlier live sessions')}</span><Icon name="chevron-right" size={22} color="var(--ink)" /></button>
      </div>
    </NkPage>
  );
}
Object.assign(window, { NkLiveScreen, NkLiveHero, NkUpcomingCard });
/* «Se alle»: radene får samme kortdesign — kommende med kalender, tidligere med medietype */
window.FiLiveRow = function FiLiveRow({ l, onOpen }) { return <NkUpcomingCard l={l} go={() => onOpen && onOpen()} />; };
