/* VIBE Final — Veiviseren: inngang (FiGuideScreen) og samtale (FiChat).
   Samme språk som resten av Final: frostet glass, pucker, myke fargede skygger, orben som én tilstedeværelse
   som snakker én rolig linje om gangen. Logikken i FiChat speiler VvChat (krise → livline, tilbud → pust). */
const FI_GUIDE_LINES = {
  morgen: [['God morgen, Malin.', 'Good morning, Malin.'], ['Hvordan våknet kroppen i dag?', 'How did your body wake up today?'], ['Jeg er her når du vil snakke.', 'I am here when you want to talk.']],
  dag: [['Hei, Malin.', 'Hi, Malin.'], ['Hva trenger du akkurat nå?', 'What do you need right now?'], ['Si det som det er. Jeg lytter.', 'Say it as it is. I am listening.']],
  kveld: [['God kveld, Malin.', 'Good evening, Malin.'], ['Hva vil du legge fra deg i kveld?', 'What would you like to set down tonight?'], ['Vi kan ta det i ditt tempo.', 'We can take it at your pace.']],
};
const FI_GUIDE_PROMPTS = [
  { t: ['Jeg føler meg urolig i kveld', 'I feel restless tonight'], ic: 'waves', c: '#96E8D2', m: ['Ro', 'Calm'] },
  { t: ['Hjelp meg å finne fokus', 'Help me find focus'], ic: 'target', c: '#B6D4F4', m: ['Fokus', 'Focus'] },
  { t: ['Hva passer for å sovne bedre?', 'What helps me sleep better?'], ic: 'moon', c: '#C0B0F5', m: ['Søvn', 'Sleep'] },
  { t: ['Jeg vil bare puste litt', 'I just want to breathe a little'], ic: 'wind', c: '#E6B7E0', m: ['Pust', 'Breath'] },
];
const FI_QUICK = [['Jeg er sliten', 'I am tired'], ['Tankene spinner', 'My thoughts are racing'], ['Jeg vet ikke helt', 'I am not quite sure'], ['Alt er bra', 'All is well']];
const fiPuck = (c, s = 36) => ({ width: s, height: s, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
  background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
  boxShadow: `0 8px 18px -6px ${c}bb, 0 2px 5px rgba(43,42,106,.14), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -3px 6px ${c}33` });
const fiSlot = () => { const h = new Date().getHours(); return h < 11 ? 'morgen' : h < 18 ? 'dag' : 'kveld'; };

/* glass-komponist: skriv direkte, eller trykk på mikrofonen */
function FiComposer({ value, onChange, onSend, placeholder, autoFocus }) {
  const has = !!(value && value.trim());
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 6, borderRadius: 'var(--r-pill)',
      background: 'color-mix(in srgb, var(--surface) 78%, transparent)', backdropFilter: 'blur(18px) saturate(1.4)', WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
      boxShadow: '0 22px 44px -22px rgba(74,64,136,.5), 0 4px 12px rgba(43,42,106,.08), inset 0 1px 0 var(--fi-hi), inset 0 0 0 1px rgba(255,255,255,.35)' }}>
      <span aria-hidden style={fiPuck('#C0B0F5', 38)}><Icon name="mic" size={16} color="var(--brand-violet)" /></span>
      <input value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && onSend()} placeholder={placeholder} autoFocus={autoFocus}
        style={{ flex: 1, minWidth: 0, border: 'none', background: 'none', outline: 'none', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }} />
      <button onClick={onSend} aria-label={tr('send', 'send')} className="vibe-press" style={{ width: 38, height: 38, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', flex: '0 0 auto',
        background: 'var(--grad-brand)', opacity: has ? 1 : .55, transform: has ? 'scale(1)' : 'scale(.92)', transition: 'opacity .4s var(--ease-calm), transform .5s cubic-bezier(.34,1.5,.5,1)',
        boxShadow: has ? '0 10px 20px -8px rgba(111,105,190,.75), inset 0 1.5px 0 rgba(255,255,255,.6)' : 'inset 0 1.5px 0 rgba(255,255,255,.5)' }}>
        <Icon name="arrow-up" size={17} color="var(--on-brand)" /></button>
    </div>
  );
}

