/* VIBE Final — kurs som produkter: Serier (inkludert i medlemskap) · Programmer (kjøpbare kurs) · Introduksjoner (gratis døråpnere).
   Kurs-seksjonen, produktsiden, kurshjemmet (stien lyser som i Sesongfokus, med ukenummer), kampanjekort og «Neste steg». */
const FA_SERIES = [
  { id: 'ro-hverdag', level: 'member', t: ['Ro i en travel hverdag', 'Calm in a busy everyday'], who: 'marit', n: 8, min: 10, scene: 'fjord', camp: true },
  { id: 'fokus-varer', level: 'member', t: ['Fokus som varer', 'Focus that lasts'], who: 'ingrid', n: 6, min: 12, scene: 'forest' },
  { id: 'sovn-14', level: 'member', t: ['Bedre søvn på 14 dager', 'Better sleep in 14 days'], who: 'sofie', n: 14, min: 15, scene: 'aurora', camp: true },
  { id: 'yin-ro', level: 'member', t: ['Yin for dyp ro', 'Yin for deep calm'], who: 'henrik', n: 5, min: 30, scene: 'fjord' },
];
const FA_PROGRAMS = [
  { id: 'pust-anker', level: 'course', t: ['Pust som anker', 'Breath as anchor'], who: 'ingrid', weeks: 4, price: 1290, access: ['tilgang for alltid', 'lifetime access'], start: ['Start når du vil', 'Start whenever you like'], scene: 'forest', practice: ['pust', 'breath'],
    d: ['Fire uker med pusten som anker: fra den første rolige rytmen til en praksis som er din egen.', 'Four weeks with the breath as anchor: from the first calm rhythm to a practice of your own.'],
    modules: [
      { w: 1, t: ['Grunnen', 'The ground'], s: [['Pusten som er', 'The breath that is', 6], ['Kjenn rytmen', 'Feel the rhythm', 8], ['Forlenget utpust', 'Extended exhale', 7], ['Ankeret i magen', 'The anchor in the belly', 10]] },
      { w: 2, t: ['Rytmen', 'The rhythm'], s: [['Koherent pust', 'Coherent breath', 10], ['Pust og puls', 'Breath and pulse', 8], ['Boks-pust', 'Box breathing', 9]], live: { d: ['3. november', '3 November'], t: '19:00' } },
      { w: 3, t: ['Pusten i hverdagen', 'Breath in daily life'], s: [['Før møtet', 'Before the meeting', 4], ['I køen', 'In the queue', 3], ['Når tankene går', 'When thoughts race', 7], ['Kveldspust', 'Evening breath', 10]] },
      { w: 4, t: ['Ankeret', 'The anchor'], s: [['Din egen praksis', 'Your own practice', 12], ['Stillhet etter pust', 'Stillness after breath', 10], ['Avslutning med Ingrid', 'Closing with Ingrid', 8]], live: { d: ['17. november', '17 November'], t: '19:00' } },
    ] },
  { id: 'naervaer-6', level: 'course', t: ['Nærvær i hverdagen', 'Presence in everyday life'], who: 'marit', weeks: 6, price: 1690, access: ['i 12 måneder', 'for 12 months'], start: ['Starter 3. november', 'Starts 3 November'], scene: 'fjord', practice: ['nærvær', 'presence'],
    d: ['Seks uker med jordnær mindfulness, midt i alt. Live hver uke, opptak legges til.', 'Six weeks of grounded mindfulness, in the middle of everything. Live every week, recordings added.'],
    modules: [1, 2, 3, 4, 5, 6].map(w => ({ w, t: [['Å legge merke til', 'Noticing'], ['Kroppen først', 'The body first'], ['Tanker som vær', 'Thoughts as weather'], ['Nærvær i samtale', 'Presence in conversation'], ['Når det er travelt', 'When it is busy'], ['Din egen stillhet', 'Your own stillness']][w - 1],
      s: [['Åpningsmeditasjon', 'Opening meditation', 10], ['Kort praksis', 'Short practice', 5], ['Kveldsrefleksjon', 'Evening reflection', 8]], live: { d: [`${3 + (w - 1) * 7}. november`, `${3 + (w - 1) * 7} November`], t: '20:00' } })) },
  { id: 'kroppen-3', level: 'course', t: ['Kroppen i bevegelse', 'The body in motion'], who: 'jonas', weeks: 3, price: 890, access: ['tilgang for alltid', 'lifetime access'], start: ['Start når du vil', 'Start whenever you like'], scene: 'aurora', practice: ['bevegelse', 'movement'],
    d: ['Tre uker med små, gjennomførbare grep som gir mer overskudd i kropp og hode.', 'Three weeks of small, doable moves that give more energy in body and mind.'],
    modules: [
      { w: 1, t: ['Løsne opp', 'Loosen up'], s: [['Morgenmobilitet', 'Morning mobility', 8], ['Nakke og skuldre', 'Neck and shoulders', 6], ['Hofter', 'Hips', 9]] },
      { w: 2, t: ['Lade', 'Recharge'], s: [['Energiflyt', 'Energy flow', 12], ['Pust og bevegelse', 'Breath and movement', 10]] },
      { w: 3, t: ['Bevege deg videre', 'Keep moving'], s: [['Din ukeplan', 'Your weekly plan', 6], ['Avslutning med Jonas', 'Closing with Jonas', 10]] },
    ] },
];
const FA_BUNDLE = ['pust-anker', 'naervaer-6', 'kroppen-3'];
const FA_INTROS = [
  { id: 'intro-pust', practice: ['pust', 'breath'], t: ['Pusten som anker', 'The breath as anchor'], who: 'ingrid', min: 4, scene: 'forest', next: 'pust-anker' },
  { id: 'intro-naervaer', practice: ['nærvær', 'presence'], t: ['Land i kroppen', 'Land in the body'], who: 'marit', min: 5, scene: 'fjord', next: 'ro-hverdag' },
  { id: 'intro-bevegelse', practice: ['bevegelse', 'movement'], t: ['Tre minutter i bevegelse', 'Three minutes in motion'], who: 'jonas', min: 3, scene: 'aurora', next: 'kroppen-3' },
];
const faFind = (id) => FA_PROGRAMS.find(c => c.id === id) || FA_SERIES.find(c => c.id === id) || null;
const faProgress = (acc, id) => (acc.st.progress && acc.st.progress[id]) || { week: 1, done: [] };
/* åpne en serie (NewCourseDetail) eller et program (produktside / kurshjem) */
function faOpen(target, acc, go) {
  if (!target) return;
  if (target.level === 'course') { go(acc.info(target).owned ? 'coursehome' : 'program', { id: target.id }); return; }
  const i = FU_INSTR(target.who);
  acc.request(target, () => go('course', { title: tr(target.t[0], target.t[1]), instr: i.name, role: i.role, scene: target.scene, n: target.n }));
}
const faShadow = (scene) => (window.FI_TILE_TINT && FI_TILE_TINT[scene]) || 'rgba(70,100,170,.62)';
const faFrame = (scene, r = 24) => ({ ...FFRAME, borderRadius: r, padding: 6, transform: 'translateY(-2px)', border: '1px solid var(--fi-rim)',
  boxShadow: `0 24px 38px -18px ${faShadow(scene)}, 0 10px 20px -12px rgba(16,28,60,.34), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` });
