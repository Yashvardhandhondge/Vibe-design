/* ============================================================
   VIBE Final Nordisk — Søvn (ny hovedside i bunnmenyen)
   Rekkefølge: «Søvn» · hilsen · undertekst · øvelser · Lydlandskap ·
   Natur / Musikk · lydlandskapskort · bunnmeny. Alltid mørk.
   ============================================================ */
const nkCap = (s) => String(s || '').split(' · ').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' · ');
function NkSleepScreen({ nav }) {
  const go = nav || (() => {});
  const [sub, setSub] = React.useState('natur');
  /* lydlandskap som passer til søvn (uten morgenenergi og fokus) */
  const natur = (window.SND_NATUR || []).filter(s => s.state !== 'energi');
  const musikk = (window.SND_MUSIKK || []).filter(s => s.state !== 'energi' && s.state !== 'fokus');
  const sounds = sub === 'natur' ? natur : musikk;
  /* én liste: søvnreisen og øktene som er valgt ut for søvn. Medietypen viser hva som krever skjermen. */
  const picks = typeof fiSleepPicks === 'function' ? fiSleepPicks() : [];
  const items = [
    { key: 'guidet', cat: tr('Søvn', 'Sleep'), title: tr('Guidet innsovning', 'Guided sleep'), who: 'Sofie Birkeland', dur: '20 min', media: 'lyd', scene: 'rest',
      open: () => go('session', { title: 'Guidet innsovning', instr: 'Sofie Birkeland', role: 'søvnveileder', scene: 'rest', dur: '20 min', cat: 'Søvn' }) },
    ...picks.map(s => ({ key: s.t[0], cat: s.cat === 'Bevegelse' || !s.cat ? tr('Bevegelse', 'Movement') : s.cat, title: tr(s.t[0], s.t[1]), who: s.instr || s.who, dur: s.min + ' min', media: 'video', scene: s.scene || 'forest',
      open: () => go('videodetail', { title: tr(s.t[0], s.t[1]), instr: s.instr || s.who, role: s.role, scene: s.scene || 'forest', dur: s.min + ' min', cat: s.cat || 'Bevegelse', need: 'ro', fmt: 'video' }) })),
  ];
  return (
    <NkPage label="Søvn" style={{ paddingTop: 60 }}>
      <div className="nk-rise">
        <h1 style={NK_T.h1}>{tr('Søvn', 'Sleep')}</h1>
        <div style={{ ...NK_T.greet2, marginTop: 8 }}>{tr('God natt, Malin', 'Good night, Malin')}</div>
        <div style={{ ...NK_T.meta, marginTop: 2 }}>{tr('Lyd og øvelser som følger deg inn i søvn.', 'Sound and practices that follow you into sleep.')}</div>
      </div>

      <div className="nk-rise" style={{ animationDelay: '.1s', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20 }}>
        {items.map(it => <NkListCard key={it.key} scene={it.scene} cat={it.cat} title={it.title} sub={tr('Med', 'With') + ' ' + it.who + ' · ' + it.dur} onClick={it.open}
          right={<span style={{ display: 'flex', alignItems: 'center', gap: 4, flex: '0 0 auto' }}><NkMediaIcon kind={it.media} /><NkPlay style={{ marginRight: -8 }} /></span>} />)}
      </div>

      <NkHead>{tr('Lydlandskap', 'Soundscapes')}</NkHead>
      <GlassSeg dark value={sub} onChange={setSub} options={[{ id: 'natur', label: tr('Natur', 'Nature') }, { id: 'musikk', label: tr('Musikk', 'Music') }]} />
      <div key={sub} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginTop: 12, animation: NK_RM ? 'none' : 'nkFade .4s cubic-bezier(.42,0,.18,1) both' }}>
        {sounds.map(s => { const st = (window.SND_STATE || {})[s.state] || {};
          return <GlassTile key={s.id} dark label={tr(s.name, s.name_en)} sub={st.label ? nkCap(tr(st.label, st.label_en)) : undefined} onClick={() => go('soundplayer', { id: s.id })} />; })}
      </div>
    </NkPage>
  );
}
window.NkSleepScreen = NkSleepScreen;
/* den gamle Søvn-skjermen («God natt») er nå Søvn-fanen */
window.Sleep = function Sleep({ onBack, onOpenSound, onOpenVideo, onPlay }) {
  return <NkSleepScreen nav={(name, p) => name === 'soundplayer' ? onOpenSound && onOpenSound(p.id) : name === 'videodetail' ? onOpenVideo && onOpenVideo(p) : onPlay && onPlay()} />;
};
