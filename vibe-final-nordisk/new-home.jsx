/* ============================================================
   VIBE New — lavterskel hjemskjerm med «Innblikk»
   Kuraterte kortvideoer fra veilederne: ett kort av gangen,
   endelig sett, ingen feed. Pluss NewCourseDetail med levende
   trailer. Deler Babel-globalt scope med de andre filene.
   ============================================================ */

/* keyframes (sweep-lys, crossfade, simulert avspilling) */
(function () {
  if (typeof document === 'undefined' || document.getElementById('nh-kf')) return;
  const st = document.createElement('style'); st.id = 'nh-kf';
  st.textContent =
    '@keyframes nhFade{from{opacity:0;transform:translateX(26px)}to{opacity:1;transform:none}}' +
    '@keyframes nhProg{from{width:0}to{width:100%}}' +
    '@keyframes nhHalo{0%,100%{transform:scale(1);opacity:.5}45%{transform:scale(1.12);opacity:.95}}' +
    '@keyframes nhHint{0%,100%{transform:translateX(0);opacity:.55}50%{transform:translateX(7px);opacity:1}}' +
    '@keyframes nhSweep{0%{transform:translateX(-170%) skewX(-14deg);opacity:0}10%{opacity:.38}44%{transform:translateX(250%) skewX(-14deg);opacity:0}100%{transform:translateX(250%) skewX(-14deg);opacity:0}}' +
    '.nh-sweep{opacity:0}' +
    '@media (prefers-reduced-motion: no-preference){.nh-sweep{animation:nhSweep 8.5s ease-in-out infinite}.nh-breathe{animation:nhBreatheBg 10s ease-in-out infinite}.nh-cob{animation:nhCoBreathe 10s ease-in-out infinite}}' +
    '@keyframes nhBreatheBg{0%{opacity:.06}40%{opacity:.26}100%{opacity:.06}}' +
    '.nh-breathe{opacity:.1}' +
    '@keyframes nhCoBreathe{0%{opacity:.14;transform:translate(-50%,-50%) scale(.9)}40%{opacity:.5;transform:translate(-50%,-50%) scale(1.1)}100%{opacity:.14;transform:translate(-50%,-50%) scale(.9)}}' +
    '.nh-cob{opacity:.3}' +
    '@keyframes nhGlyphDrift{0%,100%{transform:translateX(0) scaleX(1)}42%{transform:translateX(1.6px) scaleX(1.07)}70%{transform:translateX(-1px) scaleX(.97)}}' +
    '@keyframes nhOrbBreathe{0%,100%{transform:scale(1)}40%{transform:scale(1.055)}}' +
    '@media (prefers-reduced-motion: no-preference){.nh-orbbreathe{animation:nhOrbBreathe 10s ease-in-out infinite}}' +
    '@keyframes nhLoopHint{0%,100%{transform:translate(0,0)}45%{transform:translate(var(--lx),var(--ly))}}' +
    '@keyframes nhHintText{0%{opacity:0;transform:translateX(7px)}16%{opacity:1;transform:none}78%{opacity:1;transform:none}100%{opacity:0;transform:none}}' +
    '@keyframes nhBubble{0%{opacity:0;transform:translateX(-50%) translateY(-6px) scale(.9)}10%{opacity:1;transform:translateX(-50%) translateY(0) scale(1)}86%{opacity:1;transform:translateX(-50%) translateY(0) scale(1)}100%{opacity:0;transform:translateX(-50%) translateY(-4px) scale(.96)}}' +
    '@keyframes nhBloomIn{from{opacity:0}to{opacity:1}}' +
    '@keyframes nhBloomOut{from{opacity:1}to{opacity:0}}' +
    '@keyframes nhPetalOpen{0%{transform:translate(0,0) scale(.22) rotate(-26deg);opacity:0}16%{opacity:1}56%{transform:translate(calc(var(--tx)*.58 + var(--px)),calc(var(--ty)*.58 + var(--py))) scale(.93) rotate(9deg)}82%{transform:translate(calc(var(--tx)*1.07),calc(var(--ty)*1.07)) scale(1.05) rotate(-4deg)}100%{transform:translate(var(--tx),var(--ty)) scale(1) rotate(0);opacity:1}}' +
    '@keyframes nhPetalClose{0%{transform:translate(var(--tx),var(--ty)) scale(1) rotate(0);opacity:1}45%{transform:translate(calc(var(--tx)*.55 - var(--px)),calc(var(--ty)*.55 - var(--py))) scale(.8) rotate(-10deg);opacity:.9}100%{transform:translate(0,0) scale(.2) rotate(20deg);opacity:0}}' +
    '@keyframes nhPetalPulse{0%{transform:translate(var(--tx),var(--ty)) scale(1)}38%{transform:translate(var(--tx),var(--ty)) scale(1.16)}100%{transform:translate(var(--tx),var(--ty)) scale(1.04)}}' +
    '@keyframes nhChipIn{from{opacity:0;transform:translate(-50%,10px)}to{opacity:1;transform:translate(-50%,0)}}' +
    /* portrett-slot i liten sirkel: skjul komponentens egen tekst — monogrammet under leses rent */
    'image-slot.nh-avaslot::part(empty){display:none}' +
    '@keyframes nhHaloPing{0%{opacity:.5;transform:scale(.62)}62%{opacity:0;transform:scale(1.72)}100%{opacity:0;transform:scale(1.72)}}' +
    '@media (prefers-reduced-motion: no-preference){.nh-halo{animation:nhHaloPing 4.6s var(--ease-calm) 1.1s infinite}}' +
    '@keyframes nhLoopIdle{0%,16%,100%{transform:translate(0,0)}6%{transform:translate(var(--lx),var(--ly))}11%{transform:translate(calc(var(--lx)*-.3),calc(var(--ly)*-.3))}}' +
    '@keyframes nhHdrPetalIn{0%{opacity:0;transform:translate(var(--fx),var(--fy)) scale(.16) rotate(-22deg)}16%{opacity:1}62%{transform:translate(calc(var(--fx)*-.05),calc(var(--fy)*-.12)) scale(1.06) rotate(4deg)}100%{opacity:1;transform:translate(0,0) scale(1) rotate(0)}}' +
    '@keyframes nhHdrPetalOut{0%{opacity:1;transform:translate(0,0) scale(1) rotate(0)}100%{opacity:0;transform:translate(var(--fx),var(--fy)) scale(.16) rotate(16deg)}}';
  document.head.appendChild(st);
})();

/* modusene — samme farger/ikoner som stemningsmotoren ellers i appen */
const NH_INTENTS = [
  { id: 'ro',            ic: 'waves',    c: '#4FA3B5' },
  { id: 'nærvær',        ic: 'sparkles', c: '#8E6FD0' },
  { id: 'fokus',         ic: 'target',   c: '#4F6BD0' },
  { id: 'energi',        ic: 'sun',      c: '#E3A857' },
  { id: 'takknemlighet', ic: 'heart',    c: '#C77FA8' },
];
const NH_INTENT_EN = { ro: 'calm', 'nærvær': 'presence', fokus: 'focus', energi: 'energy', takknemlighet: 'gratitude' };

/* eksisterende kurs i prototypen — innblikkene kobles hit (begge veier) */
const NH_COURSES = {
  ro:        { title: 'Ro i en travel hverdag',  instr: 'Marit Lien',     role: 'mindfulness-veileder', scene: 'fjord',    n: 8,  cat: 'Meditasjon' },
  naervaer:  { title: 'Nærvær i hverdagen',      instr: 'Marit Lien',     role: 'mindfulness-veileder', scene: 'forest',   n: 10, cat: 'Meditasjon' },
  yoga:      { title: 'Yoga for nybegynnere',    instr: 'Henrik Dahl',    role: 'yogainstruktør',       scene: 'forest',   n: 12, cat: 'Yoga' },
  morgenyoga:{ title: 'Morgenyoga ved fjorden',  instr: 'Henrik Dahl',    role: 'yogainstruktør',       scene: 'mountain', n: 7,  cat: 'Yoga' },
  sovn:      { title: 'Bedre søvn på 14 dager',  instr: 'Tomas Berg',     role: 'søvnforsker',          scene: 'aurora',   n: 14, cat: 'Søvn' },
  kveldsro:  { title: 'Kveldsro & innsovning',   instr: 'Tomas Berg',     role: 'søvnforsker',          scene: 'sunset',   n: 9,  cat: 'Søvn' },
  pust:      { title: 'Pusten som anker',        instr: 'Ingrid Solberg', role: 'pustelærer',           scene: 'fjord',    n: 6,  cat: 'Pust' },
};

/* dagens kuraterte utvalg — endelig sett (4 per modus), aldri en feed */
const NH_CLIPS = {
  ro: [
    { id: 'ro1', k: 'ro',       dur: '1:12', scene: 'fjord',   t: 'Et pust før dagen begynner',      te: 'One breath before the day begins' },
    { id: 'ro2', k: 'kveldsro', dur: '0:48', scene: 'sunset',  t: 'Slik senker du skuldrene i kveld', te: 'How to drop your shoulders tonight' },
    { id: 'ro3', k: 'ro',       dur: '2:04', scene: 'forest',  t: 'Stillhet er nærmere enn du tror',  te: 'Silence is closer than you think' },
    { id: 'ro4', k: 'sovn',     dur: '1:36', scene: 'aurora',  t: 'Hvorfor kroppen elsker rutiner',   te: 'Why your body loves routines' },
  ],
  'nærvær': [
    { id: 'na1', k: 'naervaer', dur: '1:00', scene: 'forest',   t: 'Ett minutt, helt her',        te: 'One minute, fully here' },
    { id: 'na2', k: 'pust',     dur: '0:52', scene: 'fjord',    t: 'Pusten vet hvor du er',       te: 'Your breath knows where you are' },
    { id: 'na3', k: 'naervaer', dur: '1:48', scene: 'lake',     t: 'Kaffe som meditasjon',        te: 'Coffee as meditation' },
    { id: 'na4', k: 'yoga',     dur: '1:15', scene: 'forest',   t: 'Kjenn føttene mot gulvet',    te: 'Feel your feet on the floor' },
  ],
  fokus: [
    { id: 'fo1', k: 'pust',       dur: '0:45', scene: 'fjord',    t: 'Tre pust før du begynner',   te: 'Three breaths before you begin' },
    { id: 'fo2', k: 'ro',         dur: '1:30', scene: 'fjord',    t: 'Én ting av gangen',          te: 'One thing at a time' },
    { id: 'fo3', k: 'morgenyoga', dur: '2:10', scene: 'mountain', t: 'Våkn opp i kroppen først',   te: 'Wake up in the body first' },
    { id: 'fo4', k: 'pust',       dur: '1:05', scene: 'lake',     t: 'Når tankene vandrer',        te: 'When the mind wanders' },
  ],
  energi: [
    { id: 'en1', k: 'morgenyoga', dur: '1:20', scene: 'mountain', t: 'God morgen fra fjorden',        te: 'Good morning from the fjord' },
    { id: 'en2', k: 'yoga',       dur: '1:55', scene: 'forest',   t: 'Tre bevegelser som vekker deg', te: 'Three movements that wake you' },
    { id: 'en3', k: 'pust',       dur: '0:58', scene: 'fjord',    t: 'Pust deg våken',                te: 'Breathe yourself awake' },
    { id: 'en4', k: 'sovn',       dur: '1:42', scene: 'aurora',   t: 'Energi begynner kvelden før',   te: 'Energy starts the night before' },
  ],
  takknemlighet: [
    { id: 'ta1', k: 'naervaer',   dur: '1:08', scene: 'sunset',   t: 'Tre ting å takke for',    te: 'Three things to be thankful for' },
    { id: 'ta2', k: 'kveldsro',   dur: '1:26', scene: 'sunset',   t: 'Kvelden som gave',        te: 'The evening as a gift' },
    { id: 'ta3', k: 'ro',         dur: '0:55', scene: 'forest',   t: 'Det lille som bærer deg', te: 'The small things that carry you' },
    { id: 'ta4', k: 'morgenyoga', dur: '1:33', scene: 'mountain', t: 'Takk kroppen din',        te: 'Thank your body' },
  ],
};
const nhHasSlot = typeof window !== 'undefined' && window.customElements && !!window.customElements.get('image-slot');
/* '1:12' → '1 min' (VideoPlayer-klokka teller i minutter) */const nhPlayerDur = (d) => { const p = String(d).split(':'); const s = (parseInt(p[0], 10) || 0) * 60 + (parseInt(p[1], 10) || 0); return Math.max(1, Math.round(s / 60)) + ' min'; };
const nhClipFor = (courseTitle) => {
  for (const m of Object.keys(NH_CLIPS)) {
    const hit = NH_CLIPS[m].find(cl => NH_COURSES[cl.k].title === courseTitle);
    if (hit) return { ...hit, m };
  }
  return null;
};
/* standardmodus følger tid på døgnet: morgen → energi, kveld → ro */
function nhDefaultMode() {
  const h = new Date().getHours();
  if (h >= 5 && h < 11) return 'energi';
  if (h >= 11 && h < 15) return 'fokus';
  if (h >= 15 && h < 18) return 'nærvær';
  return 'ro';
}

