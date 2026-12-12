/* ============================================================
   VIBE App — extended screens (screens2.jsx)
   Onboarding · SessionDetail (3D) · BreathPlayer · Courses ·
   CourseDetail · Library · Sleep · Search
   Reuses window globals from shared.jsx + atmosphere.jsx.
   ============================================================ */

/* local helpers (unique names to avoid Babel global-scope collisions) */
const SerifT = ({ children, size = 30, italic, style }) => (
  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontStyle: italic ? 'italic' : 'normal',
    lineHeight: 1.06, fontSize: size, letterSpacing: '-.01em', ...style }}>{children}</div>
);
const Eyb = ({ children, dark, style }) => (
  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 11, letterSpacing: '.16em',
    textTransform: 'uppercase', color: dark ? 'rgba(255,255,255,.62)' : 'var(--ink-3)', ...style }}>{children}</div>
);
const Avatar = ({ name, size = 38 }) => (
  <div style={{ width: size, height: size, borderRadius: '50%', flex: '0 0 auto',
    background: 'var(--grad-brand)', display: 'grid', placeItems: 'center', color: 'var(--on-brand)',
    fontFamily: 'var(--font-display)', fontSize: size * .42 }}>
    {name.split(' ').map(w => w[0]).slice(0, 2).join('')}
  </div>
);
const Scroll = ({ children, dark, pb = 40 }) => (
  <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto',
    paddingTop: 56, paddingBottom: pb, paddingLeft: 22, paddingRight: 22,
    color: dark ? 'var(--ink-on-dark)' : 'var(--ink)' }}>{children}</div>
);
const TopBar = ({ title, onBack, right, dark }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      {onBack && <BackBtn onClick={onBack} dark={dark || undefined} />}
      <SerifT size={28} style={{ color: dark ? '#fff' : 'var(--ink)' }}>{title}</SerifT>
    </div>
    {right}
  </div>
);

/* ===================== ONBOARDING ===================== */
/* shared English maps (keys stay Norwegian for all filtering/keying) */
const S2_CAT_EN = { 'Alle': 'All', 'Meditasjon': 'Meditation', 'Yoga': 'Yoga', 'Søvn': 'Sleep', 'Pust': 'Breath', 'Kurs': 'Courses', 'Lyd': 'Sound', 'Fokus': 'Focus', 'Bevegelse': 'Movement', 'Restitusjon': 'Recovery' };
const S2_ROLE_EN = { 'mindfulness-veileder': 'mindfulness guide', 'yogainstruktør': 'yoga instructor', 'søvnforsker': 'sleep researcher', 'pustelærer': 'breath coach', 'lydterapeut': 'sound therapist', 'søvnveileder': 'sleep guide' };
const S2_TITLE_EN = {
  'Ro i en travel hverdag': 'Calm in a busy day', 'Yoga for nybegynnere': 'Yoga for beginners', 'Bedre søvn på 14 dager': 'Better sleep in 14 days',
  'Pusten som anker': 'The breath as anchor', 'Nærvær i hverdagen': 'Presence in everyday life', 'Morgenyoga ved fjorden': 'Morning yoga by the fjord',
  'Kveldsro & innsovning': 'Evening calm & falling asleep', 'Morgenpust': 'Morning breath', 'Stille nærvær': 'Quiet presence',
  'Solhilsen ved daggry': 'Sun salutation at dawn', 'Innsovning': 'Falling asleep', 'Kveldsmeditasjon': 'Evening meditation', 'Pust deg rolig': 'Breathe yourself calm',
  'Morgenfokus': 'Morning focus', 'Kveldsro': 'Evening calm', 'Dype toner': 'Deep tones', 'Dyp hvile': 'Deep rest', 'Skogsbad': 'Forest bathing',
  'Syngeskål-bad': 'Singing-bowl bath', 'Nattsang': 'Night song', 'Fjellro': 'Mountain calm', 'Mykne skuldrene': 'Soften the shoulders', 'Hvilepust': 'Resting breath',
  'Pust & nærvær': 'Breath & presence', 'Slipp dagen': 'Let go of the day',
};
const s2cat = (c) => tr(c, S2_CAT_EN[c]);
const s2role = (r) => tr(r, S2_ROLE_EN[r]);
const s2title = (t) => tr(t, S2_TITLE_EN[t]);

function Onboarding({ onDone }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <TiltScene max={7}>
        <Parallax depth={-18} z={-30} style={{ inset: '-7%' }}>
          <div className="vibe-kenburns" style={{ position: 'absolute', inset: 0,
            backgroundImage: `url("${photoURL('forest')}")`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        </Parallax>
      </TiltScene>
      {/* aurora lysslør — vevd inn øverst, appens signatur antydet over skogen */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: '-8%', top: '-32%', width: '58%', height: '92%', borderRadius: '50%', mixBlendMode: 'screen',
          filter: 'blur(48px)', opacity: .52, background: 'linear-gradient(180deg, rgba(120,224,220,.6), transparent 68%)', animation: 'cerDriftA 19s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', left: '42%', top: '-36%', width: '60%', height: '96%', borderRadius: '50%', mixBlendMode: 'screen',
          filter: 'blur(52px)', opacity: .5, background: 'linear-gradient(180deg, rgba(192,176,245,.66), transparent 70%)', animation: 'cerDriftB 24s ease-in-out infinite' }} />
      </div>
      {/* sterkere, jevn bunn-til-topp mørkning så all tekst hviler trygt */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'linear-gradient(180deg, rgba(8,12,24,.36) 0%, rgba(8,12,24,.12) 30%, rgba(8,12,24,.5) 64%, rgba(8,12,24,.88) 100%)' }} />
      {/* subtil aurora-tone i scrimen, bak teksten */}
      <div style={{ position: 'absolute', left: '50%', bottom: '-12%', transform: 'translateX(-50%)', width: '128%', height: '52%', pointerEvents: 'none',
        mixBlendMode: 'screen', filter: 'blur(44px)', opacity: .42,
        background: 'radial-gradient(58% 100% at 50% 100%, rgba(154,161,219,.62), rgba(192,176,245,.28) 46%, transparent 72%)' }} />
      <Motes n={16} tone="rgba(255,244,214,.7)" />
      <div className="screen-rise" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        padding: '76px 28px 52px', boxSizing: 'border-box', color: '#fff', pointerEvents: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <img src={(window.VIBE_MARK || '../../assets/vibe-mark.png')} alt="" style={{ width: 30, filter: 'brightness(0) invert(1)' }} />
          <span style={{ fontFamily: 'var(--font-mark)', letterSpacing: '.42em', fontSize: 19, paddingLeft: '.42em' }}>VIBE</span>
        </div>
        <div style={{ flex: 1 }} />
        <div>
          <Eyb dark style={{ color: 'rgba(255,255,255,.8)' }}>{tr('velkommen', 'welcome')}</Eyb>
          <SerifT size={52} style={{ color: '#fff', marginTop: 12 }}>{tr('pust inn.', 'breathe in.')}<br /><span style={{ fontStyle: 'italic', opacity: .96 }}>{tr('pust ut.', 'breathe out.')}</span></SerifT>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: 1.55, color: 'rgba(255,255,255,.88)', maxWidth: 300, margin: '16px 0 28px' }}>
            {tr('Et rolig rom for fokus, ro og energi – tett på nordisk natur, tilpasset deg.', 'A calm space for focus, calm and energy – close to Nordic nature, tailored to you.')}</p>
          <button onClick={onDone} className="vibe-press" style={{ border: 'none', cursor: 'pointer', width: '100%',
            fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 16, letterSpacing: '.01em', color: '#fff',
            background: 'linear-gradient(120deg, #8A8FD4 0%, #6F69BE 52%, #8E6FD0 100%)',
            borderRadius: 'var(--r-pill)', padding: '16px', boxShadow: '0 14px 38px -8px rgba(111,105,190,.66)', pointerEvents: 'auto' }}>{tr('Kom i gang', 'Get started')}</button>
          <button onClick={onDone} className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer',
            width: '100%', marginTop: 14, fontFamily: 'var(--font-ui)', fontSize: 14.5, fontWeight: 500, color: 'rgba(255,255,255,.9)', pointerEvents: 'auto' }}>
            {tr('Jeg har allerede en konto', 'I already have an account')}</button>
        </div>
        <div style={{ flex: .42 }} />
      </div>
    </div>
  );
}

/* ===================== SESSION DETAIL (3D) ===================== */
function SessionDetail({ session = {}, onBack, onPlay, onBreath, mode = 'night' }) {
  const day = mode !== 'night';
  const s = { title: 'Morgenfokus', scene: 'forest', cat: 'Pust & tilstedeværelse',
    dur: '10 min', level: 'Nybegynner', instr: 'Ingrid Solberg', role: 'pustelærer',
    tags: ['Fokus', 'Pust', 'Morgen'], ...session };
  const TAG_EN = { 'Fokus': 'Focus', 'Pust': 'Breath', 'Morgen': 'Morning', 'Ro': 'Calm', 'Energi': 'Energy', 'Nybegynner': 'Beginner' };
  const [fav, setFav] = React.useState(false);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <NatureBg scene={s.scene} scrim="soft" />
      {/* floating 3D pills */}
      <TiltScene max={9}>
        <Parallax depth={30} z={40} style={{ top: '20%', right: '9%' }}>
          <GlassPill icon="droplet" label={tr('Pust', 'Breath')} progress={78} accent="#9CE8B4" delay={0} />
        </Parallax>
        <Parallax depth={20} z={20} style={{ top: '40%', left: '8%' }}>
          <GlassPill icon="sprout" label={tr('Ro', 'Calm')} progress={64} accent="#8FB9E8" delay={1.2} />
        </Parallax>
        <Parallax depth={26} z={30} style={{ top: '14%', right: '34%' }}>
          <GlassPill icon="sun" label={tr('Energi', 'Energy')} progress={88} accent="#E8CF8F" delay={2.1} />
        </Parallax>
      </TiltScene>

      {/* top controls */}
      <div style={{ position: 'absolute', top: 54, left: 22, right: 22, display: 'flex',
        justifyContent: 'space-between', zIndex: 30 }}>
        <BackBtn onClick={onBack} />
        <button onClick={() => setFav(f => !f)} className="vibe-press" style={{ width: 40, height: 40, borderRadius: '50%',
          cursor: 'pointer', background: 'rgba(255,255,255,.9)', border: 'none', display: 'grid', placeItems: 'center' }}>
          <Icon name="heart" size={19} color={fav ? '#CE8A8A' : 'var(--ink-2)'} style={fav ? { fill: '#CE8A8A' } : {}} />
        </button>
      </div>

      {/* frosted bottom sheet */}
      <div className="screen-rise" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 25,
        background: day ? 'rgba(247,249,252,.86)' : 'rgba(14,20,38,.86)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: '22px 22px 30px',
        borderTop: day ? '1px solid rgba(255,255,255,.5)' : '1px solid rgba(255,255,255,.08)',
        boxShadow: '0 -10px 40px rgba(8,12,24,.3)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--accent-soft)',
          border: '1px solid var(--accent-bd)', borderRadius: 'var(--r-pill)', padding: '7px 14px', marginBottom: 14 }}>
          <Icon name="hand" size={16} color="var(--accent)" />
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: 'var(--accent)', whiteSpace: 'nowrap' }}>{tr('Enkel · ', 'Easy · ')}{tr(s.level, TAG_EN[s.level] || s.level)}</span>
        </div>
        <SerifT size={30} style={{ color: 'var(--ink)' }}>{s2title(s.title)}</SerifT>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-3)', marginTop: 4 }}>{s.cat === 'Pust & tilstedeværelse' ? tr(s.cat, 'Breath & presence') : s2cat(s.cat)} · {s.dur}</div>

        <div style={{ display: 'flex', gap: 9, marginTop: 14, flexWrap: 'wrap' }}>
          {s.tags.map(t => (
            <span key={t} style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 500, color: 'var(--ink-2)',
              background: 'var(--surface)', border: '1px solid var(--hairline)', borderRadius: 'var(--r-pill)', padding: '7px 14px' }}>{tr(t, TAG_EN[t] || t)}</span>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginTop: 16 }}>
          <Avatar name={s.instr} size={40} />
          <div>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14, color: 'var(--ink)' }}>{s.instr}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)' }}>{s2role(s.role)}</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
          <button onClick={onPlay} className="vibe-press" style={{ flex: 1, border: 'none', cursor: 'pointer',
            fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15.5, color: 'var(--on-brand)', background: 'var(--grad-brand)',
            borderRadius: 'var(--r-pill)', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
            boxShadow: 'var(--sh-glow)' }}>
            <Icon name="play" size={17} color="var(--on-brand)" /> {tr('Start økt', 'Start session')}</button>
        </div>
      </div>
    </div>
  );
}

