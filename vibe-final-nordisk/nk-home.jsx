/* ============================================================
   VIBE Final Nordisk — Hjem
   Rekkefølge: VIBE-logo · personlig hilsen · «Hva trenger du nå?» ·
   Fokus · Ro · Energi · Grunnkurs · Anbefalt til deg · I dag ·
   Siste økter · Live-økter · bunnmeny.
   ============================================================ */
const NK_RECENT = [
  { t: 'Forlenget utpust', te: 'Extended exhale', who: 'Malin', min: 5, scene: 'fjord', media: 'video', dest: 'breathplay', id: 'utpust' },
  { t: 'Stille nærvær', te: 'Quiet presence', who: 'Marit', min: 12, scene: 'forest', media: 'lyd', progress: .45 },
  { t: 'Skann og land', te: 'Scan and land', who: 'Ingrid', min: 10, scene: 'aurora', media: 'video' },
];
const NK_HOME_CATS = [['courses', 'Kurs', 'Courses'], ['sound', 'Lydlandskap', 'Soundscapes'], ['sleep', 'Søvn', 'Sleep'], ['breath', 'Pust', 'Breath']];

/* Grunnkurs: bilde til venstre, liten linje + tittel, pil til høyre. Ingen prikker, varighet eller antall. */
function NkBasicsCard({ go }) {
  return (
    <button onClick={() => go('course', fiBasicsCourse())} className="vibe-press" style={{ ...nkBtnReset, ...nkCard(), width: '100%', marginTop: 12, padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ position: 'relative', width: 64, height: 64, borderRadius: 14, overflow: 'hidden', flex: '0 0 auto' }}><Photo scene="forest" style={{ position: 'absolute', inset: 0 }} /></span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ ...NK_T.meta, display: 'block' }}>{tr('Grunnkurs', 'Foundation course')}</span>
        <span style={{ ...NK_T.title, display: 'block' }}>{tr('Start her med VIBE', 'Start here with VIBE')}</span>
      </span>
      <Icon name="chevron-right" size={22} color="var(--ink)" />
    </button>
  );
}

/* Anbefalt til deg: større øvelseskort i horisontal karusell, diskret indikator */
function NkRecommended({ m, go }) {
  const N = LN_NEEDS[m] || LN_NEEDS.ro; const list = N.sug.slice(0, 4);
  const car = useNkCarousel(list.length, m);
  const openReels = (i) => { const clips = list.map((x, k) => ({ id: 'fi-' + m + k, t: x.t[0], te: x.t[1], dur: x.min + ':00', scene: x.scene || 'forest', m, k: m })); go('clip', { list: clips, index: i, clip: clips[i] }); };
  return (
    <div>
      <div ref={car.ref} onScroll={car.onScroll} className="nk-hscroll" style={{ alignItems: 'stretch' }}>
        {list.map((s, i) => <NkSessionCard key={m + s.t[0]} width={248} imgH={132} scene={s.scene || 'forest'} media={nkMedia(s)} cat={nkCat(s)} dur={s.min + ' min'} title={tr(s.t[0], s.t[1])} who={s.who}
          onClick={() => openReels(i)} onPlay={() => openReels(i)} />)}
      </div>
      <NkDots n={list.length} i={car.i} onJump={car.jump} />
    </div>
  );
}

/* I dag: mindre øvelseskort, maks ett per type, typen som passer best nå først. «Gjort» står som tekst. */
function NkToday({ m, slotId, go }) {
  const list = ftTodayOrder(slotId, m).map(k => FT_TODAY.find(x => x.type === k)).filter(Boolean);
  if (ftTw().ftToday === false || !list.length) return null;
  return (
    <div>
      <NkHead>{tr('I dag', 'Today')}</NkHead>
      <div className="nk-hscroll" style={{ alignItems: 'stretch' }}>
        {list.map(s => <NkSessionCard key={s.type} width={176} imgH={96} scene={s.scene} media={nkMedia(s)} cat={ftName(s.type)} dur={s.min + ' min'} note={ftDone(s.type) ? tr('Gjort', 'Done') : null}
          title={tr(s.t[0], s.t[1])} who={s.who} onClick={() => ftOpen(go, s)} />)}
      </div>
    </div>
  );
}

function NkRecent({ go }) {
  return (
    <div className="nk-hscroll" style={{ alignItems: 'stretch' }}>
      {NK_RECENT.map(r => <NkSessionCard key={r.t} width={176} imgH={96} scene={r.scene} media={r.media} progress={r.progress} cat={nkCat({ title: r.t, dest: r.dest })} dur={r.min + ' min'} title={tr(r.t, r.te)} who={r.who}
        onClick={() => r.dest ? go(r.dest, { id: r.id }) : go('video', { title: tr(r.t, r.te), scene: r.scene, dur: r.min + ' min', instr: r.who })} />)}
    </div>
  );
}

