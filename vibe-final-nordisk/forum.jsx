/* ============================================================
   VIBE — Forum (forum.jsx)  ·  Vibe Future only
   An async, moderated space that lives between the live sessions —
   an extension of the Community layer, where members post under
   their VIBE username:
     channels → thread → replies → calm reactions → report/block.
   Premium-only (Sirkel/Founder); free users meet PremiumGate.
   Calm community guidelines on first visit. Instructors are clearly
   marked. Moderation built in: report, block, pin, remove, close.
   Storage + realtime are deferred — this builds UI/flow.
   Reuses PremiumGate / AuroraReact / ReportBlockSheet (live.jsx),
   CommAvatar / CommShareSheet (community.jsx), aurora + frosted glass.
   ============================================================ */

const FORUM_CHANNELS = [
  { id: 'pust', name: 'Pust', name_en: 'Breath', icon: 'wind', accent: '#6F8FCF', desc: 'Teknikker, rytmer og pust i hverdagen', desc_en: 'Techniques, rhythms and breath in daily life' },
  { id: 'sovn', name: 'Søvn', name_en: 'Sleep', icon: 'moon', accent: '#7C86C8', desc: 'Innsovning, nattlytt og kveldsro', desc_en: 'Falling asleep, night listens and evening calm' },
  { id: 'bevegelse', name: 'Bevegelse', name_en: 'Movement', icon: 'activity', accent: '#5FA0AE', desc: 'Yoga, mobilitet og kroppen i bevegelse', desc_en: 'Yoga, mobility and the body in motion' },
  { id: 'ro', name: 'Ro & stress', name_en: 'Calm & stress', icon: 'heart', accent: '#A07EC8', desc: 'Nervesystemet, hvile og å lande', desc_en: 'The nervous system, rest and landing' },
  { id: 'helse', name: 'Helhetlig helse', name_en: 'Holistic health', icon: 'leaf', accent: '#6FB2A6', desc: 'Vaner, ernæring og den hele dagen', desc_en: 'Habits, nutrition and the whole day' },
  { id: 'sirkelen', name: 'Sirkelen', name_en: 'The Circle', icon: 'sparkles', accent: '#8E6FD0', desc: 'Generelt fellesskap for medlemmer', desc_en: 'General community for members' },
];
const FORUM_CH = (id) => FORUM_CHANNELS.find(c => c.id === id) || FORUM_CHANNELS[0];