/* (BreathPlayer + breath hub now live in breath.jsx) */

/* ===================== COURSES (kurs + instruktører) ===================== */
function Courses({ onBack, onOpenCourse, onOpenVideo, onOpenIntro }) {
  const CAT = {
    'Alle':       { ic: 'layout-grid',     c: 'var(--c-guide)',    bg: 'var(--c-guide-bg)' },
    'Meditasjon': { ic: 'flower-2',        c: 'var(--c-presence)', bg: 'var(--c-presence-bg)' },
    'Yoga':       { ic: 'person-standing', c: 'var(--c-move)',     bg: 'var(--c-move-bg)' },
    'Søvn':       { ic: 'moon',            c: 'var(--c-rest)',     bg: 'var(--c-rest-bg)' },
    'Pust':       { ic: 'wind',            c: 'var(--c-breath)',   bg: 'var(--c-breath-bg)' },
  };
  const cats = ['Alle', 'Meditasjon', 'Yoga', 'Søvn', 'Pust'];
  const series = [
    { type: 'serie', title: 'Ro i en travel hverdag', instr: 'Marit Lien', role: 'mindfulness-veileder', scene: 'fjord', n: 8, cat: 'Meditasjon' },
    { type: 'serie', title: 'Yoga for nybegynnere', instr: 'Henrik Dahl', role: 'yogainstruktør', scene: 'forest', n: 12, cat: 'Yoga' },
    { type: 'serie', title: 'Bedre søvn på 14 dager', instr: 'Tomas Berg', role: 'søvnforsker', scene: 'aurora', n: 14, cat: 'Søvn' },
    { type: 'serie', title: 'Pusten som anker', instr: 'Ingrid Solberg', role: 'pustelærer', scene: 'fjord', n: 6, cat: 'Pust' },
    { type: 'serie', title: 'Nærvær i hverdagen', instr: 'Marit Lien', role: 'mindfulness-veileder', scene: 'forest', n: 10, cat: 'Meditasjon' },
    { type: 'serie', title: 'Morgenyoga ved fjorden', instr: 'Henrik Dahl', role: 'yogainstruktør', scene: 'mountain', n: 7, cat: 'Yoga' },
    { type: 'serie', title: 'Kveldsro & innsovning', instr: 'Tomas Berg', role: 'søvnforsker', scene: 'sunset', n: 9, cat: 'Søvn' },
  ];
  const okter = [
    { type: 'okt', title: 'Morgenpust', instr: 'Ingrid Solberg', role: 'pustelærer', scene: 'forest', dur: '8 min', cat: 'Pust' },
    { type: 'okt', title: 'Stille nærvær', instr: 'Marit Lien', role: 'mindfulness-veileder', scene: 'aurora', dur: '12 min', cat: 'Meditasjon' },
    { type: 'okt', title: 'Solhilsen ved daggry', instr: 'Henrik Dahl', role: 'yogainstruktør', scene: 'mountain', dur: '15 min', cat: 'Yoga' },
    { type: 'okt', title: 'Innsovning', instr: 'Tomas Berg', role: 'søvnforsker', scene: 'aurora', dur: '20 min', cat: 'Søvn' },
    { type: 'okt', title: 'Kveldsmeditasjon', instr: 'Marit Lien', role: 'mindfulness-veileder', scene: 'sunset', dur: '14 min', cat: 'Meditasjon' },
    { type: 'okt', title: 'Pust deg rolig', instr: 'Ingrid Solberg', role: 'pustelærer', scene: 'fjord', dur: '6 min', cat: 'Pust' },
  ];
  const list = series;
  const [seg, setSeg] = React.useState('Serier');
  const [cat, setCat] = React.useState('Alle');
  const source = seg === 'Serier' ? series : okter;
  const rows = cat === 'Alle' ? source : source.filter(c => c.cat === cat);
  // unique kursholdere for the rotating carousel — basert på aktiv fane (serier ↔ enkeltøkter)
  const instructors = [];
  source.forEach(c => { let it = instructors.find(i => i.name === c.instr); if (!it) { it = { name: c.instr, role: c.role, scene: c.scene, n: 0, first: c }; instructors.push(it); } it.n += 1; });
  const [ci, setCi] = React.useState(0);
  const [cpaused, setCpaused] = React.useState(false);
  const cdir = React.useRef(1);
  const cresume = React.useRef(null);
  const creduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // same calm snap carousel as the home: auto-advance one card, ping-pong at ends, pause on touch
  React.useEffect(() => {
    if (creduce || cpaused) return;
    const id = setInterval(() => setCi(p => { let d = cdir.current; if (p + d > instructors.length - 1) d = -1; else if (p + d < 0) d = 1; cdir.current = d; return p + d; }), 5400);
    return () => clearInterval(id);
  }, [cpaused, creduce, instructors.length]);
  const cHold = () => { setCpaused(true); if (cresume.current) clearTimeout(cresume.current); cresume.current = setTimeout(() => setCpaused(false), 9000); };
  const cJump = (k) => { cHold(); cdir.current = k > ci ? 1 : -1; setCi(k); };
  /* Vibe Final: sveip karusellen med fingeren — følger fingeren, lander mykt på nærmeste kort */
  const [cdx, setCdx] = React.useState(0);
  const cdrag = React.useRef(null); const cSup = React.useRef(0);
  const cDown = (e) => { cHold(); if (!window.FI_POP) return; cdrag.current = { x: e.clientX, dx: 0, moved: false }; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {} };
  const cMove = (e) => { const d = cdrag.current; if (!d) return; let dx = e.clientX - d.x;
    if ((ci === 0 && dx > 0) || (ci === instructors.length - 1 && dx < 0)) dx *= .35;
    d.dx = dx; if (Math.abs(dx) > 5) d.moved = true; setCdx(dx); };
  const cUp = () => { const d = cdrag.current; if (!d) return; cdrag.current = null; setCdx(0);
    if (d.moved) cSup.current = Date.now();
    if (Math.abs(d.dx) > 36) { const steps = Math.max(1, Math.round(Math.abs(d.dx) / 136)); cJump(Math.max(0, Math.min(instructors.length - 1, ci + (d.dx < 0 ? steps : -steps)))); } };
  return (
    <Scroll>
      <TopBar title={tr('kurs', 'courses')} onBack={onBack} />
      <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-3)', margin: '-6px 0 14px' }}>
        {seg === 'Serier' ? tr('Serier med anerkjente norske veiledere.', 'Series with renowned Norwegian guides.') : tr('Frittstående økter du kan ta når som helst.', 'Standalone sessions you can take anytime.')}</p>

      <GlassSeg value={seg} onChange={(t) => { setSeg(t); setCi(0); }} style={{ marginBottom: 18 }}
        options={[{ id: 'Serier', label: tr('Serier', 'Series'), icon: 'layers' }, { id: 'Enkeltøkter', label: tr('Enkeltøkter', 'Single sessions'), icon: 'circle-play' }]} />

      {/* kursholder-karusell — vises for begge faner, kun veiledere med innhold i valgt fane */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ marginLeft: -22, marginRight: -22, overflow: 'hidden', ...(window.FI_POP ? { padding: '14px 0 40px', margin: '-14px -22px -34px', touchAction: 'pan-y', cursor: cdrag.current ? 'grabbing' : 'grab' } : {}) }}
          onPointerDown={cDown} onPointerMove={cMove} onPointerUp={cUp} onPointerCancel={cUp}>
          <div style={{ display: 'flex', gap: 12, width: 'max-content', transform: `translateX(${116 - ci * 136 + cdx}px)`,
            transition: creduce || cdrag.current ? 'none' : (window.FI_POP ? 'transform 780ms cubic-bezier(.22,1.12,.36,1)' : 'transform 1100ms var(--ease-calm)') }}>
            {instructors.map((it, k) => {
              const active = k === ci;
              return (
                <div key={it.name} onClick={() => { if (Date.now() - cSup.current < 350) return; cJump(k); it.first.type === 'okt' ? (onOpenVideo && onOpenVideo(it.first)) : onOpenCourse(it.first); }} style={{ width: 124, flex: '0 0 auto', cursor: 'pointer',
                  transform: active ? 'scale(1)' : 'scale(.9)', opacity: active ? 1 : .55,
                  transition: creduce ? 'none' : 'transform 1100ms var(--ease-calm), opacity 1100ms var(--ease-calm)' }}>
                  <div style={(window.fiFrame && active ? window.fiFrame : (x => x))({ position: 'relative', height: 152, borderRadius: 18, overflow: 'hidden',
                    boxShadow: active ? 'var(--sh-md)' : 'var(--sh-sm)', border: '1px solid rgba(255,255,255,.14)' })}>
                    <Photo scene={it.scene} kenburns={active} style={{ position: 'absolute', inset: 0 }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.92) 8%, rgba(8,12,24,.24) 56%, transparent)' }} />
                    <div style={{ position: 'absolute', left: 11, right: 11, bottom: 11, color: '#fff' }}>
                      <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 8.5, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,.82)' }}>{s2cat(it.first.cat)}</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, lineHeight: 1.05, marginTop: 3 }}>{it.name}</div>
                      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'rgba(255,255,255,.8)', marginTop: 3 }}>{it.n} {seg === 'Serier' ? tr('kurs', 'courses') : tr(it.n === 1 ? 'økt' : 'økter', it.n === 1 ? 'session' : 'sessions')}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 10 }}>
          {instructors.map((it, k) => (
            <button key={it.name} onClick={() => cJump(k)} aria-label={tr('gå til ' + it.name, 'go to ' + it.name)} className="vibe-press"
              style={{ height: 6, width: k === ci ? 18 : 6, borderRadius: 'var(--r-pill)', border: 'none', cursor: 'pointer', padding: 0,
                background: k === ci ? 'var(--brand-violet)' : 'var(--hairline)', transition: creduce ? 'none' : 'width 700ms var(--ease-calm), background 700ms var(--ease-calm)' }} />
          ))}
        </div>
      </div>

      {/* Final: VIBE Intro (tidligere helhetlig helse-lynkurs) — vises bare når onOpenIntro er gitt */}
      {onOpenIntro && seg === 'Serier' && (
        <div onClick={onOpenIntro} className="vibe-press" role="button" tabIndex={0} style={fiPop({ position: 'relative', overflow: 'hidden', borderRadius: 22, height: 118, marginBottom: 18, cursor: 'pointer', boxShadow: '0 22px 36px -20px rgba(110,100,190,.7), 0 10px 20px -12px rgba(16,28,60,.35), inset 0 1px 0 rgba(255,255,255,.4)' })}>
          <Photo scene="aurora" kenburns style={{ position: 'absolute', inset: 0 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(10,14,34,.82) 0%, rgba(10,14,34,.45) 60%, rgba(10,14,34,.2))' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px' }}>
            <span style={{ flex: '0 0 auto', width: 58, height: 58, display: 'grid', placeItems: 'center' }}><CourseNarrator size={58} /></span>
            <div style={{ flex: 1, minWidth: 0, color: '#fff' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,.85)', whiteSpace: 'nowrap' }}><Icon name="unlock" size={11} color="rgba(255,255,255,.85)" />{tr('Gratis · Start med VIBE', 'Free · Start with VIBE')}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, marginTop: 4, lineHeight: 1.1, whiteSpace: 'nowrap' }}>VIBE Intro</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'rgba(255,255,255,.82)', marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr('Vanens kraft – små steg, stor effekt', 'The power of habit – small steps, big effect')}</div>
            </div>
            <Icon name="chevron-right" size={18} color="rgba(255,255,255,.85)" />
          </div>
        </div>
      )}

      {/* kategorier — under karusellen */}
      <div className="vibe-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 18, paddingBottom: 2 }}>
        {cats.map(k => {
          const m = CAT[k]; const on = cat === k;
          return (
            <GlassChip key={k} dark="auto" on={on} icon={m.ic} onClick={() => setCat(k)}>{s2cat(k)}</GlassChip>
          );
        })}
      </div>

      <div key={seg + cat} style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 4, animation: creduce ? 'none' : 'swap 360ms var(--ease-calm)' }}>
        {rows.map(c => {
          const m = CAT[c.cat] || CAT['Alle'];
          const isOkt = c.type === 'okt';
          return (
            <div key={c.title} onClick={() => isOkt ? (onOpenVideo && onOpenVideo(c)) : onOpenCourse(c)} className="vibe-press" style={fiPop({ display: 'flex', gap: 14,
              alignItems: 'center', background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 18, padding: 12,
              boxShadow: 'var(--sh-sm), inset 0 1px 0 rgba(255,255,255,.6)', cursor: 'pointer' })}>
              <div style={{ position: 'relative', width: 78, height: 70, flex: '0 0 auto', borderRadius: 14, boxShadow: window.FI_POP ? '0 8px 16px -8px rgba(8,14,30,.55), inset 0 1px 0 rgba(255,255,255,.45)' : '0 6px 16px rgba(24,40,72,.16)' }}>
                <Photo scene={c.scene} radius={14} style={{ position: 'absolute', inset: 0 }} />
                {isOkt && (
                  <span style={{ position: 'absolute', inset: 0, margin: 'auto', width: 32, height: 32, borderRadius: '50%', display: 'grid', placeItems: 'center',
                    background: 'var(--grad-brand)', border: '1px solid rgba(255,255,255,.55)', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.4)' }}>
                    <svg viewBox="0 0 24 24" width={13} height={13} fill="#fff" style={{ marginLeft: 1 }}><path d="M8 5v14l11-7z" /></svg></span>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
                  <Icon name={m.ic} size={12} color={m.c} />
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: m.c }}>{s2cat(c.cat)}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15, color: 'var(--ink)' }}>{s2title(c.title)}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>{c.instr} · {s2role(c.role)}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 4 }}>
                  <Icon name={isOkt ? 'clock' : 'layers'} size={12} color="var(--ink-3)" />{isOkt ? c.dur + ' · ' + tr('enkeltvideo', 'single video') : c.n + ' ' + tr('episoder', 'episodes')}</div>
              </div>
              <Icon name="chevron-right" size={18} color="var(--ink-3)" />
            </div>
          );
        })}
      </div>
    </Scroll>
  );
}