const faSub = { fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', marginTop: -6, marginBottom: 10 };

/* fremdrift som lys: en tynn aurora-linje som lyser så langt du har kommet */
function FaLight({ frac }) {
  return (
    <span style={{ position: 'relative', display: 'block', height: 4, borderRadius: 2, background: 'color-mix(in srgb, var(--ink-3) 16%, transparent)', overflow: 'visible' }}>
      <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.max(4, Math.round(frac * 100))}%`, borderRadius: 2, background: FA_AURORA, boxShadow: `0 0 10px ${FA_V}88`, transition: `width 1.6s ${FA_EASE}` }} />
      <span style={{ position: 'absolute', top: -3, left: `calc(${Math.max(4, Math.round(frac * 100))}% - 5px)`, width: 10, height: 10, borderRadius: '50%', background: `radial-gradient(circle, #fff, ${FA_V})`, boxShadow: `0 0 12px 3px ${FA_V}77`, transition: `left 1.6s ${FA_EASE}` }} />
    </span>
  );
}

/* ---------- PROGRAM-KORTET — tydelig annen form enn øktkortene: stående cover, varighet og pris ---------- */
function FaProgramCard({ c, acc, onClick }) {
  const info = acc.info(c); const i = FU_INSTR(c.who);
  const prog = faProgress(acc, c.id); const total = c.modules.reduce((a, m) => a + m.s.length, 0);
  return (
    <div onClick={onClick} className="vibe-press" role="button" tabIndex={0} style={{ cursor: 'pointer', display: 'flex', gap: 12, alignItems: 'stretch', ...faFrame(c.scene) }}>
      <div style={{ position: 'relative', width: 92, minHeight: 112, borderRadius: 18, overflow: 'hidden', flex: '0 0 auto', boxShadow: '0 8px 16px -8px rgba(8,14,30,.55)' }}>
        <Photo scene={c.scene} style={{ position: 'absolute', inset: 0 }} />
        <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 18, pointerEvents: 'none', background: 'linear-gradient(to top, rgba(8,12,24,.7), rgba(8,12,24,.08) 55%), linear-gradient(to bottom, rgba(255,255,255,.18), transparent 40%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
        <span style={{ position: 'absolute', left: 0, right: 0, bottom: 9, textAlign: 'center', fontFamily: 'var(--font-display)', fontSize: 13, color: '#fff', textShadow: '0 1px 8px rgba(0,0,0,.4)', whiteSpace: 'nowrap' }}>{c.weeks} {tr('uker', 'weeks')}</span>
      </div>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', padding: '7px 8px 7px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: FA_V, whiteSpace: 'nowrap' }}>{tr('Program', 'Programme')}</span>
          {info.owned && acc.st.bundled && FA_BUNDLE.includes(c.id) && <FaBadge style={{ padding: '2px 8px 2px 5px', fontSize: 9.5 }}>{tr('Inkludert', 'Included')}</FaBadge>}
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, lineHeight: 1.12, color: 'var(--ink)', marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(c.t[0], c.t[1])}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 3, whiteSpace: 'nowrap' }}>{tr('Med', 'With')} {i.name}</div>
        <div style={{ flex: 1 }} />
        {info.owned
          ? <div style={{ marginTop: 10 }}><FaLight frac={prog.done.length / total} /><div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}><span>{tr(`Uke ${prog.week} av ${c.weeks}`, `Week ${prog.week} of ${c.weeks}`)}</span><span style={{ fontWeight: 700, color: FA_V, display: 'inline-flex', alignItems: 'center', gap: 2 }}>{info.label}<Icon name="chevron-right" size={13} color={FA_V} /></span></div></div>
          : <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, marginTop: 10, whiteSpace: 'nowrap' }}>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-2)' }}>{c.weeks} {tr('uker', 'weeks')} · {faNOK(c.price)}</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 700, color: FA_V, display: 'inline-flex', alignItems: 'center', gap: 2 }}>{info.label}<Icon name="chevron-right" size={13} color={FA_V} /></span>
            </div>}
      </div>
    </div>
  );
}

