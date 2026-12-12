/* VIBE Launch — SESONGFOKUS: periodereisen. Hero med symbolet som levende fremgang,
   Veiviserens hilsen, «Denne uken», veilederens intro, stien (fasene som lys), årshjulet.
   Seremoni, gjeninntreden, mellomrom og refleksjon som egne tilstander. Kun Vibe Launch. */
const LS_WEEK = 4, LS_WEEKS = 8;
const LS_PHASES = [
  { id: 'se', t: ['Se', 'See'], weeks: [1, 3], d: ['Legg merke til uten å gripe etter. Blikket får hvile på det som er.', 'Notice without grasping. Let the gaze rest on what is.'], tease: ['Å la blikket lande', 'Letting the gaze land'],
    s: [
      { id: 'se1', t: ['Blikket lander', 'The gaze lands'], d: ['Kort meditasjon der øynene får lukke seg og hvile.', 'A short meditation where the eyes may close and rest.'], min: 5, who: 'Ingrid Solberg', ic: 'eye', scene: 'forest' },
      { id: 'se2', t: ['Å se uten å gripe', 'Seeing without grasping'], d: ['Guidet oppmerksomhet på det som viser seg, uten å holde fast.', 'Guided attention on what shows itself, without holding on.'], min: 10, who: 'Ingrid Solberg', ic: 'eye', scene: 'fjord' },
      { id: 'se3', t: ['Se, ikke se etter', 'See, don’t look for'], d: ['Kort skriveøvelse om det du la merke til i dag.', 'A short writing exercise about what you noticed today.'], min: 5, who: 'Ingrid Solberg', ic: 'pen-line', write: true },
    ] },
  { id: 'observere', t: ['Observere', 'Observe'], weeks: [4, 6], d: ['Bli værende litt lenger enn du pleier. La det som er sett få tid.', 'Stay a little longer than you usually do. Give what is seen some time.'], tease: ['Å bli værende', 'Staying with it'],
    s: [
      { id: 'ob1', t: ['Det indre øyet', 'The inner eye'], d: ['Meditasjon med oppmerksomheten samlet mellom øyenbrynene.', 'Meditation with attention gathered between the brows.'], min: 10, who: 'Ingrid Solberg', ic: 'eye', scene: 'aurora', why: ['Du liker korte økter om kvelden', 'You like short sessions in the evening'] },
      { id: 'ob2', t: ['963 Hz', '963 Hz'], d: ['Toner som holder oppmerksomheten i pannen mens du hviler.', 'Tones that hold attention at the brow while you rest.'], min: 20, who: 'Malin Vik', ic: 'audio-lines', dest: 'sound' },
      { id: 'ob3', t: ['Bli værende', 'Staying'], d: ['Rolig kroppsskanning som ender i stillhet bak øynene.', 'A calm body scan that ends in stillness behind the eyes.'], min: 10, who: 'Ingrid Solberg', ic: 'scan', scene: 'forest' },
    ] },
  { id: 'mote', t: ['Møte', 'Meet'], weeks: [7, 8], d: ['Slipp det inn uten å forklare det.', 'Let it in without explaining it.'], tease: ['Snart: å møte det du så', 'Soon: meeting what you saw'],
    s: [
      { id: 'mo1', t: ['Møte det du så', 'Meeting what you saw'], d: ['', ''], min: 10, who: 'Ingrid Solberg', ic: 'eye', scene: 'aurora' },
      { id: 'mo2', t: ['Kveldsøyet', 'The evening eye'], d: ['', ''], min: 15, who: 'Ingrid Solberg', ic: 'moon', scene: 'aurora' },
      { id: 'mo3', t: ['Slippe inn', 'Letting in'], d: ['', ''], min: 5, who: 'Ingrid Solberg', ic: 'pen-line', write: true },
    ] },
];
const LS_KEY = 'vibe-launch-season-v1-nk';
const lsLoad = () => { try { return JSON.parse(localStorage.getItem(LS_KEY) || 'null'); } catch (e) { return null; } };
const lsSave = (s) => { try { localStorage.setItem(LS_KEY, JSON.stringify(s)); } catch (e) {} };
const lsPhaseOf = (w) => LS_PHASES.findIndex(p => w >= p.weeks[0] && w <= p.weeks[1]);
const lsLevel = (n) => n <= 0 ? 0 : n <= 2 ? 1 : n <= 4 ? 2 : n <= 6 ? 3 : 4;
const lsAll = LS_PHASES.flatMap(p => p.s);