/* ===================== COURSE DETAIL ===================== */
function CourseDetail({ course = {}, onBack, onPlay }) {
  const c = { title: 'Ro i en travel hverdag', instr: 'Marit Lien', role: 'mindfulness-veileder', scene: 'fjord', n: 8, ...course };
  const [cvid, setCvid] = React.useState(true);
  const eps = Array.from({ length: c.n }, (_, i) => ({
    n: i + 1, t: ['Komme til ro', 'Pusten som anker', 'Kroppsskanning', 'Møte tanker', 'Mykne skuldrene',
      'Stillhet', 'Takknemlighet', 'Kveldsro', 'Naturlyder', 'Fokusøkt', 'Energi', 'Avslutning', 'Refleksjon', 'Videre'].map(x => s2title(x))[i],
    d: `${8 + (i % 7)} min` }));
  const totalMin = eps.reduce((s, e) => s + parseInt(e.d, 10), 0);
  const acc = 'var(--brand-violet)';
  const tagIcon = ({ 'Meditasjon': 'flower-2', 'Yoga': 'person-standing', 'Søvn': 'moon', 'Pust': 'wind', 'Bevegelse': 'person-standing', 'Lyd': 'audio-lines', 'Energi': 'sun' })[c.cat] || 'layers';
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto' }}>
        <MediaBanner scene={c.scene} height={300} title={c.title}
          scrim="linear-gradient(to top, var(--cream) 4%, rgba(245,243,238,.82) 20%, rgba(245,243,238,.32) 38%, rgba(10,14,28,.2) 70%, rgba(10,14,28,.36))">
          <div style={{ position: 'absolute', top: 54, left: 22, zIndex: 4 }}><BackBtn onClick={onBack} /></div>
          <div style={{ position: 'absolute', left: 22, right: 22, bottom: 22, color: 'var(--ink)', zIndex: 4 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 14px 4px 4px', borderRadius: 'var(--r-pill)', background: 'rgba(255,255,255,.68)',
              backdropFilter: 'blur(20px) saturate(1.3)', WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
              border: '1px solid rgba(255,255,255,.7)', boxShadow: '0 8px 22px -10px rgba(10,14,28,.5), inset 0 1px 0 rgba(255,255,255,.7)' }}>
              <span style={{ width: 24, height: 24, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
                background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, var(--brand-violet) 10%, #fff) 56%, color-mix(in srgb, var(--brand-violet) 26%, #fff) 100%)', boxShadow: '0 6px 14px -4px color-mix(in srgb, var(--brand-violet) 55%, transparent), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, var(--brand-violet) 22%, transparent)' }}>
                <Icon name={tagIcon} size={12} color="var(--brand-violet)" /></span>
              <Eyb style={{ color: 'var(--brand-violet)' }}>{c.n} {tr('episoder · serie', 'episodes · series')}</Eyb></span>
            <SerifT size={30} style={{ marginTop: 8, textShadow: '0 1px 10px rgba(245,243,238,.7)' }}>{s2title(c.title)}</SerifT>
          </div>
        </MediaBanner>
        <div style={{ padding: '6px 22px 40px' }}>
          {/* ---- at-a-glance stats (same cards as the veileder-profil) ---- */}
          <GlassStats style={{ marginTop: 14 }} items={[[c.n, c.n === 1 ? tr('episode', 'episode') : tr('episoder', 'episodes')], [totalMin, tr('minutter', 'minutes')], [tr('Alle', 'All'), tr('nivå', 'level')]]} />

          {/* ---- primary CTA: start the series ---- */}
          <button onClick={() => onPlay({ title: eps[0] ? eps[0].t : c.title, dur: eps[0] ? eps[0].d : '10 min', n: 1 })} className="vibe-press"
            style={{ width: '100%', marginTop: 16, border: 'none', cursor: 'pointer', background: 'var(--grad-brand)',
              color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: '15px', fontFamily: 'var(--font-ui)', fontWeight: 600,
              fontSize: 15, boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
            <svg viewBox="0 0 24 24" width={16} height={16} fill="var(--on-brand)"><path d="M8 5v14l11-7z" /></svg> {tr('Start serien', 'Start the series')}</button>

          {/* ---- pull quote ---- */}
          <div style={{ display: 'flex', gap: 13, margin: '24px 2px 2px' }}>
            <div style={{ width: 3, borderRadius: 3, background: acc, flex: '0 0 auto' }} />
            <SerifT italic size={19} style={{ color: 'var(--ink-2)' }}>«{c.quote || tr('Ro er ikke fravær av travelhet — det er måten du møter den på.', 'Calm isn’t the absence of busyness — it’s the way you meet it.')}»</SerifT>
          </div>

          {/* ---- about the series + goal ---- */}
          <Eyb style={{ margin: '24px 0 10px' }}>{tr('om serien', 'about the series')}</Eyb>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, lineHeight: 1.62, color: 'var(--ink-2)', margin: 0 }}>
            {c.about || tr('En rolig serie som tar deg gjennom enkle pusteteknikker og myke bevegelser. Målet er at du etter hver økt kjenner deg litt roligere, mindre spent og mer til stede i din egen hverdag.', 'A calm series that takes you through simple breathing techniques and soft movements. The goal is that after each session you feel a little calmer, less tense and more present in your everyday life.')}</p>

          {/* ---- what you'll gain ---- */}
          <Eyb style={{ margin: '24px 0 10px' }}>{tr('dette får du', 'what you get')}</Eyb>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {(c.gains || [tr('Roligere pust', 'Calmer breath'), tr('Mindre stress', 'Less stress'), tr('Bedre søvn', 'Better sleep'), tr('Mer nærvær', 'More presence')]).map((g, k) => (
              <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '12px 14px', borderRadius: 18,
                background: 'rgba(255,255,255,.72)', border: '1px solid rgba(255,255,255,.9)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
                boxShadow: '0 8px 22px rgba(20,28,48,.08), inset 0 1px 0 rgba(255,255,255,.7)',
                fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, color: 'var(--ink-1)' }}>
                <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--grad-brand)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
                  <Icon name="check" size={12} color="#fff" /></span>{g}</span>
            ))}
          </div>

          {/* ---- about the guide ---- */}
          <Eyb style={{ margin: '26px 0 12px' }}>{tr('om veilederen', 'about the guide')}</Eyb>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
            <Avatar name={c.instr} size={56} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 16, color: 'var(--ink)' }}>{c.instr}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', marginTop: 2 }}>{s2role(c.role)}</div>
            </div>
          </div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, lineHeight: 1.62, color: 'var(--ink-2)', margin: '0 0 14px' }}>
            {c.bio || tr(c.instr.split(' ')[0] + ' er ' + c.role + ' med over ti års erfaring innen pust, yoga og mindfulness. Med en varm og rolig stil gjør hen det enkelt å lande – uansett hvor du er i livet.', c.instr.split(' ')[0] + ' is a ' + s2role(c.role) + ' with over ten years of experience in breath, yoga and mindfulness. With a warm, calm style they make it easy to land – wherever you are in life.')}</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {(c.creds || [tr('10+ års erfaring', '10+ years’ experience'), tr('Pust & yoga', 'Breath & yoga'), tr('5 serier på VIBE', '5 series on VIBE')]).map((cr, k) => (
              <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '10px 14px', borderRadius: 'var(--r-pill)',
                background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs)',
                fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: acc, flex: '0 0 auto' }} />{cr}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================== VIDEO DETAIL (enkelt video — ingen episoder) ===================== */
