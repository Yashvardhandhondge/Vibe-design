/* ============================================================
   VIBE — Sharing & growth (share.jsx)  ·  Vibe Future only
   Three care-led, non-transactional sharing features. Each meets
   the user in its own place so they never collide:
     1. "Send en pust"   — gift a concrete session (sought action
                            on a content page → bottom sheet)
     2. "Del øyeblikket"  — share a calm milestone card (ONLY on
                            the completion ceremony after a session)
     3. Sammen-praksis    — breathe together, synced (a mode you
                            opt into from the breath hub)
   Reuses existing vocabulary: NatureBg, BrthOrb, SirkelConfetti,
   Motes, Icon, FSerif/FEyb, frosted glass, aurora palette, pucks.
   Unique Sh-prefixed / share-prefixed identifiers avoid Babel global collisions.
   ============================================================ */

const SHARE_FROM = 'Malin';

/* normalise a breath technique or sound item into one gift/share shape */
function shareSession(kind, item) {
  if (!item) item = {};
  if (kind === 'sound') {
    const st = (window.SND_STATE && window.SND_STATE[item.state]) || {};
    return { kind: 'sound', id: item.id || 'lyd', name: item.name || 'Naturlyd', name_en: item.name_en || item.name || 'Nature sound',
      scene: item.scene || 'aurora', line: item.line, line_en: item.line_en, icon: item.icon || 'audio-lines', accent: st.accent || '#7C86C8' };
  }
  const st = (window.BRTH_STATE && window.BRTH_STATE[item.state]) || {};
  return { kind: 'breath', id: item.id || 'box', name: item.name || 'Pust', name_en: item.name_en || item.name || 'Breath',
    scene: item.scene || 'fjord', line: item.line, line_en: item.line_en, icon: item.icon || 'wind', accent: st.accent || '#6F8FCF' };
}

function shareLink(session) {
  const seg = session.kind === 'sound' ? 'lyd' : 'pust';
  let h = 0; const s = (session.id || '') + seg;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return 'vibe.no/' + seg + '/' + Math.abs(h).toString(36).slice(0, 5);
}

/* a soft, self-contained aurora wash (no photo) for cards that should
   read like the user's own light — calm gradient ribbons over deep night */
function ShAura({ accent, height = 150, style }) {
  return (
    <div style={Object.assign({ position: 'relative', width: '100%', height, overflow: 'hidden', background: '#0c1330' }, style)}>
      <div className="vibe-d1" style={{ position: 'absolute', width: '120%', height: '150%', top: '-40%', left: '-12%', borderRadius: '50%',
        background: `radial-gradient(closest-side, ${accent}99, transparent 70%)`, filter: 'blur(20px)' }} />
      <div className="vibe-d2" style={{ position: 'absolute', width: '110%', height: '140%', top: '-30%', right: '-18%', borderRadius: '50%',
        background: 'radial-gradient(closest-side, rgba(120,210,200,.6), transparent 70%)', filter: 'blur(22px)' }} />
      <div className="vibe-breathe" style={{ position: 'absolute', width: '80%', height: '120%', top: '-10%', left: '14%', borderRadius: '50%',
        background: 'radial-gradient(closest-side, rgba(206,196,245,.5), transparent 72%)', filter: 'blur(18px)' }} />
      <Motes n={9} tone="rgba(214,234,246,.55)" />
    </div>
  );
}

/* ============================================================
   1 · SEND EN PUST  — frosted preview of the gift being sent
   ============================================================ */
