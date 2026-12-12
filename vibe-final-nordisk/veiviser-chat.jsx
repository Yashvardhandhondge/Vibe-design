/* ===================== VEIVISEREN — samtale som avslutter seg selv =====================
   Rolig, luftig, frosted glass. Orben lytter øverst. Etter få replikker foreslår Veiviseren kropp,
   og ved ja oppløses boblene nedover, orben ekspanderer og pustesirkelen stiger ut av den. */
const VV_CRISIS = /(ikke orker|orker ikke|vil ikke leve|ta livet|selvmord|skade meg|gi opp alt|ikke være her|suicide|kill myself|end it|hurt myself)/i;
const VV_REPLIES = [
  ['Takk for at du sier det. Det får være her, uten å måtte forklares.', 'Thank you for saying it. It may rest here, without needing to be explained.'],
  ['Jeg hører deg. Kroppen bærer ofte mer enn ordene får plass til.', 'I hear you. The body often carries more than words have room for.'],
  ['Skal vi puste på det sammen?', 'Shall we breathe on it together?']];
function VvChat({ mode = 'day', seed, onBack, onHandover, onLifeline, onGuide }) {
  const day = mode !== 'night';
  const reduce = VV_REDUCE();
  const [msgs, setMsgs] = React.useState([{ role: 'ai', text: tr('Hei, Malin. Jeg er her. Hva bærer du med deg akkurat nå?', 'Hi, Malin. I am here. What are you carrying right now?') }]);
  const [input, setInput] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [offer, setOffer] = React.useState(false);
  const [hand, setHand] = React.useState(false); // overleveringen
  const scroller = React.useRef(null);
  const turns = React.useRef(0);
  React.useEffect(() => { if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight; }, [msgs, busy, offer]);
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
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <AmbientSky mode={mode} />
      {/* orben lytter øverst — og ekspanderer ved overlevering */}
      <div style={{ position: 'absolute', top: 54, left: 0, right: 0, zIndex: 3, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 14, opacity: hand ? 0 : 1, transition: 'opacity 1s ' + VV_EASE }}>
        <BackBtn onClick={onBack} dark={!day} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12 }}>
          <VvOrb size={46} state={busy || hand ? 'listen' : 'rest'} warm={.3} />
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>{busy ? tr('lytter …', 'listening …') : tr('Veiviseren', 'The Guide')}</div>
        </div>
      </div>
      {/* samtalen */}
      <div ref={scroller} className="vibe-scroll" style={{ position: 'absolute', top: 116, left: 0, right: 0, bottom: hand ? 0 : 84, overflowY: 'auto', padding: '10px 20px 12px', zIndex: 1 }}>
        {msgs.map((m, i) => (
          <div key={i} style={Object.assign({ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', marginBottom: 12 },
            hand ? { animation: `vvBubbleDrop ${reduce ? '.4s' : '1.1s'} ${VV_EASE} ${(msgs.length - 1 - i) * .08}s both` } : vvLand(0, .8))}>
            <div style={Object.assign({ maxWidth: '78%', padding: '12px 15px', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: m.role === 'user' ? 'var(--on-brand)' : ink },
              m.role === 'user' ? { borderRadius: 18, borderBottomRightRadius: 6, background: 'var(--grad-brand)', boxShadow: '0 8px 20px -8px rgba(154,161,219,.5)' }
                : vvGlass({ borderRadius: 18, borderBottomLeftRadius: 6 }))}>{m.text}</div>
          </div>))}
        {busy && <div style={Object.assign({ display: 'flex', gap: 6, padding: '14px 16px', width: 'fit-content', marginBottom: 12 }, vvGlass({ borderRadius: 18, borderBottomLeftRadius: 6 }))}>
          {[0, 1, 2].map(d => <span key={d} style={{ width: 6, height: 6, borderRadius: '50%', background: VV_AURORA[d], animation: reduce ? 'none' : `vvDotBreathe 3.3s ease-in-out ${d * .5}s infinite` }} />)}</div>}
        {offer && !hand && <div style={Object.assign({ display: 'flex', gap: 8, marginTop: 4, marginBottom: 12 }, vvLand(0, .9))}>
          <button onClick={() => { setOffer(false); onGuide && onGuide(); }} className="vibe-press" style={vvBtn(false, { height: 44, fontSize: 13, lineHeight: '20px' })}>{tr('Ikke nå', 'Not now')}</button>
          <button onClick={yes} className="vibe-press" style={vvBtn(true, { height: 44, fontSize: 13, lineHeight: '20px' })}><Icon name="wind" size={15} color="var(--on-brand)" />{tr('Ja, la oss puste', 'Yes, let’s breathe')}</button>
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
      {/* inntasting */}
      {!hand && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 3, padding: '10px 16px 24px' }}>
        <div style={Object.assign({ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 6px 6px 16px' }, vvGlass({ borderRadius: 'var(--r-pill)' }))}>
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder={tr('Si det som det er …', 'Say it as it is …')}
            style={{ flex: 1, border: 'none', background: 'none', outline: 'none', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)', minWidth: 0 }} />
          <button onClick={() => send()} aria-label={tr('send', 'send')} className="vibe-press" style={{ width: 38, height: 38, borderRadius: '50%', border: 'none', cursor: 'pointer', background: 'var(--grad-brand)', display: 'grid', placeItems: 'center', boxShadow: '0 6px 14px -6px rgba(111,105,190,.6)' }}>
            <Icon name="arrow-up" size={17} color="var(--on-brand)" /></button>
        </div>
      </div>}
    </div>
  );
}