/* ---------- tidstabellen — klokkeslett + ukedag velger standard (innhold), aldri lagret ---------- */
const NH_SESSION = { mode: null }; // manuell overstyring huskes kun ut økten (ren UI-tilstand)
const NH_SLOTS = {
  tidligmorgen: { mode: 'energi', greet: ['God morgen', 'Good morning'], sub: ['Dagen kan begynne stille.', 'The day can begin quietly.'],
    prax: { t: 'Myk oppvåkningspust', te: 'Soft wake-up breath', d: '2 min', dest: 'breathplay', id: 'energi' } },
  formiddag: { mode: 'fokus', greet: ['God morgen', 'Good morning'], sub: ['Ett rolig steg av gangen.', 'One calm step at a time.'],
    prax: { t: 'Kort fokuspust', te: 'Short focus breath', d: '2 min', dest: 'breathplay', id: 'box' } },
  middag: { mode: 'nærvær', greet: ['God dag', 'Good day'], sub: ['Et lite pust midt i dagen.', 'A small breath in the middle of the day.'],
    prax: { t: 'Ett minutt nærvær', te: 'One minute of presence', d: '1 min', dest: 'breathplay', id: 'koherent' } },
  ettermiddag: { mode: 'energi', greet: ['God dag', 'Good day'], sub: ['Litt luft før kvelden.', 'A little air before evening.'],
    prax: { t: 'Energiløft eller mikropause', te: 'Energy lift or micro-pause', d: '2 min', dest: 'breathplay', id: 'energi' } },
  tidligkveld: { mode: 'ro', greet: ['God kveld', 'Good evening'], sub: ['Du kan lande nå.', 'You can land now.'],
    prax: { t: 'Landingspust etter dagen', te: 'Landing breath after the day', d: '3 min', dest: 'breathplay', id: 'utpust' } },
  kveld: { mode: 'ro', boost: 'takknemlighet', greet: ['God kveld', 'Good evening'], sub: ['Dagen er gjort. Bare vær.', 'The day is done. Just be.'],
    prax: { t: 'Kveldsro eller takknemlighetsstund', te: 'Evening calm or a gratitude moment', d: '3 min', dest: 'breathplay', id: 'hav' } },
  natt: { mode: 'ro', night: true, greet: ['God kveld', 'Good evening'], sub: ['Ingenting mer i dag. Sov godt.', 'Nothing more today. Sleep well.'],
    prax: { t: 'Innsovningspust', te: 'Sleep-onset breath', d: '3 min', dest: 'breathplay', id: '478' } },
};
const NH_SLOT_LABEL = { 'Tidlig morgen': 'tidligmorgen', 'Formiddag': 'formiddag', 'Midt på dagen': 'middag', 'Ettermiddag': 'ettermiddag', 'Tidlig kveld': 'tidligkveld', 'Kveld': 'kveld', 'Natt': 'natt' };
const NH_DAY_LABEL = { 'Mandag': 1, 'Fredag': 5, 'Lørdag': 6, 'Søndag': 0 };
function nhSlot(slotOverride, dayOverride) {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  let id = NH_SLOT_LABEL[slotOverride];
  if (!id) {
    id = mins >= 300 && mins < 480 ? 'tidligmorgen' : mins >= 480 && mins < 660 ? 'formiddag'
      : mins >= 660 && mins < 840 ? 'middag' : mins >= 840 && mins < 1020 ? 'ettermiddag'
      : mins >= 1020 && mins < 1200 ? 'tidligkveld' : mins >= 1200 && mins < 1350 ? 'kveld' : 'natt';
  }
  const day = NH_DAY_LABEL[dayOverride] != null ? NH_DAY_LABEL[dayOverride] : now.getDay();
  const s = { id, ...NH_SLOTS[id] };
  const morning = id === 'tidligmorgen' || id === 'formiddag';
  const evening = id === 'tidligkveld' || id === 'kveld';
  /* ukedags-justeringer opppå tidstabellen */
  if (day === 1 && morning) { s.mode = 'fokus'; s.sub = ['Ny uke, ett rolig steg.', 'A new week, one calm step.']; }
  if ((day === 6 || day === 0) && morning) { s.mode = 'nærvær'; s.sub = ['Helg. Ingen hast.', 'Weekend. No hurry.']; }
  if (day === 5 && evening) { s.mode = 'ro'; s.boost = 'takknemlighet'; s.sub = ['Uken avsluttes mykt.', 'The week ends softly.']; }
  if (day === 0 && evening) { s.mode = 'ro'; s.sub = ['La oss lande før en ny uke.', 'Let’s land before a new week.']; }
  return s;
}

/* kategoriflisene — samme fliser som på den forrige hjemskjermen, glyfen lever ved trykk */
const NH_TILE_ANIM = { courses: 'glyphTossKurs', sound: 'glyphEqLyd', sleep: 'glyphRockSovn', breath: 'glyphGustPust' };
function NhCatTiles({ go, m }) {
  const [pulse, setPulse] = React.useState({ d: null, k: 0 });
  return (
    <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
      {NH_PETALS.map(p => {
        const lbl = NH_CAT_LABEL[p.dest];
        const playing = pulse.d === p.dest;
        const tap = () => { setPulse({ d: p.dest, k: pulse.k + 1 }); setTimeout(() => go(p.dest, { nhFilter: m }), 470); };
        return (
          <button key={p.dest} onClick={tap} className="vibe-press" style={{ border: 'none', cursor: 'pointer',
            background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 16, padding: '13px 5px', border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 40, height: 40, borderRadius: '50%',
              background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #EFEAF7 56%, #E2DCF0 100%)',
              boxShadow: 'var(--sh-sm), inset 0 1.5px 0 rgba(255,255,255,.85)',
              display: 'grid', placeItems: 'center', overflow: 'visible' }}>
              <Icon key={playing ? pulse.k : 'i'} name={p.ic} size={19} color="var(--brand-violet)"
                style={{ display: 'grid', placeItems: 'center', transformOrigin: p.dest === 'sleep' ? 'top center' : 'center',
                  animation: playing ? NH_TILE_ANIM[p.dest] + ' .62s var(--ease-calm)' : 'none' }} /></span>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink)' }}>{tr(lbl[0], lbl[1])}</span>
          </button>
        );
      })}
    </div>
  );
}

/* én pågående serie for tilbakevendende brukere — sett til null for å skjule kortet */
const NH_CONTINUE = { k: 'ro', ep: 3, t: 'Kroppsskanning', te: 'Body scan', d: '10 min' };