function FiGuideScreen({ onOpenChat, onBack, onMemory }) {
  const go = onOpenChat || (() => {});
  const lines = FI_GUIDE_LINES[fiSlot()];
  const [li, setLi] = React.useState(0);
  const [txt, setTxt] = React.useState('');
  const reduce = VV_REDUCE();
  React.useEffect(() => { if (reduce) return; const id = setInterval(() => setLi(i => (i + 1) % lines.length), 5200); return () => clearInterval(id); }, []);
  const send = () => { const v = txt.trim(); go(v || undefined); };
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <AmbientSky mode="day" />
      <div aria-hidden style={{ position: 'absolute', left: '50%', top: 60, width: 460, height: 420, marginLeft: -230, borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(closest-side, rgba(192,176,245,.55), rgba(182,212,244,.3) 45%, rgba(150,232,210,.12) 70%, transparent)', animation: reduce ? 'none' : 'lnHalo 9s ease-in-out infinite' }} />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 22px 28px' }}>
        <div className="lh-rise"><FiTopBar title={tr('Veiviseren', 'The Guide')} onBack={onBack} /></div>
        <div className="lh-rise" style={{ animationDelay: '.08s', display: 'flex', justifyContent: 'center', marginTop: 18 }}>
          <VvOrb size={136} state={txt ? 'listen' : 'rest'} warm={.4} onClick={() => go()} ariaLabel={tr('snakk med Veiviseren', 'talk to the Guide')} />
        </div>
        <div style={{ height: 64, display: 'grid', placeItems: 'center', marginTop: 16 }}>
          <div key={li} style={Object.assign({ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', textAlign: 'center', textWrap: 'balance', maxWidth: 300 }, vvLand(0, 1.1))}>
            {tr(lines[li][0], lines[li][1])}</div>
        </div>
        <div className="lh-rise" style={{ animationDelay: '.16s', display: 'flex', justifyContent: 'center', gap: 6, marginTop: 6 }}>
          {lines.map((_, k) => <span key={k} style={{ height: 4, width: k === li ? 14 : 4, borderRadius: 4, background: k === li ? 'var(--brand-violet)' : 'var(--hairline)', opacity: k === li ? .7 : 1, transition: 'width .8s var(--ease-calm), background .8s' }} />)}
        </div>
        <div className="lh-rise" style={{ animationDelay: '.22s', marginTop: 18 }}>
          <FiComposer value={txt} onChange={setTxt} onSend={send} placeholder={tr('Si det som det er …', 'Say it as it is …')} />
        </div>
        <div className="lh-rise" style={{ animationDelay: '.28s', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', margin: '24px 0 10px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr('Begynn med', 'Start with')}</div>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{tr('ender ofte i en kort øvelse', 'often ends in a short practice')}</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 10 }}>
          {FI_GUIDE_PROMPTS.map((p, k) => (
            <button key={p.t[0]} onClick={() => go(tr(p.t[0], p.t[1]))} className="vibe-press lh-rise" style={{ animationDelay: (.32 + k * .06) + 's', position: 'relative', textAlign: 'left', cursor: 'pointer', border: 'none', overflow: 'hidden',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12, minHeight: 112, padding: '12px 12px 12px 13px', borderRadius: 20,
              background: `radial-gradient(120% 90% at 100% 0%, ${p.c}38, transparent 60%), color-mix(in srgb, var(--surface) 72%, transparent)`,
              backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
              boxShadow: `0 20px 36px -22px ${p.c}, 0 4px 12px rgba(43,42,106,.07), inset 0 1px 0 rgba(255,255,255,.8), inset 0 0 0 1px rgba(255,255,255,.3)` }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span style={fiPuck(p.c, 34)}><Icon name={p.ic} size={16} color="var(--brand-violet)" /></span>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: '.04em', color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{tr(p.m[0], p.m[1]).toLowerCase()}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6 }}>
                <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 16, fontWeight: 500, lineHeight: '24px', color: 'var(--ink)', textWrap: 'pretty' }}>{tr(p.t[0], p.t[1])}</span>
                <Icon name="arrow-up-right" size={15} color="var(--ink-3)" style={{ flex: '0 0 auto' }} />
              </div>
            </button>
          ))}
        </div>
        {onMemory && <button onClick={onMemory} className="vibe-press lh-rise" style={{ animationDelay: '.6s', margin: '18px auto 0', display: 'flex', alignItems: 'center', gap: 7, border: 'none', background: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>
          <Icon name="bookmark" size={14} color="var(--ink-3)" />{tr('Det Veiviseren husker', 'What the Guide remembers')}</button>}
      </div>
    </div>
  );
}