/* threads: author is a VIBE username; `instr` marks instructors. replies inline. */
const FORUM_THREADS = [
  { id: 't_live1', channel: 'pust', title: 'Oppfølging: Morgenpust – live (Q&A)', author: 'ingrid', instr: true, time: 'for 2 dager siden', time_en: '2 days ago', pinned: true, closed: false, reacts: 34,
    body: 'Takk til alle som var med live. Her er de mest stilte spørsmålene oppsummert. Coherence-pust 1–2 ganger daglig holder i massevis – og litt svimmelhet i starten er normalt, senk tempoet litt.', body_en: 'Thank you to everyone who joined live. Here’s a summary of the most-asked questions. Coherence breathing 1–2 times daily is plenty – and a little dizziness at first is normal, just slow down.',
    replies: [
      { author: 'maritlien', time: 'for 1 dag siden', time_en: '1 day ago', reacts: 9, text: 'Tusen takk for oppsummeringen, Ingrid. Gjorde morgenpusten i dag og det hjalp.' },
      { author: 'aud_92', time: 'for 20 t siden', time_en: '20h ago', reacts: 4, text: 'Den korte versjonen var perfekt for en travel morgen.' },
    ] },
  { id: 't1', channel: 'pust', title: 'Hvordan holde pusterytmen når tankene flyr?', author: 'jonas_b', instr: false, time: 'for 5 t siden', time_en: '5h ago', pinned: false, closed: false, reacts: 11,
    body: 'Merker at tankene tar over så fort jeg lukker øynene. Noen triks for å holde fokus på utpusten?', body_en: 'I notice my thoughts take over the moment I close my eyes. Any tricks to stay with the out-breath?',
    replies: [
      { author: 'henrik.dahl', time: 'for 3 t siden', time_en: '3h ago', reacts: 6, text: 'Prøv å telle utpusten – 1 til 4, igjen og igjen. Gir tankene en mild oppgave.' },
    ] },
  { id: 't2', channel: 'sovn', title: 'Yoga nidra vs. vanlig meditasjon før leggetid?', author: 'kari.no', instr: false, time: 'i går', time_en: 'yesterday', pinned: false, closed: false, reacts: 7,
    body: 'Hva fungerer best rett før søvn? Føler nidra slår meg helt ut, men er det «for mye»?', body_en: 'What works best right before sleep? Nidra knocks me out, but is that “too much”?',
    replies: [] },
  { id: 't3', channel: 'ro', title: 'Et lite vindu med ro midt i arbeidsdagen', author: 'sara_oslo', instr: false, time: 'for 2 dager siden', time_en: '2 days ago', pinned: false, closed: false, reacts: 18,
    body: 'Deler en rutine: 3 minutter pust + en kort gåtur uten telefon. Har endret hele ettermiddagen min.', body_en: 'Sharing a routine: 3 minutes of breath + a short phone-free walk. It’s changed my whole afternoon.',
    shared: { kind: 'breath', id: 'koherent', name: 'Koherent pust', name_en: 'Coherent breath', scene: 'fjord', icon: 'wind' },
    replies: [
      { author: 'marit', time: 'for 1 dag siden', time_en: '1 day ago', reacts: 3, text: 'Elsker dette. Telefonfri tur er undervurdert.' },
    ] },
  { id: 't4', channel: 'bevegelse', title: 'Stive hofter etter mye sitting – øvelser?', author: 'tomasberg', instr: false, time: 'for 6 t siden', time_en: '6h ago', pinned: false, closed: false, reacts: 5,
    body: 'Sitter mye på jobb og kjenner det i hoftene. Noen gode, milde øvelser?', body_en: 'I sit a lot at work and feel it in my hips. Any good, gentle exercises?',
    replies: [] },
];

/* ---- channel pill ---- */
function ForumChannelCard({ c, count, onOpen }) {
  return (
    <button onClick={onOpen} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 13, width: '100%', textAlign: 'left', cursor: 'pointer',
      background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 18, padding: '13px 14px', boxShadow: 'var(--sh-xs)' }}>
      <span style={{ width: 46, height: 46, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
        background: `radial-gradient(120% 120% at 32% 22%, ${c.accent}F2, ${c.accent}C0 60%, ${c.accent}9C 100%)`,
        boxShadow: `0 6px 16px ${c.accent}4D, inset 0 1.5px 1px rgba(255,255,255,.5), inset 0 -3px 7px rgba(20,18,48,.22)` }}>
        <Icon name={c.icon} size={21} color="#fff" /></span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr(c.name, c.name_en)}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(c.desc, c.desc_en)}</div>
      </div>
      <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', flex: '0 0 auto' }}>{count} {tr('tråder', 'threads')}</span>
      <Icon name="chevron-right" size={18} color="var(--ink-3)" />
    </button>
  );
}