function VideoDetail({ video = {}, onBack, onPlay }) {
  const v = { title: 'Morgenpust', instr: 'Ingrid Solberg', role: 'pustelærer', scene: 'forest', dur: '8 min', cat: 'Pust', ...video };
  const acc = 'var(--brand-violet)';
  const durMin = parseInt(v.dur, 10) || 8;
  const tagIcon = ({ 'Meditasjon': 'flower-2', 'Yoga': 'person-standing', 'Søvn': 'moon', 'Pust': 'wind', 'Bevegelse': 'person-standing', 'Lyd': 'audio-lines', 'Energi': 'sun' })[v.cat] || 'circle-play';
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto' }}>
        <MediaBanner scene={v.scene} height={300} title={v.title}
          scrim="linear-gradient(to top, var(--cream) 4%, rgba(245,243,238,.82) 20%, rgba(245,243,238,.32) 38%, rgba(10,14,28,.2) 70%, rgba(10,14,28,.36))">
          <div style={{ position: 'absolute', top: 54, left: 22, zIndex: 4 }}><BackBtn onClick={onBack} /></div>
          <div style={{ position: 'absolute', left: 22, right: 22, bottom: 22, color: 'var(--ink)', zIndex: 4 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 14px 4px 4px', borderRadius: 'var(--r-pill)', background: 'rgba(255,255,255,.68)',
              backdropFilter: 'blur(20px) saturate(1.3)', WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
              border: '1px solid rgba(255,255,255,.7)', boxShadow: '0 8px 22px -10px rgba(10,14,28,.5), inset 0 1px 0 rgba(255,255,255,.7)' }}>
              <span style={{ width: 24, height: 24, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
                background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, var(--brand-violet) 10%, #fff) 56%, color-mix(in srgb, var(--brand-violet) 26%, #fff) 100%)', boxShadow: '0 6px 14px -4px color-mix(in srgb, var(--brand-violet) 55%, transparent), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, var(--brand-violet) 22%, transparent)' }}>
                <Icon name={tagIcon} size={12} color="var(--brand-violet)" /></span>
              <Eyb style={{ color: 'var(--brand-violet)' }}>{s2cat(v.cat)} {tr('· enkeltvideo', '· single video')}</Eyb></span>
            <SerifT size={30} style={{ marginTop: 8, textShadow: '0 1px 10px rgba(245,243,238,.7)' }}>{s2title(v.title)}</SerifT>
          </div>
        </MediaBanner>
        <div style={{ padding: '6px 22px 40px' }}>
          {/* ---- at-a-glance stats ---- */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginTop: 14 }}>
            {[['1', tr('økt', 'session')], [durMin, tr('minutter', 'minutes')], [tr('Alle', 'All'), tr('nivå', 'level')]].map(([n, label], k) => (
              <div key={k} style={{ background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 16,
                boxShadow: 'var(--sh-sm)', padding: '13px 8px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 25, lineHeight: 1, color: 'var(--ink)' }}>{n}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 6 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* ---- primary CTA: play the video ---- */}
          <button onClick={() => onPlay(v)} className="vibe-press"
            style={{ width: '100%', marginTop: 16, border: 'none', cursor: 'pointer', background: 'var(--grad-brand)',
              color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: '15px', fontFamily: 'var(--font-ui)', fontWeight: 600,
              fontSize: 15, boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
            <svg viewBox="0 0 24 24" width={16} height={16} fill="var(--on-brand)"><path d="M8 5v14l11-7z" /></svg> {tr('Se nå', 'Watch now')}</button>

          {/* ---- pull quote ---- */}
          <div style={{ display: 'flex', gap: 13, margin: '24px 2px 2px' }}>
            <div style={{ width: 3, borderRadius: 3, background: acc, flex: '0 0 auto' }} />
            <SerifT italic size={19} style={{ color: 'var(--ink-2)' }}>«{v.quote || tr('Noen minutter med pust kan endre hele dagen.', 'A few minutes of breath can change the whole day.')}»</SerifT>
          </div>

          {/* ---- about the session ---- */}
          <Eyb style={{ margin: '24px 0 10px' }}>{tr('om økten', 'about the session')}</Eyb>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, lineHeight: 1.62, color: 'var(--ink-2)', margin: 0 }}>
            {v.about || tr('En kort, frittstående økt du kan ta når du trenger den. Følg med og pust i takt – på noen få minutter lander du i kroppen og finner roen igjen.', 'A short, standalone session you can take whenever you need it. Follow along and breathe in time – in a few minutes you land in your body and find calm again.')}</p>

          {/* ---- what you'll gain ---- */}
          <Eyb style={{ margin: '24px 0 10px' }}>{tr('dette får du', 'what you get')}</Eyb>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {(v.gains || [tr('Roligere pust', 'Calmer breath'), tr('Mindre stress', 'Less stress'), tr('Klarere hode', 'A clearer head'), tr('Mer nærvær', 'More presence')]).map((g, k) => (
              <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '12px 14px', borderRadius: 18,
                background: 'rgba(255,255,255,.72)', border: '1px solid rgba(255,255,255,.9)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
                boxShadow: '0 8px 22px rgba(20,28,48,.08), inset 0 1px 0 rgba(255,255,255,.7)',
                fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, color: 'var(--ink-1)' }}>
                <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--grad-brand)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
                  <Icon name="check" size={12} color="#fff" /></span>{g}</span>
            ))}
          </div>

          {/* ---- about the guide ---- */}
          <Eyb style={{ margin: '26px 0 12px' }}>{tr('om veilederen', 'about the guide')}</Eyb>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
            <Avatar name={v.instr} size={56} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 16, color: 'var(--ink)' }}>{v.instr}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', marginTop: 2 }}>{s2role(v.role)}</div>
            </div>
          </div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, lineHeight: 1.62, color: 'var(--ink-2)', margin: '0 0 14px' }}>
            {v.bio || tr(v.instr.split(' ')[0] + ' er ' + v.role + ' med over ti års erfaring innen pust, yoga og mindfulness. Med en varm og rolig stil gjør hen det enkelt å lande – uansett hvor du er i livet.', v.instr.split(' ')[0] + ' is a ' + s2role(v.role) + ' with over ten years of experience in breath, yoga and mindfulness. With a warm, calm style they make it easy to land – wherever you are in life.')}</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {(v.creds || [tr('10+ års erfaring', '10+ years’ experience'), tr('Pust & yoga', 'Breath & yoga'), tr('5 serier på VIBE', '5 series on VIBE')]).map((cr, k) => (
              <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '10px 14px', borderRadius: 'var(--r-pill)',
                background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs)',
                fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: acc, flex: '0 0 auto' }} />{cr}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================== LIBRARY (mitt bibliotek) ===================== */