/* ---------- modus-pillene — styrer Innblikk-scenen ---------- */
function NhModeRow({ m, onChange, order, collapsed, padRight }) {
  const list = order ? order.map(id => NH_INTENTS.find(x => x.id === id)).filter(Boolean) : NH_INTENTS;
  return (
    <div className="vibe-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', margin: '0 -22px', padding: padRight ? '6px 82px 8px 22px' : '6px 22px 8px' }}>
      {list.map((x, xi) => {
        const on = m === x.id;
        return (
          <button key={x.id} onClick={() => onChange(x.id)} className="vibe-press" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, flex: '0 0 auto', cursor: 'pointer',
            padding: '6px 14px 6px 7px', borderRadius: 'var(--r-pill)',
            background: on ? `linear-gradient(135deg, ${x.c}26, ${x.c}10)` : 'var(--surface)',
            border: on ? `1.5px solid ${x.c}` : '1px solid var(--hairline)',
            boxShadow: on ? `0 12px 30px -8px ${x.c}30` : 'var(--sh-xs)',
            opacity: collapsed ? 0 : 1, transform: collapsed ? 'translateX(-18px) scale(.94)' : 'none', pointerEvents: collapsed ? 'none' : 'auto',
            transition: 'background .45s, border-color .45s, box-shadow .45s, opacity .4s var(--ease-calm) ' + (xi * 0.045) + 's, transform .45s var(--ease-calm) ' + (xi * 0.045) + 's' }}>
            <span style={{ width: 26, height: 26, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto',
              background: on ? `linear-gradient(140deg, color-mix(in srgb, ${x.c} 85%, #fff), ${x.c})` : `linear-gradient(140deg, color-mix(in srgb, ${x.c} 13%, #fff), color-mix(in srgb, ${x.c} 25%, #fff))`,
              boxShadow: on ? `0 6px 15px -3px ${x.c}59, inset 0 1px 1px rgba(255,255,255,.45)` : `inset 0 1px 1px rgba(255,255,255,.9)`,
              transition: 'background .45s, box-shadow .45s' }}>
              <Icon name={x.ic} size={14} color={on ? '#fff' : x.c} /></span>
            <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: on ? 'var(--ink)' : 'var(--ink-2)', whiteSpace: 'nowrap' }}>{tr(x.id, NH_INTENT_EN[x.id])}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- INNBLIKK — ett stort videokort av gangen, myk snap ---------- */
function NhInnblikk({ m, go, night, pop, bare }) {
  const meta = NH_INTENTS.find(x => x.id === m) || NH_INTENTS[0];
  const c = meta.c;
  const clipsBase = NH_CLIPS[m] || [];
  /* natt: søvnrettede innblikk først */
  const clips = night ? [...clipsBase].sort((a, b) => ((NH_COURSES[b.k].cat === 'Søvn') ? 1 : 0) - ((NH_COURSES[a.k].cat === 'Søvn') ? 1 : 0)) : clipsBase;
  const total = clips.length + 1; // + stille avslutningskort
  const [focus, setFocus] = React.useState(0);
  const [sound, setSound] = React.useState(false); // trykk for lyd (simulert)
  const deckRef = React.useRef(null);
  const raf = React.useRef(null);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STEP = () => {
    const el = deckRef.current; if (!el || !el.firstElementChild) return 324;
    return el.firstElementChild.offsetWidth + 12;
  };
  React.useEffect(() => { // bytt modus → tilbake til første kort, lyd av
    const el = deckRef.current; if (el) el.scrollTo({ left: 0 });
    setFocus(0); setSound(false);
  }, [m]);
  const onScroll = () => {
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = null;
      const el = deckRef.current; if (!el) return;
      const i = Math.max(0, Math.min(total - 1, Math.round(el.scrollLeft / STEP())));
      setFocus(f => { if (f !== i) setSound(false); return i; });
    });
  };
  const jump = (i) => { const el = deckRef.current; if (el) el.scrollTo({ left: i * STEP(), behavior: reduce ? 'auto' : 'smooth' }); };
  const invite = clips[0] ? NH_COURSES[clips[0].k] : NH_COURSES.ro;
  /* trykk på kortet → spill innblikket i fullskjermspilleren */
  const openClip = (cl, course) => go('clip', { list: clips.map(x => ({ ...x, m })), index: clips.indexOf(cl), clip: { ...cl, m }, course });

  return (
    <div style={{ position: 'relative', marginTop: 20 }}>
      {/* myk aurora-glød i modusens farge — re-tones ved modusbytte */}
      <div aria-hidden style={{ position: 'absolute', left: -4, right: -4, top: 44, bottom: 26, borderRadius: 44,
        background: c + (pop ? '55' : '30'), filter: pop ? 'blur(44px)' : 'blur(36px)', transition: 'background 1.2s var(--ease-calm)', pointerEvents: 'none' }} />
      {bare ? (
      <div style={{ position: 'relative', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--ink)', lineHeight: '28px' }}>{tr('Dagens utvalg', 'Today’s picks')}</div>
        <span key={m} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', whiteSpace: 'nowrap', animation: reduce ? 'none' : 'nhFade .6s var(--ease-calm) both' }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: c, boxShadow: `0 0 7px ${c}`, transition: 'background 1s var(--ease-calm)' }} />{clips.length} {tr('innblikk', 'glimpses')}</span>
      </div>
      ) : (
      <div style={{ position: 'relative', ...(pop ? { padding: '12px 14px 12px', borderRadius: 18, background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.3)', WebkitBackdropFilter: 'blur(16px) saturate(1.3)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs), inset 0 1px 0 rgba(255,255,255,.5)' } : {}) }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10 }}>
        <div>
          <Eyebrow>{tr('Innblikk', 'Glimpses')}</Eyebrow>
          <Serif size={21} style={{ marginTop: 3, color: 'var(--ink)' }}>{tr('Dagens utvalg', 'Today’s picks')}</Serif>
        </div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 'var(--r-pill)', flex: '0 0 auto',
          background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs)',
          fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-3)' }}>
          <Icon name="leaf" size={12} color={c} />{tr('kuratert · ' + clips.length + ' i dag', 'curated · ' + clips.length + ' today')}</span>
      </div>
      <p style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontSize: 13, color: pop ? 'var(--ink-2)' : 'var(--ink-3)', margin: '6px 0 0', lineHeight: '20px' }}>
        {tr('Korte videoer fra veilederne. Bla i ditt eget tempo — trykk for lyd.', 'Short videos from your guides. Browse at your own pace — tap for sound.')}</p>
      </div>
      )}

      {/* kortstokken — crossfade ved modusbytte, horisontal snap, endelig sett */}
      <div key={m} style={{ position: 'relative', animation: reduce ? 'none' : 'nhFade .8s var(--ease-calm) both' }}>
        <div ref={deckRef} onScroll={onScroll} className="vibe-scroll" style={{ display: 'flex', gap: 12, overflowX: 'auto',
          scrollSnapType: 'x mandatory', margin: '0 -22px', padding: pop ? '14px 22px 72px' : '14px 22px 4px', scrollPaddingLeft: 22 }}>
          {clips.map((cl, i) => {
            const course = NH_COURSES[cl.k];
            const focused = i === focus;
            const first = course.instr.split(' ')[0];
            return (
              <div key={cl.id} style={{ flex: '0 0 100%', scrollSnapAlign: 'start' }}>
                {/* frosted glass-ramme */}
                <div style={{ position: 'relative', borderRadius: 20, padding: 0,
                  background: 'transparent',
                  backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
                  border: '1px solid var(--hairline)',
                  boxShadow: focused
                    ? (pop ? `0 34px 60px -30px rgba(10,18,40,.4), 0 26px 54px -22px ${c}88, 0 8px 20px rgba(20,28,48,.14), 0 0 0 1px rgba(255,255,255,.55), inset 0 1px 0 rgba(255,255,255,.8)`
                      : `0 28px 56px -20px ${c}66, 0 6px 18px rgba(20,28,48,.14), inset 0 1px 0 rgba(255,255,255,.6)`)
                    : 'var(--sh-sm)',
                  transform: focused ? (pop ? 'translateY(-8px) scale(1.03)' : 'scale(1)') : (pop ? 'scale(.94) translateY(6px)' : 'scale(.95) translateY(5px)'), opacity: focused ? 1 : (pop ? .6 : .7),
                  willChange: 'transform, opacity', backfaceVisibility: 'hidden',
                  transition: 'transform .8s var(--ease-calm), opacity .8s var(--ease-calm), box-shadow 1s var(--ease-calm)' }}>
                  <div onClick={() => focused ? openClip(cl, course) : jump(i)} style={{ position: 'relative', height: 348, borderRadius: 20, overflow: 'hidden', cursor: 'pointer' }}>
                    {/* plassholder-«video»: stemningsbilde med Ken Burns + mykt lysspill — byttes med ekte video senere */}
                    <Photo scene={cl.scene} kenburns={focused} style={{ position: 'absolute', inset: 0 }} />
                    {focused && <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '36%',
                      background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.32), transparent)', pointerEvents: 'none' }} />}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.86) 4%, rgba(8,12,24,.3) 42%, rgba(8,12,24,.1) 66%, rgba(8,12,24,.24))' }} />
                    {/* sentral avspilling — åpner fullskjermspilleren */}
                    {focused && <span className="vibe-press" style={{ position: 'absolute', top: '42%', left: '50%', transform: 'translate(-50%,-50%)',
                      width: 58, height: 58, borderRadius: '50%', display: 'grid', placeItems: 'center', cursor: 'pointer',
                      background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255,255,255,.45)', boxShadow: '0 10px 30px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.4)' }}>
                      {!reduce && <span aria-hidden style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: '1px solid rgba(255,255,255,.5)', animation: 'nhHalo 5.5s ease-in-out infinite' }} />}
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="#fff" style={{ marginLeft: 3, filter: 'drop-shadow(0 1px 6px rgba(0,0,0,.35))' }}><path d="M8 5v14l11-7z" /></svg></span>}
                    {/* topp: modus-merke + varighet */}
                    <div style={{ position: 'absolute', top: 13, left: 13, right: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '4px 12px 4px 4px', borderRadius: 'var(--r-pill)',
                        background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,.26)', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff' }}>
                        <span style={{ width: 20, height: 20, borderRadius: '50%', display: 'grid', placeItems: 'center',
                          background: c, transition: 'background 1s var(--ease-calm)' }}>
                          <Icon name={meta.ic} size={11} color="#fff" /></span>
                        {tr(m, NH_INTENT_EN[m])}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 11px', borderRadius: 'var(--r-pill)',
                        background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,.26)', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff' }}>
                        <Icon name="clock" size={11} color="rgba(255,255,255,.85)" />{cl.dur}</span>
                    </div>
                    {/* bunn: veileder, kurs, «Se kurset», lyd — lett parallakse mellom kort */}
                    <div style={{ position: 'absolute', left: 16, right: 16, bottom: 14, color: '#fff',
                      transform: `translateX(${(i - focus) * 14}px)`, transition: reduce ? 'none' : 'transform 1s var(--ease-calm)' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', letterSpacing: '-.01em', textShadow: '0 1px 12px rgba(0,0,0,.35)' }}>{tr(cl.t, cl.te)}</div>
                      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.86)', marginTop: 5 }}>
                        {course.instr} · {tr('fra kurset', 'from the course')} «{s2title(course.title)}»</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 12 }}>
                        <button onClick={(e) => { e.stopPropagation(); go('course', course); }} className="vibe-press" style={{
                          display: 'inline-flex', alignItems: 'center', gap: 7, border: 'none', cursor: 'pointer',
                          background: 'rgba(255,255,255,.92)', color: '#14233F', borderRadius: 'var(--r-pill)', padding: '9px 16px',
                          fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', boxShadow: '0 6px 18px rgba(0,0,0,.28)' }}>
                          {tr('Se kurset', 'See the course')} <Icon name="arrow-right" size={14} color="#14233F" /></button>
                        <span style={{ flex: 1 }} />
                        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.72)' }}>
                          {focused ? (sound ? tr('lyd på', 'sound on') : tr('trykk for lyd', 'tap for sound')) : ''}</span>
                        <button onClick={(e) => { e.stopPropagation(); focused && setSound(s => !s); }} aria-label={tr('lyd av/på', 'sound on/off')} className="vibe-press" style={{
                          width: 38, height: 38, borderRadius: '50%', border: '1px solid rgba(255,255,255,.3)', cursor: 'pointer',
                          background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
                          display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
                          <Icon name={sound && focused ? 'volume-2' : 'volume-x'} size={16} color="#fff" /></button>
                      </div>
                    </div>
                    {/* simulert avspilling — stille fremdriftslinje, kun på kortet i fokus */}
                    {focused && <span key={'p' + m + focus} aria-hidden style={{ position: 'absolute', left: 0, bottom: 0, height: 2.5, width: 0,
                      background: c, opacity: .6, animation: reduce ? 'none' : 'nhProg 46s linear both' }} />}
                  </div>
                </div>
              </div>
            );
          })}
          {/* stille avslutningskort — ingen loop, ingen «mer» */}
          <div style={{ flex: '0 0 100%', scrollSnapAlign: 'start' }}>
            <div style={{ position: 'relative', borderRadius: 20, padding: 0,
              background: 'transparent',
              backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
              border: '1px solid var(--hairline)',
              boxShadow: focus === clips.length ? `0 28px 56px -20px ${c}55, 0 6px 18px rgba(20,28,48,.12), inset 0 1px 0 rgba(255,255,255,.6)` : 'var(--sh-sm)',
              transform: focus === clips.length ? 'scale(1)' : 'scale(.965)', opacity: focus === clips.length ? 1 : .72,
              transition: 'transform .8s var(--ease-calm), opacity .8s var(--ease-calm), box-shadow 1s var(--ease-calm)' }}>
              <div style={{ position: 'relative', height: 348, borderRadius: 20, overflow: 'hidden', display: 'grid', placeItems: 'center',
                background: `linear-gradient(165deg, color-mix(in srgb, ${c} 18%, var(--cream-hi)), var(--cream-deep))`, transition: 'background 1.2s var(--ease-calm)' }}>
                <div style={{ textAlign: 'center', padding: '0 26px' }}>
                  <span style={{ width: 46, height: 46, borderRadius: '50%', display: 'inline-grid', placeItems: 'center', margin: '0 auto',
                    background: `linear-gradient(140deg, color-mix(in srgb, ${c} 16%, #fff), color-mix(in srgb, ${c} 30%, #fff))`,
                    boxShadow: `0 10px 24px -6px ${c}55, inset 0 1px 1px rgba(255,255,255,.8)` }}>
                    <Icon name="graduation-cap" size={20} color={c} /></span>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--ink)', marginTop: 14, lineHeight: '28px' }}>{tr('Det var dagens innblikk', 'That was today’s glimpses')}</div>
                  <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', margin: '8px 0 0', lineHeight: '20px' }}>
                    {tr('Fire rolige møter. Nytt utvalg i morgen.', 'Four calm meetings. A new selection tomorrow.')}</p>
                  <button onClick={() => go('courses', { nhFilter: m })} className="vibe-press" style={{ marginTop: 18, border: 'none', cursor: 'pointer',
                    background: 'var(--grad-brand)', color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: '13px 22px',
                    fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: '0 16px 32px -12px rgba(43,42,106,.45), 0 5px 12px rgba(43,42,106,.22), inset 0 1px 0 rgba(255,255,255,.5)',
                    display: 'inline-flex', alignItems: 'center', gap: 9, whiteSpace: 'nowrap' }}>
                    {tr('Utforsk alle kurs', 'Explore all courses')} <Icon name="arrow-right" size={15} color="var(--on-brand)" /></button>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 14 }}>
                    {tr('Ingen strøm. Ingen mer-knapp. Bare dette.', 'No feed. No more-button. Just this.')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* posisjon — små prikker, aldri tall eller metrikk */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: pop ? -56 : 12 }}>
          {Array.from({ length: total }, (_, k) => (
            <button key={k} onClick={() => jump(k)} aria-label={tr('gå til kort ' + (k + 1), 'go to card ' + (k + 1))} className="vibe-press"
              style={{ height: 6, width: k === focus ? 18 : 6, borderRadius: 'var(--r-pill)', border: 'none', cursor: 'pointer', padding: 0,
                background: k === focus ? c : 'var(--hairline)', transition: 'width .7s var(--ease-calm), background .7s var(--ease-calm)' }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- VIBE-ORBEN — det lagdelte merket som blomstrer til kategoriene ---------- */
const NH_CAT_LABEL = { courses: ['Kurs', 'Courses'], sound: ['Lydlandskap', 'Soundscapes'], sleep: ['Søvn', 'Sleep'], breath: ['Pust', 'Breathe'] };
/* fire kronblad i logoens egen geometri (samme diagonaler som løkkene) */
const NH_PETALS = [
  { dest: 'courses', ic: 'graduation-cap', dx: -76, dy: -84, rot: 45,  lg: ['#E8C4C0', '#C2B2E8'] },
  { dest: 'sound',   ic: 'audio-lines',    dx: 76,  dy: -84, rot: -45, lg: ['#9AA1DB', '#B9AEE4'] },
  { dest: 'sleep',   ic: 'moon',           dx: -76, dy: 84,  rot: -45, lg: ['#C0AAEC', '#B9AEE4'] },
  { dest: 'breath',  ic: 'wind',           dx: 76,  dy: 84,  rot: 45,  lg: ['#E6B7E0', '#EFB9D4'] },
];
/* merket gjenskapt i navngitte lag — fire uavhengig animerbare løkker + kjerne.
   open: løkkene «har reist ut» og bor i kategoriene — kun kjernen står igjen.
   idle: rolig, tilbakevendende blomstrings-hint som viser at merket kan trykkes. */
function NhOrbMark({ size = 31, hint, open, idle, night: nightProp }) {
  const night = nightProp !== undefined ? nightProp : (typeof window !== 'undefined' && window.glNight ? window.glNight() : false);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* offisiell geometri (målt fra logoen): fire lange løkker som når forbi midten og danner den myke firkanten rundt kjernen.
     Én gradient ligger fast over hele merket (hver løkke får den inverse av sin plassering), unike id-er per forekomst. */
  if (typeof window !== 'undefined' && window.FI_POP && window.FiOrbMark) return <window.FiOrbMark size={size} open={open} hint={hint} idle={idle} />;
  const uid = React.useRef('nhm' + Math.random().toString(36).slice(2, 8)).current;
  const O = 17.9, RX = 31.35, RY = 14.08;
  const pos = [[50 - O, 50 - O, 45], [50 + O, 50 - O, -45], [50 - O, 50 + O, -45], [50 + O, 50 + O, 45]];
  const stops = night ? [[0, '#9AF0E0'], [.45, '#8CC2F4'], [1, '#B4B2F7']] : [[0, '#5CBACD'], [.36, '#3A84B6'], [.6, '#2B64A8'], [1, '#2B379B']];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" shapeRendering="geometricPrecision" style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        {pos.map(([x, y, r], i) => (
          <linearGradient key={i} id={uid + i} gradientUnits="userSpaceOnUse" x1="8" y1="8" x2="92" y2="92" gradientTransform={'rotate(' + (-r) + ') translate(' + (-x) + ' ' + (-y) + ')'}>
            {stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>
        ))}
      </defs>
      {pos.map(([cx, cy, rot], i) => (
        <g key={i} className={'nh-lp' + i} transform={'translate(' + cx + ' ' + cy + ')'}
          style={{ opacity: open ? .13 : 1, transition: 'opacity .55s var(--ease-calm)', transitionDelay: (open ? i * 0.03 : .2 + i * 0.03) + 's' }}>
          <g style={{ '--lx': (cx - 50) * 0.18 + 'px', '--ly': (cy - 50) * 0.18 + 'px',
            animation: reduce || open ? 'none'
              : hint ? 'nhLoopHint 1.6s var(--ease-calm) ' + (i * 0.06) + 's 2'
              : idle ? 'nhLoopIdle 8.5s ease-in-out ' + (1.4 + i * 0.1) + 's infinite' : 'none' }}>
            <ellipse cx="0" cy="0" rx={RX} ry={RY} fill="none" stroke={night ? 'rgba(10,16,34,.42)' : 'rgba(255,255,255,.6)'} strokeWidth="6" transform={'rotate(' + rot + ')'} />
            <ellipse cx="0" cy="0" rx={RX} ry={RY} fill="none" stroke={'url(#' + uid + i + ')'} strokeWidth="3.6" transform={'rotate(' + rot + ')'} />
            <ellipse cx="0" cy="0" rx={RX} ry={RY} fill="none" stroke="rgba(255,255,255,.38)" strokeWidth=".9" transform={'translate(-.5 -.7) rotate(' + rot + ')'} style={{ mixBlendMode: 'screen' }} />
          </g>
        </g>
      ))}
    </svg>
  );
}
/* orben i himmelrommet — puster, driver og pinger for å vise at den kan trykkes.
   Ett trykk: løkkene reiser ut og blir kategoriene, hilsenen viker.
   Trykk igjen (×): kronbladene samles hjem i merket og hilsenen kommer tilbake. */
function NhHeaderOrb({ mc, open, hint, onToggle, warm, onLongPress, center }) {
  /* Veiviseren: langt trykk (≈550 ms) åpner «Det VIBE husker om deg»; kort trykk som før */
  const lp = React.useRef({ t: null, fired: false });
  const down = () => { if (!onLongPress) return; lp.current.fired = false; lp.current.t = setTimeout(() => { lp.current.fired = true; try { navigator.vibrate && navigator.vibrate(10); } catch (e) {} onLongPress(); }, 550); };
  const up = () => clearTimeout(lp.current.t);
  const click = () => { if (lp.current.fired) { lp.current.fired = false; return; } onToggle(); };
  return (
    <div onClick={click} onPointerDown={down} onPointerUp={up} onPointerLeave={up} onPointerCancel={up} role="button" aria-pressed={!!open}
      aria-label={tr('bytt mellom hilsen og kategorier', 'switch between greeting and categories')}
      className={center ? 'vibe-press lh-enter' : 'vibe-press vibe-float'} style={center ? { position: 'absolute', left: '50%', top: 100, marginLeft: -27, zIndex: 5, cursor: 'pointer' } : { position: 'absolute', right: 21, top: 100, zIndex: 5, cursor: 'pointer' }}>
      {center && hint && !open && <span aria-hidden style={{ position: 'absolute', left: '50%', top: 'calc(100% + 12px)', transform: 'translateX(-50%)', whiteSpace: 'nowrap', pointerEvents: 'none',
        animation: 'nhBubble 5s var(--ease-calm) both' }}>
        <span style={{ position: 'absolute', left: '50%', top: -4, marginLeft: -5, width: 10, height: 10, transform: 'rotate(45deg)', borderRadius: 2,
          background: 'rgba(255,255,255,.94)', borderTop: `1px solid ${mc}55`, borderLeft: `1px solid ${mc}55` }} />
        <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 11px 6px 13px', borderRadius: 999,
          background: 'rgba(255,255,255,.94)', border: `1px solid ${mc}55`,
          backdropFilter: 'blur(14px) saturate(1.3)', WebkitBackdropFilter: 'blur(14px) saturate(1.3)',
          boxShadow: `0 8px 18px -10px ${mc}, 0 2px 6px rgba(20,60,120,.16)`,
          fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--on-light)' }}>
          {tr('Trykk for kategorier', 'Tap for categories')}<Icon name="chevron-down" size={11} color={mc} /></span>
      </span>}
      {center && !open && <span aria-hidden className="lh-ripple" style={{ position: 'absolute', inset: -3, borderRadius: '50%', border: '1.5px solid ' + mc, pointerEvents: 'none' }} />}
      {center && !open && <span aria-hidden className="lh-orbit" style={{ position: 'absolute', inset: -13, borderRadius: '50%', pointerEvents: 'none' }}>
        {NH_PETALS.map((p, i) => <span key={i} className="lh-orbit-dot" style={{ position: 'absolute', width: 7, height: 7, borderRadius: '50%', animationDelay: (i * .9) + 's',
          background: `linear-gradient(135deg, ${p.lg[0]}, ${p.lg[1]})`, boxShadow: `0 0 8px ${p.lg[1]}`,
          left: i === 1 ? 'calc(100% - 7px)' : i === 3 ? 0 : 'calc(50% - 3.5px)', top: i === 0 ? 0 : i === 2 ? 'calc(100% - 7px)' : 'calc(50% - 3.5px)' }} />)}</span>}
      {hint && !open && !center && <span style={{ position: 'absolute', right: 'calc(100% + 10px)', top: '50%', marginTop: -8,
        fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none',
        color: 'var(--ink-3)', whiteSpace: 'nowrap', animation: 'nhHintText 3.2s var(--ease-calm) both', pointerEvents: 'none' }}>{tr('utforsk', 'explore')}</span>}
      {!open && <span aria-hidden className="nh-halo" style={{ position: 'absolute', inset: -8, borderRadius: '50%',
        border: '1.5px solid ' + mc, opacity: 0, pointerEvents: 'none' }} />}
      <span className="nh-orbbreathe" style={{ ...(window.glDome ? window.glDome(warm ? '#E6B796' : mc, 54) : { width: 54, height: 54, borderRadius: '50%', display: 'grid', placeItems: 'center' }),
        backdropFilter: 'blur(14px) saturate(1.35)', WebkitBackdropFilter: 'blur(14px) saturate(1.35)',
        transition: 'box-shadow 1.6s var(--ease-calm)' }}>
        <span style={{ display: 'block', transform: open ? 'rotate(45deg) scale(.9)' : 'none', transition: 'transform .7s cubic-bezier(.34,1.35,.4,1)' }}>
          <NhOrbMark size={34} hint={hint && !open} open={open} idle />
        </span>
        <Icon name="x" size={14} color="var(--ink-2)" style={{ position: 'absolute', left: '50%', top: '50%', marginLeft: -7, marginTop: -7, pointerEvents: 'none',
          opacity: open ? 1 : 0, transform: open ? 'none' : 'scale(.3) rotate(-90deg)',
          transition: open ? 'opacity .35s var(--ease-calm) .28s, transform .5s var(--ease-calm) .28s' : 'opacity .2s ease, transform .3s ease' }} />
      </span>
    </div>
  );
}
/* kategoriene i himmelen — løkkene som landet der hilsenen sto: fire tappbare kronblad */
function NhHeaderCats({ mc, offs, closing, reduce, onPick }) {
  return (
    <div style={{ position: 'absolute', left: 22, right: 22, bottom: 12, zIndex: 4,
      display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', justifyItems: 'center' }}>
      {NH_PETALS.map((p, i) => {
        const o = offs ? offs[i] : null;
        const lbl = NH_CAT_LABEL[p.dest];
        const anim = (reduce || !o) ? 'none'
          : closing ? 'nhHdrPetalOut .48s var(--ease-calm) ' + ((3 - i) * 0.045) + 's both'
          : 'nhHdrPetalIn .76s cubic-bezier(.32,1.3,.42,1) ' + (i * 0.06) + 's both';
        return (
          <button key={p.dest} onClick={() => !closing && onPick(p)} aria-label={tr(lbl[0], lbl[1])} className="vibe-press"
            style={{ border: 'none', background: 'none', padding: 0, cursor: 'pointer', textAlign: 'center', width: 80,
              '--fx': (o ? o.fx : 0) + 'px', '--fy': (o ? o.fy : 0) + 'px', animation: anim,
              opacity: reduce && closing ? 0 : 1, transition: reduce ? 'opacity .3s ease' : 'none' }}>
            <span style={{ width: 52, height: 52, margin: '0 auto', borderRadius: '50%', display: 'grid', placeItems: 'center', position: 'relative',
              background: 'color-mix(in srgb, var(--surface) 86%, transparent)',
              backdropFilter: 'blur(16px) saturate(1.4)', WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
              border: '1px solid rgba(255,255,255,.65)',
              boxShadow: '0 16px 34px -12px ' + mc + '66, 0 4px 12px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.85)' }}>
              <Icon name={p.ic} size={19} color="var(--brand-violet)" />
            </span>
            <span style={{ display: 'inline-block', marginTop: 8, padding: '5px 12px', borderRadius: 'var(--r-pill)', ...glass('auto'),
              fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: '.02em', color: 'var(--ink)' }}>{tr(lbl[0], lbl[1])}</span>
          </button>
        );
      })}
    </div>
  );
}
/* modus-filteret brukeren lander med på kategoriskjermen — synlig og fjernbart */
function NhModeFilterChip({ mode, cat, onClear }) {
  const mt = NH_INTENTS.find(x => x.id === mode) || NH_INTENTS[0];
  return (
    <div style={{ position: 'absolute', left: '50%', bottom: 26, transform: 'translateX(-50%)', zIndex: 60, display: 'flex', alignItems: 'center', gap: 9,
      padding: '7px 7px 7px 14px', borderRadius: 'var(--r-pill)',
      background: 'color-mix(in srgb, var(--surface) 78%, transparent)',
      backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
      border: '1px solid var(--hairline)', boxShadow: '0 14px 32px rgba(20,28,48,.24), inset 0 1px 0 rgba(255,255,255,.6)',
      animation: 'nhChipIn .5s var(--ease-calm) both' }}>
      <span style={{ width: 9, height: 9, borderRadius: '50%', flex: '0 0 auto', background: mt.c, boxShadow: '0 0 10px ' + mt.c + '88' }} />
      <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{cat} · {tr(mode, NH_INTENT_EN[mode])}</span>
      <button onClick={onClear} aria-label={tr('fjern filter', 'clear filter')} className="vibe-press" style={{ width: 24, height: 24, borderRadius: '50%', border: 'none', cursor: 'pointer',
        background: 'var(--surface)', display: 'grid', placeItems: 'center', boxShadow: 'var(--sh-xs)', flex: '0 0 auto' }}>
        <Icon name="x" size={13} color="var(--ink-2)" /></button>
    </div>
  );
}

/* ---------- NY HJEMSKJERM — se først, velg senere ---------- */
function NewHomeScreen({ nav, mode = 'day', onSetMode, connected = false, onConnect, timeSlot = 'Auto', weekday = 'Auto', vv }) {
  const go = nav || (() => {});
  const V = vv || {};
  const [now, setNow] = React.useState(0);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* VIBE-orben i himmelen: hilsen ⇄ kategorier — valget huskes ut økten */
  const [orbHint, setOrbHint] = React.useState(() => !NH_SESSION.orbHint);
  React.useEffect(() => {
    if (!orbHint) return;
    NH_SESSION.orbHint = true; // kun første besøk — aldri lagret
    const id = setTimeout(() => setOrbHint(false), 3600);
    return () => clearTimeout(id);
  }, []);
  const [cats, setCats] = React.useState(() => !!NH_SESSION.headerCats);
  const [catsClosing, setCatsClosing] = React.useState(false);
  const [catOffs, setCatOffs] = React.useState(null); // fly-baner fra orben til hvert kronblad
  const closeTimer = React.useRef(null);
  React.useEffect(() => () => clearTimeout(closeTimer.current), []);
  const toggleCats = () => {
    try { navigator.vibrate && navigator.vibrate(6); } catch (e) {}
    setOrbHint(false);
    if (!cats) {
      clearTimeout(closeTimer.current); setCatsClosing(false);
      const W = rootRef.current ? rootRef.current.clientWidth : 390;
      const oc = { x: W - 21 - 27, y: 100 + 27 }; // orbens senter i headeren
      setCatOffs(NH_PETALS.map((p, i) => ({ fx: oc.x - (22 + (W - 44) * ((i + .5) / 4)), fy: oc.y - 186 })));
      setCats(true); NH_SESSION.headerCats = true;
    } else if (!catsClosing) {
      setCatsClosing(true); NH_SESSION.headerCats = false;
      closeTimer.current = setTimeout(() => { setCats(false); setCatsClosing(false); }, reduce ? 80 : 560);
    }
  };
  const showText = !cats || catsClosing;
  const slot = nhSlot(timeSlot, weekday);
  const [m, setM] = React.useState(() => NH_SESSION.mode || slot.mode);
  /* automatikken velger utgangspunkt — manuell overstyring (én økt) vinner alltid */
  React.useEffect(() => { if (!NH_SESSION.mode) setM(slot.mode); }, [slot.id + slot.mode]);
  const pick = (id) => { NH_SESSION.mode = id; setM(id); };
  const mc = (NH_INTENTS.find(x => x.id === m) || NH_INTENTS[0]).c;
  const pillOrder = [slot.mode, slot.boost, ...NH_INTENTS.map(x => x.id)].filter((id, i, a) => id && a.indexOf(id) === i);
  /* med-pust: hviler fingeren på bakgrunnen, svarer auroraen — starter ingenting */
  const rootRef = React.useRef(null);
  const [cob, setCob] = React.useState(null);
  const cobDown = (e) => {
    const t = e.target;
    if (t.closest && t.closest('button, a, input, textarea, select')) return;
    try { if (getComputedStyle(t).cursor === 'pointer') return; } catch (_) {}
    const el = rootRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    setCob({ x: e.clientX - r.left, y: e.clientY - r.top + el.scrollTop });
  };
  const cobUp = () => setCob(null);
  const day = mode !== 'night';
  const glyph = { day: 'sun', sommer: 'sunset', spring: 'flower-2', autumn: 'leaf', winter: 'snowflake', night: 'moon' }[mode] || 'sun';
  const glyphColor = { day: '#E59A3C', sommer: '#E0896B', spring: '#5F8466', autumn: '#C56A45', winter: '#5E86A6', night: '#CFE0FF' }[mode] || '#E59A3C';
  const onSky = day ? '#1A2540' : '#fff';
  const onSkySub = day ? '#3A4663' : 'rgba(255,255,255,.82)';
  const skyShadow = day ? '0 1px 12px rgba(255,255,255,.5)' : '0 1px 10px rgba(0,0,0,.2)';
  const openSession = () => go('session', { title: tr('Morgenfokus', 'Morning focus'), scene: 'forest', cat: tr('Fokus', 'Focus'), dur: '5 min', instr: 'Ingrid Solberg', role: tr('pustelærer', 'breath coach') });
  return (
    <div ref={rootRef} onPointerDown={cobDown} onPointerUp={cobUp} onPointerCancel={cobUp} onPointerLeave={cobUp}
      className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 96, background: 'var(--cream)',
      filter: slot.night ? 'brightness(.84) saturate(.9)' : 'none', transition: 'filter 1.2s var(--ease-calm)' }}>
      <AmbientSky mode={mode} />
      {/* pustende bakgrunn — ~6 pust/min luminansbølge; statisk under reduced motion */}
      <div aria-hidden className="nh-breathe" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 340, pointerEvents: 'none', zIndex: 1,
        background: 'radial-gradient(92% 74% at 50% 16%, rgba(255,255,255,.6), transparent 72%)', mixBlendMode: 'soft-light' }} />
      {/* stille med-pust under fingeren */}
      {cob && <div aria-hidden className="nh-cob" style={{ position: 'absolute', left: cob.x, top: cob.y, width: 230, height: 230, pointerEvents: 'none', zIndex: 1,
        borderRadius: '50%', background: `radial-gradient(circle, ${mc}3d 0%, rgba(255,255,255,.28) 34%, transparent 70%)`, mixBlendMode: 'soft-light' }} />}
      <SkyHeader mode={mode} height={252}>
        {/* hilsenen — viker mykt når orben blomstrer til kategorier */}
        <div aria-hidden={!showText} style={{ position: 'absolute', left: 22, right: 22, bottom: 20,
          opacity: showText ? 1 : 0, transform: showText ? 'none' : 'translateY(-12px) scale(.985)',
          filter: showText ? 'none' : 'blur(7px)', pointerEvents: showText ? 'auto' : 'none',
          transition: 'opacity .5s var(--ease-calm), transform .62s var(--ease-calm), filter .5s var(--ease-calm)',
          transitionDelay: showText ? '.15s' : '0s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Icon name={glyph} size={16} color={glyphColor} />
            <Serif size={24} style={{ whiteSpace: 'nowrap', color: onSky, textShadow: skyShadow, transition: 'none' }}>{tr(slot.greet[0] + ', Malin', slot.greet[1] + ', Malin')}</Serif>
          </div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: onSkySub, margin: '6px 0 0', textShadow: skyShadow, transition: 'none' }}>
            {tr(slot.sub[0], slot.sub[1])}</p>
        </div>
        {cats && <NhHeaderCats mc={mc} offs={catOffs} closing={catsClosing} reduce={reduce} onPick={(p) => go(p.dest, { nhFilter: m })} />}
        <NhHeaderOrb mc={mc} open={cats && !catsClosing} hint={orbHint} warm={V.adjusted && !V.whySeen} onLongPress={V.onMemory}
          onToggle={() => { if (V.adjusted && !V.whySeen && V.onWhy) { V.onWhy(); return; } toggleCats(); }} />
        <div style={{ position: 'absolute', top: 50, left: 22, right: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 2 }}>
          <LangToggle dark={mode === 'night'} />
          <SeasonSwitch mode={mode} onChange={onSetMode} day={day} />
        </div>
      </SkyHeader>

      <div style={{ padding: '0 22px', position: 'relative', zIndex: 1 }}>
        {/* modus-pillene — tidstabellen velger utgangspunkt, ett trykk overstyrer */}
        <div style={{ position: 'relative', marginTop: 2 }}>
          <NhModeRow m={m} onChange={pick} order={pillOrder} />
        </div>

        {/* HER OG NÅ — dagens ene ting: én linje, ett trykk, ingen mellomskjerm */}
        <div onClick={() => { setNow(k => k + 1); setTimeout(() => go(slot.prax.dest, { id: slot.prax.id }), 470); }} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', marginTop: 10,
          padding: '9px 13px', borderRadius: 'var(--r-pill)', background: 'color-mix(in srgb, var(--surface) 64%, transparent)',
          backdropFilter: 'blur(14px) saturate(1.3)', WebkitBackdropFilter: 'blur(14px) saturate(1.3)',
          border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs), inset 0 1px 0 rgba(255,255,255,.5)' }}>
          <span style={{ width: 32, height: 32, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', overflow: 'visible',
            background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #EFEAF7 56%, #E2DCF0 100%)',
            boxShadow: `0 6px 14px -4px ${mc}59, 0 2px 5px rgba(43,42,106,.14), inset 0 1.5px 0 rgba(255,255,255,.9)`,
            transition: 'box-shadow 1s var(--ease-calm)' }}>
            <Icon key={now} name="wind" size={16} color={mc}
              style={{ display: 'grid', placeItems: 'center',
                animation: now ? 'glyphGustPust .62s var(--ease-calm)' : 'nhGlyphDrift 7s ease-in-out infinite' }} /></span>
          <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', lineHeight: '20px' }}>
            <b style={{ fontWeight: 500, color: 'var(--ink)' }}>{tr(slot.prax.t, slot.prax.te)}</b> · {slot.prax.d}. {tr('Mer trenger du ikke.', 'That’s all you need.')}</span>
          <Icon name="arrow-right" size={15} color="var(--ink-3)" />
        </div>

        {/* Veiviseren: ritualforslag / veileder-ruting — lander bare når det finnes et mønster */}
        {V.ritual && <VvRitualCard onSave={() => V.onRitual('save')} onNo={() => V.onRitual('no')} />}
        {V.guideCard && <VvGuideCard onOpen={() => go('instructor', { id: 'ingrid' })} />}

        {/* INNBLIKK — heltinnholdet på skjermen */}
        <NhInnblikk m={m} go={go} night={slot.night} />

        {/* kategoriene — fire rolige fliser */}
        <NhCatTiles go={go} m={m} />

        {/* fortsett-kortet — ett stille kort, aldri en liste; skjules helt uten pågående serie */}
        {NH_CONTINUE && (() => { const co = NH_COURSES[NH_CONTINUE.k]; return (
        <div style={{ marginTop: 24 }}>
          <Eyebrow>{tr('Fortsett', 'Continue')}</Eyebrow>
          <div onClick={() => go('video', { title: NH_CONTINUE.t, series: co.title, instr: co.instr, role: co.role, scene: co.scene, dur: NH_CONTINUE.d, epNum: NH_CONTINUE.ep, n: co.n })}
            className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 13, marginTop: 10, cursor: 'pointer',
            background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 18, padding: 10, boxShadow: 'var(--sh-sm), inset 0 1px 0 rgba(255,255,255,.6)' }}>
            <div style={{ position: 'relative', width: 66, height: 58, flex: '0 0 auto', borderRadius: 13, overflow: 'hidden', boxShadow: '0 6px 16px rgba(24,40,72,.16)' }}>
              <Photo scene={co.scene} radius={13} style={{ position: 'absolute', inset: 0 }} /></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{s2title(co.title)}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 3 }}>{tr('Episode', 'Episode')} {NH_CONTINUE.ep} · {tr(NH_CONTINUE.t, NH_CONTINUE.te)} · {NH_CONTINUE.d}</div>
            </div>
            <PlayButton dark size={38} onClick={() => go('video', { title: NH_CONTINUE.t, series: co.title, instr: co.instr, role: co.role, scene: co.scene, dur: NH_CONTINUE.d, epNum: NH_CONTINUE.ep, n: co.n })} />
          </div>
        </div>); })()}

        {/* ---- alt annet: under innblikk, visuelt slanket — kategoriene bor nå i orben ---- */}
        <div style={{ marginTop: 24 }}>
          <Eyebrow>{tr('Din balanse i dag', 'Your balance today')}</Eyebrow>
          {connected ? (
          <TiltCard max={6} radius={20} style={{ background: 'var(--surface)', padding: '20px 12px',
            marginTop: 10, border: '1px solid var(--hairline)', display: 'flex', justifyContent: 'space-around',
            boxShadow: '0 16px 32px -12px rgba(43,42,106,.28), 0 4px 9px rgba(43,42,106,.12), inset 0 1px 0 rgba(255,255,255,.75)' }}>
            <EnergyRing value={72} color="#9686C9" c2="#C0ACEC" glow="rgba(150,134,201,.5)" label={tr('fokus', 'focus')} size={68} />
            <EnergyRing value={68} color="#8FA9DC" c2="#B6D4F4" glow="rgba(143,169,220,.5)" label={tr('ro', 'calm')} size={68} />
            <EnergyRing value={81} color="#E3B373" c2="#F4D6A0" glow="rgba(227,179,115,.55)" label={tr('energi', 'energy')} size={68} />
          </TiltCard>
          ) : (
          <BalanceConnectCard onConnect={onConnect} />
          )}
        </div>

        {/* dagens anbefaling — slank rad i stedet for stort banner */}
        <div style={{ marginTop: 24 }}>
          <Eyebrow>{tr('Dagens anbefaling', 'Today’s recommendation')}</Eyebrow>
          <div onClick={openSession} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 13, marginTop: 10, cursor: 'pointer',
            background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 18, padding: 10, boxShadow: 'var(--sh-sm), inset 0 1px 0 rgba(255,255,255,.6)' }}>
            <div style={{ position: 'relative', width: 66, height: 58, flex: '0 0 auto', borderRadius: 13, overflow: 'hidden', boxShadow: '0 6px 16px rgba(24,40,72,.16)' }}>
              <Photo scene="forest" radius={13} style={{ position: 'absolute', inset: 0 }} /></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr('Morgenfokus', 'Morning focus')}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 3 }}>{tr('5 min · Fokus · Ingrid Solberg', '5 min · Focus · Ingrid Solberg')}</div>
            </div>
            <PlayButton dark size={38} onClick={openSession} />
          </div>
        </div>

        {/* møt veilederne dine */}
        <CalmCarousel go={go} />

        {/* helsekurs — slank rad i stedet for stort gradientbanner */}
        <button onClick={() => go('healthcourse')} className="vibe-press" style={{ width: '100%', textAlign: 'left', cursor: 'pointer', border: 'none', padding: 0, marginTop: 24, background: 'none' }}>
          <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 18, padding: '13px 14px',
            background: 'linear-gradient(135deg,#2A2440 0%,#4A3F73 52%,#3E6E78 100%)', color: '#fff',
            boxShadow: '0 14px 30px -14px rgba(74,63,115,.55), inset 0 1px 0 rgba(255,255,255,.18)', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 38, height: 38, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.3)' }}>
              <img src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="" style={{ width: 19, filter: 'brightness(0) invert(1)' }} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.75)' }}>{tr('Gratis · Start med VIBE', 'Free · Start with VIBE')}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 16, marginTop: 3, lineHeight: '24px' }}>{tr('Helhetlig helse-lynkurs', 'Holistic health crash course')}</div>
            </div>
            <Icon name="chevron-right" size={18} color="rgba(255,255,255,.8)" />
          </div>
        </button>
      </div>

    </div>
  );
}