/* author line — instructors clearly marked */
function ForumAuthor({ author, instr, time, size = 30 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
      <CommAvatar name={instr ? author : null} username={author} size={size} />
      <span style={{ minWidth: 0 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>@{author}</span>
          {instr && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--brand-violet)', background: 'var(--c-guide-bg)', borderRadius: 999, padding: '2px 7px' }}>
            <Icon name="award" size={10} color="var(--brand-violet)" />{tr('Instruktør', 'Instructor')}</span>}
        </span>
        {time && <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>{tr(time, time)}</span>}
      </span>
    </span>
  );
}

/* ===================== FORUM HOME (channels) ===================== */
function ForumHome({ member, threads, nav, onBack, onJoin, onNew }) {
  const go = nav || (() => {});
  if (!member) return <PremiumGate headerTitle={tr('forum', 'forum')} icon="messages-square"
    title={tr('Forumet er en del av Sirkel', 'The forum is part of Sirkel')}
    sub={tr('Et rolig, moderert rom mellom live-øktene — del erfaringer under ditt VIBE-brukernavn.', 'A calm, moderated space between live sessions — share under your VIBE username.')}
    benefits={[['messages-square', tr('Tråder i temaer som speiler VIBE', 'Threads in themes that mirror VIBE')], ['award', tr('Instruktørene deltar', 'Instructors take part')], ['shield-check', tr('Moderert & trygt — rapport og blokkering', 'Moderated & safe — report and block')]]}
    onJoin={onJoin} onBack={onBack}
    preview={<div style={{ padding: '18px 18px' }}>{FORUM_CHANNELS.slice(0, 3).map((c, i) => (
      <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderTop: i ? '1px solid var(--hairline-2)' : 'none' }}>
        <span style={{ width: 40, height: 40, borderRadius: 12, display: 'grid', placeItems: 'center', background: c.accent + '22' }}><Icon name={c.icon} size={18} color={c.accent} /></span>
        <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr(c.name, c.name_en)}</span></div>))}</div>} />;

  // calm community guidelines on first visit
  const [guidelines, setGuidelines] = React.useState(() => { try { return !localStorage.getItem('vibe_forum_guidelines_nk'); } catch (e) { return true; } });
  const acceptGuidelines = () => { try { localStorage.setItem('vibe_forum_guidelines_nk', '1'); } catch (e) {} setGuidelines(false); };
  const countFor = (id) => threads.filter(t => t.channel === id).length;
  const recent = [...threads].filter(t => !t.pinned).slice(0, 2);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div style={{ position: 'absolute', top: -120, left: -40, right: -40, height: 300, pointerEvents: 'none',
        background: 'radial-gradient(58% 70% at 28% 6%, rgba(154,161,219,.28), transparent 62%), radial-gradient(54% 64% at 88% 2%, rgba(120,200,210,.22), transparent 62%)' }} />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '54px 22px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <BackBtn onClick={onBack} dark={false} />
          <div style={{ flex: 1, fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: 'var(--ink)' }}>{tr('Forum', 'Forum')}</div>
          <button onClick={() => setGuidelines(true)} className="vibe-press" aria-label={tr('Retningslinjer', 'Guidelines')} style={{ width: 38, height: 38, borderRadius: '50%', cursor: 'pointer', border: '1px solid var(--hairline)', background: 'var(--surface)', display: 'grid', placeItems: 'center' }}>
            <Icon name="shield-check" size={18} color="var(--brand-violet)" /></button>
        </div>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', margin: '12px 0 16px', maxWidth: 320 }}>
          {tr('Et rolig rom for Sirkel — del erfaringer, still spørsmål og støtt hverandre.', 'A calm space for the Circle — share, ask and support one another.')}</p>

        <FEyb style={{ marginBottom: 10 }}>{tr('Kanaler', 'Channels')}</FEyb>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {FORUM_CHANNELS.map(c => <ForumChannelCard key={c.id} c={c} count={countFor(c.id)} onOpen={() => go('forumchannel', { id: c.id })} />)}
        </div>

        <FEyb style={{ marginTop: 22, marginBottom: 10 }}>{tr('Nye tråder', 'Recent threads')}</FEyb>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {recent.map(t => <ForumThreadRow key={t.id} t={t} onOpen={() => go('forumthread', { id: t.id })} />)}
        </div>
      </div>

      {/* new thread */}
      <button onClick={() => onNew(null)} className="vibe-press" aria-label={tr('Ny tråd', 'New thread')} style={{ position: 'absolute', right: 20, bottom: 24, width: 56, height: 56, borderRadius: '50%', cursor: 'pointer', border: 'none', zIndex: 12,
        background: 'var(--grad-brand)', display: 'grid', placeItems: 'center', boxShadow: '0 14px 30px -6px rgba(111,105,190,.6), inset 0 1px 0 rgba(255,255,255,.45)' }}>
        <Icon name="pencil" size={22} color="var(--on-brand)" /></button>

      {guidelines && <ForumGuidelines onAccept={acceptGuidelines} />}
    </div>
  );
}