function Library({ onBack, onOpen, nav }) {
  const [tab, setTab] = React.useState('Favoritter');
  const [catFilter, setCatFilter] = React.useState(null);
  const [, setFavTick] = React.useState(0);
  React.useEffect(() => { const h = () => setFavTick(x => x + 1); window.addEventListener('vibefav', h); return () => window.removeEventListener('vibefav', h); }, []);
  const libReduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CAT = {
    'Kurs': { ic: 'graduation-cap', c: 'var(--c-guide)' },
    'Lyd':  { ic: 'audio-lines',    c: 'var(--c-sound)' },
    'Søvn': { ic: 'moon',           c: 'var(--c-rest)' },
    'Pust': { ic: 'wind',           c: 'var(--c-breath)' },
  };
  const data = {
    Favoritter: [['Morgenfokus', 'forest', '10 min', 'Pust', 'Ingrid Solberg', 'pustelærer'], ['Kveldsro', 'aurora', '12 min', 'Søvn', 'Tomas Berg', 'søvnforsker'], ['Dype toner', 'bowl', '30 min', 'Lyd', 'Mari Aas', 'lydterapeut'], ['Ro i en travel hverdag', 'fjord', '8 episoder', 'Kurs', 'Marit Lien', 'mindfulness-veileder']],
    Nedlastet: [['Dyp hvile', 'aurora', '20 min', 'Søvn', 'Tomas Berg', 'søvnforsker'], ['Skogsbad', 'forest', '15 min', 'Pust', 'Ingrid Solberg', 'pustelærer'], ['Syngeskål-bad', 'bowl', '24 min', 'Lyd', 'Mari Aas', 'lydterapeut']],
    Historikk: [['Morgenfokus', 'forest', 'i dag', 'Pust', 'Ingrid Solberg', 'pustelærer'], ['Nattsang', 'aurora', 'i går', 'Søvn', 'Tomas Berg', 'søvnforsker'], ['Yoga for nybegynnere', 'mountain', '12 episoder', 'Kurs', 'Henrik Dahl', 'yogainstruktør']],
  };
  const storeFavs = (typeof vibeFavList === 'function' ? vibeFavList() : []).slice().reverse()
    .map(f => [f.title || 'Favoritt', f.scene || 'aurora', f.dur || '', f.cat || 'Pust', f.instr || 'VIBE', f.role || '']);
  const favTitles = new Set(storeFavs.map(r => r[0]));
  data.Favoritter = [...storeFavs, ...data.Favoritter.filter(r => !favTitles.has(r[0]))];
  const rows = data[tab].filter(it => !catFilter || it[3] === catFilter);
  const TABS = [['Favoritter', 'heart'], ['Nedlastet', 'download'], ['Historikk', 'history']];
  const tabIdx = TABS.findIndex(s => s[0] === tab);
  return (
    <Scroll>
      <TopBar title={tr('bibliotek', 'library')} onBack={onBack} />
      {/* category filter — select to narrow the saved list by Kurs / Lyd / Søvn / Pust */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginBottom: 20 }}>
        {[['Kurs', 'graduation-cap'], ['Lyd', 'audio-lines'], ['Søvn', 'moon'], ['Pust', 'wind']].map(([t, ic]) => {
          const on = catFilter === t;
          return (
            <button key={t} onClick={() => setCatFilter(on ? null : t)} className="vibe-press" aria-pressed={on} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9, border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}>
              <span style={{ width: 58, height: 58, borderRadius: '50%', display: 'grid', placeItems: 'center',
                background: on ? 'linear-gradient(140deg, color-mix(in srgb, var(--accent) 82%, #fff), var(--accent))' : 'linear-gradient(150deg, color-mix(in srgb, var(--accent) 8%, #fff), color-mix(in srgb, var(--accent) 18%, #fff))',
                border: on ? '1px solid rgba(255,255,255,.55)' : '1px solid transparent',
                boxShadow: on ? '0 8px 20px color-mix(in srgb, var(--accent) 42%, transparent), inset 0 1px 0 rgba(255,255,255,.4)' : '0 6px 15px color-mix(in srgb, var(--accent) 26%, transparent), inset 0 1px 0 rgba(255,255,255,.9)',
                transition: 'background .25s var(--ease-calm), box-shadow .25s var(--ease-calm)' }}>
                <Icon name={ic} size={23} color={on ? '#fff' : 'var(--accent)'} /></span>
              <span style={{ fontFamily: 'var(--font-ui)', fontWeight: on ? 700 : 600, fontSize: 13, color: on ? 'var(--accent)' : 'var(--ink)' }}>{s2cat(t)}</span>
            </button>
          );
        })}
      </div>
      {/* saved-list segmented toggle — sliding dark thumb, same control as Kurs (Serier/Enkeltøkter) */}
      <div style={{ position: 'relative', display: 'flex', padding: 4, borderRadius: 'var(--r-pill)', marginBottom: 18,
        background: 'color-mix(in srgb, var(--surface) 55%, transparent)',
        backdropFilter: 'blur(18px) saturate(1.4)', WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
        border: '1px solid var(--hairline)', boxShadow: '0 8px 22px rgba(20,28,48,.12), inset 0 1px 0 rgba(255,255,255,.5)' }}>
        <div aria-hidden style={{ position: 'absolute', top: 4, bottom: 4, left: 4, width: 'calc((100% - 8px) / 3)', borderRadius: 'var(--r-pill)',
          background: 'linear-gradient(180deg, color-mix(in srgb, var(--ink) 78%, #8A93C8), var(--ink))', boxShadow: '0 10px 22px -8px rgba(20,28,48,.55), 0 2px 6px rgba(20,28,48,.18), inset 0 1px 0 rgba(255,255,255,.22), inset 0 -3px 6px rgba(0,0,0,.35)',
          transform: `translateX(${tabIdx * 100}%)`,
          transition: 'transform .42s cubic-bezier(.45,1.08,.45,1)' }} />
        {TABS.map(([t, ic]) => {
          const on = tab === t;
          return (
            <button key={t} onClick={() => setTab(t)} className="vibe-press" style={{ position: 'relative', zIndex: 1, flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              cursor: 'pointer', border: 'none', background: 'transparent', borderRadius: 'var(--r-pill)', padding: '11px 8px',
              fontFamily: 'var(--font-ui)', fontSize: 13.5, fontWeight: 600,
              color: on ? 'var(--cream)' : 'var(--ink-2)', transition: 'color .3s var(--ease-calm)' }}>
              <Icon name={ic} size={15} color={on ? 'var(--cream)' : 'var(--ink-3)'} />{tr(t, { 'Favoritter': 'Favourites', 'Nedlastet': 'Downloaded', 'Historikk': 'History' }[t])}</button>
          );
        })}
      </div>
      <div key={tab + (catFilter || '')} style={{ display: 'flex', flexDirection: 'column', gap: 14, animation: libReduce ? 'none' : 'swap 360ms var(--ease-calm)' }}>
        {rows.length === 0 && (
          <div style={{ textAlign: 'center', padding: '30px 12px', fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-3)' }}>{tr('Ingen lagrede ' + catFilter + '-økter her.', 'No saved ' + s2cat(catFilter) + ' sessions here.')}</div>
        )}
        {rows.map(([t, sc, meta, cat, instr, role], i) => {
          const m = CAT[cat] || CAT['Pust'];
          return (
            <div key={i} onClick={onOpen} className="vibe-press" style={{ display: 'flex', gap: 14, alignItems: 'center',
              background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 18, padding: 12,
              boxShadow: 'var(--sh-sm), inset 0 1px 0 rgba(255,255,255,.6)', cursor: 'pointer' }}>
              <div style={{ position: 'relative', width: 78, height: 70, flex: '0 0 auto', borderRadius: 14, boxShadow: '0 6px 16px rgba(24,40,72,.16)' }}>
                <Photo scene={sc} radius={14} style={{ position: 'absolute', inset: 0 }} />
                <span style={{ position: 'absolute', inset: 0, margin: 'auto', width: 32, height: 32, borderRadius: '50%', display: 'grid', placeItems: 'center',
                  background: 'var(--grad-brand)', border: '1px solid rgba(255,255,255,.55)', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.4)' }}>
                  <svg viewBox="0 0 24 24" width={13} height={13} fill="#fff" style={{ marginLeft: 1 }}><path d="M8 5v14l11-7z" /></svg></span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
                  <Icon name={m.ic} size={12} color={m.c} />
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: m.c }}>{s2cat(cat)}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15, color: 'var(--ink)' }}>{s2title(t)}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>{role ? instr + ' · ' + s2role(role) : instr}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 4 }}>
                  <Icon name={cat === 'Kurs' ? 'layers' : 'clock'} size={12} color="var(--ink-3)" />{tr(meta, meta.replace('episoder', 'episodes').replace('i dag', 'today').replace('i går', 'yesterday'))}</div>
              </div>
              <Icon name="chevron-right" size={18} color="var(--ink-3)" />
            </div>
          );
        })}
      </div>
    </Scroll>
  );
}

/* ===================== SLEEP (søvn) ===================== */
function Sleep({ onBack, onPlay, onOpenSound }) {
  const [timer, setTimer] = React.useState('30 min');
  const [sub, setSub] = React.useState('natur');
  // sleep-fitting modes pulled from the lyd-seksjonen (drop morning energy + focus)
  const natur = (window.SND_NATUR || []).filter(s => s.state !== 'energi');
  const musikk = (window.SND_MUSIKK || []).filter(s => s.state !== 'energi' && s.state !== 'fokus');
  const sounds = sub === 'natur' ? natur : musikk;
  const openSound = (id) => onOpenSound ? onOpenSound(id) : (onPlay && onPlay());
  const slpReduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <NatureBg scene="aurora" scrim="full" moteTone="rgba(150,232,210,.6)" />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '56px 22px 40px', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <BackBtn onClick={onBack} />
          <SerifT size={28} style={{ color: '#fff' }}>{tr('søvn', 'sleep')}</SerifT>
        </div>
        <SerifT size={34} italic style={{ color: '#fff', maxWidth: 240 }}>{tr('god natt, Malin', 'good night, Malin')}</SerifT>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14, color: 'rgba(255,255,255,.78)', margin: '10px 0 22px', maxWidth: 280 }}>
          {tr('Lyd og pust som følger deg trygt inn i søvnen.', 'Sound and breath that guide you safely into sleep.')}</p>

        {/* guided sleep session — a named sleep expert, calming voice + music, one tap to play */}
        <button onClick={onPlay} className="vibe-press" style={{ width: '100%', cursor: 'pointer', ...glass(true),
          borderRadius: 26, padding: 14, display: 'flex', alignItems: 'center', gap: 14, color: '#fff', marginBottom: 24, textAlign: 'left' }}>
          <Photo scene="rest" slotId="sleep-expert" placeholder={tr('portrett · Sofie', 'portrait · Sofie')} radius={'50%'}
            style={{ width: 62, height: 62, flex: '0 0 auto', border: '1px solid rgba(255,255,255,.4)', boxShadow: '0 8px 20px rgba(8,12,24,.4)' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,.7)' }}>{tr('guidet innsovning', 'guided sleep')}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 16, marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr('med Sofie Birkeland', 'with Sofie Birkeland')}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'rgba(255,255,255,.82)', marginTop: 3 }}>{tr('Beroligende stemme & musikk · 20 min', 'Calming voice & music · 20 min')}</div>
          </div>
          <span style={{ width: 48, height: 48, borderRadius: '50%', flex: '0 0 auto', background: 'rgba(255,255,255,.94)', display: 'grid', placeItems: 'center', boxShadow: '0 6px 16px rgba(8,12,24,.34)' }}>
            <span style={{ width: 0, height: 0, borderStyle: 'solid', borderWidth: '8px 0 8px 13px', borderColor: 'transparent transparent transparent #0a0e1c', marginLeft: 3 }} /></span>
        </button>

        <Eyb dark style={{ color: 'rgba(255,255,255,.7)', marginBottom: 10 }}>{tr('lydlandskap', 'soundscape')}</Eyb>
        <GlassSeg dark value={sub} onChange={setSub} style={{ marginBottom: 14 }}
          options={[{ id: 'natur', label: tr('Natur', 'Nature'), icon: 'leaf' }, { id: 'musikk', label: tr('Musikk', 'Music'), icon: 'music' }]} />
        <div key={sub} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24, animation: slpReduce ? 'none' : 'swap 360ms var(--ease-calm)' }}>
          {sounds.map(s => {
            const st = (window.SND_STATE || {})[s.state] || {};
            return <GlassTile key={s.id} icon={s.icon} label={tr(s.name, s.name_en)} sub={st.label ? tr(st.label, st.label_en) : undefined} accent={st.accent || '#8E88DE'} onClick={() => openSound(s.id)} />;
          })}
        </div>

        <Eyb dark style={{ color: 'rgba(255,255,255,.7)', marginBottom: 10 }}>{tr('sovetimer', 'sleep timer')}</Eyb>
        <div style={{ display: 'flex', gap: 8 }}>
          {['15 min', '30 min', '60 min', 'av'].map(t => <GlassChip key={t} on={timer === t} onClick={() => setTimer(t)}>{t === 'av' ? tr('av', 'off') : t}</GlassChip>)}
        </div>
      </div>
    </div>
  );
}