/* ---------- KURSDETALJ med levende trailer (innblikket øverst) ---------- */
/* ---------- INNBLIKK-SPILLER — stående kortfilm i fullskjerm ----------
   Vertikal, endelig kortstokk: brukeren blar selv til neste innblikk (myk snap),
   ingenting starter av seg selv, og etter siste kort kommer et stille slutt-kort. */
function NhClipPlayer({ params = {}, onClose, onCourse }) {
  const fallback = { id: 'x', t: 'Innblikk', te: 'Glimpse', dur: '1:00', scene: 'forest', m: 'ro', k: 'ro' };
  const list = (params.list && params.list.length ? params.list : [params.clip || fallback]);
  const [idx, setIdx] = React.useState(params.index || 0);
  const last = list.length; // slutt-kortet
  const cl = list[Math.min(idx, list.length - 1)] || fallback;
  const atEnd = idx >= last;
  const course = (params.course && list.length === 1) ? params.course : (NH_COURSES[cl.k] || NH_COURSES.ro);
  const meta = NH_INTENTS.find(x => x.id === cl.m) || NH_INTENTS[0];
  const c = meta.c;
  const total = (() => { const p = String(cl.dur).split(':'); return (parseInt(p[0], 10) || 0) * 60 + (parseInt(p[1], 10) || 0) || 60; })();
  const [t, setT] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [sound, setSound] = React.useState(false);
  const [ui, setUi] = React.useState(true);
  const hide = React.useRef(null);
  const scrollRef = React.useRef(null);
  const raf = React.useRef(null);
  const done = t >= total;
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* hopp til kortet man kom fra */
  React.useEffect(() => {
    const el = scrollRef.current; if (!el) return;
    el.scrollTop = (params.index || 0) * el.clientHeight;
  }, []);
  /* hvilket kort er i fokus — brukeren blar selv; nytt kort starter fra 0, uten lyd */
  const onScroll = () => {
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = null;
      const el = scrollRef.current; if (!el || !el.clientHeight) return;
      const i = Math.max(0, Math.min(last, Math.round(el.scrollTop / el.clientHeight)));
      setIdx(p => { if (p !== i) { setT(0); setPlaying(true); setSound(false); setUi(true); } return i; });
    });
  };
  const goTo = (i) => { const el = scrollRef.current; if (el) el.scrollTo({ top: i * el.clientHeight, behavior: reduce ? 'auto' : 'smooth' }); };
  React.useEffect(() => {
    if (!playing || done || atEnd) return;
    const id = setInterval(() => setT(p => Math.min(total, p + 1)), 1000);
    return () => clearInterval(id);
  }, [playing, done, total, atEnd, idx]);
  React.useEffect(() => { if (done) setUi(true); }, [done]);
  const poke = () => { setUi(true); clearTimeout(hide.current); if (playing && !done) hide.current = setTimeout(() => setUi(false), 2600); };
  React.useEffect(() => { poke(); return () => clearTimeout(hide.current); }, [playing, idx]); // eslint-disable-line
  const fmt = (s2) => Math.floor(s2 / 60) + ':' + String(Math.round(s2) % 60).padStart(2, '0');
  const pct = (t / total) * 100;
  const endC = (NH_INTENTS.find(x => x.id === (list[0] || fallback).m) || NH_INTENTS[0]).c;
  /* Vibe Final: frostet glass-pucker, perlehvit CTA, behovsglyf og lysende fremdrift */
  const FI = typeof window !== 'undefined' && !!window.FI_POP;
  const N = FI && window.LN_NEEDS ? LN_NEEDS[cl.m] : null;
  const fiGl = (sz) => ({ width: sz, height: sz, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', padding: 0, flex: '0 0 auto',
    background: 'linear-gradient(180deg, rgba(255,255,255,.22), rgba(255,255,255,.06)), rgba(14,18,36,.26)', backdropFilter: 'blur(18px) saturate(1.4)', WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
    boxShadow: '0 12px 26px -14px rgba(6,10,22,.6), inset 0 1px 0 rgba(255,255,255,.34), inset 0 -1px 2px rgba(0,0,0,.14)' });
  const invite = NH_COURSES[(list[0] || fallback).k] || NH_COURSES.ro;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#05070E', overflow: 'hidden' }}>
      {/* vertikal kortstokk — ett innblikk av gangen, myk snap, endelig sett */}
      <div ref={scrollRef} onScroll={onScroll} className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto',
        scrollSnapType: 'y mandatory', overscrollBehavior: 'contain' }}>
        {list.map((x, i) => {
          const focused = i === idx;
          return (
            <div key={x.id} style={{ height: '100%', scrollSnapAlign: 'start', position: 'relative' }}
              onClick={() => { if (!focused) return; if (done) { setT(0); setPlaying(true); } else { setPlaying(p => !p); poke(); } }}>
              {/* plassholder-«video»: stemningsbilde med Ken Burns + mykt lysspill */}
              <Photo scene={x.scene} kenburns={focused && playing && !done} style={{ position: 'absolute', inset: 0 }} />
              {focused && playing && !done && <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-14%', bottom: '-14%', width: '34%',
                background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.26), transparent)', pointerEvents: 'none' }} />}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,7,14,.92) 3%, rgba(5,7,14,.34) 34%, rgba(5,7,14,.06) 60%, rgba(5,7,14,.42))' }} />
              {focused && (!playing || done) && <span style={{ position: 'absolute', top: '46%', left: '50%', transform: 'translate(-50%,-50%)',
                width: 74, height: 74, borderRadius: '50%', display: 'grid', placeItems: 'center',
                background: 'rgba(255,255,255,.24)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
                border: '1.5px solid rgba(255,255,255,.5)', boxShadow: '0 14px 36px rgba(0,0,0,.4)' }}>
                {done ? <Icon name="rotate-ccw" size={26} color="#fff" />
                  : <svg viewBox="0 0 24 24" width="28" height="28" fill="#fff" style={{ marginLeft: 3 }}><path d="M8 5v14l11-7z" /></svg>}</span>}
            </div>
          );
        })}
        {/* stille slutt-kort — ingen loop, ingen «mer» */}
        <div style={{ height: '100%', scrollSnapAlign: 'start', position: 'relative', display: 'grid', placeItems: 'center',
          background: `linear-gradient(165deg, color-mix(in srgb, ${endC} 22%, #0B1020), #05070E)` }}>
          <div style={{ textAlign: 'center', padding: '0 34px' }}>
            <span style={{ width: 52, height: 52, borderRadius: '50%', display: 'inline-grid', placeItems: 'center',
              background: 'rgba(255,255,255,.14)', border: '1px solid rgba(255,255,255,.28)' }}>
              <Icon name="moon-star" size={22} color="#fff" /></span>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: '#fff', marginTop: 16, lineHeight: '38px' }}>{tr('Det var dagens innblikk', 'That was today’s glimpses')}</div>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(255,255,255,.78)', margin: '10px 0 0', lineHeight: '20px' }}>
              {tr('Nytt utvalg i morgen.', 'A new selection tomorrow.')}</p>
            <button onClick={() => onCourse && onCourse(invite)} className="vibe-press" style={{ marginTop: 20, border: 'none', cursor: 'pointer',
              background: 'rgba(255,255,255,.94)', color: '#14233F', borderRadius: 'var(--r-pill)', padding: '12px 20px',
              fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: '0 8px 22px rgba(0,0,0,.3)',
              display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              {tr('Utforsk', 'Explore')} «{s2title(invite.title)}» <Icon name="arrow-right" size={14} color="#14233F" /></button>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.55)', marginTop: 16 }}>
              {tr('Ingen strøm. Ingen mer-knapp. Bare dette.', 'No feed. No more-button. Just this.')}</div>
          </div>
        </div>
      </div>

      {/* topp: lukk, modus-merke, lyd */}
      <div style={{ position: 'absolute', top: 54, left: 20, right: 20, display: 'flex', alignItems: 'center', gap: 10, zIndex: 4,
        opacity: ui ? 1 : 0, transition: 'opacity .5s var(--ease-calm)' }}>
        <button onClick={onClose} aria-label={tr('lukk', 'close')} className="vibe-press" style={FI ? fiGl(40) : { width: 38, height: 38, borderRadius: '50%', cursor: 'pointer',
          border: '1px solid rgba(255,255,255,.28)', background: 'rgba(10,14,26,.44)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
          display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
          <Icon name="x" size={19} color="#fff" /></button>
        {!atEnd && FI && <span style={{ ...fiGl(40), width: 'auto', display: 'inline-flex', alignItems: 'center', gap: 8, padding: '0 15px 0 4px', borderRadius: 'var(--r-pill)', cursor: 'default',
          fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: '#fff', whiteSpace: 'nowrap' }}>
          <span style={{ width: 32, height: 32, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto',
            background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', boxShadow: `0 6px 14px -6px ${c}, inset 0 1.5px 0 #fff, inset 0 -2px 4px rgba(120,110,170,.18)` }}>
            {N && window.LnGlyph ? <LnGlyph need={cl.m} c={N.c} size={17} /> : <Icon name={meta.ic} size={14} color={c} />}</span>
          {N ? tr(N.t[0], N.t[1]) : tr(cl.m, NH_INTENT_EN[cl.m])}</span>}
          {!atEnd && FI && window.FtMeta && <span style={{ ...fiGl(40), width: 'auto', flex: '0 1 auto', minWidth: 0, display: 'inline-flex', alignItems: 'center', padding: '0 13px 0 11px', borderRadius: 'var(--r-pill)', cursor: 'default', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff' }}><FtMeta of={{ title: window.FT_TITLE && FT_TITLE[cl.t] ? cl.t : ((course && course.title) || cl.t) }} light size={12.5} /></span>}
        {!atEnd && !FI && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '4px 12px 4px 4px', borderRadius: 'var(--r-pill)',
          background: 'rgba(10,14,26,.44)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,.26)', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff' }}>
          <span style={{ width: 20, height: 20, borderRadius: '50%', display: 'grid', placeItems: 'center', background: c }}>
            <Icon name={meta.ic} size={11} color="#fff" /></span>{tr(cl.m, NH_INTENT_EN[cl.m])}</span>}
        <span style={{ flex: 1 }} />
        {!atEnd && <button onClick={() => setSound(s2 => !s2)} aria-label={tr('lyd av/på', 'sound on/off')} className="vibe-press" style={FI ? fiGl(40) : { width: 38, height: 38, borderRadius: '50%', cursor: 'pointer',
          border: '1px solid rgba(255,255,255,.28)', background: 'rgba(10,14,26,.44)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
          display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
          <Icon name={sound ? 'volume-2' : 'volume-x'} size={16} color="#fff" /></button>}
      </div>

      {/* posisjon i stokken — små prikker langs høyre kant, aldri tall eller metrikk */}
      {list.length > 1 && <div style={{ position: 'absolute', right: 9, top: '50%', transform: 'translateY(-50%)', zIndex: 4,
        display: 'flex', flexDirection: 'column', gap: 6, opacity: ui ? 1 : 0, transition: 'opacity .5s var(--ease-calm)' }}>
        {Array.from({ length: last + 1 }, (_, k) => (
          <button key={k} onClick={() => goTo(k)} aria-label={tr('gå til innblikk ' + (k + 1), 'go to glimpse ' + (k + 1))} className="vibe-press"
            style={{ width: 5, height: k === idx ? 16 : 5, borderRadius: 'var(--r-pill)', border: 'none', cursor: 'pointer', padding: 0,
              background: k === idx ? '#fff' : 'rgba(255,255,255,.4)', transition: 'height .6s var(--ease-calm), background .6s var(--ease-calm)' }} />
        ))}
      </div>}

      {/* bunn: tittel, veileder, «Se kurset», fremdrift + rolig hint om å bla videre */}
      {!atEnd && <div style={{ position: 'absolute', left: 20, right: 20, bottom: 34, zIndex: 4, color: '#fff' }}>
        {/* innhold viker når innblikket spiller — kommer tilbake når man pauser */}
        <div style={{ opacity: ui ? 1 : 0, transform: ui ? 'none' : 'translateY(10px)', pointerEvents: ui ? 'auto' : 'none',
          transition: 'opacity .5s var(--ease-calm), transform .55s var(--ease-calm)' }}>
        {done && <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.72)', marginBottom: 8 }}>
          <Icon name="chevron-up" size={13} color="rgba(255,255,255,.72)" />
          {idx < last - 1 ? tr('Bla opp for neste innblikk — når du vil.', 'Scroll up for the next glimpse — whenever you like.')
            : tr('Bla opp for å avslutte dagens innblikk.', 'Scroll up to close today’s glimpses.')}</div>}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 11 }}>
          <span style={FI ? { display: 'grid', borderRadius: '50%', padding: 2.5, flex: '0 0 auto', background: 'linear-gradient(140deg, #96E8D2, #B6D4F4 40%, #C0B0F5 70%, #E6B7E0)', boxShadow: `0 10px 22px -8px ${c}, 0 4px 10px rgba(0,0,0,.35)` } : { display: 'contents' }}>
          <span style={{ position: 'relative', width: FI ? 42 : 38, height: FI ? 42 : 38, borderRadius: '50%', flex: '0 0 auto', overflow: 'hidden',
            boxShadow: FI ? 'inset 0 0 0 1.5px rgba(255,255,255,.6)' : '0 4px 14px rgba(0,0,0,.4), 0 0 0 1.5px rgba(255,255,255,.5)' }}>
            <Avatar name={course.instr} size={FI ? 42 : 38} />
            {/* portrettet legges inn av brukeren — monogrammet er fallback til det skjer */}
            {nhHasSlot && React.createElement('image-slot', { id: 'instr-' + course.instr.split(' ')[0].toLowerCase(), fit: 'cover', class: 'nh-avaslot',
              placeholder: tr('portrett · ', 'portrait · ') + course.instr.split(' ')[0],
              style: { position: 'absolute', inset: 0, width: '100%', height: '100%', borderRadius: '50%' } })}
          </span></span>
          <div style={{ minWidth: 0 }}>
            <div style={FI ? { fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: '24px', color: '#fff', textShadow: '0 1px 10px rgba(0,0,0,.45)', whiteSpace: 'nowrap' } : { fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: '#fff', textShadow: '0 1px 10px rgba(0,0,0,.45)' }}>{course.instr}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.78)', marginTop: 1, textShadow: '0 1px 10px rgba(0,0,0,.45)' }}>{s2role(course.role)}</div>
          </div>
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', letterSpacing: '-.01em', textShadow: '0 1px 14px rgba(0,0,0,.45)' }}>{tr(cl.t, cl.te)}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.85)', marginTop: 6 }}>
          {tr('fra kurset', 'from the course')} «{s2title(course.title)}»</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14 }}>
          {FI ? <button onClick={() => onCourse && onCourse(course)} className="vibe-press" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, height: 48, padding: '0 5px 0 20px',
            border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: '#14233F',
            background: 'radial-gradient(120% 140% at 30% 20%, #FFFFFF 0%, #F6F3FB 55%, #E6E0F3 100%)',
            boxShadow: `0 18px 32px -14px ${c}, 0 8px 18px -10px rgba(0,0,0,.5), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(120,100,180,.18)` }}>
            {tr('Se kurset', 'See the course')}
            <span style={{ width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--grad-brand)', boxShadow: '0 6px 12px -5px rgba(110,90,200,.7), inset 0 1.5px 0 rgba(255,255,255,.55), inset 0 -2px 4px rgba(43,42,106,.2)' }}>
              <Icon name="arrow-right" size={16} color="#fff" /></span></button>
          : <button onClick={() => onCourse && onCourse(course)} className="vibe-press" style={{ display: 'inline-flex', alignItems: 'center', gap: 7,
            border: 'none', cursor: 'pointer', background: 'rgba(255,255,255,.94)', color: '#14233F', borderRadius: 'var(--r-pill)',
            padding: '11px 18px', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: '0 8px 22px rgba(0,0,0,.3)' }}>
            {tr('Se kurset', 'See the course')} <Icon name="arrow-right" size={14} color="#14233F" /></button>}
          <span style={{ flex: 1 }} />
          <span style={FI ? { ...fiGl(0), width: 'auto', height: 30, padding: '0 12px', display: 'inline-flex', alignItems: 'center', gap: 3, borderRadius: 'var(--r-pill)', cursor: 'default', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }
            : { fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.7)', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', flex: '0 0 auto' }}>{fmt(t)} / {cl.dur}</span>
        </div>
        </div>
        {FI ? <div style={{ position: 'relative', height: 5, borderRadius: 3, marginTop: 16, background: 'rgba(255,255,255,.16)', boxShadow: 'inset 0 1px 2px rgba(0,0,0,.3)' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: pct + '%', borderRadius: 3, background: `linear-gradient(90deg, ${N ? N.c2 : '#96E8D2'}, ${c})`, boxShadow: `0 0 12px ${c}`, transition: reduce ? 'none' : 'width 1s linear' }} />
          <span aria-hidden style={{ position: 'absolute', top: '50%', left: pct + '%', width: 11, height: 11, marginLeft: -5.5, marginTop: -5.5, borderRadius: '50%', background: 'radial-gradient(120% 120% at 32% 22%, #FFFFFF 0%, #F6F3FB 55%, #E4DEF2 100%)',
            boxShadow: `0 0 0 3px rgba(255,255,255,.16), 0 0 10px ${c}`, transition: reduce ? 'none' : 'left 1s linear' }} /></div>
        : <div style={{ height: 3, borderRadius: 2, background: 'rgba(255,255,255,.22)', marginTop: 14, overflow: 'hidden' }}>
          <div style={{ width: pct + '%', height: '100%', borderRadius: 2, background: c,
            transition: reduce ? 'none' : 'width 1s linear' }} /></div>}
      </div>}
    </div>
  );
}