/* community guidelines — calm, presented on first visit */
function ForumGuidelines({ onAccept }) {
  const [leaving, setLeaving] = React.useState(false);
  const close = () => { setLeaving(true); setTimeout(() => onAccept(), 360); };
  const rules = [
    ['heart', tr('Møt hverandre med vennlighet', 'Meet each other with kindness'), tr('Vi er her for å støtte, ikke dømme.', 'We’re here to support, not judge.')],
    ['shield-check', tr('Trygt og privat', 'Safe and private'), tr('Ingen medisinske råd som erstatter helsehjelp.', 'No medical advice that replaces real care.')],
    ['flag', tr('Si fra hvis noe skurrer', 'Speak up if something feels off'), tr('Rapporter innlegg — en moderator ser på det.', 'Report posts — a moderator will review.')],
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 90, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(8,12,26,.5)', backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)', opacity: leaving ? 0 : 1, transition: 'opacity .36s var(--ease-calm)', animation: 'obScrimIn .36s var(--ease-calm)' }} />
      <div style={{ position: 'relative', borderTopLeftRadius: 28, borderTopRightRadius: 28, background: 'var(--cream-hi)', overflow: 'hidden',
        boxShadow: '0 -18px 50px rgba(16,28,60,.32)', transform: leaving ? 'translateY(105%)' : 'none', transition: 'transform .36s var(--ease-calm)', animation: 'obSheetUp .5s var(--ease-calm)' }}>
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 42, height: 5, borderRadius: 3, zIndex: 3, background: 'rgba(120,120,150,.28)' }} />
        <div style={{ padding: '30px 22px 26px' }}>
          <span style={{ width: 52, height: 52, borderRadius: 16, display: 'grid', placeItems: 'center', background: 'var(--grad-brand)', boxShadow: 'var(--sh-glow)' }}><Icon name="users" size={24} color="var(--on-brand)" /></span>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, color: 'var(--ink)', marginTop: 14, lineHeight: '28px' }}>{tr('Velkommen til Sirkelen', 'Welcome to the Circle')}</div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', lineHeight: '20px', margin: '7px 0 16px' }}>{tr('Et trygt, støttende rom. Noen enkle retningslinjer:', 'A safe, supportive space. A few simple guidelines:')}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {rules.map(([ic, t, sub]) => (
              <div key={t} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <span style={{ width: 38, height: 38, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--grad-brand-soft)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6)' }}><Icon name={ic} size={18} color="var(--brand-violet)" /></span>
                <div><div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{t}</div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', marginTop: 1, lineHeight: '20px' }}>{sub}</div></div>
              </div>
            ))}
          </div>
          <button onClick={close} className="vibe-press" style={{ width: '100%', height: 54, marginTop: 22, border: 'none', cursor: 'pointer', borderRadius: 15, background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.45)' }}>{tr('Jeg er med', 'I’m in')}</button>
        </div>
      </div>
    </div>
  );
}

/* thread row */
function ForumThreadRow({ t, onOpen }) {
  const c = FORUM_CH(t.channel);
  return (
    <button onClick={onOpen} className="vibe-press" style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%', textAlign: 'left', cursor: 'pointer',
      background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 18, padding: '13px 15px', boxShadow: 'var(--sh-xs)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {t.pinned && <Icon name="pin" size={13} color="var(--brand-violet)" />}
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: c.accent }}>
          <Icon name={c.icon} size={11} color={c.accent} />{tr(c.name, c.name_en)}</span>
      </div>
      <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, color: 'var(--ink)', lineHeight: '24px', textWrap: 'pretty' }}>{tr(t.title, t.title)}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 1 }}>
        <ForumAuthor author={t.author} instr={t.instr} time={null} size={22} />
        <span style={{ flex: 1 }} />
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}><Icon name="message-circle" size={13} color="var(--ink-3)" />{t.replies.length}</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}><Icon name="heart" size={13} color="var(--ink-3)" />{t.reacts}</span>
      </div>
    </button>
  );
}

