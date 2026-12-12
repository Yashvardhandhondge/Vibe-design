/* ============================================================
   VIBE Final Nordisk — behovsflyten: behov → tid og type → liste → økt
   Samme logikk som final-need.jsx, i det matte uttrykket. Filtre er tekstpiller.
   ============================================================ */
function NkTimePills({ value, onChange, style }) {
  return (
    <div role="radiogroup" aria-label={tr('Hvor mye tid har du?', 'How much time do you have?')} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8, ...style }}>
      {LN_TIMES.map(([v, l]) => <button key={v} role="radio" aria-checked={value === v} onClick={() => onChange(v)} className="vibe-press" style={{ ...nkBtnReset, ...NK_T.link, minHeight: 44, borderRadius: 999, textAlign: 'center', whiteSpace: 'nowrap',
        background: value === v ? 'var(--nk-active)' : 'var(--nk-card)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', transition: NK_RM ? 'none' : 'background .4s cubic-bezier(.42,0,.18,1)' }}>{l}</button>)}
    </div>
  );
}
/* 2. Velg tid og type */
function NkNeedScreen({ need = 'ro', nav, onBack }) {
  const go = nav || (() => {});
  const N = LN_NEEDS[need] || LN_NEEDS.ro; const H = FI_NEED_HERO[need] || FI_NEED_HERO.ro;
  const [tm, setTm] = React.useState(() => NH_SESSION.fiTime || 5);
  const pickTm = (v) => { NH_SESSION.fiTime = v; setTm(v); };
  return (
    <div className="vibe-scroll" data-screen-label={'Behov ' + N.t[0]} style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 20px 40px' }}>
      <FiTopBar title={tr(N.t[0], N.t[1])} onBack={onBack} />
      <div className="nk-rise" style={{ position: 'relative', height: 208, borderRadius: 20, overflow: 'hidden', marginTop: 12 }}>
        {H.img ? <img src={(window.VIBE_ASSETS || 'assets/') + H.img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: H.pos || 'center' }} /> : <Photo scene={H.scene} style={{ position: 'absolute', inset: 0 }} />}
        <span aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,12,24,.34) 0%, rgba(8,12,24,.5) 50%, rgba(8,12,24,.84) 100%)' }} />
        <div style={{ position: 'absolute', left: 16, right: 16, bottom: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', color: '#F5F5FA' }}>
          <NkNeedIcon need={need} size={40} color="#F5F5FA" />
          <div style={{ ...NK_T.h2, color: '#F5F5FA', marginTop: 12, textWrap: 'balance' }}>{tr(H.t[0], H.t[1])}</div>
          <div style={{ ...NK_T.meta, color: '#F5F5FA', marginTop: 2, textWrap: 'pretty' }}>{tr(H.d[0], H.d[1])}</div>
        </div>
      </div>
      <NkHead style={{ marginTop: 24 }}>{tr('Hvor mye tid har du?', 'How much time do you have?')}</NkHead>
      <NkTimePills value={tm} onChange={pickTm} />
      <NkHead style={{ marginTop: 24 }}>{tr('Hva vil du gjøre?', 'What do you want to do?')}</NkHead>
      <div style={{ ...nkCard(), padding: '4px 0' }}>
        {fiActs(need).map(([k, ic, l, le]) => <NkMenuRow key={k} label={k === 'lyd' ? tr('Lydlandskap', 'Soundscapes') : tr(l, le)} onClick={() => go('needlist', { need, act: k, tm })} />)}
      </div>
    </div>
  );
}
/* 3. Velg øvelse — én liste, filtrert på type og tid. Medietypen viser hva som krever skjermen. */
function NkNeedList({ need = 'ro', act, tm: tm0 = 5, nav, onBack }) {
  const go = nav || (() => {});
  const N = LN_NEEDS[need] || LN_NEEDS.ro; const A = FI_ACTS.find(a => a[0] === act);
  const [tm, setTm] = React.useState(tm0);
  const fitsTime = (s) => tm === 99 ? s.min >= 16 : s.min <= tm && s.min > tm - 5;
  const byAct = N.sug.filter(s => !A || s.tags.some(t => A[4].includes(t)));
  const list = (byAct.length ? byAct : N.sug).filter(fitsTime);
  const picks = act === 'sovn' ? fiSleepPicks().filter(fitsTime) : [];
  const openPick = (s) => go('videodetail', { title: tr(s.t[0], s.t[1]), instr: s.instr || s.who, role: s.role, scene: s.scene || 'forest', dur: s.min + ' min', cat: s.cat || 'Bevegelse', need, fmt: 'video' });
  const rows = [...list.map(s => ({ s, open: () => fiStart(go, s, need) })), ...picks.map(s => ({ s, open: () => openPick(s) }))];
  return (
    <div className="vibe-scroll" data-screen-label="Velg øvelse" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 20px 40px' }}>
      <FiTopBar title={tr(N.t[0], N.t[1])} onBack={onBack} />
      <h1 style={{ ...NK_T.h1, marginTop: 12 }}>{A ? (act === 'lyd' ? tr('Lydlandskap', 'Soundscapes') : tr(A[2], A[3])) : tr('Alle øvelser', 'All practices')}</h1>
      <NkTimePills value={tm} onChange={setTm} style={{ marginTop: 16 }} />
      <div key={act + tm} style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20 }}>
        {rows.map(({ s, open }, i) => <div key={s.t[0]} className="nk-rise" style={{ animationDelay: (i * .05) + 's' }}>
          <NkSessionCard imgH={150} scene={s.scene || 'forest'} media={nkMedia(s)} cat={s.cat === 'Bevegelse' ? tr('Bevegelse', 'Movement') : nkCat(s)} dur={s.min + ' min'} title={tr(s.t[0], s.t[1])} who={s.instr || s.who} onClick={open} onPlay={open} /></div>)}
        {!rows.length && <div style={{ ...nkCard(), ...NK_T.body, padding: 16 }}>{tr('Ingen økter på denne lengden ennå. Prøv en annen.', 'No sessions of this length yet. Try another.')}</div>}
      </div>
    </div>
  );
}
Object.assign(window, { NkNeedScreen, NkNeedList, NkTimePills });
window.FiNeedScreen = NkNeedScreen;
window.FiNeedList = NkNeedList;
window.FiMediaCard = function FiMediaCard({ s, N, onPlay, fmt }) {
  return <NkSessionCard imgH={150} scene={s.scene || 'forest'} media={fmt === 'video' ? 'video' : nkMedia(s)} cat={nkCat(s)} dur={s.min + ' min'} title={tr(s.t[0], s.t[1])} who={s.instr || s.who} onClick={onPlay} onPlay={onPlay} />;
};