function FiChat({ mode = 'day', seed, onBack, onHandover, onLifeline, onGuide }) {
  const day = mode !== 'night';
  const reduce = VV_REDUCE();
  const [msgs, setMsgs] = React.useState([{ role: 'ai', text: tr('Hei, Malin. Jeg er her. Hva bærer du med deg akkurat nå?', 'Hi, Malin. I am here. What are you carrying right now?') }]);
  const [input, setInput] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [offer, setOffer] = React.useState(false);
  const [hand, setHand] = React.useState(false);
  const scroller = React.useRef(null);
  const turns = React.useRef(0);
  React.useEffect(() => { const el = scroller.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? 'auto' : 'smooth' }); }, [msgs, busy, offer]);
  React.useEffect(() => { if (seed) setTimeout(() => send(seed), 500); }, []); // eslint-disable-line
  function send(t) {
    const text = (t != null ? t : input).trim(); if (!text || busy || hand) return;
    setInput('');
    if (VV_CRISIS.test(text)) { setMsgs(m => [...m, { role: 'user', text }]); setTimeout(onLifeline, reduce ? 300 : 900); return; }
    setMsgs(m => [...m, { role: 'user', text }]); setBusy(true);
    const k = Math.min(turns.current, VV_REPLIES.length - 1); turns.current++;
    setTimeout(() => {
      setBusy(false);
      const r = VV_REPLIES[k];
      setMsgs(m => [...m, { role: 'ai', text: tr(r[0], r[1]) }]);
      if (k >= 1) setTimeout(() => setOffer(true), 700);
    }, 1400);
  }
  const yes = () => { setOffer(false); setHand(true); setTimeout(onHandover, reduce ? 600 : 2600); };
  const ink = day ? 'var(--ink)' : '#F4F2FA';
  const fresh = msgs.length === 1 && !busy;
  const aiBubble = { maxWidth: '80%', padding: '12px 15px', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: ink, borderRadius: 20, borderBottomLeftRadius: 8,
    background: 'color-mix(in srgb, var(--surface) 80%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
    boxShadow: '0 18px 34px -20px rgba(74,64,136,.45), 0 3px 9px rgba(43,42,106,.06), inset 0 1px 0 var(--fi-hi), inset 0 0 0 1px rgba(255,255,255,.3)' };
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <AmbientSky mode={mode} />
      <div aria-hidden style={{ position: 'absolute', left: '50%', top: -120, width: 520, height: 360, marginLeft: -260, borderRadius: '50%', pointerEvents: 'none',
        background: `radial-gradient(closest-side, rgba(192,176,245,${busy ? .6 : .42}), rgba(182,212,244,.22) 55%, transparent)`, transition: 'background 1.2s', animation: reduce ? 'none' : 'lnHalo 9s ease-in-out infinite' }} />
      {/* topp: tilbake · orben · navn og tilstand */}
      <div style={{ position: 'absolute', top: 54, left: 0, right: 0, zIndex: 3, display: 'flex', alignItems: 'center', gap: 12, padding: '0 22px', opacity: hand ? 0 : 1, transition: 'opacity 1s ' + VV_EASE }}>
        <BackBtn onClick={onBack} dark={!day} />
        <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 11, padding: '5px 14px 5px 5px', borderRadius: 'var(--r-pill)',
          background: 'color-mix(in srgb, var(--surface) 62%, transparent)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
          boxShadow: '0 14px 30px -18px rgba(74,64,136,.45), inset 0 1px 0 rgba(255,255,255,.8), inset 0 0 0 1px rgba(255,255,255,.3)' }}>
          <VvOrb size={38} state={busy || hand ? 'listen' : 'rest'} warm={.3} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: ink, whiteSpace: 'nowrap' }}>{tr('Veiviseren', 'The Guide')}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#96E8D2', boxShadow: '0 0 8px #96E8D2', animation: reduce ? 'none' : 'vvDotBreathe 3.3s ease-in-out infinite' }} />
              {busy ? tr('lytter …', 'listening …') : tr('her med deg', 'here with you')}</div>
          </div>
        </div>
      </div>
      {/* samtalen */}
      <div ref={scroller} className="vibe-scroll" style={{ position: 'absolute', top: 118, left: 0, right: 0, bottom: hand ? 0 : (fresh ? 142 : 92), overflowY: 'auto', padding: '14px 20px 12px', zIndex: 1, transition: 'bottom .6s ' + VV_EASE }}>
        {msgs.map((m, i) => {
          const ai = m.role !== 'user';
          const showOrb = ai && (i === msgs.length - 1 || msgs[i + 1].role === 'user');
          return (
            <div key={i} style={Object.assign({ display: 'flex', alignItems: 'flex-end', gap: 8, justifyContent: ai ? 'flex-start' : 'flex-end', marginBottom: 12 },
              hand ? { animation: `vvBubbleDrop ${reduce ? '.4s' : '1.1s'} ${VV_EASE} ${(msgs.length - 1 - i) * .08}s both` } : vvLand(0, .8))}>
              {ai && <span style={{ width: 26, flex: '0 0 auto', display: 'grid', placeItems: 'center', opacity: showOrb ? 1 : 0 }}>
                <img src={window.VIBE_MARK_LIGHT || window.VIBE_MARK} alt="" style={{ width: 20, height: 20, opacity: .8 }} /></span>}
              {ai ? <div style={aiBubble}>{m.text}</div>
                : <div style={{ maxWidth: '78%', padding: '12px 15px', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--on-brand)', borderRadius: 20, borderBottomRightRadius: 8,
                  background: 'var(--grad-brand)', boxShadow: '0 16px 30px -16px rgba(111,105,190,.75), inset 0 1.5px 0 rgba(255,255,255,.5)' }}>{m.text}</div>}
            </div>);
        })}
        {busy && <div style={Object.assign({ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 12 }, vvLand(0, .6))}>
          <span style={{ width: 26, flex: '0 0 auto' }} />
          <div style={Object.assign({}, aiBubble, { display: 'flex', gap: 6, padding: '15px 17px' })}>
            {[0, 1, 2].map(d => <span key={d} style={{ width: 6, height: 6, borderRadius: '50%', background: VV_AURORA[d], animation: reduce ? 'none' : `vvDotBreathe 3.3s ease-in-out ${d * .5}s infinite` }} />)}</div>
        </div>}
        {offer && !hand && <div style={Object.assign({ marginTop: 4, marginBottom: 12, marginLeft: 34, padding: 12, borderRadius: 22,
          background: 'radial-gradient(120% 100% at 100% 0%, rgba(230,183,224,.35), transparent 60%), color-mix(in srgb, var(--surface) 76%, transparent)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
          boxShadow: '0 22px 40px -22px rgba(111,105,190,.7), inset 0 1px 0 var(--fi-hi), inset 0 0 0 1px rgba(255,255,255,.3)' }, vvLand(0, .9))}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={fiPuck('#C0B0F5', 36)}><Icon name="wind" size={16} color="var(--brand-violet)" /></span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr('Koherent pust', 'Coherent breathing')}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{tr('5 inn · 5 ut · ca. 3 min', '5 in · 5 out · about 3 min')}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button onClick={() => { setOffer(false); onGuide && onGuide(); }} className="vibe-press" style={vvBtn(false, { height: 42, fontSize: 13, lineHeight: '20px' })}>{tr('Ikke nå', 'Not now')}</button>
            <button onClick={yes} className="vibe-press" style={vvBtn(true, { height: 42, fontSize: 13, lineHeight: '20px' })}><Icon name="wind" size={15} color="var(--on-brand)" />{tr('Ja, la oss puste', 'Yes, let’s breathe')}</button>
          </div>
        </div>}
      </div>
      {/* overleveringen: orben ekspanderer, pustesirkelen stiger */}
      {hand && <div style={{ position: 'absolute', inset: 0, zIndex: 4, display: 'grid', placeItems: 'center', pointerEvents: 'none' }}>
        <div aria-hidden style={{ gridArea: '1/1', width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(circle, rgba(192,176,245,.7), rgba(154,161,219,.35) 50%, transparent 72%)', animation: reduce ? 'none' : `vvOrbExpand 2.2s ${VV_EASE} both` }} />
        <div style={{ gridArea: '1/1', animation: `vvRise ${reduce ? '.6s' : '2s'} ${VV_EASE} .3s both` }}>
          <BrthOrb phases={[['pust inn', 5], ['pust ut', 5]]} accent="#9AA1DB" playing={true} />
        </div>
        <div style={{ gridArea: '1/1', alignSelf: 'end', marginBottom: 90, fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: ink, animation: `vvLand 1.4s ${VV_EASE} 1s both` }}>{tr('Pust inn …', 'Breathe in …')}</div>
      </div>}
      {/* hurtigsvar + komponist */}
      {!hand && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 3, padding: '0 16px 24px' }}>
        {fresh && <div className="vibe-scroll" style={Object.assign({ display: 'flex', gap: 8, overflowX: 'auto', margin: '0 -16px 10px', padding: '6px 16px 8px' }, vvLand(1, .9))}>
          {FI_QUICK.map(q => <button key={q[0]} onClick={() => send(tr(q[0], q[1]))} className="vibe-press" style={{ flex: '0 0 auto', whiteSpace: 'nowrap', border: 'none', cursor: 'pointer', padding: '9px 14px', borderRadius: 'var(--r-pill)',
            fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink-2)',
            background: 'color-mix(in srgb, var(--surface) 70%, transparent)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
            boxShadow: '0 10px 20px -14px rgba(74,64,136,.55), inset 0 1px 0 var(--fi-hi), inset 0 0 0 1px rgba(255,255,255,.3)' }}>{tr(q[0], q[1])}</button>)}
        </div>}
        <FiComposer value={input} onChange={setInput} onSend={() => send()} placeholder={tr('Si det som det er …', 'Say it as it is …')} />
      </div>}
    </div>
  );
}

Object.assign(window, { FiGuideScreen, FiChat, FiComposer });