function LhSeasonScreen({ nav, onBack, onCourse, lean }) {
  const go = nav || (() => {});
  const reduce = LS_REDUCE();
  const night = typeof glNight === 'function' && glNight();
  const accent = night ? '#C9B8F5' : LS_V;
  const pi = lsPhaseOf(LS_WEEK), phase = LS_PHASES[pi];
  const init = React.useRef(null);
  if (!init.current) {
    const st = lsLoad(), now = Date.now();
    const first = !st, away = st && now - (st.lastVisit || now) > 7 * 864e5, changed = st && st.lastPhase !== undefined && st.lastPhase !== pi;
    init.current = { greet: first ? 'first' : away ? 'away' : changed ? 'changed' : 'mid', moment: !!changed, store: st || { done: [], lastVisit: now, lastPhase: pi } };
    lsSave({ ...init.current.store, lastVisit: now, lastPhase: pi });
  }
  const [done, setDone] = React.useState(init.current.store.done || []);
  const [periodDone, setPeriodDone] = React.useState(!!init.current.store.periodDone);
  const [view, setView] = React.useState(init.current.store.periodDone ? 'between' : 'main'); // main · write · ceremony · between
  const [writing, setWriting] = React.useState(null);
  const [why, setWhy] = React.useState(false);
  const [pulse, setPulse] = React.useState(null);
  const [moment, setMoment] = React.useState(init.current.moment);
  const [recog, setRecog] = React.useState(true);
  const [sheet, setSheet] = React.useState(null);
  const [shift, setShift] = React.useState(0);
  const [sound, setSound] = React.useState(false);
  const rootRef = React.useRef(null), symRef = React.useRef(null), cardRefs = React.useRef({}), scrollRef = React.useRef(null), pathRef = React.useRef(null), nodeRefs = React.useRef({});
  const [litH, setLitH] = React.useState(0);
  const [baseH, setBaseH] = React.useState(0);
  /* stien lyser så langt du har kommet: til aktiv fase, og videre gjennom fullførte økter i den */
  React.useLayoutEffect(() => {
    const measure = () => {
      const p = pathRef.current; if (!p) return;
      const pr = p.getBoundingClientRect();
      const ph = LS_PHASES[pi];
      const lastDone = [...ph.s].reverse().find(s => done.includes(s.id));
      const el = (lastDone && cardRefs.current[lastDone.id]) || nodeRefs.current[ph.id];
      if (!el) return;
      const r = el.getBoundingClientRect();
      setLitH(Math.max(0, r.top + r.height / 2 - pr.top - 10));
      const last = nodeRefs.current[LS_PHASES[LS_PHASES.length - 1].id];
      if (last) { const lr = last.getBoundingClientRect(); setBaseH(Math.max(0, lr.top + lr.height / 2 - pr.top - 10)); }
    };
    measure(); const t = setTimeout(measure, 400); return () => clearTimeout(t);
  }, [done, view, pi]);
  const level = lsLevel(done.length);
  const persist = (patch) => { const st = lsLoad() || {}; lsSave({ ...st, ...patch }); };
  const complete = (id) => {
    if (done.includes(id)) return;
    const root = rootRef.current, from = cardRefs.current[id], to = symRef.current;
    if (root && from && to) { const rb = root.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
      setPulse({ from: { x: a.left + 40 - rb.left, y: a.top + a.height / 2 - rb.top }, to: { x: b.left + b.width / 2 - rb.left, y: b.top + b.height / 2 - rb.top } }); }
    const t = reduce ? 0 : 1400;
    setTimeout(() => { setDone(d => { const n = d.includes(id) ? d : [...d, id]; persist({ done: n }); return n; }); }, t);
  };
  React.useEffect(() => {  // tilbake fra en økt → lyset stiger
    let pend = null; try { pend = sessionStorage.getItem('ls-pending-nk'); sessionStorage.removeItem('ls-pending-nk'); } catch (e) {}
    if (pend) setTimeout(() => complete(pend), 700);
    const t1 = setTimeout(() => setRecog(false), 4000), t2 = setTimeout(() => setMoment(false), 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  React.useEffect(() => {  // seremonien — første gang terskelen er nådd
    const st = lsLoad() || {};
    if (done.length >= 7 && !st.seenCeremony && view === 'main') { const t = setTimeout(() => setView('ceremony'), 1800); return () => clearTimeout(t); }
  }, [done.length]);
  const start = (s) => {
    if (s.write) { setWriting(s); setView('write'); return; }
    try { sessionStorage.setItem('ls-pending-nk', s.id); } catch (e) {}
    if (s.dest) go(s.dest, {});
    else go('video', { title: tr(s.t[0], s.t[1]), scene: s.scene || 'aurora', cat: tr('Det indre øyet', 'The inner eye'), dur: s.min + ' min', instr: s.who, role: tr('meditasjonsveileder', 'meditation guide') });
  };
  const pick = phase.s.find(s => !done.includes(s.id)) || phase.s[0];
  const greetTxt = {
    first: tr(`Du kommer inn i uke ${LS_WEEK}. Alt før er åpent for deg.`, `You arrive in week ${LS_WEEK}. Everything before is open to you.`),
    mid: tr(`Uke ${LS_WEEK} av ${LS_WEEKS}. Du er inne i ${phase.t[0]} nå.`, `Week ${LS_WEEK} of ${LS_WEEKS}. You are in ${phase.t[1]} now.`),
    changed: tr(`${phase.t[0]} begynte denne uken.`, `${phase.t[1]} began this week.`),
    away: tr('Godt å se deg. Skal vi fortsette der du var?', 'Good to see you. Shall we continue where you were?'),
  }[init.current.greet];
  const onScroll = () => { const el = scrollRef.current; if (el) setShift(el.scrollTop); };
  const H = ({ children, style }) => <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--ink)', lineHeight: '28px', ...style }}>{children}</div>;
  const glassCard = (extra) => ({ borderRadius: 22, ...glass('auto'), background: 'color-mix(in srgb, var(--surface) 80%, transparent)', boxShadow: `0 18px 40px -24px ${LS_V}66, 0 3px 9px rgba(43,42,106,.06), inset 0 1px 0 rgba(255,255,255,.4)`, ...extra });

  const wheel = (mt) => (
        <div style={{ marginTop: mt, padding: '20px 16px 18px', ...glassCard({ borderRadius: 28 }), background: night ? 'rgba(20,18,40,.55)' : 'linear-gradient(180deg, #2A2444, #3D2F55)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ alignSelf: 'stretch', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <H style={{ color: '#fff' }}>{tr('Året', 'The year')}</H>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.6)' }}>{tr('drei med fingeren', 'turn with your finger')}</span>
          </div>
          <LsWheel size={236} eyeLevel={level} onPick={(p) => p.state === 'active' ? scrollRef.current && scrollRef.current.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }) : setSheet(p)} style={{ marginTop: 16 }} />
        </div>
  );
  if (view === 'ceremony') return <div ref={rootRef} style={{ position: 'absolute', inset: 0 }}><LsCeremony onClose={() => { persist({ seenCeremony: true, periodDone: true }); setPeriodDone(true); setView('between'); }} /></div>;
  if (view === 'between') return (
    <div ref={rootRef} style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <LsScene dim height={480} />
      <div style={{ position: 'absolute', top: 54, left: 22, zIndex: 3 }}><BackBtn onClick={onBack} /></div>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '150px 22px 30px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ animation: reduce ? 'none' : `lsFade 1.6s ${LS_EASE} both` }}><VvOrb size={64} state="still" warm={.4} /></div>
        <p style={{ margin: '22px 0 0', fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', animation: reduce ? 'none' : `lsLand 1.2s ${LS_EASE} .4s both` }}>{tr('Vi er mellom to perioder.', 'We are between two periods.')}</p>
        <p style={{ margin: '6px 0 0', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)', animation: reduce ? 'none' : `lsLand 1.2s ${LS_EASE} .6s both` }}>{tr('Neste: Vinterlyset, om to uker', 'Next: The winter light, in two weeks')}</p>
        <div style={{ marginTop: 30, animation: reduce ? 'none' : `lsLand 1.4s ${LS_EASE} .8s both` }}><LsWheel size={230} eyeLevel={4} onPick={(p) => setSheet(p)} /></div>
        <button onClick={() => go('library')} className="vibe-press" style={{ marginTop: 28, padding: '12px 22px', borderRadius: 'var(--r-pill)', cursor: 'pointer', ...glassCard(), fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Icon name="library" size={15} color={accent} />{tr('Hvil i biblioteket', 'Rest in the library')}</button>
        <button onClick={() => setView('main')} style={{ marginTop: 14, border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>{tr('Se Det indre øyet igjen', 'See The inner eye again')}</button>
      </div>
      {sheet && <LsPeriodSheet p={sheet} onClose={() => setSheet(null)} />}
    </div>);

  return (
    <div ref={rootRef} style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <LsScene shift={shift} height={460} />
      {view === 'write' && writing && <LsWriter session={writing} onClose={() => setView('main')} onDone={() => { setView('main'); setTimeout(() => complete(writing.id), 350); }} />}
      {pulse && <LsLightPulse from={pulse.from} to={pulse.to} onDone={() => setPulse(null)} />}
      <div ref={scrollRef} onScroll={onScroll} className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 22px 36px' }}>
        <div style={{ position: 'relative', height: 40, paddingTop: 54 }}><div style={{ position: 'absolute', left: 0, top: 54 }}><BackBtn onClick={onBack} /></div></div>

        {/* HERO — symbolet som levende fremgang */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginTop: 6, animation: reduce ? 'none' : `lsLand 1.2s ${LS_EASE} both` }}>
          <div ref={symRef} style={{ width: 140, height: 140, borderRadius: '50%', display: 'grid', placeItems: 'center', position: 'relative' }}>
            <span aria-hidden style={{ position: 'absolute', inset: -26, borderRadius: '50%', background: `radial-gradient(circle, ${LS_V}${['22', '33', '44', '55', '66'][level]}, transparent 68%)`, filter: 'blur(14px)', transition: 'background 1.4s ease', pointerEvents: 'none' }} />
            <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', padding: 1.5, background: 'conic-gradient(from 0deg, #96E8D2, #B6D4F4, #C0B0F5, #E6B7E0, #F6B17A, #96E8D2)', WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', maskComposite: 'exclude', opacity: .55 + level * .1, animation: reduce ? 'none' : 'lsOrbit 26s linear infinite', transition: 'opacity 1.4s ease' }} />
            <span aria-hidden style={{ position: 'absolute', inset: 6, borderRadius: '50%', background: 'radial-gradient(circle at 50% 30%, rgba(255,255,255,.28), rgba(255,255,255,.08) 60%, rgba(60,40,90,.18))', border: '1px solid rgba(255,255,255,.55)', backdropFilter: 'blur(20px) saturate(1.4)', WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
              boxShadow: `0 30px 60px -24px ${LS_V}aa, 0 0 ${26 + level * 12}px ${LS_V}${['22', '33', '44', '55', '66'][level]}, inset 0 1px 0 rgba(255,255,255,.8), inset 0 -10px 24px rgba(94,76,168,.18)`, transition: 'box-shadow 1.4s ease' }} />
            <LsEye level={level} size={112} style={{ position: 'relative' }} />
          </div>
          <div style={{ marginTop: 14, fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', color: '#fff', letterSpacing: '-.01em', textShadow: '0 1px 2px rgba(30,18,50,.5), 0 6px 28px rgba(30,18,50,.55)' }}>{tr('Det indre øyet', 'The inner eye')}</div>
          <div style={{ marginTop: 6, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'rgba(255,255,255,.92)', letterSpacing: '.02em', textShadow: '0 1px 2px rgba(30,18,50,.5), 0 4px 16px rgba(30,18,50,.5)' }}>{tr('pinealkjertelen', 'the pineal gland')}</div>
          {!lean && <div style={{ marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 9, padding: '6px 13px 6px 9px', borderRadius: 'var(--r-pill)', background: 'rgba(24,16,44,.42)', border: '1px solid rgba(255,255,255,.34)', backdropFilter: 'blur(14px) saturate(1.3)', WebkitBackdropFilter: 'blur(14px) saturate(1.3)', boxShadow: '0 10px 26px -14px rgba(20,10,40,.6), inset 0 1px 0 rgba(255,255,255,.25)',
            fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff', letterSpacing: '.02em', whiteSpace: 'nowrap' }}>
            <span style={{ width: 18, height: 18, flex: '0 0 auto', borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--grad-brand)', boxShadow: `0 0 10px ${LS_V}` }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} /></span>
            <span style={{ whiteSpace: 'nowrap' }}>{tr(`Uke ${LS_WEEK} av ${LS_WEEKS}`, `Week ${LS_WEEK} of ${LS_WEEKS}`)}</span><span style={{ width: 3, height: 3, flex: '0 0 auto', borderRadius: '50%', background: 'rgba(255,255,255,.7)' }} /><span style={{ whiteSpace: 'nowrap' }}>{tr(phase.t[0], phase.t[1])}</span></div>}
        </div>

        {/* VEIVISERENS HILSEN — én linje, ingen knapp */}
        {!lean && <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 26, padding: '0 2px', animation: reduce ? 'none' : `lsLand 1.1s ${LS_EASE} .5s both` }}>
          <VvOrb size={40} state={recog ? 'recognize' : 'rest'} warm={.35} />
          <div style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{greetTxt}</div>
        </div>}

        {/* DENNE UKEN — ett kort, ett trykk */}
        {!lean && <div style={{ marginTop: 14, animation: reduce ? 'none' : `lsLand 1.1s ${LS_EASE} .9s both` }}>
          <div onClick={() => start(pick)} className="vibe-press" style={{ ...glassCard(), padding: '14px 14px 14px 14px', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
            <span aria-hidden style={{ position: 'absolute', inset: 0, background: `radial-gradient(120% 90% at 0% 100%, ${LS_V}1c, transparent 60%)`, pointerEvents: 'none' }} />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 13 }}>
              <span style={glDome(LS_V, 48)}><Icon name={pick.ic} size={21} color={accent} style={{ position: 'relative' }} /></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: accent, whiteSpace: 'nowrap' }}>{tr('Denne uken', 'This week')}</span>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, fontWeight: 500, color: 'var(--ink)', lineHeight: '24px', marginTop: 4 }}>{tr(pick.t[0], pick.t[1])}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4, flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{tr('Med', 'With')} {pick.who} · {pick.min} min</span>
                  {pick.why && <button onClick={(e) => { e.stopPropagation(); setWhy(w => !w); }} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 8px', borderRadius: 'var(--r-pill)', border: '1px solid var(--hairline)', cursor: 'pointer', whiteSpace: 'nowrap',
                    background: 'color-mix(in srgb, var(--surface) 60%, transparent)', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-3)' }}>
                    <Icon name="sparkles" size={10} color={accent} />{tr('valgt for deg', 'chosen for you')}</button>}
                </div>
              </div>
              <span style={{ width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', background: 'var(--grad-brand)', boxShadow: `0 12px 26px -12px ${LS_V}cc` }}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="#fff" style={{ marginLeft: 2 }}><path d="M8 5v14l11-7z" /></svg></span>
            </div>
            {why && pick.why && <div key="why" style={{ position: 'relative', marginTop: 10, marginLeft: 61, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', animation: reduce ? 'none' : `lsLand .6s ${LS_EASE} both` }}>{tr(pick.why[0], pick.why[1])}</div>}
          </div>
        </div>}

        {/* VEILEDERENS INTRO — Innblikk-kort */}
        <div style={{ marginTop: 22, animation: reduce ? 'none' : `lsLand 1.2s ${LS_EASE} 1.1s both` }}>
          <div style={{ position: 'relative', borderRadius: 26, padding: 7, background: 'color-mix(in srgb, var(--surface) 66%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)',
            boxShadow: `0 28px 56px -26px ${LS_V}66, 0 6px 18px rgba(20,28,48,.1), inset 0 1px 0 rgba(255,255,255,.6)` }}>
            <div onClick={() => go('clip', { clip: { id: 'ls-intro', t: 'Velkommen til Det indre øyet', te: 'Welcome to The inner eye', dur: '1:00', scene: 'aurora', m: 'ro', k: 'ro' } })} style={{ position: 'relative', height: 262, borderRadius: 20, overflow: 'hidden', cursor: 'pointer' }}>
              <Photo scene="aurora" kenburns={!reduce} style={{ position: 'absolute', inset: 0 }} />
              {!reduce && <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '36%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.28), transparent)', pointerEvents: 'none' }} />}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.88) 4%, rgba(8,12,24,.34) 48%, rgba(8,12,24,.1) 70%, rgba(8,12,24,.26))' }} />
              <span className="vibe-press" style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%,-50%)', width: 58, height: 58, borderRadius: '50%', display: 'grid', placeItems: 'center',
                background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,.45)', boxShadow: '0 10px 30px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.4)' }}>
                {!reduce && <span aria-hidden style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: '1px solid rgba(255,255,255,.5)', animation: 'lsHalo 5.5s ease-in-out infinite' }} />}
                <svg viewBox="0 0 24 24" width="22" height="22" fill="#fff" style={{ marginLeft: 3, filter: 'drop-shadow(0 1px 6px rgba(0,0,0,.35))' }}><path d="M8 5v14l11-7z" /></svg></span>
              <div style={{ position: 'absolute', top: 12, left: 12, right: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 12px 4px 4px', borderRadius: 'var(--r-pill)', background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.26)', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff', whiteSpace: 'nowrap' }}>
                  <span style={{ width: 22, height: 22, borderRadius: '50%', overflow: 'hidden', position: 'relative', flex: '0 0 auto', boxShadow: `0 0 0 1.5px ${LS_V}` }}>
                    <Photo scene="forest" radius={11} style={{ position: 'absolute', inset: 0 }} />
                    <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontSize: 13, lineHeight: '20px', color: '#fff', textShadow: '0 1px 6px rgba(0,0,0,.5)' }}>I</span></span>
                  {tr('Veilederens intro', 'Your guide’s intro')}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 11px', borderRadius: 'var(--r-pill)', background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.26)', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff', whiteSpace: 'nowrap' }}>
                  <Icon name="clock" size={11} color="rgba(255,255,255,.85)" />1:00</span>
              </div>
              <div style={{ position: 'absolute', left: 16, right: 16, bottom: 14, color: '#fff' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', letterSpacing: '-.01em', textShadow: '0 1px 12px rgba(0,0,0,.35)' }}>{tr('Åtte uker med blikket innover', 'Eight weeks with the gaze turned inward')}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.86)', marginTop: 5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Ingrid Solberg · {tr('meditasjonsveileder', 'meditation guide')}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 12 }}>
                  <span className="vibe-press" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(255,255,255,.92)', color: '#14233F', borderRadius: 'var(--r-pill)', padding: '9px 16px', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', boxShadow: '0 6px 18px rgba(0,0,0,.28)', whiteSpace: 'nowrap' }}>
                    {tr('Se introen', 'Watch the intro')} <Icon name="arrow-right" size={14} color="#14233F" /></span>
                  <span style={{ flex: 1 }} />
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.72)', whiteSpace: 'nowrap' }}>{sound ? tr('lyd på', 'sound on') : tr('trykk for lyd', 'tap for sound')}</span>
                  <button onClick={(e) => { e.stopPropagation(); setSound(s => !s); }} aria-label={tr('lyd av/på', 'sound on/off')} className="vibe-press" style={{ width: 38, height: 38, flex: '0 0 auto', borderRadius: '50%', border: '1px solid rgba(255,255,255,.3)', cursor: 'pointer', background: sound ? LS_V : 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', display: 'grid', placeItems: 'center', transition: 'background .4s' }}>
                    <Icon name={sound ? 'volume-2' : 'volume-x'} size={16} color="#fff" /></button>
                </div>
              </div>
              {!reduce && <span aria-hidden style={{ position: 'absolute', left: 0, bottom: 0, height: 2.5, width: 0, background: LS_V, opacity: .7, animation: 'nhProg 60s linear both' }} />}
            </div>
          </div>
        </div>

        {/* STIEN — fasene som lys */}
        {!lean && <div ref={pathRef} style={{ marginTop: 30, position: 'relative', paddingLeft: 34 }}>
          <span aria-hidden style={{ position: 'absolute', left: 11, top: 10, height: baseH || 'calc(100% - 30px)', width: 2, borderRadius: 2, background: 'color-mix(in srgb, var(--ink-3) 18%, transparent)' }} />
          <span aria-hidden style={{ position: 'absolute', left: 11, top: 10, width: 2, borderRadius: 2, height: litH,
            background: `linear-gradient(180deg, ${LS_AUT[1]}, ${LS_V}, ${LS_AUT[1]}, ${LS_V})`, backgroundSize: '100% 200%', boxShadow: `0 0 14px ${LS_V}88`,
            transition: `height 2.2s ${LS_EASE}`, animation: reduce ? 'none' : `lsFlow 9s linear infinite${moment ? `, lsFade 2.2s ${LS_EASE} both` : ''}` }} />
          {/* lysets spiss — der du er nå */}
          <span aria-hidden style={{ position: 'absolute', left: 12, top: 10 + litH, width: 12, height: 12, borderRadius: '50%', background: `radial-gradient(circle, #fff, ${LS_V})`, boxShadow: `0 0 16px 4px ${LS_V}88`,
            transition: `top 2.2s ${LS_EASE}`, animation: reduce ? 'none' : 'lsTip 4s ease-in-out infinite', transform: 'translate(-50%,-50%)', opacity: litH ? 1 : 0 }} />
          {LS_PHASES.map((p, i) => {
            const st = i < pi ? 'done' : i === pi ? 'active' : 'soon';
            return (
              <div key={p.id} style={{ position: 'relative', marginBottom: st === 'soon' ? 6 : 28 }}>
                <span ref={(el) => { nodeRefs.current[p.id] = el; }} aria-hidden style={{ position: 'absolute', left: -34 + 4, top: 4, width: 16, height: 16, borderRadius: '50%',
                  background: st === 'soon' ? 'var(--surface)' : st === 'active' ? 'var(--grad-brand)' : `radial-gradient(circle at 35% 30%, #fff, ${LS_AUT[1]})`,
                  border: st === 'soon' ? '1px solid var(--hairline)' : 'none',
                  boxShadow: st === 'active' ? `0 0 0 5px ${LS_V}22, 0 0 22px ${LS_V}88` : st === 'done' ? `0 0 14px ${LS_AUT[1]}88` : 'none',
                  animation: st === 'active' && !reduce ? 'lsBreathe 10s ease-in-out infinite' : 'none' }} />
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, opacity: st === 'soon' ? .55 : 1 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'normal', fontSize: st === 'active' ? 30 : 20, lineHeight: '38px', color: 'var(--ink)', animation: moment && st === 'active' && !reduce ? `lsLand 1.4s ${LS_EASE} 1s both` : 'none' }}>{tr(p.t[0], p.t[1])}</span>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>{tr(`uke ${p.weeks[0]}–${p.weeks[1]}`, `weeks ${p.weeks[0]}–${p.weeks[1]}`)}</span>
                </div>
                {st === 'active' && <p style={{ margin: '8px 0 0', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)' }}>{tr(p.d[0], p.d[1])}</p>}
                {st === 'soon' && <p style={{ margin: '5px 0 0', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>{tr(p.tease[0], p.tease[1])}</p>}
                {st !== 'soon' && <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
                  {p.s.map((s) => {
                    const dn = done.includes(s.id), isPick = st === 'active' && s.id === pick.id, small = st === 'done';
                    return (
                      <div key={s.id} ref={(el) => { cardRefs.current[s.id] = el; }} onClick={() => start(s)} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 11, padding: small ? '9px 11px' : '12px 12px', cursor: 'pointer',
                        ...glassCard({ borderRadius: 18 }), background: dn ? `linear-gradient(180deg, ${LS_V}12, transparent), color-mix(in srgb, var(--surface) 84%, transparent)` : 'color-mix(in srgb, var(--surface) 80%, transparent)',
                        boxShadow: dn ? `0 0 0 1.5px ${LS_V}55, 0 14px 30px -20px ${LS_V}99, inset 0 1px 0 rgba(255,255,255,.5)` : `0 14px 30px -22px ${LS_V}55, inset 0 1px 0 rgba(255,255,255,.4)`,
                        transition: `box-shadow 1.2s ${LS_EASE}, background 1.2s ${LS_EASE}` }}>
                        <span style={glDome(dn ? LS_V : LS_AUT[1], small ? 34 : 42)}><Icon name={dn ? 'check' : s.ic} size={small ? 15 : 18} color={dn ? accent : (night ? '#F6B17A' : '#B86A3F')} style={{ position: 'relative' }} /></span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                            <span style={{ fontFamily: 'var(--font-ui)', fontSize: small ? 16 : 16, fontWeight: 500, color: 'var(--ink)', lineHeight: '24px' }}>{tr(s.t[0], s.t[1])}</span>
                            {isPick && <span style={{ width: 6, height: 6, borderRadius: '50%', background: LS_V, boxShadow: `0 0 8px ${LS_V}` }} />}
                          </div>
                          {!small && s.d[0] && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 3 }}>{tr(s.d[0], s.d[1])}</div>}
                          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: small ? 1 : 4 }}>{s.min} min · {s.who.split(' ')[0]}{s.write ? ' · ' + tr('kun på din enhet', 'only on your device') : ''}</div>
                        </div>
                        <Icon name="chevron-right" size={15} color="var(--ink-3)" />
                      </div>);
                  })}
                </div>}
              </div>);
          })}
        </div>}

        {/* ÅRSHJULET */}
        {wheel(26)}

        <div onClick={() => (onCourse ? onCourse() : go('healthcourse'))} className="vibe-press" style={{ marginTop: 16, padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, ...glassCard() }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)' }}>{tr('Fordyp deg i perioden', 'Go deeper into the period')}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 3 }}>{tr('Lynkurset om vaner og indre oppmerksomhet', 'The short course on habits and inner attention')}</div>
          </div>
          <Icon name="arrow-right" size={17} color={accent} />
        </div>
      </div>
      {sheet && <LsPeriodSheet p={sheet} onClose={() => setSheet(null)} />}
    </div>
  );
}