/* ===================== SEARCH ===================== */
function Search({ onBack, onOpen, onAskAI, fi }) {
  const cats = ['Pust', 'Søvn', 'Fokus', 'Bevegelse', 'Lyd', 'Restitusjon'];
  const CAT = {
    'Pust':        { ic: 'wind',        c: 'var(--c-breath)',   bg: 'var(--c-breath-bg)' },
    'Søvn':        { ic: 'moon',        c: 'var(--c-rest)',     bg: 'var(--c-rest-bg)' },
    'Fokus':       { ic: 'target',      c: 'var(--c-presence)', bg: 'var(--c-presence-bg)' },
    'Bevegelse':   { ic: 'activity',    c: 'var(--c-move)',     bg: 'var(--c-move-bg)' },
    'Lyd':         { ic: 'audio-lines', c: 'var(--c-sound)',    bg: 'var(--c-sound-bg)' },
    'Restitusjon': { ic: 'heart-pulse', c: 'var(--c-guide)',    bg: 'var(--c-guide-bg)' },
  };
  const results = [
    { t: 'Morgenfokus', sc: 'forest', m: '10 min', cat: 'Fokus' },
    { t: 'Kveldsro', sc: 'aurora', m: '12 min', cat: 'Søvn' },
    { t: 'Fjellro', sc: 'fjord', m: '15 min', cat: 'Pust' },
    { t: 'Dype toner', sc: 'bowl', m: '30 min', cat: 'Lyd' },
    { t: 'Mykne skuldrene', sc: 'mountain', m: '14 min', cat: 'Bevegelse' },
    { t: 'Hvilepust', sc: 'aurora', m: '9 min', cat: 'Restitusjon' },
  ];
  const [q, setQ] = React.useState('');
  const [cat, setCat] = React.useState(null);
  const ql = q.trim().toLowerCase();
  const shown = results.filter(r => (!cat || r.cat === cat) && (!ql || r.t.toLowerCase().includes(ql) || r.cat.toLowerCase().includes(ql)));
  const heading = ql ? tr('Treff', 'Results') : (cat ? s2cat(cat) : tr('Populært nå', 'Popular now'));
  return (
    <Scroll>
      {/* search field */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
        <BackBtn onClick={onBack} dark={false} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, background: 'var(--surface)',
          borderRadius: 'var(--r-pill)', padding: '11px 16px', boxShadow: 'var(--sh-sm)', border: '1px solid var(--hairline)' }}>
          <Icon name="search" size={18} color="var(--ink-3)" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={tr('Søk i økter, kurs, lyd …', 'Search sessions, courses, sound …')}
            style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--ink)' }} />
          {q && <button onClick={() => setQ('')} aria-label={tr('tøm', 'clear')} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'grid' }}><Icon name="x" size={16} color="var(--ink-3)" /></button>}
        </div>
      </div>

      {/* VIBE AI — describe how you feel, get a suggestion */}
      <button onClick={() => onAskAI && onAskAI()} className="vibe-press" style={fiPop({ width: '100%', textAlign: 'left', cursor: 'pointer',
        border: '1px solid var(--brand-lavender)', borderRadius: 20, padding: 14, display: 'flex', alignItems: 'center', gap: 13,
        background: 'var(--grad-brand-soft)', marginBottom: 24 }, 'color-mix(in srgb, var(--brand-violet) 55%, transparent)', true)}>
        <span style={{ width: 44, height: 44, borderRadius: 14, background: 'var(--grad-brand)', display: 'grid', placeItems: 'center', flex: '0 0 auto', boxShadow: 'var(--sh-glow)', overflow: 'hidden', position: 'relative' }}>
          <span aria-hidden="true" style={{ position: 'absolute', inset: -6, background: 'conic-gradient(from 0deg, transparent, rgba(255,255,255,.55), transparent 55%)', animation: 'vibeOrbit 6s linear infinite', opacity: .7 }} />
          <span style={{ position: 'absolute', inset: 1.5, borderRadius: 12.5, background: 'var(--grad-brand)' }} />
          <img className="vibe-breathe" src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="VIBE AI"
            style={{ position: 'relative', width: 24, height: 24, objectFit: 'contain',
              filter: 'brightness(0) invert(1) drop-shadow(0 1px 3px rgba(40,40,80,.25))' }} /></span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14.5, color: 'var(--ink)' }}>{tr('Spør VIBE AI', 'Ask VIBE AI')}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-2)', marginTop: 2 }}>{tr('Beskriv hvordan du har det – så finner jeg noe som passer.', 'Describe how you feel – and I’ll find something that fits.')}</div>
        </div>
        <Icon name="chevron-right" size={18} color="var(--brand-violet)" />
      </button>

      {/* UTFORSK — tidy 2-column category grid (Lyd & Restitusjon share a row) */}
      <Eyb style={{ marginBottom: 12 }}>{tr('Utforsk', 'Explore')}</Eyb>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 26 }}>
        {cats.map(c => {
          const m = CAT[c]; const on = cat === c;
          if (fi && window.FPuck) return (
            /* Vibe Final: glassflis med farget glød, stor 3D-puck og lys kant */
            <button key={c} onClick={() => setCat(on ? null : c)} className="vibe-press" style={{ position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', textAlign: 'left',
              padding: '11px 12px', borderRadius: 22, border: on ? `1.5px solid color-mix(in srgb, ${m.c} 70%, #fff)` : '1px solid rgba(255,255,255,.75)',
              background: on ? `radial-gradient(120% 140% at 100% 100%, color-mix(in srgb, ${m.c} 34%, transparent), transparent 70%), color-mix(in srgb, var(--surface) 88%, transparent)`
                : `radial-gradient(90% 120% at 100% 100%, color-mix(in srgb, ${m.c} 20%, transparent), transparent 68%), color-mix(in srgb, var(--surface) 76%, transparent)`,
              backdropFilter: 'blur(16px) saturate(1.4)', WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
              boxShadow: `0 20px 32px -18px color-mix(in srgb, ${m.c} ${on ? 85 : 62}%, transparent), 0 8px 16px -10px rgba(16,28,60,.3), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -3px 8px color-mix(in srgb, ${m.c} 12%, transparent)`,
              transition: 'box-shadow .35s var(--ease-calm), background .35s var(--ease-calm)' }}>
              <span aria-hidden style={{ position: 'absolute', left: 10, right: 10, top: 0, height: '46%', borderRadius: '0 0 50% 50%', background: 'linear-gradient(to bottom, rgba(255,255,255,.5), transparent)', pointerEvents: 'none' }} />
              <FPuck icon={m.ic} c={m.c} size={42} iconSize={19} />
              <span style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: on ? m.c : 'var(--ink)', whiteSpace: 'nowrap' }}>{s2cat(c)}</span>
            </button>
          );
          return (
            <button key={c} onClick={() => setCat(on ? null : c)} className="vibe-press" style={(on ? (s => s) : (s => fiPop(s, 'color-mix(in srgb, ' + m.c + ' 50%, transparent)')))({ display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer', textAlign: 'left',
              background: on ? m.bg : 'var(--surface)', border: on ? ('1px solid ' + m.c) : '1px solid var(--hairline)', borderRadius: 16, padding: '12px 14px', boxShadow: on ? 'none' : 'var(--sh-xs)' })}>
              <span style={(on ? (s => s) : (s => fiPuck(s, m.c)))({ width: 34, height: 34, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
                background: on ? `linear-gradient(140deg, color-mix(in srgb, ${m.c} 85%, #fff), ${m.c})` : `linear-gradient(140deg, color-mix(in srgb, ${m.c} 12%, #fff), color-mix(in srgb, ${m.c} 24%, #fff))`,
                boxShadow: on ? `0 6px 15px -3px color-mix(in srgb, ${m.c} 55%, transparent), inset 0 1px 1px rgba(255,255,255,.45)` : `0 4px 11px -2px color-mix(in srgb, ${m.c} 36%, transparent), inset 0 1px 1px rgba(255,255,255,.9)`,
                transition: 'background .25s, box-shadow .25s' })}>
                <Icon name={m.ic} size={17} color={on ? '#fff' : m.c} /></span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, fontWeight: 600, color: on ? m.c : 'var(--ink)' }}>{s2cat(c)}</span>
            </button>
          );
        })}
      </div>

      {/* results */}
      <Eyb style={{ marginBottom: 10 }}>{heading}</Eyb>
      {shown.length ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {shown.map((r, i) => {
            const m = CAT[r.cat];
            if (fi) return (
              /* Vibe Final: glassramme, innfelt bilde med lyssveip, 3D-skygge i kategorifargen */
              <button key={i} onClick={() => onOpen(r)} className="vibe-press" style={{ border: '1px solid rgba(255,255,255,.7)', cursor: 'pointer', padding: 6, width: '100%', textAlign: 'left', display: 'flex', gap: 12, alignItems: 'stretch',
                borderRadius: 24, background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
                boxShadow: `0 22px 38px -20px color-mix(in srgb, ${m.c} 70%, transparent), 0 10px 20px -12px rgba(16,28,60,.3), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -2px 4px rgba(120,150,200,.16)` }}>
                <div style={{ position: 'relative', width: 104, minHeight: 96, flex: '0 0 auto', borderRadius: 18, overflow: 'hidden', boxShadow: '0 8px 16px -8px rgba(8,14,30,.55)' }}>
                  <Photo scene={r.sc} style={{ position: 'absolute', inset: 0 }} />
                  <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '40%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.32), transparent)', animationDelay: (i * .7) + 's', pointerEvents: 'none' }} />
                  <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', background: 'linear-gradient(to top, rgba(8,12,24,.34), rgba(8,12,24,.08))', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.4), inset 0 0 0 1px rgba(255,255,255,.12)', borderRadius: 18 }}>
                    <span style={{ width: 36, height: 36, borderRadius: '50%', display: 'grid', placeItems: 'center', border: '1px solid rgba(255,255,255,.55)',
                      background: 'rgba(255,255,255,.24)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', boxShadow: `0 6px 16px -4px color-mix(in srgb, ${m.c} 80%, transparent), inset 0 1px 0 rgba(255,255,255,.6)` }}>
                      <Icon name="play" size={14} color="#fff" style={{ marginLeft: 2 }} /></span>
                  </div>
                </div>
                <div style={{ flex: 1, minWidth: 0, padding: '6px 8px 6px 0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <span style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 7, padding: '3px 12px 3px 3px', borderRadius: 'var(--r-pill)', background: 'rgba(255,255,255,.7)',
                    boxShadow: `0 6px 14px -8px color-mix(in srgb, ${m.c} 70%, transparent), inset 0 1px 0 #fff`, fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, color: m.c, whiteSpace: 'nowrap' }}>
                    <span style={{ width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'radial-gradient(120% 120% at 32% 24%, #fff, #F3F0F9 52%, #E2DCF0)',
                      boxShadow: `0 3px 8px -2px color-mix(in srgb, ${m.c} 70%, transparent), inset 0 1px 0 #fff` }}><Icon name={m.ic} size={12} color={m.c} /></span>
                    {s2cat(r.cat)}</span>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, color: 'var(--ink)', lineHeight: 1.15, marginTop: 7, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s2title(r.t)}</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>
                      <Icon name="clock" size={12} color="var(--ink-3)" />{r.m}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, whiteSpace: 'nowrap', padding: '5px 10px 5px 12px', borderRadius: 'var(--r-pill)', color: '#fff',
                      background: m.c, boxShadow: `0 6px 14px -6px ${m.c}, inset 0 1px 0 rgba(255,255,255,.35)`, fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600 }}>
                      {tr('Se nå', 'Watch now')}<Icon name="chevron-right" size={13} color="#fff" /></span>
                  </div>
                </div>
              </button>
            );
            return (
              <button key={i} onClick={() => onOpen(r)} className="vibe-press" style={{ border: '1px solid var(--hairline)', cursor: 'pointer', padding: 0, width: '100%',
                borderRadius: 20, overflow: 'hidden', background: 'var(--surface)', boxShadow: 'var(--sh-sm)', textAlign: 'left', display: 'flex' }}>
                {/* full-height image with play overlay */}
                <div style={{ position: 'relative', width: 116, flex: '0 0 auto' }}>
                  <Photo scene={r.sc} style={{ position: 'absolute', inset: 0 }} />
                  <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', background: 'rgba(10,14,28,.24)' }}>
                    <span style={{ width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center',
                      background: 'rgba(255,255,255,.92)', boxShadow: '0 4px 14px rgba(0,0,0,.26)' }}>
                      <Icon name="play" size={15} color="#14233F" /></span>
                  </div>
                </div>
                {/* right panel */}
                <div style={{ flex: 1, padding: '13px 14px', minWidth: 0 }}>
                  {/* frosted-glass category tag with 3D icon puck */}
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '3px 13px 3px 3px', borderRadius: 'var(--r-pill)',
                    background: 'var(--surface)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid var(--hairline)',
                    boxShadow: '0 2px 9px rgba(86,74,128,.12), inset 0 1px 0 rgba(255,255,255,.72)',
                    fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, color: m.c, whiteSpace: 'nowrap' }}>
                    <span style={{ width: 23, height: 23, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
                      background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, var(--brand-violet) 10%, #fff) 56%, color-mix(in srgb, var(--brand-violet) 26%, #fff) 100%)', boxShadow: '0 6px 14px -4px color-mix(in srgb, var(--brand-violet) 55%, transparent), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, var(--brand-violet) 22%, transparent)' }}>
                      <Icon name={m.ic} size={12} color={m.c} /></span>
                    {s2cat(r.cat)}
                  </span>
                  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14.5, color: 'var(--ink)', marginTop: 8, lineHeight: 1.25 }}>{s2title(r.t)}</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)' }}>
                      <Icon name="clock" size={13} color="var(--ink-3)" />{r.m}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, whiteSpace: 'nowrap', flex: '0 0 auto', fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, color: m.c }}>
                      {tr('Se nå', 'Watch now')}<Icon name="chevron-right" size={14} color={m.c} /></span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div style={{ textAlign: 'center', color: 'var(--ink-3)', fontFamily: 'var(--font-ui)', fontSize: 14, padding: '26px 0' }}>{q ? tr('Ingen treff på «' + q + '».', 'No results for “' + q + '”.') : tr('Ingen treff.', 'No results.')}</div>
      )}
    </Scroll>
  );
}