/* ---------- SERIE-FLIS — inkludert i medlemskap, slør etter tilgang ---------- */
function FaSeriesTile({ s, acc, onClick }) {
  const info = acc.info(s); const i = FU_INSTR(s.who);
  return (
    <div onClick={onClick} className="vibe-press" role="button" tabIndex={0} style={{ cursor: 'pointer', ...faFrame(s.scene, 22), padding: 5 }}>
      <div style={{ position: 'relative', height: 118, borderRadius: 17, overflow: 'hidden', boxShadow: '0 8px 16px -8px rgba(8,14,30,.55)' }}>
        <Photo scene={s.scene} style={{ position: 'absolute', inset: 0 }} />
        <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 17, zIndex: 2, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.16), transparent 40%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.78) 0%, rgba(8,12,24,.2) 55%, rgba(8,12,24,.06) 100%)' }} />
        {info.badge && <span style={{ position: 'absolute', top: 8, left: 8, zIndex: 3 }}><FaBadge>{info.badge}</FaBadge></span>}
        <FaVeil info={info} radius={17} pos="tl" size={11.5} />
        <div style={{ position: 'absolute', left: 10, right: 10, bottom: 9, color: '#fff' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, lineHeight: 1.12, textShadow: '0 1px 10px rgba(0,0,0,.4)', textWrap: 'balance' }}>{tr(s.t[0], s.t[1])}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'rgba(255,255,255,.84)', marginTop: 3, whiteSpace: 'nowrap' }}>{s.n} {tr('økter', 'sessions')} · {i.name.split(' ')[0]}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- INTRODUKSJONER — korte, gratis døråpnere per praksis, med fagpersonens portrett ---------- */
function FaIntroCard({ it, onClick }) {
  const i = FU_INSTR(it.who);
  return (
    <div onClick={onClick} className="vibe-press" role="button" tabIndex={0} style={{ cursor: 'pointer', flex: '0 0 auto', width: 164, scrollSnapAlign: 'start', ...faFrame(it.scene, 22), padding: 5 }}>
      <div style={{ position: 'relative', height: 92, borderRadius: 17, overflow: 'hidden', boxShadow: '0 8px 16px -8px rgba(8,14,30,.55)' }}>
        <Photo scene={it.scene} style={{ position: 'absolute', inset: 0 }} />
        <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 17, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.16), transparent 40%), linear-gradient(to top, rgba(8,12,24,.4), transparent 50%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
        <span style={{ position: 'absolute', top: 8, left: 8, display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 9px 3px 7px', borderRadius: 'var(--r-pill)', background: 'rgba(10,14,26,.46)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.28)', fontFamily: 'var(--font-ui)', fontSize: 9.5, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', letterSpacing: '.04em' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#96E8D2', boxShadow: '0 0 6px #96E8D2' }} />{tr('Introduksjon', 'Introduction')} · {tr(it.practice[0], it.practice[1])}</span>
      </div>
      <div style={{ padding: '0 6px 6px', position: 'relative' }}>
        <span style={{ position: 'relative', display: 'block', width: 36, height: 36, marginTop: -18, borderRadius: '50%', overflow: 'hidden', border: '2.5px solid rgba(255,255,255,.95)', boxShadow: `0 10px 18px -8px ${faShadow(i.scene)}, 0 2px 5px rgba(16,28,60,.2)` }}>
          <Photo scene={i.scene} style={{ position: 'absolute', inset: 0 }} /></span>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 14.5, lineHeight: 1.15, color: 'var(--ink)', marginTop: 7, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(it.t[0], it.t[1])}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'var(--ink-3)', marginTop: 3, whiteSpace: 'nowrap' }}>{it.min} min · {tr('gratis', 'free')} · {i.name.split(' ')[0]}</div>
      </div>
    </div>
  );
}
const faIntroVideo = (it) => { const i = FU_INSTR(it.who); return { title: tr(it.t[0], it.t[1]), instr: i.name, role: i.role, scene: it.scene, dur: it.min + ' min', cat: tr('Introduksjon', 'Introduction'), intro: true, introId: it.id }; };
function FaIntroRail({ go }) {
  return (
    <div className="vibe-scroll" style={{ display: 'flex', gap: 12, overflowX: 'auto', scrollSnapType: 'x mandatory', margin: '-8px -22px -60px', padding: '8px 22px 64px', scrollPaddingLeft: 22 }}>
      {FA_INTROS.map(it => <FaIntroCard key={it.id} it={it} onClick={() => go('video', faIntroVideo(it))} />)}
    </div>
  );
}