/* ===================== FORUM CHANNEL (thread list) ===================== */
function ForumChannel({ channel = {}, threads, nav, onBack, onNew }) {
  const go = nav || (() => {});
  const c = FORUM_CH(channel.id);
  const list = [...threads.filter(t => t.channel === c.id)].sort((a, b) => (b.pinned - a.pinned));
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div style={{ position: 'absolute', top: -120, left: -40, right: -40, height: 260, pointerEvents: 'none', background: `radial-gradient(60% 70% at 30% 6%, ${c.accent}3D, transparent 62%)` }} />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '54px 22px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <BackBtn onClick={onBack} dark={false} />
          <span style={{ width: 40, height: 40, borderRadius: 12, display: 'grid', placeItems: 'center', background: `radial-gradient(120% 120% at 32% 22%, ${c.accent}F2, ${c.accent}A8 100%)`, boxShadow: `0 6px 14px ${c.accent}4D` }}><Icon name={c.icon} size={19} color="#fff" /></span>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: 'var(--ink)' }}>{tr(c.name, c.name_en)}</div>
        </div>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', margin: '12px 0 16px' }}>{tr(c.desc, c.desc_en)}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {list.length === 0
            ? <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', textAlign: 'center', padding: '24px 0', lineHeight: '20px' }}>{tr('Ingen tråder ennå. Vær den første som starter en samtale.', 'No threads yet. Be the first to start a conversation.')}</div>
            : list.map(t => <ForumThreadRow key={t.id} t={t} onOpen={() => go('forumthread', { id: t.id })} />)}
        </div>
      </div>
      <button onClick={() => onNew(c.id)} className="vibe-press" aria-label={tr('Ny tråd', 'New thread')} style={{ position: 'absolute', right: 20, bottom: 24, width: 56, height: 56, borderRadius: '50%', cursor: 'pointer', border: 'none', zIndex: 12,
        background: 'var(--grad-brand)', display: 'grid', placeItems: 'center', boxShadow: '0 14px 30px -6px rgba(111,105,190,.6), inset 0 1px 0 rgba(255,255,255,.45)' }}>
        <Icon name="pencil" size={22} color="var(--on-brand)" /></button>
    </div>
  );
}