/* ===================== AI CHAT (VIBE AI — higher self) ===================== */
const VIBE_SUGGESTIONS = {
  sleep:   { title: 'Kveldsro', sub: 'Rolig pust for en bedre natts søvn', dur: '8 min', scene: 'aurora', kind: 'session' },
  focus:   { title: 'Morgenfokus', sub: 'Samle sinnet før dagen begynner', dur: '10 min', scene: 'forest', kind: 'session' },
  breath:  { title: 'Pust & nærvær', sub: 'Fire dype pust, hjem til deg selv', dur: '6 min', scene: 'fjord', kind: 'breath' },
  calm:    { title: 'Slipp dagen', sub: 'Mykne skuldrene, løsne tankene', dur: '12 min', scene: 'aurora', kind: 'session' },
  forest:  { title: 'Skogsbad', sub: 'Stillhet blant trærne', dur: '15 min', scene: 'forest', kind: 'session' },
};
const SUG_SUB_EN = {
  'Rolig pust for en bedre natts søvn': 'Calm breath for a better night’s sleep',
  'Samle sinnet før dagen begynner': 'Gather the mind before the day begins',
  'Fire dype pust, hjem til deg selv': 'Four deep breaths, home to yourself',
  'Mykne skuldrene, løsne tankene': 'Soften the shoulders, loosen the thoughts',
  'Stillhet blant trærne': 'Stillness among the trees',
};
function pickSuggestion(text) {
  const t = (text || '').toLowerCase();
  if (/sov|søvn|natt|legge meg|trøtt|våken|insomn/.test(t)) return VIBE_SUGGESTIONS.sleep;
  if (/fokus|konsentr|jobb|distrah|spredt|oppgave/.test(t)) return VIBE_SUGGESTIONS.focus;
  if (/uro|stress|engst|nervøs|press|hjert|panikk|pust/.test(t)) return VIBE_SUGGESTIONS.breath;
  if (/skog|natur|tre|ut\b|tur/.test(t)) return VIBE_SUGGESTIONS.forest;
  return VIBE_SUGGESTIONS.calm;
}

function SuggestionCard({ s, onOpen }) {
  return (
    <button onClick={() => onOpen(s)} className="vibe-press" style={{ display: 'flex', gap: 12, alignItems: 'center',
      width: '100%', textAlign: 'left', cursor: 'pointer', marginTop: 9, marginLeft: 35,
      maxWidth: 'calc(76% + 0px)',
      background: 'var(--surface)',
      backdropFilter: 'blur(9px)', WebkitBackdropFilter: 'blur(9px)',
      border: '1px solid var(--hairline)', borderRadius: 16, padding: 9,
      boxShadow: '0 8px 20px rgba(154,161,219,.22)' }}>
      <div style={{ position: 'relative', width: 56, height: 56, borderRadius: 12, overflow: 'hidden', flex: '0 0 auto' }}>
        <Photo scene={s.scene} style={{ position: 'absolute', inset: 0 }} />
        <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center',
          background: 'rgba(10,14,28,.28)' }}>
          <Icon name={s.kind === 'breath' ? 'wind' : 'play'} size={18} color="#fff" /></div>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14, color: 'var(--ink)' }}>{s2title(s.title)}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2,
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tr(s.sub, SUG_SUB_EN[s.sub])}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'var(--brand-violet)', fontWeight: 600, marginTop: 4,
          display: 'flex', alignItems: 'center', gap: 5 }}>
          <Icon name={s.kind === 'breath' ? 'wind' : 'headphones'} size={12} color="var(--brand-violet)" />
          {s.kind === 'breath' ? tr('pusteøvelse', 'breathing exercise') : tr('økt', 'session')} · {s.dur}</div>
      </div>
      <Icon name="chevron-right" size={18} color="var(--ink-3)" />
    </button>
  );
}