/* ---------- KAMPANJER ---------- */
/* «Gratis denne uken» — de aktuelle øktene som rolige rader. Dato, aldri klokke. */
function FaFreeWeekRow({ acc, go }) {
  const items = []; const seen = new Set();
  FI_NEEDS.forEach(n => LN_NEEDS[n].sug.forEach(s => { const it = faItem(s); if (it.camp && !seen.has(s.t[0]) && items.length < 3) { seen.add(s.t[0]); items.push({ s, n }); } }));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map(({ s, n }) => { const info = acc.info(s); return (
        <FiRow key={s.t[0]} scene={s.scene || 'forest'} title={tr(s.t[0], s.t[1])} sub={`${tr('Med', 'With')} ${s.who} · ${s.min} min`} thumb={52}
          right={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, paddingRight: 4 }}><FaBadge>{info.badge || tr('Gratis til søndag', 'Free until Sunday')}</FaBadge><FiPlay size={30} c={LN_NEEDS[n].c} /></span>}
          onClick={() => acc.request(s, () => fiStart(go, s, n))} />); })}
    </div>
  );
}
function FaMiniCovers({ ids = FA_BUNDLE, size = 58 }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
      {ids.map(id => { const c = faFind(id); return (
        <div key={id} style={{ minWidth: 0 }}>
          <div style={{ position: 'relative', height: size, borderRadius: 14, overflow: 'hidden', boxShadow: '0 8px 14px -8px rgba(8,14,30,.5)' }}>
            <Photo scene={c.scene} style={{ position: 'absolute', inset: 0 }} />
            <span aria-hidden style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.55), transparent 60%)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.4)' }} />
            <span style={{ position: 'absolute', left: 7, bottom: 5, fontFamily: 'var(--font-ui)', fontSize: 9.5, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>{c.weeks} {tr('uker', 'weeks')}</span>
          </div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 600, color: 'var(--ink)', marginTop: 5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(c.t[0], c.t[1])}</div>
        </div>); })}
    </div>
  );
}
/* inne i planvelgeren når bundelen er aktiv */
function FaBundleInline() {
  return (
    <div style={{ marginTop: 14, padding: '10px 10px 10px', borderRadius: 18, background: 'color-mix(in srgb, var(--surface) 55%, transparent)', border: '1px solid rgba(255,255,255,.8)', boxShadow: 'inset 0 1px 0 #fff' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 9 }}><FaBadge>{tr('Denne helgen', 'This weekend')}</FaBadge><span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr('Tre kurs inkludert', 'Three courses included')}</span></div>
      <FaMiniCovers size={48} />
    </div>
  );
}
/* glass-kortet på hjemmen og i kurs-seksjonen */
function FaBundleCard({ acc }) {
  return (
    <div onClick={() => acc.request(FA_MEMBER, () => {})} className="vibe-press" role="button" tabIndex={0} style={{ cursor: 'pointer', padding: 1.5, borderRadius: 26, background: FA_AURORA, boxShadow: `0 30px 54px -28px ${FA_V}b0, 0 10px 20px -14px rgba(16,28,60,.3)` }}>
      <div style={{ borderRadius: 25, padding: '16px 16px 14px', background: 'color-mix(in srgb, var(--surface) 88%, transparent)', backdropFilter: 'blur(22px) saturate(1.4)', WebkitBackdropFilter: 'blur(22px) saturate(1.4)', position: 'relative', overflow: 'hidden' }}>
        <span aria-hidden style={{ position: 'absolute', inset: -40, background: 'radial-gradient(50% 40% at 15% 20%, rgba(150,232,210,.26), transparent 70%), radial-gradient(50% 40% at 85% 90%, rgba(230,183,224,.26), transparent 70%)', filter: 'blur(20px)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative' }}>
          <FaBadge>{tr('Denne helgen', 'This weekend')}</FaBadge>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: 1.15, color: 'var(--ink)', marginTop: 10, textWrap: 'balance' }}>{tr('Bli medlem denne helgen — tre kurs inkludert', 'Become a member this weekend — three courses included')}</div>
          <div style={{ marginTop: 12 }}><FaMiniCovers /></div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 14 }}>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>249 kr / {tr('mnd', 'mo')} · {tr('til søndag', 'until Sunday')}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '9px 16px', borderRadius: 'var(--r-pill)', background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, whiteSpace: 'nowrap', boxShadow: `0 14px 24px -12px ${FA_V}, inset 0 1px 0 rgba(255,255,255,.5)` }}>{tr('Bli medlem', 'Become a member')}<Icon name="arrow-right" size={13} color="var(--on-brand)" /></span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- «NESTE STEG» etter en introduksjon — én vei videre ---------- */