/* Live-økter: kommende økter med tittel, fagperson, kategori, varighet, dato, klokkeslett og live-symbol */
const nkLiveUp = () => typeof FI_LIVE_UP === 'function' ? FI_LIVE_UP() : FU_LIVE.filter(x => x.status !== 'recorded');
function NkLiveCard({ l, go, right }) {
  const i = FU_INSTR(l.instr);
  return <NkListCard scene={l.scene} cat={fGenre(i.genre)} title={fuLiveTitle(l)} sub={tr('Med', 'With') + ' ' + i.name.split(' ')[0] + ' · ' + l.dur} sub2={nkJoin(fuLiveDate(l), l.time)}
    right={right || <NkMediaIcon kind="live" />} onClick={() => go('livecourse', { id: l.id })} />;
}
function NkHomeLive({ go }) {
  const up = nkLiveUp().slice(0, 2);
  if (!up.length) return <div style={{ ...nkCard(), ...NK_T.body, padding: 16 }}>{tr('Ingen kommende økter', 'No upcoming sessions')}</div>;
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>{up.map(l => <NkLiveCard key={l.id} l={l} go={go} />)}</div>;
}

function NkHomeScreen({ nav, onTab, mode = 'day', timeSlot = 'Auto', weekday = 'Auto', vv, onGuide }) {
  const go = nav || (() => {});
  const slot = nhSlot(timeSlot, weekday);
  const [m, setM] = React.useState(() => NH_SESSION.mode || (FI_NEEDS.includes(slot.mode) ? slot.mode : 'ro'));
  React.useEffect(() => { if (!NH_SESSION.mode) setM(FI_NEEDS.includes(slot.mode) ? slot.mode : 'ro'); }, [slot.id + slot.mode]);
  const pick = (n) => { NH_SESSION.mode = n; setM(n); go('need', { need: n }); };
  if (typeof useFgi === 'function') useFgi();
  const gift = typeof fgiTw === 'function' && fgiTw().period === 'aktiv';
  const [cats, setCats] = React.useState(false);
  const [greet, greetEn] = nkGreeting(timeSlot);
  const fade = (on) => ({ opacity: on ? 1 : 0, pointerEvents: on ? 'auto' : 'none', transition: NK_RM ? 'none' : 'opacity .45s cubic-bezier(.42,0,.18,1)' });
  return (
    <NkPage label="Hjem">
      <div className="nk-rise"><NkLogo size={44} onTap={() => setCats(c => !c)} onHold={onGuide} /></div>
      {/* gaveperioden: én rolig linje under logoen */}
      {gift && <button onClick={() => go('subscription')} className="vibe-press nk-rise" style={{ ...nkBtnReset, ...NK_T.link, display: 'block', margin: '8px auto 0', minHeight: 44, textAlign: 'center' }}>
        {tr('Gave fra ', 'Gift from ') + ((window.FGI && FGI.giver) || 'Malin') + tr(' · til 30. november', ' · until 30 November')}</button>}
      {/* hilsenen — eller kategoriene når logoen er trykket */}
      <div className="nk-rise" style={{ position: 'relative', marginTop: gift ? 4 : 20, textAlign: 'center', animationDelay: '.08s' }}>
        <div style={fade(!cats)} aria-hidden={cats}>
          <div style={{ ...NK_T.greet, textWrap: 'balance' }}>{tr(greet + ', Malin', greetEn + ', Malin')}</div>
          <div style={{ ...NK_T.body, marginTop: 4 }}>{tr('Hva trenger du nå?', 'What do you need right now?')}</div>
        </div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', alignContent: 'center', justifyContent: 'center', gap: 8, ...fade(cats) }} aria-hidden={!cats}>
          {NK_HOME_CATS.map(([dest, no, en]) => <button key={dest} tabIndex={cats ? 0 : -1} onClick={() => { setCats(false); dest === 'sleep' ? onTab && onTab('sleep') : go(dest, { nhFilter: m }); }} className="vibe-press"
            style={{ ...nkBtnReset, ...nkCard({ borderRadius: 999 }), ...NK_T.link, minHeight: 44, padding: '0 16px', display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap' }}>{tr(no, en)}</button>)}
        </div>
      </div>

      <div className="nk-rise" style={{ marginTop: 24, animationDelay: '.14s' }}><NkNeedCards onPick={pick} /></div>
      <div className="nk-rise" style={{ animationDelay: '.18s' }}><NkBasicsCard go={go} /></div>

      <div className="nk-rise" style={{ animationDelay: '.24s' }}>
        <NkHead action={tr('Se alle', 'See all')} onAction={() => go('need', { need: m })}>{tr('Anbefalt til deg', 'Recommended for you')}</NkHead>
        <NkRecommended m={m} go={go} />
      </div>

      <NkToday m={m} slotId={slot.id} go={go} />

      <NkHead action={tr('Se alle', 'See all')} onAction={() => go('library')}>{tr('Siste økter', 'Recent sessions')}</NkHead>
      <NkRecent go={go} />

      <NkHead action={tr('Se alle', 'See all')} onAction={() => go('liveall')}>{tr('Live-økter', 'Live sessions')}</NkHead>
      <NkHomeLive go={go} />
    </NkPage>
  );
}

Object.assign(window, { NkHomeScreen, NkBasicsCard, NkRecommended, NkToday, NkRecent, NkLiveCard, NkHomeLive, nkLiveUp });