/* ===================== THREAD VIEW ===================== */
function ForumThread({ thread = {}, threads, username, nav, onBack, onReply, onPin, onClose, onRemove }) {
  const go = nav || (() => {});
  const t = threads.find(x => x.id === thread.id) || FORUM_THREADS[0];
  const c = FORUM_CH(t.channel);
  const [draft, setDraft] = React.useState('');
  const [report, setReport] = React.useState(null);     // {who, subject}
  const [menu, setMenu] = React.useState(false);        // moderator menu
  const [shareInto, setShareInto] = React.useState(false);
  const send = () => { const v = draft.trim(); if (!v || t.closed) return; onReply(t.id, { author: username, time: tr('nå nettopp', 'just now'), time_en: 'just now', reacts: 0, text: v, mine: true }); setDraft(''); };

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, padding: '50px 16px 14px', display: 'flex', alignItems: 'center', gap: 10,
        background: 'var(--cream)', borderBottom: '1px solid var(--hairline-2)' }}>
        <BackBtn onClick={onBack} dark={false} />
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: c.accent }}><Icon name={c.icon} size={14} color={c.accent} />{tr(c.name, c.name_en)}</span>
        <span style={{ flex: 1 }} />
        <button onClick={() => setMenu(m => !m)} className="vibe-press" aria-label={tr('Mer', 'More')} style={{ width: 38, height: 38, borderRadius: '50%', cursor: 'pointer', border: '1px solid var(--hairline)', background: 'var(--surface)', display: 'grid', placeItems: 'center' }}>
          <Icon name="more-horizontal" size={18} color="var(--ink-2)" /></button>
      </div>

      <div className="vibe-scroll" style={{ position: 'absolute', top: 96, left: 0, right: 0, bottom: t.closed ? 60 : 76, overflowY: 'auto', padding: '16px 20px 24px' }}>
        {t.pinned && <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 10, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--brand-violet)' }}>
          <Icon name="pin" size={13} color="var(--brand-violet)" />{tr('Festet tråd', 'Pinned thread')}</div>}
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, color: 'var(--ink)', lineHeight: '38px', textWrap: 'pretty' }}>{tr(t.title, t.title)}</div>

        {/* original post */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14 }}>
          <ForumAuthor author={t.author} instr={t.instr} time={tr(t.time, t.time_en)} size={36} />
        </div>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', margin: '14px 0 0', textWrap: 'pretty' }}>{tr(t.body, t.body_en)}</p>
        {t.shared && (
          <button onClick={() => { const s = t.shared; if (s.kind === 'sound') go('soundplayer', { id: s.id }); else if (s.kind === 'breath') go('breathplay', { id: s.id }); else go('video', { title: s.name, scene: s.scene, cat: 'Kurs', dur: '12 min', instr: 'Ingrid Solberg', role: 'instruktør' }); }}
            className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', textAlign: 'left', cursor: 'pointer', marginTop: 14, background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 16, padding: 11, boxShadow: 'var(--sh-xs)' }}>
            <span style={{ position: 'relative', width: 52, height: 48, borderRadius: 12, flex: '0 0 auto', overflow: 'hidden', boxShadow: '0 6px 14px rgba(24,40,72,.16)' }}>
              <span style={{ position: 'absolute', inset: 0, backgroundImage: `url("${photoURL(t.shared.scene)}")`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
              <span style={{ position: 'absolute', inset: 0, background: 'rgba(20,28,50,.2)', display: 'grid', placeItems: 'center' }}><Icon name="play" size={15} color="#fff" /></span></span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr(t.shared.name, t.shared.name_en)}</span>
              <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>{tr('Delt økt · åpne i appen', 'Shared session · open in app')}</span></span>
            <Icon name="chevron-right" size={18} color="var(--ink-3)" /></button>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 14, paddingBottom: 16, borderBottom: '1px solid var(--hairline-2)' }}>
          <AuroraReact count={t.reacts} size={19} label={tr('Reager på tråd', 'React to thread')} />
          <button onClick={() => setShareInto(true)} className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-3)' }}>
            <Icon name="gift" size={16} color="var(--ink-3)" />{tr('Del en økt', 'Share a session')}</button>
          {!t.instr && <button onClick={() => setReport({ who: '@' + t.author, subject: tr('tråden', 'the thread') })} className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>
            <Icon name="flag" size={15} color="var(--ink-3)" />{tr('Rapporter', 'Report')}</button>}
        </div>

        {/* replies */}
        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', margin: '18px 0 12px' }}>
          {t.replies.length} {fPlural(t.replies.length, 'svar', 'svar', 'reply', 'replies')}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {t.replies.map((r, i) => (
            <div key={i} style={{ display: 'flex', gap: 11 }}>
              <CommAvatar name={r.instr ? r.author : null} username={r.author} size={34} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>@{r.author}</span>
                  {r.mine && <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>· {tr('deg', 'you')}</span>}
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>· {tr(r.time, r.time_en)}</span>
                </div>
                <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', margin: '5px 0 0', textWrap: 'pretty' }}>{r.text}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 7 }}>
                  <AuroraReact count={r.reacts} size={15} label={tr('Reager på svar', 'React to reply')} />
                  {!r.mine && <button onClick={() => setReport({ who: '@' + r.author, subject: tr('svaret', 'the reply') })} className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>
                    <Icon name="flag" size={13} color="var(--ink-3)" />{tr('Rapporter', 'Report')}</button>}
                </div>
              </div>
            </div>
          ))}
        </div>
        {t.closed && <div style={{ marginTop: 18, padding: '12px 14px', borderRadius: 14, background: 'var(--cream-deep)', display: 'flex', alignItems: 'center', gap: 9, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>
          <Icon name="lock" size={15} color="var(--ink-3)" />{tr('Denne tråden er lukket for nye svar.', 'This thread is closed to new replies.')}</div>}
      </div>

      {/* reply composer */}
      {!t.closed && (
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 10, padding: '10px 16px 20px', background: 'var(--cream)', borderTop: '1px solid var(--hairline-2)', display: 'flex', alignItems: 'center', gap: 9 }}>
          <CommAvatar name="Malin" username={username} size={34} />
          <input value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') send(); }} placeholder={tr('Svar som @' + username + ' …', 'Reply as @' + username + ' …')}
            style={{ flex: 1, border: '1px solid var(--hairline)', outline: 'none', background: 'var(--surface)', borderRadius: 'var(--r-pill)', padding: '11px 15px', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink)' }} />
          <button onClick={send} disabled={!draft.trim()} className="vibe-press" aria-label={tr('Send svar', 'Send reply')} style={{ width: 42, height: 42, borderRadius: '50%', flex: '0 0 auto', cursor: draft.trim() ? 'pointer' : 'default', border: 'none', background: draft.trim() ? 'var(--grad-brand)' : 'var(--cream-deep)', display: 'grid', placeItems: 'center', opacity: draft.trim() ? 1 : .7 }}>
            <Icon name="send" size={18} color={draft.trim() ? 'var(--on-brand)' : 'var(--ink-3)'} /></button>
        </div>
      )}

      {/* moderator menu */}
      {menu && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 40 }} onClick={() => setMenu(false)}>
          <div onClick={e => e.stopPropagation()} style={{ position: 'absolute', top: 92, right: 14, width: 230, borderRadius: 16, overflow: 'hidden', background: 'var(--cream-hi)', border: '1px solid var(--hairline)', boxShadow: '0 18px 44px rgba(16,28,60,.28)', animation: 'wvCapIn .2s var(--ease-calm)' }}>
            <div style={{ padding: '9px 14px', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', borderBottom: '1px solid var(--hairline-2)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Icon name="shield-check" size={12} color="var(--brand-violet)" />{tr('Moderator', 'Moderator')}</div>
            {[['pin', t.pinned ? tr('Løsne tråd', 'Unpin thread') : tr('Fest tråd', 'Pin thread'), () => { onPin(t.id); setMenu(false); }],
              ['lock', t.closed ? tr('Åpne tråd', 'Reopen thread') : tr('Lukk tråd', 'Close thread'), () => { onClose(t.id); setMenu(false); }],
              ['trash-2', tr('Fjern tråd', 'Remove thread'), () => { setMenu(false); onRemove(t.id); }]].map(([ic, lbl, fn], i) => (
              <button key={i} onClick={fn} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 11, width: '100%', textAlign: 'left', cursor: 'pointer', border: 'none', borderTop: i ? '1px solid var(--hairline-2)' : 'none', background: 'none', padding: '13px 14px', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: ic === 'trash-2' ? '#B4566B' : 'var(--ink)' }}>
                <Icon name={ic} size={17} color={ic === 'trash-2' ? '#B4566B' : 'var(--brand-violet)'} />{lbl}</button>
            ))}
          </div>
        </div>
      )}

      {report && <ReportBlockSheet subject={report.subject} who={report.who} onClose={() => setReport(null)} onReport={() => {}} onBlock={() => setReport(null)} />}
      {shareInto && <CommShareSheet contact={{ username: tr('tråden', 'the thread') }} onClose={() => setShareInto(false)} />}
    </div>
  );
}