function FaNextStep({ introId, acc, go }) {
  const it = FA_INTROS.find(x => x.id === introId); const target = it && faFind(it.next);
  if (!target) return null;
  const info = acc.info(target); const i = FU_INSTR(target.who);
  const program = target.level === 'course';
  const label = program ? (info.owned ? tr('Fortsett', 'Continue') : tr('Kjøp kurs', 'Buy course')) : (info.open ? tr('Start', 'Start') : info.label);
  return (
    <div style={{ position: 'absolute', left: 16, right: 16, bottom: 22, zIndex: 8, animation: `fshRise 1s ${FA_EASE} 1.4s both` }}>
      <div onClick={() => faOpen(target, acc, go)} className="vibe-press" role="button" tabIndex={0} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, padding: 8, borderRadius: 24,
        background: 'rgba(255,255,255,.14)', backdropFilter: 'blur(22px) saturate(1.4)', WebkitBackdropFilter: 'blur(22px) saturate(1.4)', border: '1px solid rgba(255,255,255,.3)', boxShadow: `0 24px 48px -20px ${FA_V}aa, 0 10px 20px -12px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.35)` }}>
        <FiThumb scene={target.scene} size={58} radius={16} />
        <div style={{ flex: 1, minWidth: 0, color: '#fff' }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,.72)', whiteSpace: 'nowrap' }}>{tr('Neste steg', 'Next step')} · {program ? tr('program', 'programme') : tr('serie', 'series')}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 16.5, lineHeight: 1.12, marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(target.t[0], target.t[1])}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'rgba(255,255,255,.8)', marginTop: 3, whiteSpace: 'nowrap' }}>{program ? `${target.weeks} ${tr('uker', 'weeks')} · ${faNOK(target.price)}` : `${target.n} ${tr('økter', 'sessions')}`} · {i.name.split(' ')[0]}</div>
        </div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, padding: '9px 13px 9px 15px', borderRadius: 'var(--r-pill)', background: 'rgba(255,255,255,.92)', color: '#2B2A6A', fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 700, whiteSpace: 'nowrap', boxShadow: '0 10px 20px -10px rgba(0,0,0,.5), inset 0 1px 0 #fff' }}>{label}<Icon name="chevron-right" size={14} color="#2B2A6A" /></span>
      </div>
    </div>
  );
}

/* ---------- KURS-SEKSJONEN — Mine kurs · Introduksjoner · Serier · Programmer ---------- */
function FiCoursesScreen({ acc, nav, onBack }) {
  const go = nav || (() => {});
  const mine = FA_PROGRAMS.filter(c => (acc.st.owned || []).includes(c.id));
  let k = 0; const rise = () => ({ animationDelay: (.08 + (k++) * .06) + 's' });
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 22px 40px' }}>
        <div className="lh-rise"><FiTopBar title={tr('Kurs', 'Courses')} onBack={onBack} /></div>
        {mine.length > 0 && <div className="lh-rise" style={rise()}>
          <FiHead>{tr('Mine kurs', 'My courses')}</FiHead>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>{mine.map(c => <FaProgramCard key={c.id} c={c} acc={acc} onClick={() => go('coursehome', { id: c.id })} />)}</div>
        </div>}
        <div className="lh-rise" style={rise()}>
          <FiHead>{tr('Introduksjoner', 'Introductions')}</FiHead>
          <div style={faSub}>{tr('Korte, gratis økter — én per praksis', 'Short, free sessions — one per practice')}</div>
          <FaIntroRail go={go} />
        </div>
        <div className="lh-rise" style={rise()}>
          <FiHead>{tr('Serier', 'Series')}</FiHead>
          <div style={faSub}>{tr('Inkludert i medlemskapet', 'Included in membership')}</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>{FA_SERIES.map(s => <FaSeriesTile key={s.id} s={s} acc={acc} onClick={() => faOpen(s, acc, go)} />)}</div>
        </div>
        <div className="lh-rise" style={rise()}>
          <FiHead>{tr('Programmer', 'Programmes')}</FiHead>
          <div style={faSub}>{tr('Kurs du kjøper én gang', 'Courses you buy once')}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>{FA_PROGRAMS.filter(c => !mine.includes(c)).map(c => <FaProgramCard key={c.id} c={c} acc={acc} onClick={() => go('program', { id: c.id })} />)}</div>
        </div>
        {acc.camp === 'bundle' && !acc.hasMember && <div className="lh-rise" style={{ ...rise(), marginTop: 22 }}><FaBundleCard acc={acc} /></div>}
      </div>
    </div>
  );
}

