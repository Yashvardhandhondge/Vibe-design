/* VIBE Final — onboarding «Finn din VIBE», bygget på nytt.
   Ankomst (merket samles i 3D, ett pust) → Veiviseren stiller tre korte spørsmål →
   din VIBE avdekkes som tre kort i dybden (AI-oppsummering) → lagre eller se deg rundt.
   Verdi før konto: brukeren ser hva som venter før vi ber om noe. */
const FO_FEEL = [
  { id: 'urolig', ic: 'waves', t: ['Urolig', 'Restless'], s: ['Tankene går fort', 'Racing thoughts'], need: 'ro', r: ['Da tar vi det rolig. Kroppen får lande først.', 'Then we take it slow. Let the body land first.'] },
  { id: 'sliten', ic: 'battery-low', t: ['Sliten', 'Tired'], s: ['Lite å gå på', 'Running low'], need: 'energi', r: ['Forstått. Vi finner noe som gir litt lys tilbake.', 'Understood. We will find something that brings some light back.'] },
  { id: 'spredt', ic: 'sparkles', t: ['Spredt', 'Scattered'], s: ['Vanskelig å samle seg', 'Hard to focus'], need: 'fokus', r: ['Da samler vi tankene, ett pust av gangen.', 'Then we gather your thoughts, one breath at a time.'] },
  { id: 'rolig', ic: 'leaf', t: ['Ganske rolig', 'Fairly calm'], s: ['Klar for mer', 'Ready for more'], need: 'ro', r: ['Fint. Da bygger vi videre på roen du har.', 'Good. Then we build on the calm you already have.'] },
];
const FO_GOAL = [
  { id: 'søvn', ic: 'moon', c: '#8E6FD0', t: ['Bedre søvn', 'Better sleep'], s: ['Sovne lettere', 'Fall asleep easier'], need: 'ro', r: ['Søvn er et godt sted å begynne. Jeg husker det.', 'Sleep is a good place to start. I will remember.'] },
  { id: 'fokus', ic: 'target', c: '#4F6BD0', t: ['Mer fokus', 'More focus'], s: ['Klarere tanker', 'Clearer thinking'], need: 'fokus', r: ['Klarere tanker, da. Det kan vi øve på.', 'Clearer thinking, then. We can practise that.'] },
  { id: 'ro', ic: 'waves', c: '#4FA3B5', t: ['Indre ro', 'Inner calm'], s: ['Senke skuldrene', 'Drop the shoulders'], need: 'ro', r: ['Ro kommer i små doser. Vi starter lett.', 'Calm comes in small doses. We start light.'] },
  { id: 'energi', ic: 'sun', c: '#E3A857', t: ['Mer energi', 'More energy'], s: ['Mer overskudd', 'More to give'], need: 'energi', r: ['Energi som varer, ikke som brenner ut.', 'Energy that lasts, not energy that burns out.'] },
];
const FO_TIME = [
  { id: 'kort', ic: 'timer', t: ['1–5 min', '1–5 min'], s: ['Mikropauser', 'Micro-breaks'], max: 5, arc: .22 },
  { id: 'mid', ic: 'clock', t: ['5–10 min', '5–10 min'], s: ['Én rolig økt', 'One calm session'], max: 10, arc: .5 },
  { id: 'lang', ic: 'hourglass', t: ['15+ min', '15+ min'], s: ['Dypere praksis', 'Deeper practice'], max: 99, arc: .88 },
];
const FO_SOUND = { ro: ['Fjellbekk', 'Mountain stream', 'fjord'], fokus: ['Fuglekvitter', 'Birdsong', 'forest'], energi: ['Morgenenergi', 'Morning energy', 'aurora'], søvn: ['Nordisk skogregn', 'Nordic forest rain', 'forest'] };
const FO_COURSE = { ro: ['Ro i en travel hverdag', 'Calm in a busy everyday', 'fjord'], fokus: ['Fokus som varer', 'Focus that lasts', 'forest'], energi: ['Energi i hverdagen', 'Everyday energy', 'aurora'], søvn: ['Bedre søvn på 14 dager', 'Better sleep in 14 days', 'aurora'] };