function AIChat({ onBack, seed, onOpenSession, onOpenBreath, mode = 'night' }) {
  const day = mode !== 'night';
  const hdrInk = day ? '#14233F' : '#fff';
  const hdrSub = day ? '#39496A' : 'rgba(255,255,255,.78)';
  const hdrShadow = day ? '0 1px 10px rgba(255,255,255,.5)' : '0 1px 8px rgba(0,0,0,.25)';
  const greeting = { role: 'ai',
    text: tr('Hei, Malin. Pust inn – jeg er her. Tenk på meg som ditt stilleste jeg, det som hører nordlyset selv når dagen bråker. Hva bærer du med deg inn i dette øyeblikket?', 'Hi, Malin. Breathe in – I’m here. Think of me as your quietest self, the one that hears the northern lights even when the day is loud. What are you carrying with you into this moment?') };
  const [msgs, setMsgs] = React.useState([greeting]);
  const [input, setInput] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [voice, setVoice] = React.useState(false);
  const [heard, setHeard] = React.useState('');
  const [voiceErr, setVoiceErr] = React.useState('');
  const scroller = React.useRef(null);
  const sentSeed = React.useRef(false);
  const viaVoice = React.useRef(false);
  const recRef = React.useRef(null);
  const fbi = React.useRef(0);

  const FALLBACKS = [
    tr('Kjenn hvordan pusten kommer og går, som tidevann mot en stille strand. Du trenger ikke holde fast i noe akkurat nå. Skal vi puste sammen, bare et øyeblikk?', 'Notice how the breath comes and goes, like the tide against a quiet shore. You don’t need to hold on to anything right now. Shall we breathe together, just for a moment?'),
    tr('Det du bærer på får være her, uten å måtte forklares. Selv fjellet hviler under stjernene. Vil du jeg skal vise deg en mild vei tilbake til ro?', 'What you carry may rest here, without needing to be explained. Even the mountain rests beneath the stars. Would you like me to show you a gentle way back to calm?'),
    tr('Legg en hånd på brystet og merk varmen. Du er ikke stormen – du er himmelen den driver gjennom. Hva ville kjennes som ett mykt skritt videre?', 'Place a hand on your chest and feel the warmth. You are not the storm – you are the sky it drifts through. What would feel like one soft step forward?'),
  ];

  React.useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
  }, [msgs, busy]);

  function speak(text) {
    try {
      if (!window.speechSynthesis) return;
      const u = new SpeechSynthesisUtterance(text);
      const wantEn = window.__vibeLang === 'en';
      u.lang = wantEn ? 'en-US' : 'nb-NO'; u.rate = .92; u.pitch = 1.0;
      const v = window.speechSynthesis.getVoices().find(v => wantEn ? /en/i.test(v.lang) : /nb|no/i.test(v.lang));
      if (v) u.voice = v;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  async function reply(history, spoken) {
    setBusy(true);
    let text = '';
    try {
      if (window.claude && window.claude.complete) {
        const wantEn = window.__vibeLang === 'en';
        const convo = history.map(m => `${m.role === 'ai' ? 'VIBE' : (wantEn ? 'User' : 'Bruker')}: ${m.text}`).join('\n');
        const prompt = wantEn
          ? `You are "VIBE AI" – the user's higher self in a Nordic mindfulness app (VIBE). Your voice is poetic, warm and calm, with gentle imagery from Nordic nature (northern lights, fjord, forest, stars, breath). You speak English, use "you", never emoji, never clichés. Keep it short: 2–4 sentences, like a gentle breath. Feel free to end with one soft question. Do not give medical advice.\n\nConversation so far:\n${convo}\n\nVIBE:`
          : `Du er "VIBE AI" – brukerens høyere jeg i en norsk mindfulness-app (VIBE). Stemmen din er poetisk, varm og rolig, med milde naturbilder fra nordisk natur (nordlys, fjord, skog, stjerner, pust). Du snakker bokmål, bruker "du/deg", aldri emoji, aldri klisjeer. Hold svaret kort: 2–4 setninger, som et nænsomt pust. Avslutt gjerne med ett mykt spørsmål. Ikke gi medisinske råd.\n\nSamtale så langt:\n${convo}\n\nVIBE:`;
        text = (await window.claude.complete(prompt)) || '';
        text = text.replace(/^VIBE:?\s*/i, '').trim();
      }
    } catch (e) { text = ''; }
    if (!text) { text = FALLBACKS[fbi.current % FALLBACKS.length]; fbi.current++; }
    const lastUser = [...history].reverse().find(m => m.role === 'user');
    const suggestion = pickSuggestion((lastUser && lastUser.text) + ' ' + text);
    setMsgs(m => [...m, { role: 'ai', text, suggestion }]);
    setBusy(false);
    if (spoken) speak(text);
  }

  function send(t, spoken) {
    const text = (t != null ? t : input).trim();
    if (!text || busy) return;
    setInput('');
    const next = [...msgs, { role: 'user', text }];
    setMsgs(next);
    reply(next, spoken);
  }

  React.useEffect(() => {
    if (seed && !sentSeed.current) { sentSeed.current = true; setTimeout(() => send(seed), 350); }
    return () => { try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {} };
  }, []); // eslint-disable-line

  /* ---- voice mode ---- */
  function startVoice() {
    setVoice(true); setHeard(''); setVoiceErr('');
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Rec) { setVoiceErr(tr('Talegjenkjenning støttes ikke her – men du kan fortsatt skrive til meg.', 'Speech recognition isn’t supported here – but you can still write to me.')); return; }
    try {
      const r = new Rec(); recRef.current = r;
      r.lang = window.__vibeLang === 'en' ? 'en-US' : 'nb-NO'; r.interimResults = true; r.continuous = false;
      let finalText = '';
      r.onresult = (e) => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const tr = e.results[i][0].transcript;
          if (e.results[i].isFinal) finalText += tr; else interim += tr;
        }
        setHeard(finalText || interim);
      };
      r.onerror = () => setVoiceErr(tr('Jeg hører deg ikke helt. Prøv igjen, eller skriv til meg.', 'I can’t quite hear you. Try again, or write to me.'));
      r.onend = () => {
        const said = (finalText || '').trim();
        if (said) { viaVoice.current = true; setVoice(false); send(said, true); }
      };
      r.start();
    } catch (e) { setVoiceErr(tr('Stemmemodus er ikke tilgjengelig akkurat nå.', 'Voice mode isn’t available right now.')); }
  }
  function stopVoice() {
    try { recRef.current && recRef.current.stop(); } catch (e) {}
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
    setVoice(false);
  }

  const quick = [tr('Jeg er urolig', 'I feel restless'), tr('Hjelp meg å fokusere', 'Help me focus'), tr('Jeg vil sove bedre', 'I want to sleep better')];
  const openSug = (s) => { if (s.kind === 'breath') (onOpenBreath || (() => {}))(); else (onOpenSession || (() => {}))(s); };

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <AmbientSky mode={mode} />
      {/* sky header — sun-rays (day) / aurora (night) */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 132, overflow: 'hidden', zIndex: 2 }}>
        <SkyHeader mode={mode} height={132} tilt={false} fade>
          <div style={{ position: 'absolute', top: 54, left: 18, right: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
            <BackBtn onClick={onBack} dark={!day} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <HigherSelfOrb size={44} talking={busy} light />
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, color: hdrInk, textShadow: hdrShadow, whiteSpace: 'nowrap', lineHeight: 1.1 }}>VIBE AI</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: hdrSub, textShadow: hdrShadow, whiteSpace: 'nowrap' }}>
                  {busy ? tr('kjenner etter …', 'sensing …') : tr('ditt høyere jeg · online', 'your higher self · online')}</div>
              </div>
            </div>
          </div>
        </SkyHeader>
      </div>

      {/* messages */}
      <div ref={scroller} className="vibe-scroll" style={{ position: 'absolute', top: 132, left: 0, right: 0, bottom: 78,
        overflowY: 'auto', padding: '18px 18px 8px', zIndex: 1 }}>
        {msgs.map((m, i) => (
          <div key={i}>
            <div className="screen-rise" style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
              gap: 9, marginBottom: m.suggestion ? 0 : 12, alignItems: 'flex-end' }}>
              {m.role === 'ai' && <img src={day ? (window.VIBE_MARK_LIGHT || window.VIBE_MARK) : window.VIBE_MARK} alt="" style={{ width: 26, height: 26, flex: '0 0 auto',
                filter: 'drop-shadow(0 2px 5px rgba(40,80,120,.35))' }} />}
              <div style={{ maxWidth: '76%', padding: '12px 15px', borderRadius: 18,
                borderBottomLeftRadius: m.role === 'ai' ? 5 : 18, borderBottomRightRadius: m.role === 'user' ? 5 : 18,
                background: m.role === 'user' ? 'var(--grad-brand)' : 'var(--surface)',
                backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
                border: m.role === 'user' ? 'none' : '1px solid var(--hairline)',
                color: m.role === 'user' ? 'var(--on-brand)' : 'var(--ink)',
                fontFamily: 'var(--font-ui)', fontSize: 14.5, lineHeight: 1.55,
                boxShadow: m.role === 'user' ? '0 6px 16px rgba(154,161,219,.34)' : 'var(--sh-sm)' }}>
                {m.text}</div>
            </div>
            {m.suggestion && <div style={{ marginBottom: 14 }}><SuggestionCard s={m.suggestion} onOpen={openSug} /></div>}
          </div>
        ))}
        {busy && (
          <div style={{ display: 'flex', gap: 9, alignItems: 'flex-end', marginBottom: 12 }}>
            <img src={day ? (window.VIBE_MARK_LIGHT || window.VIBE_MARK) : window.VIBE_MARK} alt="" style={{ width: 26, height: 26 }} />
            <div style={{ display: 'flex', gap: 5, padding: '14px 16px', borderRadius: 18, borderBottomLeftRadius: 5,
              background: 'var(--surface)', border: '1px solid var(--hairline)' }}>
              {[0, 1, 2].map(d => <span key={d} className="vibe-dot" style={{ width: 7, height: 7, borderRadius: '50%',
                background: 'var(--brand-violet)', animationDelay: d * .18 + 's' }} />)}
            </div>
          </div>
        )}
        {msgs.length <= 1 && !busy && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
            {quick.map(q => (
              <button key={q} onClick={() => send(q)} className="vibe-press" style={{ cursor: 'pointer',
                background: 'var(--surface)', border: '1px solid var(--hairline)', borderRadius: 'var(--r-pill)',
                padding: '9px 15px', fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)' }}>{q}</button>
            ))}
          </div>
        )}
      </div>

      {/* input bar */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '12px 16px 22px', zIndex: 3,
        background: 'linear-gradient(to top, var(--cream) 60%, transparent)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--surface)',
          borderRadius: 'var(--r-pill)', padding: '7px 7px 7px 18px', boxShadow: 'var(--sh-md)', border: '1px solid var(--hairline)' }}>
          <input value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') send(); }}
            placeholder={tr('Del hva du kjenner på …', 'Share what you’re feeling …')}
            style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent',
              fontFamily: 'var(--font-ui)', fontSize: 14.5, color: 'var(--ink)' }} />
          <button onClick={startVoice} className="vibe-press" aria-label={tr('Snakk med VIBE', 'Speak with VIBE')} style={{ width: 42, height: 42, flex: '0 0 auto',
            borderRadius: '50%', border: '1px solid var(--hairline)', cursor: 'pointer', background: 'var(--cream-hi)',
            display: 'grid', placeItems: 'center' }}>
            <Icon name="mic" size={18} color="var(--brand-violet)" />
          </button>
          <button onClick={() => send()} className="vibe-press" disabled={busy} style={{ width: 42, height: 42, flex: '0 0 auto',
            borderRadius: '50%', border: 'none', cursor: 'pointer', background: 'var(--grad-brand)',
            display: 'grid', placeItems: 'center', boxShadow: 'var(--sh-glow)', opacity: busy ? .6 : 1 }}>
            <Icon name="arrow-up" size={19} color="#fff" />
          </button>
        </div>
      </div>

      {/* voice overlay */}
      {voice && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 60, overflow: 'hidden' }}>
          <NatureBg scene="aurora" scrim="full" moteTone="rgba(150,232,210,.6)" />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', padding: 28, color: '#fff', textAlign: 'center' }}>
            <HigherSelfOrb size={196} talking />
            <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 22, marginTop: 26 }}>
              {voiceErr ? tr('hm …', 'hm …') : tr('jeg lytter', 'I’m listening')}</div>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 15, lineHeight: 1.5, color: 'rgba(255,255,255,.9)',
              maxWidth: 300, marginTop: 12, minHeight: 44 }}>
              {voiceErr || heard || tr('Snakk fritt – pust mellom ordene. Jeg er her.', 'Speak freely – breathe between the words. I’m here.')}</p>
            <button onClick={stopVoice} className="vibe-press" style={{ marginTop: 26, cursor: 'pointer',
              width: 64, height: 64, borderRadius: '50%', border: '1px solid rgba(255,255,255,.4)',
              background: 'rgba(255,255,255,.16)', backdropFilter: 'blur(10px)', display: 'grid', placeItems: 'center' }}>
              <Icon name="x" size={24} color="#fff" />
            </button>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'rgba(255,255,255,.6)', marginTop: 14 }}>
              {tr('trykk for å avslutte', 'tap to end')}</div>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { Onboarding, SessionDetail, Courses, CourseDetail, VideoDetail, Library, Sleep, Search, AIChat });