/* ---------- PRODUKTSIDE FOR KURS ---------- */
function FiProgramPage({ id, acc, nav, onBack }) {
  const go = nav || (() => {});
  const c = faFind(id) || FA_PROGRAMS[0]; const i = FU_INSTR(c.who); const info = acc.info(c);
  const total = c.modules.reduce((a, m) => a + m.s.length, 0);
  const live = c.modules.filter(m => m.live).length;
  const cta = () => info.owned ? go('coursehome', { id: c.id }) : acc.request(c, () => go('coursehome', { id: c.id }));
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 120 }}>
        <div style={{ position: 'relative', height: 330 }}>
          <Photo scene={c.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--cream) 0%, rgba(8,12,24,.55) 38%, rgba(8,12,24,.2) 70%, rgba(8,12,24,.3) 100%)' }} />
          <div style={{ position: 'absolute', top: 54, left: 22, zIndex: 3 }}><BackBtn onClick={onBack} dark /></div>
          <div style={{ position: 'absolute', left: 22, right: 22, bottom: 18, color: '#fff' }}>
            <div className="lh-rise" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,.85)', whiteSpace: 'nowrap' }}>{tr('Program', 'Programme')} · {c.weeks} {tr('uker', 'weeks')}</span>
              {info.owned && acc.st.bundled && FA_BUNDLE.includes(c.id) && <FaBadge>{tr('Inkludert', 'Included')}</FaBadge>}
            </div>
            <div className="lh-rise" style={{ animationDelay: '.06s', fontFamily: 'var(--font-display)', fontSize: 32, lineHeight: 1.05, letterSpacing: '-.01em', marginTop: 8, textShadow: '0 2px 18px rgba(0,0,0,.4)', textWrap: 'balance' }}>{tr(c.t[0], c.t[1])}</div>
            <div className="lh-rise" onClick={() => go('instructor', { id: i.id })} style={{ animationDelay: '.12s', display: 'flex', alignItems: 'center', gap: 10, marginTop: 12, cursor: 'pointer' }}>
              <span style={{ position: 'relative', width: 38, height: 38, borderRadius: '50%', overflow: 'hidden', border: '2.5px solid rgba(255,255,255,.92)', boxShadow: '0 10px 18px -8px rgba(0,0,0,.5)', flex: '0 0 auto' }}><Photo scene={i.scene} style={{ position: 'absolute', inset: 0 }} /></span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, fontWeight: 600, whiteSpace: 'nowrap' }}>{i.name}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'rgba(255,255,255,.8)', whiteSpace: 'nowrap' }}>{typeof fRole === 'function' ? fRole(i.role) : i.role}</div>
              </div>
              <span style={{ flex: 1 }} />
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 11px 6px 8px', borderRadius: 'var(--r-pill)', background: 'rgba(255,255,255,.92)', color: '#14233F', fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, whiteSpace: 'nowrap', boxShadow: '0 8px 18px rgba(0,0,0,.25)' }}>
                <Icon name={c.start[0].startsWith('Starter') ? 'calendar' : 'play'} size={12} color="#8E6FD0" />{tr(c.start[0], c.start[1])}</span>
            </div>
          </div>
        </div>
        <div style={{ padding: '6px 22px 0' }}>
          <p className="lh-rise" style={{ animationDelay: '.16s', margin: 0, fontFamily: 'var(--font-ui)', fontSize: 14, lineHeight: 1.55, color: 'var(--ink-2)', textWrap: 'pretty' }}>{tr(c.d[0], c.d[1])}</p>
          <div className="lh-rise" style={{ animationDelay: '.22s' }}>
            <FiHead>{tr('Dette inneholder', 'What is included')}</FiHead>
            <div style={faSub}>{total} {tr('økter', 'sessions')}{live ? ` · ${live} ${tr('live-økter', 'live sessions')}` : ''} · {tr('opptak legges til', 'recordings added')}</div>
            <div style={fiPop({ borderRadius: 24, overflow: 'hidden', ...glass('auto'), background: 'var(--surface)', boxShadow: '0 14px 32px -20px rgba(20,28,48,.3), inset 0 1px 0 rgba(255,255,255,.5)' })}>
              {c.modules.map((m, k) => (
                <div key={m.w} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px 12px 12px', borderTop: k ? '1px solid var(--hairline-2)' : 'none', opacity: k ? .92 : 1 }}>
                  <span style={fshDome(38)}><span style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: FA_V }}>{m.w}</span></span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(`Uke ${m.w} · ${m.t[0]}`, `Week ${m.w} · ${m.t[1]}`)}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 6 }}>
                      {m.s.length} {tr('økter', 'sessions')}
                      {m.live && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>· <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#E05A7A', boxShadow: '0 0 6px #E05A7A' }} />{tr('live', 'live')} {tr(m.live.d[0], m.live.d[1])}</span>}
                      {k > 0 && !info.owned && <span>· {tr(`åpner uke ${m.w}`, `opens week ${m.w}`)}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lh-rise" style={{ animationDelay: '.28s', display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 20, fontFamily: 'var(--font-ui)', whiteSpace: 'nowrap' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--ink)', letterSpacing: '-.01em' }}>{faNOK(c.price)}</span>
            <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>· {tr(c.access[0], c.access[1])}</span>
          </div>
          <div className="lh-rise" style={{ animationDelay: '.32s', fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', marginTop: 6, textWrap: 'pretty' }}>{tr('Samme pris for medlemmer og ikke-medlemmer. Du beholder tilgangen selv om medlemskapet avsluttes.', 'Same price for members and non-members. You keep access even if membership ends.')}</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 24px', background: 'linear-gradient(to top, var(--cream) 64%, transparent)', zIndex: 20 }}>
        <button onClick={cta} className="vibe-press" style={fshPill}>{info.owned ? <React.Fragment>{tr('Fortsett', 'Continue')}<Icon name="arrow-right" size={16} color="var(--on-brand)" /></React.Fragment> : tr('Kjøp kurs', 'Buy course')}</button>
      </div>
    </div>
  );
}