function GiftPreviewCard({ session, from, greeting }) {
  return (
    <div style={{ position: 'relative', borderRadius: 22, overflow: 'hidden', border: '1px solid rgba(255,255,255,.22)',
      boxShadow: '0 22px 48px -16px rgba(12,18,46,.5), inset 0 1px 0 rgba(255,255,255,.28)' }}>
      <ShAura accent={session.accent} height={172} />
      <div style={{ position: 'absolute', inset: 0, padding: '18px 18px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', gap: 7, padding: '5px 11px', borderRadius: 999,
          background: 'rgba(12,16,32,.32)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.24)' }}>
          <Icon name="gift" size={13} color="#fff" />
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.92)' }}>
            {tr('en pust fra ' + from, 'a breath from ' + from)}</span>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.7)' }}>
            {session.kind === 'sound' ? tr('en lyd å hvile i', 'a sound to rest in') : tr('en pusteøkt til deg', 'a breath for you')}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, color: '#fff', lineHeight: '38px', marginTop: 4, textShadow: '0 2px 14px rgba(0,0,0,.4)' }}>
            {tr(session.name, session.name_en)}</div>
          {greeting ? (
            <div style={{ marginTop: 11, fontFamily: 'var(--font-display)', fontStyle: 'normal', fontSize: 16, lineHeight: '24px', color: 'rgba(255,255,255,.94)', textShadow: '0 1px 10px rgba(0,0,0,.35)' }}>
              «{greeting}»</div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* the bottom-sheet gift flow: greeting → generate link → share.
   Sought-out from a content page; never auto-popped. */
function SendBreathSheet({ session, onClose, onPreview }) {
  const [leaving, setLeaving] = React.useState(false);
  const [step, setStep] = React.useState('compose'); // compose | link
  const [greeting, setGreeting] = React.useState('');
  const [copied, setCopied] = React.useState(false);
  const link = React.useMemo(() => shareLink(session), [session]);
  const close = (cb) => { setLeaving(true); setTimeout(() => cb && cb(), 360); };
  const suggestions = session.kind === 'sound'
    ? [tr('Tenkte på deg — håper dette gir deg litt ro.', 'Thought of you — hope this brings you some calm.'), tr('Lukk øynene et øyeblikk. Denne er til deg.', 'Close your eyes a moment. This one’s for you.')]
    : [tr('Tenkte på deg i dag. Pust med meg et øyeblikk.', 'Thought of you today. Breathe with me a moment.'), tr('Tre minutter bare for deg.', 'Three minutes just for you.')];

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={() => close(onClose)} style={{ position: 'absolute', inset: 0, background: 'rgba(8,12,26,.56)',
        backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)', opacity: leaving ? 0 : 1, transition: 'opacity .36s var(--ease-calm)', animation: 'obScrimIn .36s var(--ease-calm)' }} />
      <div style={{ position: 'relative', borderTopLeftRadius: 28, borderTopRightRadius: 28, overflow: 'hidden', background: 'var(--cream-hi)',
        boxShadow: '0 -18px 50px rgba(16,28,60,.32)', transform: leaving ? 'translateY(105%)' : 'none', transition: 'transform .36s var(--ease-calm)', animation: 'obSheetUp .5s var(--ease-calm)' }}>
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 42, height: 5, borderRadius: 3, zIndex: 3, background: 'rgba(120,120,150,.28)' }} />
        <div style={{ padding: '30px 22px 24px' }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)' }}>
            {tr('Send en pust', 'Send a breath')}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, color: 'var(--ink)', lineHeight: '28px', marginTop: 6 }}>
            {step === 'compose' ? tr('Gi bort et øyeblikk med ro', 'Give away a moment of calm') : tr('Lenken er klar', 'Your link is ready')}</div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', lineHeight: '20px', margin: '7px 0 16px', maxWidth: 320 }}>
            {step === 'compose'
              ? tr('Ikke en kode eller rabatt — en konkret økt du sender til noen du tenker på.', 'Not a code or a discount — a real session you send to someone on your mind.')
              : tr('Del lenken som en hilsen. Den du sender til kan oppleve økten med en gang, helt gratis.', 'Share it like a note. Whoever you send it to can experience the session right away, free.')}</p>

          <GiftPreviewCard session={session} from={SHARE_FROM} greeting={greeting} />

          {step === 'compose' ? (
            <>
              <div style={{ marginTop: 16, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', marginBottom: 9 }}>
                {tr('En hilsen (valgfritt)', 'A note (optional)')}</div>
              <textarea value={greeting} onChange={e => setGreeting(e.target.value.slice(0, 140))} rows={2}
                placeholder={tr('Skriv noen varme ord …', 'Write a few warm words …')}
                style={{ width: '100%', resize: 'none', borderRadius: 16, padding: '13px 14px', border: '1px solid var(--hairline)', background: 'var(--surface)',
                  fontFamily: 'var(--font-ui)', fontSize: 16, color: 'var(--ink)', outline: 'none', lineHeight: '24px', boxSizing: 'border-box' }} />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 10 }}>
                {suggestions.map((s, i) => (
                  <button key={i} onClick={() => setGreeting(s)} className="vibe-press" style={{ border: '1px solid var(--hairline)', cursor: 'pointer',
                    background: 'var(--surface)', borderRadius: 999, padding: '7px 12px', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', textAlign: 'left' }}>{s}</button>
                ))}
              </div>
              <button onClick={() => setStep('link')} className="vibe-press" style={{ width: '100%', height: 54, marginTop: 18, border: 'none', cursor: 'pointer',
                borderRadius: 15, background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px',
                boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
                <Icon name="sparkles" size={17} color="var(--on-brand)" />{tr('Lag delbar lenke', 'Create shareable link')}</button>
            </>
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 16, padding: '12px 14px', borderRadius: 14, background: 'var(--surface)', border: '1px solid var(--hairline)' }}>
                <Icon name="link" size={16} color="var(--brand-violet)" />
                <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{link}</span>
                <button onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="vibe-press" style={{ flex: '0 0 auto', border: 'none', cursor: 'pointer',
                  background: copied ? 'var(--positive, #4FA07E)' : 'var(--grad-brand)', color: '#fff', borderRadius: 10, padding: '8px 12px', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px',
                  display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Icon name={copied ? 'check' : 'copy'} size={14} color="#fff" />{copied ? tr('Kopiert', 'Copied') : tr('Kopier', 'Copy')}</button>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                {[['message-circle', tr('Melding', 'Message')], ['mail', tr('E-post', 'Email')], ['share-2', tr('Mer', 'More')]].map(([ic, lbl]) => (
                  <button key={ic} className="vibe-press" style={{ flex: 1, border: '1px solid var(--hairline)', cursor: 'pointer', background: 'var(--surface)',
                    borderRadius: 14, padding: '12px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-2)' }}>
                    <Icon name={ic} size={18} color="var(--brand-violet)" />{lbl}</button>
                ))}
              </div>
              <button onClick={() => close(() => onPreview && onPreview(session, greeting))} className="vibe-press" style={{ width: '100%', marginTop: 14, padding: 13, cursor: 'pointer',
                border: '1px solid var(--hairline)', background: 'var(--surface)', borderRadius: 14, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <Icon name="eye" size={16} color="var(--brand-violet)" />{tr('Forhåndsvis det de mottar', 'Preview what they receive')}</button>
            </>
          )}
          <button onClick={() => close(onClose)} className="vibe-press" style={{ width: '100%', marginTop: 6, padding: 12, border: 'none', cursor: 'pointer',
            background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Lukk', 'Close')}</button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   1b · GIFT LANDING — what the recipient opens (no signup)
   ============================================================ */
function GiftLanding({ params, onExperience, onClose }) {
  const p = params || {};
  const session = p.session || shareSession('breath', {});
  const from = p.from || SHARE_FROM;
  return (
    <div className="course-view-in" style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#0a0e20', color: '#fff' }}>
      <div className="vibe-kenburns" style={{ position: 'absolute', inset: '-6%', backgroundImage: `url("${photoURL(session.scene)}")`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div className="vibe-d1" style={{ position: 'absolute', width: '80%', height: '46%', top: '-8%', left: '-12%', borderRadius: '50%', background: `radial-gradient(circle, ${session.accent}55, transparent 66%)`, filter: 'blur(26px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(8,12,24,.55), rgba(8,12,24,.2) 32%, rgba(8,12,24,.6) 66%, #0a0e20 96%)' }} />
      <Motes n={14} tone="rgba(214,234,246,.5)" />
      <div style={{ position: 'absolute', top: 54, left: 22, zIndex: 5 }}>
        <button onClick={onClose} className="vibe-press" style={{ width: 40, height: 40, borderRadius: '50%', cursor: 'pointer',
          background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.25)', display: 'grid', placeItems: 'center' }}>
          <Icon name="x" size={20} color="#fff" /></button>
      </div>

      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '92px 24px 130px', textAlign: 'center' }}>
        <img src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="VIBE" className="vibe-breathe" style={{ width: 46, filter: 'brightness(0) invert(1) drop-shadow(0 2px 10px rgba(0,0,0,.4))' }} />
        <div style={{ marginTop: 18, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.72)' }}>
          {tr(from + ' har sendt deg en pust', from + ' sent you a breath')}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', marginTop: 12, textShadow: '0 2px 18px rgba(0,0,0,.45)' }}>
          {tr(session.name, session.name_en)}</div>
        {p.greeting ? (
          <div className="course-rise" style={{ marginTop: 20, maxWidth: 360, borderRadius: 22, padding: '18px 20px',
            background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.24)', backdropFilter: 'blur(26px) saturate(1.4)', WebkitBackdropFilter: 'blur(26px) saturate(1.4)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.3), 0 22px 50px rgba(0,0,0,.32)' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'normal', fontSize: 20, lineHeight: '28px', color: '#F4F2FA' }}>«{p.greeting}»</div>
            <div style={{ marginTop: 10, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.7)' }}>— {from}</div>
          </div>
        ) : (
          <p style={{ marginTop: 14, maxWidth: 300, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'rgba(255,255,255,.82)' }}>
            {tr('Et øyeblikk med ro, sendt din vei. Ingen konto nødvendig — bare pust.', 'A moment of calm, sent your way. No account needed — just breathe.')}</p>
        )}
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 6, padding: '16px 22px 28px', background: 'linear-gradient(to top, rgba(10,14,32,.94) 52%, transparent)' }}>
        <button onClick={() => onExperience && onExperience(session)} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'var(--grad-brand)',
          color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: 16, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.45)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
          <Icon name="play" size={18} color="var(--on-brand)" />{tr('Opplev økten — gratis', 'Experience it — free')}</button>
        <div style={{ marginTop: 11, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.55)', textAlign: 'center' }}>
          {tr('Ingen registrering. Bare trykk og pust.', 'No sign-up. Just tap and breathe.')}</div>
      </div>
    </div>
  );
}

/* ============================================================
   2 · DEL ØYEBLIKKET — the shareable milestone card + ceremony
   ============================================================ */
function ShMomentCard({ session, marker, line, innerRef }) {
  const acc = (session && session.accent) || '#6F8FCF';
  return (
    <div ref={innerRef} style={{ position: 'relative', width: '100%', borderRadius: 26, overflow: 'hidden',
      border: '1px solid rgba(255,255,255,.24)', boxShadow: '0 28px 60px -18px rgba(8,12,32,.6), inset 0 1px 0 rgba(255,255,255,.3)' }}>
      <ShAura accent={acc} height={260} />
      <div style={{ position: 'absolute', inset: 0, padding: '22px 22px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <img src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="VIBE" style={{ width: 26, filter: 'brightness(0) invert(1) drop-shadow(0 1px 6px rgba(0,0,0,.4))' }} />
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 11px', borderRadius: 999,
            background: 'rgba(12,16,32,.3)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.22)' }}>
            <Icon name="check" size={12} color="rgba(255,255,255,.92)" />
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.92)' }}>{tr('fullført', 'completed')}</span>
          </span>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'normal', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: '#F6F4FC', textShadow: '0 2px 16px rgba(0,0,0,.4)', textWrap: 'pretty' }}>
            {line}</div>
          <div style={{ marginTop: 14, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: '.02em', color: 'rgba(255,255,255,.82)' }}>{marker}</div>
        </div>
      </div>
    </div>
  );
}

function BreathDone({ params, onDone, onExplore }) {
  const p = params || {};
  const session = p.session || shareSession('breath', {});
  const minutes = p.minutes || 5;
  const together = p.together;
  const gift = p.gift; // when the completed session was opened from a gift link
  const [burst, setBurst] = React.useState(0);
  const [shareOpen, setShareOpen] = React.useState(false);
  React.useEffect(() => { const t = setTimeout(() => setBurst(Date.now()), 300); return () => clearTimeout(t); }, []);

  const marker = together
    ? tr(minutes + ' minutter pust · sammen', minutes + ' minutes of breath · together')
    : session.kind === 'video'
      ? tr(minutes + ' minutter · fullført', minutes + ' minutes · complete')
      : tr(minutes + ' minutter ' + (session.kind === 'sound' ? 'ro' : 'pust') + ' · fullført', minutes + ' minutes of ' + (session.kind === 'sound' ? 'calm' : 'breath') + ' · complete');
  const cardLine = together
    ? tr('Vi pustet sammen, hver for oss og likevel side om side.', 'We breathed together — apart, and yet side by side.')
    : session.kind === 'video'
      ? tr('Jeg tok meg tid til en rolig økt i dag.', 'I took time for a calm session today.')
      : tr('Jeg ga meg selv noen minutter med ro i dag.', 'I gave myself a few minutes of calm today.');

  return (
    <div className="course-view-in" style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--night, #0b0d18)' }}>
      <NatureBg scene="aurora" scrim="full" moteTone="rgba(150,232,210,.7)" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', top: 54, left: 22, zIndex: 5 }}><BackBtn onClick={onDone} /></div>

      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '88px 24px 132px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.66)' }}>
          {tr('økt fullført', 'session complete')}</div>
        <div className="course-fade" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: '#F4F2FA', marginTop: 10, animationDelay: '.15s' }}>
          {together ? tr('Godt pustet — sammen', 'Well breathed — together') : session.kind === 'video' ? tr('Godt jobbet', 'Well done') : tr('Godt pustet', 'Well breathed')}</div>
        <div className="course-fade" style={{ marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'rgba(244,242,250,.8)', animationDelay: '.28s' }}>
          {tr(session.name, session.name_en)} · {minutes} {tr('min', 'min')}</div>

        <div className="course-rise" style={{ width: '100%', maxWidth: 360, marginTop: 26 }}>
          <ShMomentCard session={session} marker={marker} line={cardLine} />
        </div>

        <div className="course-fade" style={{ marginTop: 16, fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(244,242,250,.6)', maxWidth: 280, lineHeight: '20px', animationDelay: '.5s' }}>
          {tr('Et stille spor du kan dele — om du vil.', 'A quiet mark you can share — if you’d like.')}</div>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 6, padding: '14px 22px 26px', background: 'linear-gradient(to top, rgba(11,13,24,.94) 56%, transparent)' }}>
        <button onClick={() => setShareOpen(true)} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'var(--grad-brand)',
          color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: 16, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.45)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
          <Icon name="image" size={18} color="var(--on-brand)" />{tr('Del øyeblikket', 'Share the moment')}</button>
        <button onClick={gift ? onExplore : onDone} className="vibe-press" style={{ width: '100%', marginTop: 6, padding: 13, border: 'none', cursor: 'pointer',
          background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'rgba(244,242,250,.7)' }}>
          {gift ? tr('Utforsk VIBE', 'Explore VIBE') : tr('Ferdig', 'Done')}</button>
      </div>

      {shareOpen && <ShShareSheet session={session} marker={marker} line={cardLine} onClose={() => setShareOpen(false)} />}
      {burst > 0 && <SirkelConfetti seed={burst} />}
    </div>
  );
}

/* the passive share sheet — VIBE travels through the beauty of the card,
   not through a sales CTA. Save image / social / messages. */
function ShShareSheet({ session, marker, line, onClose }) {
  const [leaving, setLeaving] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const close = (cb) => { setLeaving(true); setTimeout(() => cb && cb(), 360); };
  const targets = [['download', tr('Lagre bilde', 'Save image')], ['instagram', tr('Story', 'Story')], ['message-circle', tr('Melding', 'Message')], ['share-2', tr('Mer', 'More')]];
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={() => close(onClose)} style={{ position: 'absolute', inset: 0, background: 'rgba(8,12,26,.58)', backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)',
        opacity: leaving ? 0 : 1, transition: 'opacity .36s var(--ease-calm)', animation: 'obScrimIn .36s var(--ease-calm)' }} />
      <div style={{ position: 'relative', borderTopLeftRadius: 28, borderTopRightRadius: 28, overflow: 'hidden', background: 'var(--cream-hi)',
        boxShadow: '0 -18px 50px rgba(16,28,60,.32)', transform: leaving ? 'translateY(105%)' : 'none', transition: 'transform .36s var(--ease-calm)', animation: 'obSheetUp .5s var(--ease-calm)' }}>
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 42, height: 5, borderRadius: 3, zIndex: 3, background: 'rgba(120,120,150,.28)' }} />
        <div style={{ padding: '30px 22px 24px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: 'var(--ink)' }}>{tr('Del øyeblikket', 'Share the moment')}</div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', lineHeight: '20px', margin: '6px 0 16px' }}>
            {tr('Et vakkert spor — del det som det er. Ingen logo-mas, bare øyeblikket.', 'A beautiful mark — share it as it is. No logo noise, just the moment.')}</p>
          <div style={{ maxWidth: 280, margin: '0 auto' }}><ShMomentCard session={session} marker={marker} line={line} /></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginTop: 20 }}>
            {targets.map(([ic, lbl]) => (
              <button key={ic} onClick={() => { if (ic === 'download') { setSaved(true); setTimeout(() => setSaved(false), 1600); } }} className="vibe-press"
                style={{ border: '1px solid var(--hairline)', cursor: 'pointer', background: 'var(--surface)', borderRadius: 16, padding: '13px 4px',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-2)' }}>
                <Icon name={ic === 'download' && saved ? 'check' : ic} size={19} color="var(--brand-violet)" />{ic === 'download' && saved ? tr('Lagret', 'Saved') : lbl}</button>
            ))}
          </div>
          <button onClick={() => close(onClose)} className="vibe-press" style={{ width: '100%', marginTop: 14, padding: 12, border: 'none', cursor: 'pointer',
            background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Lukk', 'Close')}</button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   3 · SAMMEN-PRAKSIS — invite someone to breathe in sync
   ============================================================ */
function TogetherInvite({ session, onClose, onStart }) {
  const [leaving, setLeaving] = React.useState(false);
  const [phase, setPhase] = React.useState('invite'); // invite | waiting | joined
  const [copied, setCopied] = React.useState(false);
  const link = React.useMemo(() => shareLink(session).replace('vibe.no/pust/', 'vibe.no/sammen/'), [session]);
  const close = (cb) => { setLeaving(true); setTimeout(() => cb && cb(), 360); };
  const partner = { name: 'Sara', initial: 'S' };

  // simulate the other person joining a beat after the link is "sent"
  React.useEffect(() => {
    if (phase !== 'waiting') return;
    const t = setTimeout(() => setPhase('joined'), 2600);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={() => close(onClose)} style={{ position: 'absolute', inset: 0, background: 'rgba(8,12,26,.56)', backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)',
        opacity: leaving ? 0 : 1, transition: 'opacity .36s var(--ease-calm)', animation: 'obScrimIn .36s var(--ease-calm)' }} />
      <div style={{ position: 'relative', borderTopLeftRadius: 28, borderTopRightRadius: 28, overflow: 'hidden', background: 'var(--cream-hi)',
        boxShadow: '0 -18px 50px rgba(16,28,60,.32)', transform: leaving ? 'translateY(105%)' : 'none', transition: 'transform .36s var(--ease-calm)', animation: 'obSheetUp .5s var(--ease-calm)' }}>
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 42, height: 5, borderRadius: 3, zIndex: 3, background: 'rgba(120,120,150,.28)' }} />
        <div style={{ padding: '30px 22px 24px' }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)' }}>
            {tr('Pust sammen', 'Breathe together')}</div>

          {phase === 'invite' && (
            <>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, color: 'var(--ink)', lineHeight: '28px', marginTop: 6 }}>
                {tr('Inviter noen til å puste med deg', 'Invite someone to breathe with you')}</div>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', lineHeight: '20px', margin: '7px 0 16px', maxWidth: 320 }}>
                {tr('Samme rytme, samme aurora — hver på sin telefon. Relasjoner er vår sterkeste medisin.', 'Same rhythm, same aurora — each on your own phone. Connection is our strongest medicine.')}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14, background: 'var(--surface)', border: '1px solid var(--hairline)' }}>
                <Icon name="link" size={16} color="var(--brand-violet)" />
                <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{link}</span>
                <button onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="vibe-press" style={{ flex: '0 0 auto', border: 'none', cursor: 'pointer',
                  background: copied ? 'var(--positive, #4FA07E)' : 'var(--grad-brand)', color: '#fff', borderRadius: 10, padding: '8px 12px', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Icon name={copied ? 'check' : 'copy'} size={14} color="#fff" />{copied ? tr('Kopiert', 'Copied') : tr('Kopier', 'Copy')}</button>
              </div>
              <button onClick={() => setPhase('waiting')} className="vibe-press" style={{ width: '100%', height: 54, marginTop: 16, border: 'none', cursor: 'pointer',
                borderRadius: 15, background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px',
                boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
                <Icon name="send" size={17} color="var(--on-brand)" />{tr('Send invitasjon', 'Send invitation')}</button>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', textAlign: 'center', margin: '12px 0 0', lineHeight: '20px' }}>
                {tr('Har de ikke appen, leder lenken dem til å laste den ned for å bli med.', 'No app yet? The link guides them to download it to join.')}</p>
            </>
          )}

          {(phase === 'waiting' || phase === 'joined') && (
            <div style={{ textAlign: 'center', padding: '14px 0 4px' }}>
              <div style={{ position: 'relative', height: 96, display: 'grid', placeItems: 'center', marginBottom: 10 }}>
                <div className="vibe-breathe" style={{ gridArea: '1/1', width: 92, height: 92, borderRadius: '50%', background: 'radial-gradient(circle, rgba(120,210,200,.5), transparent 70%)', filter: 'blur(6px)' }} />
                <div style={{ gridArea: '1/1', display: 'flex', alignItems: 'center', gap: phase === 'joined' ? 2 : 14, transition: 'gap .6s var(--ease-calm)' }}>
                  <span style={{ width: 52, height: 52, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', boxShadow: '0 6px 16px rgba(111,105,190,.45)' }}>M</span>
                  <span style={{ width: 52, height: 52, borderRadius: '50%', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: '#fff',
                    background: phase === 'joined' ? 'linear-gradient(135deg,#5FA0AE,#6FB2A6)' : 'var(--cream-deep)', border: phase === 'joined' ? 'none' : '1.5px dashed var(--hairline)',
                    boxShadow: phase === 'joined' ? '0 6px 16px rgba(95,160,174,.45)' : 'none', color: phase === 'joined' ? '#fff' : 'var(--ink-3)', transition: 'all .5s var(--ease-calm)' }}>
                    {phase === 'joined' ? partner.initial : '?'}</span>
                </div>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: 'var(--ink)' }}>
                {phase === 'joined' ? tr(partner.name + ' ble med', partner.name + ' joined') : tr('Venter på at noen blir med …', 'Waiting for someone to join …')}</div>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', lineHeight: '20px', margin: '8px auto 0', maxWidth: 280 }}>
                {phase === 'joined' ? tr('Dere starter den samme økten samtidig.', 'You’ll start the same session at the same time.') : tr('Del lenken med den du vil puste med.', 'Share the link with whoever you want to breathe with.')}</p>
              <button onClick={() => phase === 'joined' ? close(() => onStart && onStart(session, partner)) : null} disabled={phase !== 'joined'} className="vibe-press"
                style={{ width: '100%', height: 54, marginTop: 18, border: 'none', cursor: phase === 'joined' ? 'pointer' : 'default',
                  borderRadius: 15, background: phase === 'joined' ? 'var(--grad-brand)' : 'var(--cream-deep)', color: phase === 'joined' ? 'var(--on-brand)' : 'var(--ink-3)',
                  fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', opacity: phase === 'joined' ? 1 : .7,
                  boxShadow: phase === 'joined' ? 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.45)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
                <Icon name="wind" size={17} color={phase === 'joined' ? 'var(--on-brand)' : 'var(--ink-3)'} />{tr('Start sammen', 'Start together')}</button>
            </div>
          )}

          <button onClick={() => close(onClose)} className="vibe-press" style={{ width: '100%', marginTop: 6, padding: 12, border: 'none', cursor: 'pointer',
            background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Avbryt', 'Cancel')}</button>
        </div>
      </div>
    </div>
  );
}

/* a calm banner that opens the Together flow — lives at the top of the breath hub */
function TogetherBanner({ onClick }) {
  if (window.VIBE_DIGITAL_ONLY) return null;
  return (
    <button onClick={onClick} className="vibe-press" style={{ width: '100%', textAlign: 'left', cursor: 'pointer', border: 'none', padding: 0, background: 'none', marginTop: 4 }}>
      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 22, padding: '16px 16px', display: 'flex', alignItems: 'center', gap: 14,
        background: 'linear-gradient(120deg, #2C3358 0%, #45557A 50%, #3E6E78 100%)', color: '#fff', boxShadow: '0 16px 36px -14px rgba(46,58,100,.55), inset 0 1px 0 rgba(255,255,255,.16)' }}>
        <span aria-hidden="true" className="vibe-breathe" style={{ position: 'absolute', top: -50, right: -30, width: 150, height: 150, borderRadius: '50%', background: 'radial-gradient(circle, rgba(120,210,200,.4), transparent 68%)' }} />
        <span style={{ position: 'relative', width: 46, height: 46, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.15)', border: '1px solid rgba(255,255,255,.28)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
          <Icon name="users" size={21} color="#fff" /></span>
        <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px' }}>{tr('Pust sammen med noen', 'Breathe with someone')}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.82)', marginTop: 2 }}>{tr('Samme rytme, hver på sin telefon', 'Same rhythm, each on your phone')}</div>
        </div>
        <Icon name="chevron-right" size={20} color="rgba(255,255,255,.82)" />
      </div>
    </button>
  );
}

/* the "you two are breathing together" presence marker, shown in the synced session */
function TogetherMarker({ partner }) {
  const name = (partner && partner.name) || 'Sara';
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '7px 14px 7px 8px', borderRadius: 999,
      background: 'rgba(12,16,32,.34)', backdropFilter: 'blur(14px) saturate(1.3)', WebkitBackdropFilter: 'blur(14px) saturate(1.3)', border: '1px solid rgba(255,255,255,.22)' }}>
      <span style={{ display: 'inline-flex' }}>
        <span style={{ width: 24, height: 24, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-display)', fontSize: 13, lineHeight: '20px', border: '1.5px solid rgba(12,16,32,.5)' }}>M</span>
        <span style={{ width: 24, height: 24, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'linear-gradient(135deg,#5FA0AE,#6FB2A6)', color: '#fff', fontFamily: 'var(--font-display)', fontSize: 13, lineHeight: '20px', marginLeft: -9, border: '1.5px solid rgba(12,16,32,.5)' }}>{name[0]}</span>
      </span>
      <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'rgba(255,255,255,.92)' }}>{tr('dere puster sammen', 'you’re breathing together')}</span>
    </div>
  );
}

Object.assign(window, {
  SHARE_FROM, shareSession, shareLink, ShAura,
  GiftPreviewCard, SendBreathSheet, GiftLanding,
  ShMomentCard, BreathDone, ShShareSheet,
  TogetherInvite, TogetherBanner, TogetherMarker,
});