function NewCourseDetail({ course = {}, onBack, onPlay, onPlayClip }) {
  const c = { title: 'Ro i en travel hverdag', instr: 'Marit Lien', role: 'mindfulness-veileder', scene: 'fjord', n: 8, ...course };
  const clip = nhClipFor(c.title);
  const tint = clip ? (NH_INTENTS.find(x => x.id === clip.m) || NH_INTENTS[0]).c : 'var(--brand-violet)';
  const [sound, setSound] = React.useState(false);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const eps = Array.from({ length: c.n }, (_, i) => ({
    n: i + 1, t: ['Komme til ro', 'Pusten som anker', 'Kroppsskanning', 'Møte tanker', 'Mykne skuldrene',
      'Stillhet', 'Takknemlighet', 'Kveldsro', 'Naturlyder', 'Fokusøkt', 'Energi', 'Avslutning', 'Refleksjon', 'Videre'].map(x => s2title(x))[i],
    d: `${8 + (i % 7)} min` }));
  const totalMin = eps.reduce((s, e) => s + parseInt(e.d, 10), 0);
  const acc = 'var(--brand-violet)';
  const tagIcon = ({ 'Meditasjon': 'flower-2', 'Yoga': 'person-standing', 'Søvn': 'moon', 'Pust': 'wind', 'Bevegelse': 'person-standing', 'Lyd': 'audio-lines', 'Energi': 'sun' })[c.cat] || 'layers';
  const first = c.instr.split(' ')[0];
  const playClip = () => { if (onPlayClip) onPlayClip(clip ? { clip, course: c } : { clip: { id: 'x', t: c.title, te: c.title, dur: '1:00', scene: c.scene, m: 'ro' }, course: c }); };
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto' }}>
        {/* levende trailer — samme innblikk som på hjemskjermen; autoplay uten lyd, trykk for lyd */}
        <div onClick={playClip} style={{ position: 'relative', height: 300, overflow: 'hidden', cursor: 'pointer' }}>
          <Photo scene={c.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
          <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '36%',
            background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.3), transparent)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'transparent' }} />
          {/* sentral avspilling — åpner innblikket i fullskjermspilleren */}
          <span onClick={(e) => { e.stopPropagation(); playClip(); }} className="vibe-press" style={{ position: 'absolute', top: '44%', left: '50%', transform: 'translate(-50%,-50%)', zIndex: 5,
            width: 68, height: 68, borderRadius: '50%', display: 'grid', placeItems: 'center', cursor: 'pointer',
            background: 'rgba(255,255,255,.26)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
            border: '1.5px solid rgba(255,255,255,.55)', boxShadow: '0 14px 36px rgba(0,0,0,.34), inset 0 1px 0 rgba(255,255,255,.5)' }}>
            <svg viewBox="0 0 24 24" width="26" height="26" fill="#fff" style={{ marginLeft: 3, filter: 'drop-shadow(0 1px 6px rgba(0,0,0,.4))' }}><path d="M8 5v14l11-7z" /></svg></span>
          <div style={{ position: 'absolute', top: 54, left: 22, zIndex: 4 }} onClick={(e) => e.stopPropagation()}><BackBtn onClick={onBack} /></div>
          {/* lyd-kontroll + tilstand */}
          <div style={{ position: 'absolute', top: 54, right: 22, zIndex: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff', textShadow: '0 1px 8px rgba(0,0,0,.5)' }}>
              {sound ? tr('lyd på', 'sound on') : tr('trykk for lyd', 'tap for sound')}</span>
            <button onClick={(e) => { e.stopPropagation(); setSound(s => !s); }} aria-label={tr('lyd av/på', 'sound on/off')} className="vibe-press" style={{
              width: 38, height: 38, borderRadius: '50%', border: '1px solid rgba(255,255,255,.3)', cursor: 'pointer',
              background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', display: 'grid', placeItems: 'center' }}>
              <Icon name={sound ? 'volume-2' : 'volume-x'} size={16} color="#fff" /></button>
          </div>
          <div style={{ position: 'absolute', left: 22, right: 22, bottom: 22, color: 'var(--ink)', zIndex: 4 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 14px 4px 4px', borderRadius: 'var(--r-pill)', background: 'rgba(255,255,255,.68)',
              backdropFilter: 'blur(20px) saturate(1.3)', WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
              border: '1px solid rgba(255,255,255,.7)', boxShadow: '0 8px 22px -10px rgba(10,14,28,.5), inset 0 1px 0 rgba(255,255,255,.7)' }}>
              <span style={{ width: 24, height: 24, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
                background: tint, boxShadow: `0 4px 10px ${tint}55, inset 0 1px 0 rgba(255,255,255,.4)` }}>
                <Icon name="circle-play" size={13} color="#fff" /></span>
              <Eyb style={{ color: 'var(--brand-violet)' }}>{tr('Innblikk fra ' + first, 'Glimpse from ' + first)}{clip ? ' · ' + clip.dur : ''}</Eyb></span>
            <SerifT size={30} style={{ marginTop: 8, textShadow: '0 1px 10px rgba(245,243,238,.7)' }}>{s2title(c.title)}</SerifT>
          </div>
          {/* simulert avspilling */}
          <span aria-hidden style={{ position: 'absolute', left: 0, bottom: 0, height: 2.5, width: 0, zIndex: 4,
            background: tint, opacity: .55, animation: reduce ? 'none' : 'nhProg 46s linear both' }} />
        </div>
        <div style={{ padding: '6px 22px 40px' }}>
          <GlassStats style={{ marginTop: 14 }} items={[[c.n, c.n === 1 ? tr('episode', 'episode') : tr('episoder', 'episodes')], [totalMin, tr('minutter', 'minutes')], [tr('Alle', 'All'), tr('nivå', 'level')]]} />
          <button onClick={() => onPlay({ title: eps[0] ? eps[0].t : c.title, dur: eps[0] ? eps[0].d : '10 min', n: 1 })} className="vibe-press"
            style={{ width: '100%', marginTop: 16, border: 'none', cursor: 'pointer', background: 'var(--grad-brand)',
              color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: '15px', fontFamily: 'var(--font-ui)', fontWeight: 500,
              fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
            <svg viewBox="0 0 24 24" width={22} height={22} fill="var(--on-brand)"><path d="M8 5v14l11-7z" /></svg> {tr('Start serien', 'Start the series')}</button>
          <div style={{ display: 'flex', gap: 13, margin: '24px 2px 2px' }}>
            <div style={{ width: 3, borderRadius: 3, background: acc, flex: '0 0 auto' }} />
            <SerifT italic size={19} style={{ color: 'var(--ink-2)' }}>«{c.quote || tr('Ro er ikke fravær av travelhet — det er måten du møter den på.', 'Calm isn’t the absence of busyness — it’s the way you meet it.')}»</SerifT>
          </div>
          <Eyb style={{ margin: '24px 0 10px' }}>{tr('om serien', 'about the series')}</Eyb>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', margin: 0 }}>
            {c.about || tr('En rolig serie som tar deg gjennom enkle pusteteknikker og myke bevegelser. Målet er at du etter hver økt kjenner deg litt roligere, mindre spent og mer til stede i din egen hverdag.', 'A calm series that takes you through simple breathing techniques and soft movements. The goal is that after each session you feel a little calmer, less tense and more present in your everyday life.')}</p>
          <Eyb style={{ margin: '24px 0 10px' }}>{tr('dette får du', 'what you get')}</Eyb>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {(c.gains || [tr('Roligere pust', 'Calmer breath'), tr('Mindre stress', 'Less stress'), tr('Bedre søvn', 'Better sleep'), tr('Mer nærvær', 'More presence')]).map((g, k) => (
              <span key={k} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 12px', borderRadius: 20, minWidth: 0,
                background: 'color-mix(in srgb, var(--surface) 74%, transparent)', border: '1px solid var(--fi-rim)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
                boxShadow: 'var(--fi-drop), 0 16px 28px -18px color-mix(in srgb, var(--brand-violet) 55%, transparent), 0 6px 12px -8px rgba(16,28,60,.18), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)',
                fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap' }}>
                <span style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--grad-brand)', display: 'grid', placeItems: 'center', flex: '0 0 auto',
                  boxShadow: '0 6px 12px -5px color-mix(in srgb, var(--brand-violet) 70%, transparent), inset 0 1.5px 0 rgba(255,255,255,.55), inset 0 -2px 4px rgba(43,42,106,.2)' }}>
                  <Icon name="check" size={12} color="#fff" /></span>{g}</span>
            ))}
          </div>
          <Eyb style={{ margin: '26px 0 12px' }}>{tr('om fagpersonen', 'about the guide')}</Eyb>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14, padding: 10, borderRadius: 24,
              background: 'color-mix(in srgb, var(--surface) 74%, transparent)', border: '1px solid var(--fi-rim)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
              boxShadow: 'var(--fi-drop), 0 22px 36px -20px color-mix(in srgb, var(--brand-violet) 60%, transparent), 0 8px 16px -10px rgba(16,28,60,.22), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' }}>
            <span style={{ display: 'grid', borderRadius: '50%', padding: 3, flex: '0 0 auto', background: 'linear-gradient(140deg, #96E8D2, #B6D4F4 40%, #C0B0F5 70%, #E6B7E0)', boxShadow: '0 10px 20px -8px color-mix(in srgb, var(--brand-violet) 70%, transparent)' }}><Avatar name={c.instr} size={54} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{c.instr}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 2 }}>{s2role(c.role)}</div>
            </div>
          </div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', margin: '0 0 14px' }}>
            {c.bio || tr(first + ' er ' + c.role + ' med over ti års erfaring innen pust, yoga og mindfulness. Med en varm og rolig stil gjør hen det enkelt å lande – uansett hvor du er i livet.', first + ' is a ' + s2role(c.role) + ' with over ten years of experience in breath, yoga and mindfulness. With a warm, calm style they make it easy to land – wherever you are in life.')}</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {(c.creds || [tr('10+ års erfaring', '10+ years’ experience'), tr('Pust & yoga', 'Breath & yoga'), tr('5 serier på VIBE', '5 series on VIBE')]).map((cr, k) => (
              <span key={k} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 'var(--r-pill)', minWidth: 0, whiteSpace: 'nowrap',
                background: 'color-mix(in srgb, var(--surface) 74%, transparent)', border: '1px solid var(--fi-rim)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
                boxShadow: 'var(--fi-drop), 0 16px 28px -18px color-mix(in srgb, var(--brand-violet) 55%, transparent), 0 6px 12px -8px rgba(16,28,60,.18), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)',
                fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-2)' }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: acc, flex: '0 0 auto', boxShadow: '0 0 8px ' + acc }} />{cr}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { NH_INTENTS, NH_COURSES, NH_CLIPS, NH_CAT_LABEL, NH_PETALS, nhClipFor, NhModeRow, NhCatTiles, NhInnblikk, NhClipPlayer, NhOrbMark, NhHeaderOrb, NhHeaderCats, NhModeFilterChip, NewHomeScreen, NewCourseDetail });