/* ---------- KURSHJEM — stien av moduler: åpne lyser, kommende står med dato, fullførte gløder ---------- */
function FiCourseHome({ id, acc, nav, onBack }) {
  const go = nav || (() => {});
  const c = faFind(id) || FA_PROGRAMS[0]; const i = FU_INSTR(c.who);
  const prog = faProgress(acc, c.id);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pathRef = React.useRef(null), nodeRefs = React.useRef({});
  const [litH, setLitH] = React.useState(0), [baseH, setBaseH] = React.useState(0);
  React.useLayoutEffect(() => {
    const t = setTimeout(() => {
      const pr = pathRef.current && pathRef.current.getBoundingClientRect(); if (!pr) return;
      const a = nodeRefs.current[prog.week]; if (a) { const r = a.getBoundingClientRect(); setLitH(Math.max(0, r.top + r.height / 2 - pr.top - 10)); }
      const l = nodeRefs.current[c.modules.length]; if (l) { const r = l.getBoundingClientRect(); setBaseH(Math.max(0, r.top + r.height / 2 - pr.top - 10)); }
    }, 60); return () => clearTimeout(t);
  }, [c.id, prog.week]);
  const sessId = (m, k) => `${m.w}-${k + 1}`;
  const play = (m, s) => go('video', { title: tr(s[0], s[1]), instr: i.name, role: i.role, scene: c.scene, dur: s[2] + ' min', cat: tr(c.t[0], c.t[1]), series: tr(c.t[0], c.t[1]) });
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: `radial-gradient(90% 40% at 50% -6%, ${FA_V}22, transparent 70%), var(--cream)` }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 22px 40px' }}>
        <div className="lh-rise"><FiTopBar title={tr('Kurshjem', 'Course home')} onBack={onBack} /></div>
        <div className="lh-rise" style={{ animationDelay: '.06s', marginTop: 14, display: 'flex', alignItems: 'center', gap: 12, ...faFrame(c.scene), padding: 8 }}>
          <FiThumb scene={c.scene} size={64} radius={18} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: FA_V, whiteSpace: 'nowrap' }}>{tr('Program', 'Programme')} · {tr(`uke ${prog.week} av ${c.weeks}`, `week ${prog.week} of ${c.weeks}`)}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, lineHeight: 1.1, color: 'var(--ink)', marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(c.t[0], c.t[1])}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 3, whiteSpace: 'nowrap' }}>{tr('Med', 'With')} {i.name}</div>
          </div>
        </div>
        <div ref={pathRef} className="lh-rise" style={{ animationDelay: '.14s', marginTop: 28, position: 'relative', paddingLeft: 34 }}>
          <span aria-hidden style={{ position: 'absolute', left: 11, top: 10, height: baseH || 'calc(100% - 30px)', width: 2, borderRadius: 2, background: 'color-mix(in srgb, var(--ink-3) 18%, transparent)' }} />
          <span aria-hidden style={{ position: 'absolute', left: 11, top: 10, width: 2, borderRadius: 2, height: litH, background: `linear-gradient(180deg, #F6B17A, ${FA_V}, #F6B17A, ${FA_V})`, backgroundSize: '100% 200%', boxShadow: `0 0 14px ${FA_V}88`, transition: `height 2.2s ${FA_EASE}`, animation: reduce ? 'none' : 'lsFlow 9s linear infinite' }} />
          <span aria-hidden style={{ position: 'absolute', left: 12, top: 10 + litH, width: 12, height: 12, borderRadius: '50%', background: `radial-gradient(circle, #fff, ${FA_V})`, boxShadow: `0 0 16px 4px ${FA_V}88`, transition: `top 2.2s ${FA_EASE}`, animation: reduce ? 'none' : 'lsTip 4s ease-in-out infinite', transform: 'translate(-50%,-50%)', opacity: litH ? 1 : 0 }} />
          {c.modules.map((m) => {
            const st = m.w < prog.week ? 'done' : m.w === prog.week ? 'active' : 'soon';
            const opens = faPlus((m.w - prog.week) * 7 - 2);
            return (
              <div key={m.w} style={{ position: 'relative', marginBottom: st === 'soon' ? 10 : 26 }}>
                <span ref={(el) => { nodeRefs.current[m.w] = el; }} aria-hidden style={{ position: 'absolute', left: -30, top: 4, width: 16, height: 16, borderRadius: '50%',
                  background: st === 'soon' ? 'var(--surface)' : st === 'active' ? 'var(--grad-brand)' : 'radial-gradient(circle at 35% 30%, #fff, #F6B17A)', border: st === 'soon' ? '1px solid var(--hairline)' : 'none',
                  boxShadow: st === 'active' ? `0 0 0 5px ${FA_V}22, 0 0 22px ${FA_V}88` : st === 'done' ? '0 0 14px rgba(246,177,122,.55)' : 'none', animation: st === 'active' && !reduce ? 'lsBreathe 10s ease-in-out infinite' : 'none' }} />
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, opacity: st === 'soon' ? .6 : 1 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: st === 'active' ? 25 : 19, lineHeight: 1, color: 'var(--ink)' }}>{tr(m.t[0], m.t[1])}</span>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{tr(`uke ${m.w}`, `week ${m.w}`)}</span>
                </div>
                {st === 'soon' && <div style={{ margin: '5px 0 0', fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{tr('åpner', 'opens')} {faDate(opens)} · {m.s.length} {tr('økter', 'sessions')}{m.live ? ` · ${tr('live', 'live')} ${tr(m.live.d[0], m.live.d[1])}` : ''}</div>}
                {st !== 'soon' && <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
                  {m.s.map((s, k) => { const dn = prog.done.includes(sessId(m, k)); const small = st === 'done'; return (
                    <div key={k} onClick={() => play(m, s)} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 11, padding: small ? '9px 11px' : '11px 12px', cursor: 'pointer', borderRadius: 18, ...glass('auto'),
                      background: dn ? `linear-gradient(180deg, ${FA_V}12, transparent), color-mix(in srgb, var(--surface) 84%, transparent)` : 'color-mix(in srgb, var(--surface) 80%, transparent)',
                      boxShadow: dn ? `0 0 0 1.5px ${FA_V}55, 0 14px 30px -20px ${FA_V}99, inset 0 1px 0 rgba(255,255,255,.5)` : `0 14px 30px -22px ${FA_V}55, inset 0 1px 0 rgba(255,255,255,.4)` }}>
                      <span style={glDome(dn ? FA_V : '#F6B17A', small ? 32 : 40)}><Icon name={dn ? 'check' : 'play'} size={small ? 14 : 16} color={dn ? FA_V : '#B86A3F'} style={{ position: 'relative' }} /></span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontFamily: 'var(--font-ui)', fontSize: small ? 13.5 : 14.5, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.25, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(s[0], s[1])}</div>
                        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)', marginTop: 2, whiteSpace: 'nowrap' }}>{s[2]} min · {i.name.split(' ')[0]}</div>
                      </div>
                      <Icon name="chevron-right" size={15} color="var(--ink-3)" />
                    </div>); })}
                  {m.live && <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '11px 12px', borderRadius: 18, ...glass('auto'), background: 'color-mix(in srgb, var(--surface) 80%, transparent)', boxShadow: '0 14px 30px -22px rgba(224,90,122,.55), inset 0 1px 0 rgba(255,255,255,.4)' }}>
                    <span style={glDome('#E05A7A', 40)}><Icon name={st === 'done' ? 'video' : 'radio'} size={16} color="#C2506A" style={{ position: 'relative' }} /></span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{st === 'done' ? tr('Live-økten · opptak', 'Live session · recording') : tr('Live-økt med', 'Live session with') + ' ' + i.name.split(' ')[0]}</div>
                      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)', marginTop: 2, whiteSpace: 'nowrap' }}>{tr(m.live.d[0], m.live.d[1])} · {m.live.t}</div>
                    </div>
                    <button onClick={() => st === 'done' && play(m, [m.t[0] + ' · live', m.t[1] + ' · live', 45])} className="vibe-press" style={{ border: '1px solid rgba(255,255,255,.85)', cursor: 'pointer', padding: '7px 11px', borderRadius: 'var(--r-pill)', display: 'inline-flex', alignItems: 'center', gap: 5, background: 'color-mix(in srgb, var(--surface) 90%, transparent)', fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap', boxShadow: 'inset 0 1px 0 #fff, 0 8px 16px -12px rgba(16,28,60,.4)' }}>
                      <Icon name={st === 'done' ? 'play' : 'calendar-plus'} size={12} color={FA_V} />{st === 'done' ? tr('Se opptak', 'Watch recording') : tr('Legg i kalender', 'Add to calendar')}</button>
                  </div>}
                </div>}
              </div>);
          })}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FA_SERIES, FA_PROGRAMS, FA_BUNDLE, FA_INTROS, faFind, faProgress, faOpen, faFrame, FaLight, FaProgramCard, FaSeriesTile, FaIntroCard, FaIntroRail, faIntroVideo, FaFreeWeekRow, FaMiniCovers, FaBundleInline, FaBundleCard, FaNextStep, FiCoursesScreen, FiProgramPage, FiCourseHome });