/* ===================== NEW THREAD ===================== */
function ForumNewThread({ presetChannel, username, onClose, onCreate }) {
  const [leaving, setLeaving] = React.useState(false);
  const [ch, setCh] = React.useState(presetChannel || 'sirkelen');
  const [title, setTitle] = React.useState('');
  const [body, setBody] = React.useState('');
  const close = (cb) => { setLeaving(true); setTimeout(() => cb && cb(), 340); };
  const ok = title.trim().length >= 4 && body.trim().length >= 4;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 92, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={() => close(onClose)} style={{ position: 'absolute', inset: 0, background: 'rgba(8,12,26,.52)', backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)', opacity: leaving ? 0 : 1, transition: 'opacity .34s var(--ease-calm)', animation: 'obScrimIn .34s var(--ease-calm)' }} />
      <div style={{ position: 'relative', borderTopLeftRadius: 28, borderTopRightRadius: 28, background: 'var(--cream-hi)', overflow: 'hidden',
        boxShadow: '0 -18px 50px rgba(16,28,60,.32)', transform: leaving ? 'translateY(105%)' : 'none', transition: 'transform .34s var(--ease-calm)', animation: 'obSheetUp .46s var(--ease-calm)' }}>
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 42, height: 5, borderRadius: 3, zIndex: 3, background: 'rgba(120,120,150,.28)' }} />
        <div style={{ padding: '30px 22px 24px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: 'var(--ink)' }}>{tr('Ny tråd', 'New thread')}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 3 }}>{tr('Du skriver som', 'Posting as')} <strong style={{ color: 'var(--brand-violet)' }}>@{username}</strong></div>
          <div className="vibe-scroll" style={{ display: 'flex', gap: 7, overflowX: 'auto', margin: '14px 0 12px', padding: '0 1px' }}>
            {FORUM_CHANNELS.map(c => (
              <button key={c.id} onClick={() => setCh(c.id)} className="vibe-press" style={{ flex: '0 0 auto', cursor: 'pointer', borderRadius: 'var(--r-pill)', padding: '8px 13px', display: 'inline-flex', alignItems: 'center', gap: 6,
                fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, border: ch === c.id ? 'none' : '1px solid var(--hairline)', background: ch === c.id ? 'var(--ink)' : 'var(--surface)', color: ch === c.id ? 'var(--cream)' : 'var(--ink-2)' }}>
                <Icon name={c.icon} size={13} color={ch === c.id ? 'var(--cream)' : c.accent} />{tr(c.name, c.name_en)}</button>
            ))}
          </div>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder={tr('Tittel …', 'Title …')} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid var(--hairline)', outline: 'none', background: 'var(--cream)', borderRadius: 14, padding: '13px 14px', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)' }} />
          <textarea value={body} onChange={e => setBody(e.target.value)} rows={4} placeholder={tr('Del tanken din …', 'Share your thought …')} style={{ width: '100%', boxSizing: 'border-box', resize: 'none', marginTop: 10, border: '1px solid var(--hairline)', outline: 'none', background: 'var(--cream)', borderRadius: 14, padding: '13px 14px', fontFamily: 'var(--font-ui)', fontSize: 16, color: 'var(--ink)', lineHeight: '24px' }} />
          <button onClick={() => ok && close(() => onCreate({ channel: ch, title: title.trim(), body: body.trim() }))} disabled={!ok} className="vibe-press" style={{ width: '100%', height: 54, marginTop: 16, border: 'none', cursor: ok ? 'pointer' : 'default', borderRadius: 15, background: ok ? 'var(--grad-brand)' : 'var(--cream-deep)', color: ok ? 'var(--on-brand)' : 'var(--ink-3)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', opacity: ok ? 1 : .7, boxShadow: ok ? 'var(--sh-glow)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
            <Icon name="send" size={17} color={ok ? 'var(--on-brand)' : 'var(--ink-3)'} />{tr('Publiser tråd', 'Post thread')}</button>
          <button onClick={() => close(onClose)} className="vibe-press" style={{ width: '100%', marginTop: 6, padding: 12, border: 'none', cursor: 'pointer', background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Avbryt', 'Cancel')}</button>
        </div>
      </div>
    </div>
  );
}

/* ---- forum entry banner (for the Community room) ---- */
function ForumBanner({ onClick }) {
  return (
    <button onClick={onClick} className="vibe-press" style={{ width: '100%', textAlign: 'left', cursor: 'pointer', border: 'none', padding: 0, background: 'none', marginTop: 12 }}>
      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 22, padding: '16px 16px', display: 'flex', alignItems: 'center', gap: 14,
        background: 'linear-gradient(120deg, #46407C 0%, #5E57A6 52%, #4E7E94 100%)', color: '#fff', boxShadow: '0 16px 36px -14px rgba(50,46,104,.55), inset 0 1px 0 rgba(255,255,255,.16)' }}>
        <span aria-hidden="true" className="vibe-breathe" style={{ position: 'absolute', top: -50, right: -30, width: 150, height: 150, borderRadius: '50%', background: 'radial-gradient(circle, rgba(150,232,210,.4), transparent 68%)' }} />
        <span style={{ position: 'relative', width: 46, height: 46, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.15)', border: '1px solid rgba(255,255,255,.28)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
          <Icon name="messages-square" size={21} color="#fff" /></span>
        <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px' }}>{tr('Forum', 'Forum')}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.82)', marginTop: 2 }}>{tr('Tråder, temaer & instruktørene', 'Threads, themes & instructors')}</div>
        </div>
        <Icon name="chevron-right" size={20} color="rgba(255,255,255,.82)" />
      </div>
    </button>
  );
}

Object.assign(window, {
  FORUM_CHANNELS, FORUM_CH, FORUM_THREADS,
  ForumChannelCard, ForumAuthor, ForumThreadRow, ForumHome, ForumGuidelines, ForumChannel, ForumThread, ForumNewThread, ForumBanner,
});