function FiOnboarding({ mode = 'day', weather, onDone }) {
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const en = tr('no', 'en') === 'en';
  const [stage, setStage] = React.useState('arrive'); // arrive · breath · ask · compose · reveal · save · bloom
  const [dawn, setDawn] = React.useState(false);
  const [breath, setBreath] = React.useState(0); // 0 hvile · 1 inn · 2 ut
  const [q, setQ] = React.useState(0);
  const [picked, setPicked] = React.useState(null);
  const [reflect, setReflect] = React.useState('');
  const [ans, setAns] = React.useState({});
  const [pulse, setPulse] = React.useState(0);
  const [summary, setSummary] = React.useState('');
  const timers = React.useRef([]);
  const later = (fn, ms) => { const t = setTimeout(fn, reduce ? Math.min(ms, 250) : ms); timers.current.push(t); };
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

  /* ankomst: daggry → merket samles → ett pust → Veiviseren */
  React.useEffect(() => {
    later(() => setDawn(true), 60);
    later(() => setStage('breath'), 3900);
    later(() => setBreath(1), 4700);
    later(() => setBreath(2), 7700);
    later(() => { setBreath(0); setStage('ask'); }, 11900);
  }, []);
  const skipIntro = () => { timers.current.forEach(clearTimeout); timers.current = []; setDawn(true); setBreath(0); setStage('ask'); };

  const goal = ans.goal ? FO_GOAL.find(g => g.id === ans.goal) : null;
  const feel = ans.feel ? FO_FEEL.find(f => f.id === ans.feel) : null;
  const need = goal ? goal.need : feel ? feel.need : 'ro';
  const N = LN_NEEDS[need] || LN_NEEDS.ro;
  const tint = goal ? goal.c : feel ? (LN_NEEDS[feel.need] || N).c : '#8E6FD0';

  const QS = [
    { key: 'feel', t: ['Hvordan kjennes det akkurat nå?', 'How does it feel right now?'], opts: FO_FEEL.map(f => ({ ...f, c: (LN_NEEDS[f.need] || N).c })) },
    { key: 'goal', t: ['Hva ønsker du mer av?', 'What would you like more of?'], opts: FO_GOAL },
    { key: 'time', t: ['Hvor mye tid har du vanligvis?', 'How much time do you usually have?'], opts: FO_TIME.map(x => ({ ...x, c: tint })) },
  ];

  const pick = (opt) => {
    if (picked) return;
    try { navigator.vibrate && navigator.vibrate(8); } catch (e) {}
    const key = QS[q].key; const next = { ...ans, [key]: opt.id };
    setPicked(opt.id); setAns(next); setPulse(p => p + 1);
    if (q < 2) {
      later(() => setReflect(tr(opt.r[0], opt.r[1])), 520);
      later(() => { setReflect(''); setPicked(null); setQ(q + 1); }, 2500);
    } else later(() => { setPicked(null); compose(next); }, 650);
  };

  /* Veiviseren setter sammen starten — kort AI-linje, rolig reserve hvis den ikke svarer */
  const compose = (a) => {
    setStage('compose');
    const g = FO_GOAL.find(x => x.id === a.goal), f = FO_FEEL.find(x => x.id === a.feel), tm = FO_TIME.find(x => x.id === a.time);
    const fallback = en
      ? `A ${tm.id === 'kort' ? 'short' : tm.id === 'mid' ? 'gentle' : 'deeper'} start for ${g.t[1].toLowerCase()}. Begin whenever you are ready.`
      : `En ${tm.id === 'kort' ? 'kort' : tm.id === 'mid' ? 'rolig' : 'dypere'} start for ${g.t[0].toLowerCase()}. Begynn når du er klar.`;
    let done = false;
    const finish = (txt) => { if (done) return; done = true; setSummary(txt); setStage('reveal'); };
    later(() => finish(fallback), 3600);
    const minWait = new Promise(r => setTimeout(r, reduce ? 200 : 1900));
    if (window.claude && window.claude.complete) {
      const prompt = (en
        ? `You are "the Guide" in VIBE, a calm Nordic wellbeing app. Write ONE warm, calm sentence (max 16 words, no emoji, no quotes) welcoming a new user and describing the start you prepared. They feel: ${f.t[1]}. They want: ${g.t[1]}. Time: ${tm.t[1]}.`
        : `Du er «Veiviseren» i VIBE, en rolig nordisk velværeapp. Skriv ÉN varm, rolig setning på norsk (maks 16 ord, ingen emoji, ingen anførselstegn) som ønsker en ny bruker velkommen og beskriver starten du har satt sammen. De føler seg: ${f.t[0]}. De ønsker: ${g.t[0]}. Tid: ${tm.t[0]}.`);
      Promise.all([window.claude.complete(prompt), minWait]).then(([txt]) => {
        const clean = String(txt || '').replace(/["«»]/g, '').trim().split('\n')[0];
        finish(clean && clean.length < 160 ? clean : fallback);
      }).catch(() => minWait.then(() => finish(fallback)));
    } else minWait.then(() => finish(fallback));
  };

  const finishAll = (saved) => {
    setStage('bloom');
    if (window.NH_SESSION) NH_SESSION.mode = need;
    later(() => onDone && onDone({ goals: goal ? [goal.t[0]] : [], need, feel: ans.feel, time: ans.time, saved: !!saved }), 1300);
  };

  /* kortene i din VIBE */
  const tm = FO_TIME.find(x => x.id === ans.time) || FO_TIME[1];
  const sess = (N.sug.find(s => s.min <= tm.max && (tm.id !== 'lang' || s.min >= 10)) || N.sug[0]);
  const sk = ans.goal === 'søvn' ? 'søvn' : need;
  /* tre ulike fotografier — økten beholder sitt, lyd og kurs får de to andre */
  const sScene = ({ fjord: 'fjord', forest: 'forest', aurora: 'aurora' })[sess.scene] || 'forest';
  const rest = ['fjord', 'forest', 'aurora'].filter(x => x !== sScene);
  const cards = [
    { eb: ['Lyd', 'Sound'], t: [FO_SOUND[sk][0], FO_SOUND[sk][1], rest[0]], meta: [tr('lydlandskap', 'soundscape')], ic: 'audio-lines' },
    { eb: ['Din første økt', 'Your first session'], t: [sess.t[0], sess.t[1], sScene], meta: [tr('Med', 'With') + ' ' + sess.who + ' · ' + sess.min + ' min'], ic: 'play', main: true },
    { eb: ['Kurs', 'Course'], t: [FO_COURSE[sk][0], FO_COURSE[sk][1], rest[1]], meta: [tr('serie', 'series')], ic: 'graduation-cap' },
  ];

  const orbPos = { arrive: [0, 1], breath: [0, 1], ask: [-214, .56], compose: [-120, .78], reveal: [-218, .44], save: [-196, .62], bloom: [-196, 1.5] }[stage];
  const breathScale = breath === 1 ? 1.17 : 1;
  const breathT = breath === 1 ? `transform 3s ${FO_BREATH}` : `transform 4s ${FO_BREATH}`;
  const night = mode === 'night';
  const ink = night ? '#fff' : '#1B2652', ink2 = night ? 'rgba(255,255,255,.86)' : 'rgba(27,38,82,.74)';
  const tShadow = night ? '0 1px 2px rgba(10,20,50,.55), 0 2px 22px rgba(10,20,50,.5)' : '0 1px 16px rgba(255,255,255,.5)';
  const slotId = (window.nhSlot ? nhSlot('Auto', 'Auto') : { id: 'middag' }).id;
  const glass = night ? { background: 'rgba(255,255,255,.18)', border: '1px solid rgba(255,255,255,.42)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.5)' }
    : { background: 'rgba(255,255,255,.58)', border: '1px solid rgba(255,255,255,.9)', boxShadow: '0 10px 22px -14px rgba(27,38,82,.45), inset 0 1px 0 #fff' };

  return (
    <div className="fo-anim" style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#0B1230' }}>
      {window.FiSky ? <FiSky mode={mode} weather={weather} slotId={slotId} fadeTop={420} /> : window.LhSky && <LhSky mode={mode} weather={weather} fadeTop={9999} />}
      {/* daggry: natten løfter seg */}
      <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 80% at 50% 40%, #1C2A5E 0%, #0B1230 70%)', opacity: dawn ? 0 : 1, transition: `opacity 3.6s ${FO_BREATH}`, pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, background: night ? 'linear-gradient(180deg, rgba(4,8,24,.22) 0%, rgba(4,8,24,.08) 50%, rgba(4,8,24,.32) 100%)' : 'linear-gradient(180deg, rgba(255,255,255,0) 45%, rgba(255,255,255,.22) 100%)', pointerEvents: 'none' }} />
      <FoAurora tint={tint} top={stage === 'arrive' || stage === 'breath' ? '40%' : '16%'} />
      <FoMotes />

      {/* hopp over introen */}
      {(stage === 'arrive' || stage === 'breath') && <button onClick={skipIntro} style={{ position: 'absolute', top: 54, right: 20, zIndex: 6, border: 'none', cursor: 'pointer', padding: '7px 14px', borderRadius: 99, ...glass,
        fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: ink, animation: `foFade 1s ease 2.4s both`, whiteSpace: 'nowrap' }}>{tr('Hopp over', 'Skip')}</button>}

      {/* orben — én tilstedeværelse gjennom hele flyten */}
      <div style={{ position: 'absolute', left: '50%', top: '38%', width: 150, height: 150, marginLeft: -75, marginTop: -75, zIndex: 3,
        transform: `translateY(${orbPos[0]}px) scale(${orbPos[1]})`, opacity: stage === 'bloom' ? 0 : 1,
        willChange: 'transform', transition: stage === 'bloom' ? `transform 1.3s ${FO_BREATH}, opacity 1s ease .1s` : `transform 1.4s ${FO_EASE}` }}>
        <div style={{ transform: `scale(${breathScale})`, transition: breathT }}>
          {breath > 0 && <span aria-hidden key={breath} style={{ position: 'absolute', left: '50%', top: '50%', width: 150, height: 150, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,.7)', animation: `foRing ${breath === 1 ? 3 : 4}s ${FO_BREATH} both`, pointerEvents: 'none' }} />}
          {stage === 'compose' && [0, 1, 2].map(k => <span aria-hidden key={k} style={{ position: 'absolute', left: '50%', top: '50%', width: 150, height: 150, borderRadius: '50%', border: `1.5px solid ${tint}`, animation: `foRing 1.8s ${FO_EASE} ${k * .6}s infinite`, pointerEvents: 'none' }} />)}
          <FoMark3D size={150} tint={tint} pulseKey={pulse} />
        </div>
      </div>

      {/* ankomst + pust */}
      {(stage === 'arrive' || stage === 'breath') && <div style={{ position: 'absolute', left: 28, right: 28, top: '58%', zIndex: 4, textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-mark)', letterSpacing: '.5em', paddingLeft: '.5em', textTransform: 'none', fontSize: 16, color: ink, textShadow: tShadow, animation: `foRise 1.4s ${FO_EASE} 2.6s both` }}>VIBE</div>
        <div style={{ height: 70, marginTop: 22, position: 'relative' }}>
          {breath === 0 && stage === 'arrive' && <FoLine color={ink} shadow={tShadow} text={tr('Velkommen. Pust med meg.', 'Welcome. Breathe with me.')} delay={3.1} size={21} />}
          {breath === 0 && stage === 'breath' && <FoLine color={ink} shadow={tShadow} text={tr('Velkommen. Pust med meg.', 'Welcome. Breathe with me.')} size={21} />}
          {breath === 1 && <FoLine color={ink} shadow={tShadow} key="inn" text={tr('Pust inn …', 'Breathe in …')} size={26} italic />}
          {breath === 2 && <FoLine color={ink} shadow={tShadow} key="ut" text={tr('… og slipp.', '… and let go.')} size={26} italic />}
        </div>
      </div>}

      {/* Veiviseren spør — spørsmålet under orben, valgene nede i tommelsonen */}
      {stage === 'ask' && <div key={'q' + q} style={{ position: 'absolute', inset: 0, zIndex: 4 }}>
        <span aria-hidden style={{ position: 'absolute', left: '50%', top: 158, width: 2, height: 34, marginLeft: -1, overflow: 'hidden', borderRadius: 2, background: 'rgba(255,255,255,.18)' }}>
          <span className="fo-anim" style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, transparent, #fff, ${tint}, transparent)`, animation: 'foThread 2.4s ease-in-out infinite' }} /></span>
        <div style={{ position: 'absolute', left: 22, right: 22, top: 204, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, animation: 'foFade .8s ease both' }}>
            {[0, 1, 2].map(k => <span key={k} style={{ position: 'relative', width: 34, height: 4, borderRadius: 99, overflow: 'hidden', background: night ? 'rgba(255,255,255,.28)' : 'rgba(27,38,82,.12)' }}>
              <span style={{ position: 'absolute', inset: 0, borderRadius: 99, background: night ? '#fff' : tint, boxShadow: `0 0 10px ${tint}`, transform: `scaleX(${k < q ? 1 : k === q ? .5 : 0})`, transformOrigin: 'left', transition: `transform 1s ${FO_EASE}` }} /></span>)}
          </div>
          {q === 0 && <div style={{ marginTop: 16, display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 12px', borderRadius: 99, ...glass, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: ink, animation: 'foFade 1s ease .1s both', whiteSpace: 'nowrap' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#96E8D2', boxShadow: '0 0 8px #96E8D2' }} />{tr('Veiviseren · tre små spørsmål', 'Your Guide · three small questions')}</div>}
          <div style={{ marginTop: 16, minHeight: 66 }}>
            {!reflect ? <FoLine color={ink} shadow={tShadow} text={tr(QS[q].t[0], QS[q].t[1])} size={26} delay={.15} /> : <FoLine color={ink} shadow={tShadow} key={reflect} text={reflect} size={21} italic />}
          </div>
        </div>
        <div style={{ position: 'absolute', left: 20, right: 20, bottom: 46, display: 'grid', gridTemplateColumns: q === 2 ? '1fr 1fr 1fr' : '1fr 1fr', gap: 12, perspective: 900, opacity: reflect ? 0 : 1, transform: reflect ? 'translateY(10px)' : 'none', transition: `opacity .5s ease, transform .6s ${FO_EASE}` }}>
          {QS[q].opts.map((o, i) => <FoChip key={o.id} variant={q === 2 ? 'tile' : 'card'} arc={o.arc} icon={o.ic} label={tr(o.t[0], o.t[1])} sub={o.s ? tr(o.s[0], o.s[1]) : null} c={o.c} i={i} on={picked === o.id} out={!!picked} onClick={() => pick(o)} />)}
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 18, textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: ink2, animation: 'foFade 1s ease 1.2s both' }}>{tr('Du kan endre dette når som helst', 'You can change this anytime')}</div>
      </div>}

      {stage === 'compose' && <div style={{ position: 'absolute', left: 28, right: 28, top: '56%', zIndex: 4 }}>
        <FoLine color={ink} shadow={tShadow} text={tr('Et øyeblikk. Jeg setter sammen din VIBE …', 'One moment. I am putting together your VIBE …')} size={21} italic />
      </div>}

      {/* din VIBE */}
      {stage === 'reveal' && <div style={{ position: 'absolute', inset: 0, zIndex: 4 }}>
        <div style={{ position: 'absolute', left: 26, right: 26, top: 132, textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: ink2, animation: `foFade 1s ease both` }}>{tr('Din VIBE', 'Your VIBE')}</div>
          <FoLine color={ink} shadow={tShadow} text={summary} size={19} delay={.2} style={{ marginTop: 8 }} />
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 262, height: 236, perspective: 1000 }}>
          {cards.map((cd, k) => {
            const side = k - 1;
            const pos = side === 0 ? 'translate3d(0,0,40px)' : `translate3d(${side * 104}px,14px,-70px) rotateY(${-side * 24}deg)`;
            return (
              <div key={k} style={{ position: 'absolute', left: '50%', top: 0, width: 158, height: 214, marginLeft: -79, zIndex: side === 0 ? 3 : 1, transform: pos, transformStyle: 'preserve-3d',
                animation: `foCardIn 1.2s ${FO_EASE} ${.5 + (side === 0 ? 0 : .18)}s both`, borderRadius: 24, padding: 5, background: 'rgba(255,255,255,.78)',
                boxShadow: `0 30px 46px -18px ${side === 0 ? tint + 'dd' : 'rgba(16,28,60,.45)'}, 0 10px 20px -10px rgba(16,28,60,.35), inset 0 1.5px 0 #fff` }}>
                <div style={{ position: 'relative', height: '100%', borderRadius: 19, overflow: 'hidden' }}>
                  {window.Photo && <Photo scene={cd.t[2]} style={{ position: 'absolute', inset: 0 }} />}
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.86), rgba(8,12,24,.12) 58%)' }} />
                  {side === 0 && <span aria-hidden style={{ position: 'absolute', top: '-10%', bottom: '-10%', left: 0, width: '55%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.28), transparent)', willChange: 'transform', animation: 'foSweep 5s cubic-bezier(.42,0,.18,1) 2s infinite', pointerEvents: 'none' }} />}
                  <span style={{ position: 'absolute', top: 10, left: 10, width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'radial-gradient(120% 120% at 32% 24%, #fff, #F3F0F9 52%, #E2DCF0)', boxShadow: `0 6px 12px -4px ${tint}` }}>
                    <Icon name={cd.ic} size={14} color={tint} /></span>
                  <div style={{ position: 'absolute', left: 12, right: 10, bottom: 12, color: '#fff' }}>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', opacity: .86 }}>{tr(cd.eb[0], cd.eb[1])}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: '24px', marginTop: 4, textWrap: 'balance' }}>{tr(cd.t[0], cd.t[1])}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', opacity: .82, marginTop: 4, whiteSpace: 'nowrap' }}>{cd.meta[0]}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ position: 'absolute', left: 22, right: 22, bottom: 36, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: ink2, animation: `foFade 1s ease 1.5s both` }}>{tr('Og mer venter inne', 'And more waits inside')}</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            {[['radio', tr('Live med fagpersoner', 'Live with experts')], ['sun', tr('Månedens tema', 'Theme of the month')], ['audio-lines', tr('Lydlandskap', 'Soundscapes')]].map(([ic, l], k) => (
              <span key={l} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 11px', borderRadius: 99, ...glass, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: ink, whiteSpace: 'nowrap', animation: `foRise .9s ${FO_EASE} ${1.7 + k * .12}s both` }}>
                <Icon name={ic} size={12} color={ink} />{l}</span>))}
          </div>
          <button onClick={() => setStage('save')} style={{ width: '100%', marginTop: 8, border: 'none', cursor: 'pointer', padding: 16, borderRadius: 99, background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500,
            boxShadow: `0 20px 34px -14px ${tint}, inset 0 1px 0 rgba(255,255,255,.55)`, animation: `foRise 1s ${FO_EASE} 2.1s both` }}>{tr('Lagre min VIBE', 'Save my VIBE')}</button>
          <button onClick={() => finishAll(false)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: ink, animation: `foFade 1s ease 2.4s both` }}>{tr('Se meg rundt først', 'Look around first')}</button>
        </div>
      </div>}

      {/* lagre — frostet ark nederst, Vipps først (norske brukere), verdien de har fått står synlig */}
      {stage === 'save' && <React.Fragment>
        <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 3, background: night ? 'linear-gradient(180deg, rgba(14,26,62,.34) 0%, rgba(14,26,62,.12) 40%, rgba(14,26,62,0) 60%)' : 'linear-gradient(180deg, rgba(255,255,255,.28) 0%, rgba(255,255,255,0) 50%)', animation: 'foFade 1s ease both', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', left: 26, right: 26, top: 214, zIndex: 4, textAlign: 'center' }}>
          <FoLine color={ink} shadow={tShadow} text={tr('Skal jeg huske dette til neste gang?', 'Shall I remember this for next time?')} size={25} />
          <div style={{ marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: ink2, textShadow: tShadow, animation: 'foFade 1s ease .5s both' }}>{tr('Da ligger din VIBE klar hver gang du åpner appen.', 'Then your VIBE is ready every time you open the app.')}</div>
        </div>
        <div style={{ position: 'absolute', left: 12, right: 12, bottom: 12, zIndex: 4, padding: '16px 16px 18px', borderRadius: 32,
          background: `radial-gradient(120% 60% at 0% 0%, ${tint}22, transparent 60%), radial-gradient(90% 60% at 100% 0%, rgba(230,183,224,.22), transparent 60%), linear-gradient(180deg, rgba(255,255,255,.9), rgba(244,246,252,.86))`,
          backdropFilter: 'blur(26px) saturate(1.5)', WebkitBackdropFilter: 'blur(26px) saturate(1.5)', border: '1px solid rgba(255,255,255,.85)',
          boxShadow: `0 30px 60px -24px rgba(10,20,50,.55), 0 -10px 40px -20px ${tint}88, inset 0 1.5px 0 #fff`, animation: `foRise 1s ${FO_EASE} .2s both` }}>
          {/* det du tar med deg: tre kort i vifte + hake */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 12px 10px 10px', borderRadius: 22,
            background: `radial-gradient(120% 140% at 100% 100%, ${tint}26, transparent 65%), #fff`, boxShadow: `0 18px 30px -18px ${tint}, 0 4px 10px -6px rgba(10,20,50,.2), inset 0 1px 0 #fff`, animation: `foRise .9s ${FO_EASE} .4s both` }}>
            <div style={{ position: 'relative', width: 74, height: 50, flex: '0 0 auto' }}>
              {[FO_COURSE[sk][2], FO_SOUND[sk][2], sess.scene || 'forest'].map((sc, k) => (
                <span key={k} style={{ position: 'absolute', left: k * 12, top: k === 2 ? 0 : 4, width: 44, height: k === 2 ? 50 : 42, borderRadius: 12, overflow: 'hidden', border: '2px solid #fff',
                  transform: `rotate(${(k - 1) * 6}deg)`, boxShadow: '0 6px 12px -6px rgba(10,20,50,.45)', zIndex: k }}>{window.Photo && <Photo scene={sc} style={{ position: 'absolute', inset: 0 }} />}</span>))}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: tint }}>{tr('Din VIBE er klar', 'Your VIBE is ready')}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: '24px', color: '#14233F', marginTop: 2, whiteSpace: 'normal', overflow: 'hidden', textOverflow: 'clip' }}>{tr(sess.t[0], sess.t[1])}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: '#4A5873', marginTop: 1, whiteSpace: 'nowrap' }}>{tr('+ lyd og kurs valgt for deg', '+ sound and course picked for you')}</div>
            </div>
            <span style={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', background: `radial-gradient(120% 120% at 32% 24%, #fff, ${tint}33 60%, ${tint}66)`, boxShadow: `0 6px 12px -4px ${tint}, inset 0 1px 0 #fff` }}><Icon name="check" size={15} color={tint} /></span>
          </div>
          {/* Vipps først, så Apple + Google side om side, e-post som rolig glass */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
            <button onClick={() => finishAll(true)} style={{ position: 'relative', overflow: 'hidden', border: 'none', cursor: 'pointer', height: 54, borderRadius: 99, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              background: 'linear-gradient(180deg, #FF7440, #FF5B24 55%, #F04E18)', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, whiteSpace: 'nowrap',
              boxShadow: '0 18px 30px -14px rgba(255,91,36,.75), inset 0 1.5px 0 rgba(255,255,255,.45), inset 0 -2px 6px rgba(160,40,0,.25)', animation: `foRise .9s ${FO_EASE} .5s both` }}>
              <span aria-hidden style={{ position: 'absolute', left: 24, right: 24, top: 0, height: '45%', borderRadius: '0 0 50% 50%', background: 'linear-gradient(180deg, rgba(255,255,255,.35), transparent)' }} />
              <span style={{ position: 'relative', fontWeight: 500, fontSize: 16, letterSpacing: '-.02em', lineHeight: '24px' }}>vipps</span><span style={{ position: 'relative' }}>{tr('Fortsett med Vipps', 'Continue with Vipps')}</span></button>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <button onClick={() => finishAll(true)} style={{ border: 'none', cursor: 'pointer', height: 52, borderRadius: 99, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                background: 'linear-gradient(180deg, #2A3350, #0F1428)', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, whiteSpace: 'nowrap',
                boxShadow: '0 16px 26px -14px rgba(10,20,50,.7), inset 0 1px 0 rgba(255,255,255,.18)', animation: `foRise .9s ${FO_EASE} .58s both` }}>
                <svg width="15" height="18" viewBox="0 0 814 1000" fill="#fff" aria-hidden="true"><path d="M788 341c-6 4-107 61-107 187 0 146 128 198 132 199-1 3-20 71-68 140-42 61-86 122-153 122s-84-39-161-39c-75 0-102 40-163 40s-104-57-153-127C58 781 12 656 12 537c0-191 124-292 246-292 65 0 119 43 160 43 39 0 100-45 174-45 28 0 129 3 196 98zM559 157c31-37 53-88 53-139 0-7-1-14-2-20-50 2-110 34-146 76-28 32-55 83-55 135 0 8 1 16 2 18 3 1 9 2 14 2 45 0 101-30 134-72z"/></svg>Apple</button>
              <button onClick={() => finishAll(true)} style={{ border: '1px solid rgba(255,255,255,.95)', cursor: 'pointer', height: 52, borderRadius: 99, color: '#14233F', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                background: 'linear-gradient(180deg, #fff, #F4F5FA)', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, whiteSpace: 'nowrap',
                boxShadow: '0 16px 26px -16px rgba(10,20,50,.45), inset 0 1.5px 0 #fff, inset 0 0 0 1px rgba(20,35,63,.06)', animation: `foRise .9s ${FO_EASE} .64s both` }}>
                <span style={{ fontWeight: 500, fontSize: 16, lineHeight: '24px', background: 'conic-gradient(from -45deg, #EA4335 0 25%, #FBBC05 0 45%, #34A853 0 70%, #4285F4 0)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>G</span>Google</button>
            </div>
            <button onClick={() => finishAll(true)} style={{ border: 'none', cursor: 'pointer', height: 50, borderRadius: 99, color: '#14233F', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              background: 'rgba(20,35,63,.05)', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, whiteSpace: 'nowrap', boxShadow: 'inset 0 0 0 1px rgba(20,35,63,.08)', animation: `foRise .9s ${FO_EASE} .7s both` }}>
              <span style={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', background: 'radial-gradient(120% 120% at 32% 24%, #fff, #F3F0F9 52%, #E2DCF0)', boxShadow: '0 5px 10px -4px rgba(60,50,120,.45), inset 0 1px 0 #fff' }}><Icon name="mail" size={14} color={tint} /></span>{tr('Fortsett med e-post', 'Continue with email')}</button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, padding: '0 4px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: '#5A6784', whiteSpace: 'nowrap' }}><Icon name="shield-check" size={13} color="#5A6784" />{tr('Vi deler aldri dataene dine', 'We never share your data')}</span>
            <button onClick={() => finishAll(false)} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '6px 2px', display: 'inline-flex', alignItems: 'center', gap: 3, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: '#14233F', whiteSpace: 'nowrap' }}>{tr('Ikke nå', 'Not now')}<Icon name="chevron-right" size={14} color="#14233F" /></button>
          </div>
        </div>
      </React.Fragment>}

      {/* blomstring inn i appen */}
      {stage === 'bloom' && <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 5, background: `radial-gradient(circle at 50% 30%, rgba(255,255,255,.95), ${tint}55 45%, transparent 75%)`, animation: `foFade 1.1s ${FO_BREATH} both`, pointerEvents: 'none' }} />}
    </div>
  );
}

Object.assign(window, { FiOnboarding });