/* ---- periodeark fra hjulet: fullført → øktene åpne; kommende → tittel og silhuett ---- */
function LsPeriodSheet({ p, onClose }) {
  const reduce = LS_REDUCE();
  const done = p.state === 'done';
  const [gone, setGone] = React.useState(false);
  const close = () => { setGone(true); setTimeout(onClose, reduce ? 50 : 600); };
  const sessions = [['Å komme inn', 'Coming in', 5], ['Kjernen', 'The core', 10], ['Å hvile i det', 'Resting in it', 10]];
  return (
    <div onClick={close} style={{ position: 'absolute', inset: 0, zIndex: 50, background: 'rgba(20,16,40,.35)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)', display: 'flex', alignItems: 'flex-end', padding: 14,
      animation: `${gone ? 'lsDissolve' : 'lsFade'} .6s ${LS_EASE} both` }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', padding: '18px 18px 20px', borderRadius: 26, ...glass('auto'), background: 'color-mix(in srgb, var(--surface) 90%, transparent)', boxShadow: `0 30px 60px -30px ${p.c}aa, inset 0 1px 0 rgba(255,255,255,.6)`, animation: reduce ? 'none' : `lsLand .8s ${LS_EASE} both` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
          <span style={{ width: 54, height: 54, borderRadius: '50%', display: 'grid', placeItems: 'center', background: done ? `radial-gradient(circle at 35% 30%, #fff, ${p.c})` : `color-mix(in srgb, ${p.c} 18%, var(--surface))`, border: done ? 'none' : `1px dashed color-mix(in srgb, ${p.c} 55%, transparent)`, boxShadow: done ? `0 12px 28px -10px ${p.c}cc` : 'none' }}>
            <LsSketch kind={p.sym} size={24} color={done ? '#2A2340' : p.c} op={done ? .9 : .7} /></span>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: p.c }}>{done ? tr('Fullført periode', 'Completed period') : tr('Kommende periode', 'Upcoming period')}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--ink)', lineHeight: '28px', marginTop: 3 }}>{tr(p.t[0], p.t[1])}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 3 }}>{tr(p.sub[0], p.sub[1])}</div>
          </div>
        </div>
        {done ? (
          <div style={{ display: 'grid', gap: 8, marginTop: 16 }}>
            {sessions.map(([n, e, m]) => <div key={n} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 16, cursor: 'pointer', background: 'color-mix(in srgb, var(--surface) 70%, transparent)', border: '1px solid var(--hairline)', boxShadow: `0 0 0 1px ${p.c}33` }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.c, boxShadow: `0 0 8px ${p.c}` }} />
              <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)' }}>{tr(n, e)}</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>{m} min</span>
            </div>)}
          </div>
        ) : (
          <p style={{ margin: '14px 0 0', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)' }}>{tr('Symbolet står som silhuett til perioden begynner. Ingenting å gjøre nå.', 'The symbol stands as a silhouette until the period begins. Nothing to do now.')}</p>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { LhSeasonScreen, LsPeriodSheet, LS_PHASES });
