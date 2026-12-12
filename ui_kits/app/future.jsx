/* ============================================================
   VIBE Future — extended world (future.jsx)
   Shared data + Discover hub (Spotify-for-wellness), Instructor
   pages, Collections, Events list + detail + booking flow.
   Reuses window globals from shared/atmosphere/screens(2).
   Unique identifiers (F* / FU_*) to avoid Babel global collisions.
   ============================================================ */

/* ---------------- shared data ---------------- */
const FU_GENRE_ACCENT = {
  'Pust': 'var(--c-breath)', 'Meditasjon': 'var(--c-presence)', 'Søvn': 'var(--c-rest)',
  'Yoga': 'var(--c-move)', 'Lyd': 'var(--c-sound)', 'Bevegelse': 'var(--c-move)', 'Energi': 'var(--c-guide)',
};
const FU_GENRES = ['Pust', 'Meditasjon', 'Søvn', 'Yoga', 'Lyd', 'Bevegelse', 'Energi'];
const FU_GENRE_ICON = {
  'Pust': 'wind', 'Meditasjon': 'flower-2', 'Søvn': 'moon', 'Yoga': 'person-standing',
  'Lyd': 'audio-lines', 'Bevegelse': 'activity', 'Energi': 'sun',
};
const FU_TYPE_ICON = { 'Alt': 'sparkles', 'Videoer': 'circle-play', 'Eventer': 'calendar-heart', 'Instruktører': 'users' };

const FU_INSTRUCTORS = [
  { id: 'ingrid', name: 'Ingrid Solberg', role: 'pustelærer', genre: 'Pust', city: 'Oslo', scene: 'forest',
    bio: 'Ingrid lærer pusten som anker – enkle, presise øvelser som henter deg tilbake til nået. Etter ti år som pustelærer kombinerer hun nyere pustefysiologi med en varm, rolig tilstedeværelse, slik at teknikkene fester seg i hverdagen.',
    quote: 'pusten er alltid med deg – den er ankeret hjem.', since: 2017,
    specialties: ['Coherence-pust', 'Morgenrutine', 'Stressmestring'],
    videos: [
      { t: 'Morgenpust', dur: '8 min', scene: 'forest', genre: 'Pust' },
      { t: 'Pusten som anker', dur: '6 min', scene: 'fjord', genre: 'Pust' },
      { t: '4·4·pust ved uro', dur: '5 min', scene: 'fjord', genre: 'Pust' },
      { t: 'Dyp coherence-pust', dur: '12 min', scene: 'forest', genre: 'Pust', ex: true },
    ] },
  { id: 'henrik', name: 'Henrik Lund', role: 'yogainstruktør', genre: 'Yoga', city: 'Bergen', scene: 'mountain',
    bio: 'Rolig, kroppsnær yoga for alle nivåer – styrke og mykhet i samme flyt. Henrik underviser med tydelige instruksjoner og god tid, og gjør komplekse stillinger trygge å utforske enten du står på matta for første eller tusende gang.',
    quote: 'styrke og mykhet hører sammen.', since: 2015,
    specialties: ['Vinyasa', 'Yin', 'Mobilitet'],
    videos: [
      { t: 'Yoga for nybegynnere', dur: '18 min', scene: 'mountain', genre: 'Yoga' },
      { t: 'Myk morgenflyt', dur: '14 min', scene: 'forest', genre: 'Yoga' },
      { t: 'Hofteåpnere', dur: '20 min', scene: 'lake', genre: 'Yoga' },
      { t: 'Yin for dyp ro', dur: '32 min', scene: 'lake', genre: 'Yoga', ex: true },
    ] },
  { id: 'sofie', name: 'Sofie Birkeland', role: 'søvnveileder', genre: 'Søvn', city: 'Tromsø', scene: 'rest',
    bio: 'Yoga nidra og innsovning – Sofie følger deg trygt inn i natten. Med en mild, lavmælt stemme og lange, late nedtrappinger hjelper hun nervesystemet å skifte gir, slik at søvnen kommer av seg selv.',
    quote: 'jeg følger deg trygt inn i natten.', since: 2018,
    specialties: ['Yoga nidra', 'Innsovning', 'Nattlytt'],
    videos: [
      { t: 'Inn i natten', dur: '22 min', scene: 'rest', genre: 'Søvn' },
      { t: 'Yoga nidra', dur: '28 min', scene: 'rest', genre: 'Søvn' },
      { t: 'Kroppsskanning for søvn', dur: '18 min', scene: 'aurora', genre: 'Søvn' },
      { t: 'Nattlytt: nordlys', dur: '45 min', scene: 'aurora', genre: 'Søvn', ex: true },
    ] },
  { id: 'mari', name: 'Mari Aas', role: 'lydterapeut', genre: 'Lyd', city: 'Trondheim', scene: 'bowl',
    bio: 'Helende toner, syngeskåler og dype frekvenser for nervesystemet. Mari bygger lydreiser der du ikke trenger å gjøre noe annet enn å lytte – kroppen finner roen i vibrasjonene helt på egen hånd.',
    quote: 'tonene gjør jobben – du trenger bare å lytte.', since: 2016,
    specialties: ['Syngeskåler', '432 Hz', 'Lydbad'],
    videos: [
      { t: 'Dype toner', dur: '30 min', scene: 'bowl', genre: 'Lyd' },
      { t: 'Syngeskål-bad', dur: '24 min', scene: 'lake', genre: 'Lyd' },
      { t: '432 Hz hvile', dur: '40 min', scene: 'bowl', genre: 'Lyd', ex: true },
    ] },
  { id: 'jonas', name: 'Jonas Vik', role: 'bevegelsescoach', genre: 'Bevegelse', city: 'Stavanger', scene: 'mountain',
    bio: 'Energiøkter og mobilitet – løsne opp, lad batteriene, kom i bevegelse. Jonas møter deg der du er, og bygger øktene rundt små, gjennomførbare grep som gir mer overskudd i kropp og hode.',
    quote: 'kom i bevegelse, så følger energien.', since: 2019,
    specialties: ['Mobilitet', 'Energiøkter', 'Isbad'],
    videos: [
      { t: 'Mykne opp', dur: '15 min', scene: 'mountain', genre: 'Bevegelse' },
      { t: 'Energivekker', dur: '10 min', scene: 'forest', genre: 'Energi' },
      { t: 'Mobilitetsflyt', dur: '18 min', scene: 'lake', genre: 'Bevegelse', ex: true },
    ] },
  { id: 'marit', name: 'Marit Lien', role: 'mindfulness-veileder', genre: 'Meditasjon', city: 'Oslo', scene: 'fjord',
    bio: 'Nærvær midt i en travel hverdag – varsom, jordnær mindfulness. Marit oversetter mindfulness til noe du faktisk får til mellom møter og middagslaging, uten krav om stillhet eller en perfekt pute.',
    quote: 'nærvær er noe du kan øve på, midt i alt.', since: 2014,
    specialties: ['Mindfulness', 'Nærvær', 'Takknemlighet'],
    videos: [
      { t: 'Stille nærvær', dur: '12 min', scene: 'fjord', genre: 'Meditasjon' },
      { t: 'Slipp dagen', dur: '10 min', scene: 'aurora', genre: 'Meditasjon' },
      { t: 'Takknemlighet', dur: '8 min', scene: 'forest', genre: 'Meditasjon' },
      { t: 'Kveldsmeditasjon', dur: '14 min', scene: 'aurora', genre: 'Meditasjon', ex: true },
    ] },
];
const FU_INSTR = (id) => FU_INSTRUCTORS.find(i => i.id === id) || FU_INSTRUCTORS[0];

const FU_OUTCOME = {
  'Mindre stress': { c: 'var(--c-breath)', ic: 'wind' },
  'Bedre søvn': { c: 'var(--c-rest)', ic: 'moon' },
  'Mer glede': { c: 'var(--caution)', ic: 'sun' },
  'Indre ro': { c: 'var(--c-presence)', ic: 'sparkles' },
};

const FU_EVENTS = [
  { id: 'e1', title: 'Morgenyoga ved fjorden', instr: 'henrik', cat: 'Yoga & retreat', outcome: 'Indre ro',
    scene: 'mountain', place: 'Frognerbadet, Oslo', date: 'Lør 14. juni', time: '09:00–10:30', price: 'kr 340', spots: 6, hasVideo: true },
  { id: 'e2', title: 'Sauna & isbad-ritual', instr: 'jonas', cat: 'Sauna-ritual', outcome: 'Mer glede',
    scene: 'lake', place: 'Sukkerbiten, Oslo', date: 'Søn 15. juni', time: '17:00–19:00', price: 'kr 490', spots: 3 },
  { id: 'e3', title: 'Pusteteknikk-workshop', instr: 'ingrid', cat: 'Pusteteknikk', outcome: 'Mindre stress',
    scene: 'forest', place: 'Vibe Studio, Oslo', date: 'Tir 17. juni', time: '18:00–20:00', price: 'kr 420', spots: 9 },
  { id: 'e4', title: 'Helgeretreat: stillhet i skogen', instr: 'marit', cat: 'Yoga & retreat', outcome: 'Indre ro',
    scene: 'forest', place: 'Nordmarka, Oslo', date: '21.–22. juni', time: 'Helg', price: 'kr 2 890', spots: 4, ex: true },
  { id: 'e5', title: 'Lydbad med syngeskåler', instr: 'mari', cat: 'Energibehandling', outcome: 'Bedre søvn',
    scene: 'bowl', place: 'Kulturkirken, Oslo', date: 'Fre 20. juni', time: '20:00–21:15', price: 'kr 360', spots: 12, hasVideo: true },
  { id: 'e6', title: 'Energikurs: lad opp', instr: 'jonas', cat: 'Energikurs', outcome: 'Mer glede',
    scene: 'mountain', place: 'Stavanger Wellness', date: 'Lør 28. juni', time: '11:00–13:00', price: 'kr 450', spots: 8 },
  { id: 'e7', title: 'Nordlys-meditasjon (kun medlemmer)', instr: 'sofie', cat: 'Energibehandling', outcome: 'Bedre søvn',
    scene: 'aurora', place: 'Tromsø Arktisk Spa', date: 'Lør 5. juli', time: '22:00–23:30', price: 'kr 590', spots: 5, ex: true },
];
const FU_EVENT = (id) => FU_EVENTS.find(e => e.id === id) || FU_EVENTS[0];

const FU_COLLECTIONS = [
  { id: 'c1', title: 'Søndagsro', sub: 'Lange, late nedtrappinger', n: 8, scene: 'aurora', accent: 'var(--c-rest)', genre: 'Søvn',
    items: ['sofie', 'marit', 'mari'] },
  { id: 'c2', title: 'Fokus-flyt', sub: 'Samle sinnet før dagen', n: 10, scene: 'forest', accent: 'var(--c-presence)', genre: 'Meditasjon',
    items: ['ingrid', 'marit', 'jonas'] },
  { id: 'c3', title: 'Innsovning', sub: 'Trygt inn i natten', n: 12, scene: 'rest', accent: 'var(--c-rest)', genre: 'Søvn',
    items: ['sofie', 'mari'] },
  { id: 'c4', title: 'Morgenrytme', sub: 'Pust, bevegelse, energi', n: 9, scene: 'mountain', accent: 'var(--c-move)', genre: 'Bevegelse',
    items: ['henrik', 'jonas', 'ingrid'] },
  { id: 'c5', title: 'Lydreise', sub: 'Helende toner & frekvenser', n: 6, scene: 'bowl', accent: 'var(--c-sound)', genre: 'Lyd',
    items: ['mari'] },
];
const FU_COLLECTION = (id) => FU_COLLECTIONS.find(c => c.id === id) || FU_COLLECTIONS[0];

/* ---------------- English layer (keys stay Norwegian so all filtering/keying still works) ---------------- */
const FU_GENRE_EN = { 'Pust': 'Breath', 'Meditasjon': 'Meditation', 'Søvn': 'Sleep', 'Yoga': 'Yoga', 'Lyd': 'Sound', 'Bevegelse': 'Movement', 'Energi': 'Energy' };
const FU_TYPE_EN = { 'Alt': 'All', 'Videoer': 'Videos', 'Eventer': 'Events', 'Instruktører': 'Instructors' };
const FU_OUTCOME_EN = { 'Mindre stress': 'Less stress', 'Bedre søvn': 'Better sleep', 'Mer glede': 'More joy', 'Indre ro': 'Inner calm' };
const FU_ROLE_EN = { 'pustelærer': 'breath coach', 'yogainstruktør': 'yoga instructor', 'søvnveileder': 'sleep guide', 'lydterapeut': 'sound therapist', 'bevegelsescoach': 'movement coach', 'mindfulness-veileder': 'mindfulness guide' };
const FU_ECAT_EN = { 'Alle': 'All', 'Yoga & retreat': 'Yoga & retreat', 'Sauna-ritual': 'Sauna ritual', 'Pusteteknikk': 'Breathwork', 'Energikurs': 'Energy course', 'Energibehandling': 'Energy treatment' };
const FU_DATE_EN = { 'Lør 14. juni': 'Sat 14 Jun', 'Søn 15. juni': 'Sun 15 Jun', 'Tir 17. juni': 'Tue 17 Jun', '21.–22. juni': '21–22 Jun', 'Fre 20. juni': 'Fri 20 Jun', 'Lør 28. juni': 'Sat 28 Jun', 'Lør 5. juli': 'Sat 5 Jul', 'Helg': 'Weekend' };
const FU_SPEC_EN = { 'Coherence-pust': 'Coherence breathing', 'Morgenrutine': 'Morning routine', 'Stressmestring': 'Stress management', 'Vinyasa': 'Vinyasa', 'Yin': 'Yin', 'Mobilitet': 'Mobility', 'Yoga nidra': 'Yoga nidra', 'Innsovning': 'Falling asleep', 'Nattlytt': 'Night listening', 'Syngeskåler': 'Singing bowls', '432 Hz': '432 Hz', 'Lydbad': 'Sound bath', 'Energiøkter': 'Energy sessions', 'Isbad': 'Ice bath', 'Mindfulness': 'Mindfulness', 'Nærvær': 'Presence', 'Takknemlighet': 'Gratitude' };
const FU_VIDEO_EN = { 'Morgenpust': 'Morning breath', 'Pusten som anker': 'The breath as anchor', '4·4·pust ved uro': '4·4 breath for unease', 'Dyp coherence-pust': 'Deep coherence breath', 'Yoga for nybegynnere': 'Yoga for beginners', 'Myk morgenflyt': 'Soft morning flow', 'Hofteåpnere': 'Hip openers', 'Yin for dyp ro': 'Yin for deep calm', 'Inn i natten': 'Into the night', 'Yoga nidra': 'Yoga nidra', 'Kroppsskanning for søvn': 'Body scan for sleep', 'Nattlytt: nordlys': 'Night listening: aurora', 'Dype toner': 'Deep tones', 'Syngeskål-bad': 'Singing-bowl bath', '432 Hz hvile': '432 Hz rest', 'Mykne opp': 'Loosen up', 'Energivekker': 'Energy wake-up', 'Mobilitetsflyt': 'Mobility flow', 'Stille nærvær': 'Quiet presence', 'Slipp dagen': 'Let go of the day', 'Kveldsmeditasjon': 'Evening meditation' };
const FU_INSTR_TX = {
  ingrid: { bio: 'Ingrid teaches the breath as an anchor – simple, precise exercises that bring you back to the present. After ten years as a breath coach she blends recent breathing physiology with a warm, calm presence, so the techniques stick in everyday life.', quote: 'the breath is always with you – it’s the anchor home.' },
  henrik: { bio: 'Calm, body-aware yoga for all levels – strength and softness in the same flow. Henrik teaches with clear cues and plenty of time, making complex poses safe to explore whether it’s your first or thousandth time on the mat.', quote: 'strength and softness belong together.' },
  sofie: { bio: 'Yoga nidra and falling asleep – Sofie guides you safely into the night. With a mild, low voice and long, lazy wind-downs she helps the nervous system change gear, so sleep arrives on its own.', quote: 'I guide you safely into the night.' },
  mari: { bio: 'Healing tones, singing bowls and deep frequencies for the nervous system. Mari builds sound journeys where you need do nothing but listen – the body finds calm in the vibrations all on its own.', quote: 'the tones do the work – you just need to listen.' },
  jonas: { bio: 'Energy sessions and mobility – loosen up, recharge, get moving. Jonas meets you where you are and builds sessions around small, doable steps that leave more surplus in body and mind.', quote: 'get moving, and the energy follows.' },
  marit: { bio: 'Presence in the middle of a busy day – gentle, grounded mindfulness. Marit translates mindfulness into something you can actually manage between meetings and making dinner, with no demand for silence or a perfect cushion.', quote: 'presence is something you can practise, in the middle of it all.' },
};
const FU_EVENT_TX = {
  e1: { title: 'Morning yoga by the fjord' }, e2: { title: 'Sauna & ice-bath ritual' }, e3: { title: 'Breathwork workshop' },
  e4: { title: 'Weekend retreat: stillness in the forest' }, e5: { title: 'Sound bath with singing bowls' },
  e6: { title: 'Energy course: recharge' }, e7: { title: 'Aurora meditation (members only)' },
};
const FU_COLL_TX = {
  c1: { title: 'Sunday calm', sub: 'Long, lazy wind-downs' }, c2: { title: 'Focus flow', sub: 'Gather the mind before the day' },
  c3: { title: 'Falling asleep', sub: 'Safely into the night' }, c4: { title: 'Morning rhythm', sub: 'Breath, movement, energy' },
  c5: { title: 'Sound journey', sub: 'Healing tones & frequencies' },
};
const fGenre = (g) => tr(g, FU_GENRE_EN[g]);
const fType = (t) => tr(t, FU_TYPE_EN[t]);
const fOutcomeT = (o) => tr(o, FU_OUTCOME_EN[o]);
const fRole = (r) => tr(r, FU_ROLE_EN[r]);
const fEcat = (c) => tr(c, FU_ECAT_EN[c]);
const fDate = (d) => tr(d, FU_DATE_EN[d] || d);
const fVid = (t) => tr(t, FU_VIDEO_EN[t]);
const fSpec = (s) => tr(s, FU_SPEC_EN[s] || s);
const fBio = (i) => tr(i.bio, (FU_INSTR_TX[i.id] || {}).bio);
const fQuote = (i) => tr(i.quote, (FU_INSTR_TX[i.id] || {}).quote);
const fEvtTitle = (e) => tr(e.title, (FU_EVENT_TX[e.id] || {}).title);
const fCollTitle = (c) => tr(c.title, (FU_COLL_TX[c.id] || {}).title);
const fCollSub = (c) => tr(c.sub, (FU_COLL_TX[c.id] || {}).sub);
const fPlural = (n, no1, noN, en1, enN) => tr(n === 1 ? no1 : noN, n === 1 ? en1 : enN);

/* ---------------- local helpers (unique names) ---------------- */
const FSerif = ({ children, size = 28, italic, style }) => (
  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontStyle: italic ? 'italic' : 'normal',
    lineHeight: 1.08, fontSize: size, letterSpacing: '-.01em', ...style }}>{children}</div>
);
const FEyb = ({ children, dark, style }) => (
  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 11, letterSpacing: '.16em',
    textTransform: 'uppercase', color: dark ? 'rgba(255,255,255,.62)' : 'var(--ink-3)', ...style }}>{children}</div>
);
const FAvatar = ({ name, size = 38, style }) => (
  <div style={{ width: size, height: size, borderRadius: '50%', flex: '0 0 auto',
    background: 'var(--grad-brand)', display: 'grid', placeItems: 'center', color: 'var(--on-brand)',
    fontFamily: 'var(--font-display)', fontSize: size * .42, ...style }}>
    {name.split(' ').map(w => w[0]).slice(0, 2).join('')}
  </div>
);
const FScroll = ({ children, dark, pb = 96, pt = 56 }) => (
  <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto',
    paddingTop: pt, paddingBottom: pb, paddingLeft: 22, paddingRight: 22,
    color: dark ? 'var(--ink-on-dark)' : 'var(--ink)' }}>{children}</div>
);
const FSectionHead = ({ children, action, onAction }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', margin: '24px 0 12px' }}>
    <FEyb>{children}</FEyb>
    {action && <button onClick={onAction} className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer',
      fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: 'var(--brand-violet)', padding: 0 }}>{action}</button>}
  </div>
);
/* small lock chip for member-only content */
const FLock = ({ style }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '5px 10px', borderRadius: 'var(--r-pill)',
    background: 'rgba(18,16,40,.42)', border: '1px solid rgba(176,166,235,.5)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
    fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '.04em', color: '#DAD4F7', ...style }}>
    <Icon name="lock" size={11} color="#DAD4F7" /> {tr('MEDLEM', 'MEMBER')}
  </span>
);
/* ---- 3D-inngravert designspråk (deles med Launch-hjem / behovsskjerm) ---- */
const fMix = (c, p, base = '#fff') => `color-mix(in srgb, ${c} ${p}%, ${base})`;
const fAlpha = (c, p) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
/* 3D puck: hvit kuppel med farget kant-glød */
const FPuck = ({ icon, c, size = 24, iconSize, solid, style }) => (
  <span style={{ width: size, height: size, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', position: 'relative',
    background: solid ? c : `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, ${fMix(c, 10)} 56%, ${fMix(c, 24)} 100%)`,
    boxShadow: solid ? `0 4px 10px -3px ${fAlpha(c, 60)}, inset 0 1px 0 rgba(255,255,255,.45)` : `0 4px 10px -4px ${fAlpha(c, 48)}, inset 0 1px 0 rgba(255,255,255,.95), inset 0 -2px 4px ${fAlpha(c, 14)}`, ...style }}>
    <Icon name={icon} size={iconSize || Math.round(size * .5)} color={solid ? '#fff' : c} /></span>
);
/* frostet glassramme rundt kort */
const FFRAME = { position: 'relative', borderRadius: 24, padding: 6, background: 'color-mix(in srgb, var(--surface) 66%, transparent)',
  backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)',
  boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)' };
/* glass-play-knapp på foto */
const FGlassPlay = ({ icon = 'play', size = 40 }) => (
  <span style={{ width: size, height: size, borderRadius: '50%', display: 'grid', placeItems: 'center',
    background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(255,255,255,.45)', boxShadow: '0 8px 22px rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.4)' }}>
    {icon === 'play' ? <svg viewBox="0 0 24 24" width={size * .38} height={size * .38} fill="#fff" style={{ marginLeft: 2, filter: 'drop-shadow(0 1px 6px rgba(0,0,0,.35))' }}><path d="M8 5v14l11-7z" /></svg>
      : <Icon name={icon} size={size * .38} color="#fff" />}</span>
);
/* filter-chip: 3D puck + brand-gradient når aktiv (samme som behovsskjermen) */
function FChip({ on, c = 'var(--brand-violet)', ic, small, onClick, children }) {
  return (
    <button onClick={onClick} className="vibe-press" style={{ cursor: 'pointer', flex: '0 0 auto', padding: ic ? (small ? '4px 12px 4px 5px' : '5px 15px 5px 6px') : (small ? '7px 12px' : '8px 15px'), borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: 8,
      background: on ? 'var(--grad-brand)' : 'var(--surface)', color: on ? 'var(--on-brand)' : 'var(--ink-2)',
      border: on ? '1px solid transparent' : '1px solid var(--hairline)',
      boxShadow: on ? `0 12px 24px -10px ${fAlpha(c, 66)}, inset 0 1px 0 rgba(255,255,255,.4)` : 'var(--sh-xs)',
      fontFamily: 'var(--font-ui)', fontSize: small ? 11.5 : 12.5, fontWeight: on ? 600 : 500, transition: 'background .35s, box-shadow .35s, color .35s' }}>
      {ic && <FPuck icon={ic} c={c} size={small ? 24 : 26} iconSize={13} style={on ? { background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', boxShadow: `0 5px 12px -3px rgba(43,42,106,.45), inset 0 1px 0 rgba(255,255,255,.95), inset 0 -2px 4px ${fAlpha(c, 20)}` } : null} />}
      {children}</button>
  );
}
/* frosted-glass tag med 3D puck. `light` = gjennomskinnelig på foto med farget puck. */
const FTag = ({ icon, label, accent, light }) => (
  <span style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 7,
    padding: '3px 12px 3px 3px', borderRadius: 'var(--r-pill)',
    background: light ? 'rgba(10,14,26,.42)' : 'var(--surface)',
    backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid ' + (light ? 'rgba(255,255,255,.26)' : 'var(--hairline)'),
    boxShadow: light ? '0 2px 8px rgba(0,0,0,.18)' : `0 6px 14px -8px ${fAlpha(accent, 55)}, inset 0 1px 0 rgba(255,255,255,.72)`,
    fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600,
    color: light ? '#fff' : 'var(--ink)', whiteSpace: 'nowrap' }}>
    {icon && <FPuck icon={icon} c={accent} size={light ? 20 : 23} iconSize={light ? 11 : 12} solid={light} />}
    {label}
  </span>
);
const FOutcomeTag = ({ outcome, light }) => {
  const o = FU_OUTCOME[outcome] || FU_OUTCOME['Indre ro'];
  return <FTag icon={o.ic} label={fOutcomeT(outcome)} accent={o.c} light={light} />;
};

/* ===================== DISCOVER (Spotify-for-velvære) ===================== */
function FutureDiscover({ nav, member, onJoin, onOpenPlayer }) {
  const go = nav || (() => {});
  const [q, setQ] = React.useState('');
  const [tab, setTab] = React.useState('Alt');        // Alt · Videoer · Eventer · Instruktører
  const [genre, setGenre] = React.useState(null);
  const [evView, setEvView] = React.useState('live'); // events tab: live (digital) · irl (real life)
  const [nearView, setNearView] = React.useState('live'); // "eventer nær deg" carousel: live (digital) · irl (real life)
  const liveCount = FU_LIVE.filter(l => l.status === 'live').length;
  // "eventer nær deg" — same calm snap carousel as "møt veilederne dine"; toggles between live (digital) & irl events
  const EV = (nearView === 'live' ? FU_LIVE : FU_EVENTS).slice(0, 5);
  const EV_N = EV.length, EV_CARD = 230, EV_GAP = 14, EV_STEP = EV_CARD + EV_GAP, EV_OFF = (356 - EV_CARD) / 2;
  const evReduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [evI, setEvI] = React.useState(0);
  const [evPaused, setEvPaused] = React.useState(false);
  const evDir = React.useRef(1);
  const evResume = React.useRef(null);
  // auto-advance one calm step every 5.4s, ping-pong at the ends; pause on touch
  React.useEffect(() => {
    if (evReduce || evPaused) return;
    const id = setInterval(() => setEvI(p => { let d = evDir.current; if (p + d > EV_N - 1) d = -1; else if (p + d < 0) d = 1; evDir.current = d; return p + d; }), 5400);
    return () => clearInterval(id);
  }, [evPaused, evReduce, EV_N]);
  const evHold = () => { setEvPaused(true); if (evResume.current) clearTimeout(evResume.current); evResume.current = setTimeout(() => setEvPaused(false), 9000); };
  const evStep = (d) => { evHold(); setEvI(p => { const nx = Math.min(EV_N - 1, Math.max(0, p + d)); evDir.current = nx >= EV_N - 1 ? -1 : nx <= 0 ? 1 : d; return nx; }); };
  const evJump = (k) => { evHold(); evDir.current = k > evI ? 1 : -1; setEvI(k); };
  const evArrow = (name, d, disabled) => (
    <button onClick={() => evStep(d)} className="vibe-press" aria-label={name === 'chevron-left' ? 'forrige' : 'neste'}
      style={{ width: 30, height: 30, borderRadius: '50%', cursor: disabled ? 'default' : 'pointer', border: '1px solid var(--hairline)',
        background: 'var(--surface)', boxShadow: 'var(--sh-xs)', display: 'grid', placeItems: 'center', opacity: disabled ? .38 : 1, transition: 'opacity .3s var(--ease-calm)' }}>
      <Icon name={name} size={16} color="var(--ink-2)" /></button>
  );
  const openVideo = (v, instrId) => go('video', { title: v.t, scene: v.scene, cat: v.genre, dur: v.dur, instr: FU_INSTR(instrId || 'ingrid').name, role: FU_INSTR(instrId || 'ingrid').role });

  const allVideos = FU_INSTRUCTORS.flatMap(i => i.videos.map(v => ({ ...v, instrId: i.id, instr: i.name })));
  const ql = q.trim().toLowerCase();
  const match = (txt) => !ql || txt.toLowerCase().includes(ql);
  const genreOk = (g) => !genre || g === genre;

  const vidHits = allVideos.filter(v => genreOk(v.genre) && (match(v.t) || match(v.instr) || match(v.genre)));
  const evtHits = FU_EVENTS.filter(e => match(e.title) || match(FU_INSTR(e.instr).name) || match(e.cat) || match(e.outcome));
  const instrHits = FU_INSTRUCTORS.filter(i => genreOk(i.genre) && (match(i.name) || match(i.role) || match(i.genre)));
  const searching = ql || genre || tab !== 'Alt';

  return (
    <FScroll>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <FSerif size={28}>{tr('utforsk', 'explore')}</FSerif>
        {member &&
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 'var(--r-pill)',
              background: 'var(--grad-brand-soft)', border: '1px solid var(--hairline)', fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 700, color: 'var(--brand-violet)' }}>
              <Icon name="sparkles" size={13} color="var(--brand-violet)" />{tr('MEDLEM', 'MEMBER')}</span>}
      </div>

      {/* search */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--surface)', marginTop: 14,
        borderRadius: 'var(--r-pill)', padding: '12px 16px', boxShadow: 'var(--sh-sm)', border: '1px solid var(--hairline)' }}>
        <Icon name="search" size={18} color="var(--ink-3)" />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder={tr('Søk i videoer, eventer, instruktører …', 'Search videos, events, instructors …')}
          style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--ink)' }} />
        {q && <button onClick={() => setQ('')} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'grid' }}><Icon name="x" size={16} color="var(--ink-3)" /></button>}
      </div>

      {/* type toggle — generous vertical/horizontal padding + matching negative margins
          so the active pill's soft shadow isn't clipped into a hard box by overflow-x:auto */}
      <div className="vibe-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto',
        marginTop: -2, marginBottom: -34, marginLeft: -22, marginRight: -22,
        paddingTop: 18, paddingBottom: 36, paddingLeft: 22, paddingRight: 22 }}>
        {['Alt', 'Videoer', 'Eventer', 'Instruktører'].map(t => (
          <FChip key={t} on={tab === t} ic={FU_TYPE_ICON[t]} onClick={() => setTab(t)}>{fType(t)}</FChip>
        ))}
      </div>

      {/* genre chips */}
      <div className="vibe-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginTop: 11, marginLeft: -22, marginRight: -22, padding: '4px 22px 14px' }}>
        {FU_GENRES.map(g => (
          <FChip key={g} small ic={FU_GENRE_ICON[g]} c={FU_GENRE_ACCENT[g]} on={genre === g} onClick={() => setGenre(genre === g ? null : g)}>{fGenre(g)}</FChip>
        ))}
      </div>

      {/* results region — soft fade-rise whenever the section (tab) or genre filter changes */}
      <div key={'res-' + tab + '|' + (genre || '') + '|' + (q ? 'q' : 'h')}
        style={{ animation: evReduce ? 'none' : 'swap 360ms var(--ease-calm)' }}>
      {searching ? (
        <div>
          {(tab === 'Alt' || tab === 'Instruktører') && instrHits.length > 0 && <>
            <FSectionHead>{tr('Instruktører', 'Instructors')}</FSectionHead>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {instrHits.map(i => <FInstrRow key={i.id} i={i} onClick={() => go('instructor', i)} />)}
            </div>
          </>}
          {(tab === 'Alt' || tab === 'Eventer') && (tab === 'Eventer' || evtHits.length > 0) && <>
            <FSectionHead>{tr('Eventer', 'Events')}</FSectionHead>
            {tab === 'Eventer' && <>
              {/* segmented filter — frosted glass, sliding thumb (matches Sound hub) */}
              <div style={{ position: 'relative', display: 'flex', margin: '2px 0 16px', padding: 4, borderRadius: 'var(--r-pill)',
                background: 'color-mix(in srgb, var(--surface) 55%, transparent)',
                backdropFilter: 'blur(18px) saturate(1.4)', WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
                border: '1px solid var(--hairline)', boxShadow: '0 8px 22px rgba(20,28,48,.12), inset 0 1px 0 rgba(255,255,255,.5)' }}>
                <div aria-hidden style={{ position: 'absolute', top: 4, bottom: 4, left: 4, width: 'calc(50% - 4px)', borderRadius: 'var(--r-pill)',
                  background: 'linear-gradient(180deg, color-mix(in srgb, var(--ink) 78%, #8A93C8), var(--ink))', boxShadow: '0 10px 22px -8px rgba(20,28,48,.55), 0 2px 6px rgba(20,28,48,.18), inset 0 1px 0 rgba(255,255,255,.22), inset 0 -3px 6px rgba(0,0,0,.35)',
                  transform: evView === 'live' ? 'translateX(0)' : 'translateX(100%)',
                  transition: 'transform .42s cubic-bezier(.45,1.08,.45,1)' }} />
                {[['live', 'radio', tr('Live digitalt', 'Live digital')], ['irl', 'map-pin', tr('I virkeligheten', 'In real life')]].map(([v, ic, label]) => {
                  const on = evView === v;
                  return (
                    <button key={v} onClick={() => setEvView(v)} className="vibe-press" style={{ position: 'relative', zIndex: 1, flex: 1, border: 'none', cursor: 'pointer',
                      borderRadius: 'var(--r-pill)', padding: '11px 8px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                      background: 'transparent', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14,
                      color: on ? 'var(--cream)' : 'var(--ink-2)', transition: 'color .3s var(--ease-calm)' }}>
                      {v === 'live' && liveCount > 0
                        ? <span className="vibe-livedot" style={{ width: 8, height: 8, borderRadius: '50%', background: on ? '#FF8FA3' : '#C8506B' }} />
                        : <Icon name={ic} size={16} color={on ? 'var(--cream)' : 'var(--ink-3)'} />}
                      {label}</button>
                  );
                })}
              </div>
            </>}
            {tab === 'Eventer' && evView === 'live' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {FU_LIVE.filter(l => !ql || match(l.title) || match(FU_INSTR(l.instr).name)).map(l => (
                  <LiveCourseCard key={l.id} l={l} member={member} onOpen={() => go('livecourse', { id: l.id })} onJoin={onJoin} wide />
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {evtHits.map(e => <FEventCard key={e.id} e={e} member={member} onOpen={() => go('event', e)} onJoin={onJoin} />)}
              </div>
            )}
          </>}
          {(tab === 'Alt' || tab === 'Videoer') && vidHits.length > 0 && <>
            <FSectionHead>{tr('Videoer', 'Videos')}</FSectionHead>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {vidHits.map((v, k) => <FVideoRow key={k} v={v} member={member} onOpen={() => v.ex && !member ? onJoin() : openVideo(v, v.instrId)} onJoin={onJoin} />)}
            </div>
          </>}
          {instrHits.length + evtHits.length + vidHits.length === 0 &&
            <div style={{ textAlign: 'center', color: 'var(--ink-3)', fontFamily: 'var(--font-ui)', fontSize: 14, marginTop: 40 }}>{tr('Ingen treff på «' + q + '».', 'No results for “' + q + '”.')}</div>}
        </div>
      ) : (
        /* ---------- curated home ---------- */
        <div>
          {!member && <button onClick={() => onJoin && onJoin()} className="vibe-press" style={{ ...FFRAME, width: '100%', textAlign: 'left', cursor: 'pointer', marginTop: 12,
            boxShadow: '0 18px 36px -18px color-mix(in srgb, var(--brand-violet) 60%, transparent), 0 6px 18px rgba(20,28,48,.1), inset 0 1px 0 rgba(255,255,255,.6)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '8px 10px 8px 8px', borderRadius: 18, background: 'var(--grad-brand-soft)' }}>
              <span style={{ width: 46, height: 46, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', position: 'relative', overflow: 'hidden',
                background: 'var(--grad-brand)', boxShadow: '0 8px 18px -6px color-mix(in srgb, var(--brand-violet) 70%, transparent), inset 0 1.5px 0 rgba(255,255,255,.55), inset 0 -3px 6px rgba(43,42,106,.25)' }}>
                <span aria-hidden="true" style={{ position: 'absolute', left: 9, top: 6, width: 16, height: 7, borderRadius: '50%', background: 'rgba(255,255,255,.7)', filter: 'blur(2px)' }} />
                <img className="vibe-breathe" src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="VIBE Sirkel"
                  style={{ position: 'relative', width: 24, height: 24, objectFit: 'contain', filter: 'brightness(0) invert(1) drop-shadow(0 1px 3px rgba(40,40,80,.25))' }} /></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14.5, color: 'var(--ink)' }}>VIBE Sirkel</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-2)', marginTop: 2 }}>{tr('Lås opp eksklusive økter og live-eventer', 'Unlock exclusive sessions and live events')}</div>
              </div>
              <FPuck icon="chevron-right" c="var(--brand-violet)" size={30} iconSize={16} />
            </div>
          </button>}

          {/* header: title + Se alle + calm prev/next — same row as "møt veilederne dine" */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, margin: '24px 0 12px' }}>
            <FEyb>{tr('Eventer nær deg', 'Events near you')}</FEyb>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: '0 0 auto' }}>
              <button onClick={() => go('events')} className="vibe-press" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                fontFamily: 'var(--font-ui)', fontSize: 13.5, fontWeight: 600, color: 'var(--brand-violet)' }}>{tr('Se alle', 'See all')}</button>
              <div style={{ display: 'flex', gap: 8 }}>{evArrow('chevron-left', -1, evI === 0)}{evArrow('chevron-right', 1, evI === EV_N - 1)}</div>
            </div>
          </div>
          {/* live / irl toggle — same segmented control as the Eventer tab */}
          <div style={{ position: 'relative', display: 'flex', margin: '0 0 14px', padding: 3, borderRadius: 'var(--r-pill)',
            background: 'color-mix(in srgb, var(--surface) 55%, transparent)',
            backdropFilter: 'blur(18px) saturate(1.4)', WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
            border: '1px solid var(--hairline)', boxShadow: '0 8px 22px rgba(20,28,48,.12), inset 0 1px 0 rgba(255,255,255,.5)' }}>
            <div aria-hidden style={{ position: 'absolute', top: 3, bottom: 3, left: 3, width: 'calc(50% - 3px)', borderRadius: 'var(--r-pill)',
              background: 'linear-gradient(180deg, color-mix(in srgb, var(--ink) 78%, #8A93C8), var(--ink))', boxShadow: '0 10px 22px -8px rgba(20,28,48,.55), 0 2px 6px rgba(20,28,48,.18), inset 0 1px 0 rgba(255,255,255,.22), inset 0 -3px 6px rgba(0,0,0,.35)',
              transform: nearView === 'live' ? 'translateX(0)' : 'translateX(100%)',
              transition: 'transform .42s cubic-bezier(.45,1.08,.45,1)' }} />
            {[['live', 'radio', tr('Live digitalt', 'Live digital')], ['irl', 'map-pin', tr('I virkeligheten', 'In real life')]].map(([v, ic, label]) => {
              const on = nearView === v;
              return (
                <button key={v} onClick={() => { setNearView(v); setEvI(0); evDir.current = 1; }} className="vibe-press" style={{ position: 'relative', zIndex: 1, flex: 1, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
                  borderRadius: 'var(--r-pill)', padding: '7px 8px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  background: 'transparent', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13,
                  color: on ? 'var(--cream)' : 'var(--ink-2)', transition: 'color .3s var(--ease-calm)' }}>
                  {v === 'live' && liveCount > 0
                    ? <span className="vibe-livedot" style={{ width: 7, height: 7, borderRadius: '50%', background: on ? '#FF8FA3' : '#C8506B' }} />
                    : <Icon name={ic} size={14} color={on ? 'var(--cream)' : 'var(--ink-3)'} />}
                  {label}</button>
              );
            })}
          </div>
          {/* full-bleed snap track: centred active card, softened neighbours */}
          <div key={'near-' + nearView} style={{ marginLeft: -22, marginRight: -22, overflow: 'hidden', animation: evReduce ? 'none' : 'swap 360ms var(--ease-calm)' }} onPointerDown={evHold}>
            <div style={{ display: 'flex', gap: EV_GAP, width: 'max-content', transform: `translateX(${EV_OFF - evI * EV_STEP}px)`,
              transition: evReduce ? 'none' : 'transform 1100ms var(--ease-calm)' }}>
              {EV.map((e, k) => {
                const active = k === evI;
                return (
                  <div key={e.id} style={{ width: EV_CARD, flex: '0 0 auto',
                    transform: active ? 'scale(1)' : 'scale(.935)', opacity: active ? 1 : .58,
                    transition: evReduce ? 'none' : 'transform 1100ms var(--ease-calm), opacity 1100ms var(--ease-calm)' }}>
                    {nearView === 'live'
                      ? <LiveCourseCard l={e} member={member} onOpen={() => { evJump(k); go('livecourse', { id: e.id }); }} onJoin={onJoin} />
                      : <FEventMini e={e} member={member} onOpen={() => { evJump(k); go('event', e); }} onJoin={onJoin} />}
                  </div>
                );
              })}
            </div>
          </div>
          {/* dot pagination */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 7, marginTop: 14 }}>
            {EV.map((e, k) => (
              <button key={e.id} onClick={() => evJump(k)} aria-label={tr('gå til ' + e.title, 'go to ' + e.title)} className="vibe-press"
                style={{ height: 6, width: k === evI ? 20 : 6, borderRadius: 'var(--r-pill)', border: 'none', cursor: 'pointer', padding: 0,
                  background: k === evI ? 'var(--brand-violet)' : 'var(--hairline)', transition: evReduce ? 'none' : 'width 700ms var(--ease-calm), background 700ms var(--ease-calm)' }} />
            ))}
          </div>

          <FSectionHead>{tr('Kuraterte samlinger', 'Curated collections')}</FSectionHead>
          <div className="fu-carousel-wrap" style={{ margin: '0 -22px', padding: '0 0 4px' }}>
            <div className="fu-carousel" style={{ '--mq-dur': '44s' }}>
              {[...FU_COLLECTIONS, ...FU_COLLECTIONS].map((c, idx) => (
                <div key={c.id + '-' + idx} aria-hidden={idx >= FU_COLLECTIONS.length ? true : undefined} style={{ flex: '0 0 auto', marginRight: 12 }}>
                  <FCollectionCard c={c} onClick={() => go('collection', c)} />
                </div>
              ))}
            </div>
          </div>

          <FSectionHead action={tr('Alle', 'All')} onAction={() => setTab('Instruktører')}>{tr('Instruktører', 'Instructors')}</FSectionHead>
          <div className="fu-carousel-wrap" style={{ margin: '0 -22px', padding: '0 0 4px' }}>
            <div className="fu-carousel" style={{ '--mq-dur': '34s' }}>
              {[...FU_INSTRUCTORS, ...FU_INSTRUCTORS].map((i, idx) => (
                <button key={i.id + '-' + idx} aria-hidden={idx >= FU_INSTRUCTORS.length ? true : undefined} tabIndex={idx >= FU_INSTRUCTORS.length ? -1 : undefined} onClick={() => go('instructor', i)} className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9, width: 84, flex: '0 0 auto', marginRight: 14, padding: 0 }}>
                  <div style={{ position: 'relative', width: 72, height: 72 }}>
                    <Photo scene={i.scene} radius={'50%'} style={{ width: 72, height: 72 }} />
                    <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '2px solid var(--surface)', boxShadow: 'var(--sh-sm)' }} />
                    <FPuck icon={FU_GENRE_ICON[i.genre]} c={FU_GENRE_ACCENT[i.genre]} size={26} iconSize={13} style={{ position: 'absolute', right: -2, bottom: -2, boxShadow: `0 5px 12px -3px ${fAlpha(FU_GENRE_ACCENT[i.genre], 60)}, 0 2px 4px rgba(43,42,106,.14), inset 0 1px 0 #fff, inset 0 -2px 4px ${fAlpha(FU_GENRE_ACCENT[i.genre], 18)}` }} />
                  </div>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, color: 'var(--ink)', textAlign: 'center', lineHeight: 1.2 }}>{i.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          <FSectionHead>{tr('Anbefalt for deg', 'Recommended for you')}</FSectionHead>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {allVideos.slice(0, 4).map((v, k) => <FVideoRow key={k} v={v} member={member} onOpen={() => v.ex && !member ? onJoin() : openVideo(v, v.instrId)} onJoin={onJoin} />)}
          </div>
        </div>
      )}
      </div>
    </FScroll>
  );
}

/* ---- instructor row ---- */
function FInstrRow({ i, onClick }) {
  const acc = FU_GENRE_ACCENT[i.genre];
  return (
    <button onClick={onClick} className="vibe-press" style={{ ...FFRAME, cursor: 'pointer', width: '100%', textAlign: 'left', display: 'flex' }}>
      <div style={{ position: 'relative', width: 110, flex: '0 0 auto', borderRadius: 18, overflow: 'hidden' }}>
        <Photo scene={i.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
      </div>
      <div style={{ flex: 1, padding: '7px 8px 7px 13px', minWidth: 0 }}>
        <FTag icon={FU_GENRE_ICON[i.genre]} label={fGenre(i.genre)} accent={acc} />
        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14.5, color: 'var(--ink)', marginTop: 8, lineHeight: 1.25 }}>{i.name}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', marginTop: 5 }}>{fRole(i.role)} · {i.city}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)' }}>
            <Icon name="circle-play" size={13} color="var(--ink-3)" />{i.videos.length} {tr('videoer', 'videos')}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, whiteSpace: 'nowrap', flex: '0 0 auto', fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, color: acc }}>
            {tr('Se profil', 'See profile')}<Icon name="chevron-right" size={14} color={acc} /></span>
        </div>
      </div>
    </button>
  );
}

/* ---- video row ---- */
function FVideoRow({ v, member, onOpen, onJoin }) {
  const locked = v.ex && !member;
  const acc = FU_GENRE_ACCENT[v.genre];
  return (
    <button onClick={onOpen} className="vibe-press" style={{ ...FFRAME, cursor: 'pointer', width: '100%', textAlign: 'left', display: 'flex' }}>
      <div style={{ position: 'relative', width: 110, flex: '0 0 auto', borderRadius: 18, overflow: 'hidden' }}>
        <Photo scene={v.scene} style={{ position: 'absolute', inset: 0 }} />
        <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', background: 'linear-gradient(to top, rgba(8,12,24,.5), rgba(8,12,24,.12))' }}>
          <FGlassPlay icon={locked ? 'lock' : 'play'} size={40} />
        </div>
      </div>
      <div style={{ flex: 1, padding: '7px 8px 7px 13px', minWidth: 0 }}>
        <FTag icon={FU_GENRE_ICON[v.genre]} label={fGenre(v.genre)} accent={acc} />
        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14.5, color: 'var(--ink)', marginTop: 8, lineHeight: 1.25, display: 'flex', alignItems: 'center', gap: 7 }}>
          {fVid(v.t)}{v.ex && <Icon name="sparkles" size={12} color="var(--brand-violet)" />}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', marginTop: 5 }}>{v.instr}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)' }}>
            <Icon name="clock" size={13} color="var(--ink-3)" />{v.dur}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, whiteSpace: 'nowrap', flex: '0 0 auto', fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, color: locked ? 'var(--ink-3)' : acc }}>
            {locked ? tr('Lås opp', 'Unlock') : tr('Se nå', 'Watch now')}<Icon name={locked ? 'lock' : 'chevron-right'} size={locked ? 12 : 14} color={locked ? 'var(--ink-3)' : acc} /></span>
        </div>
      </div>
    </button>
  );
}

/* ---- collection card ---- */
function FCollectionCard({ c, onClick }) {
  return (
    <button onClick={onClick} className="vibe-press" style={{ ...FFRAME, cursor: 'pointer', width: 176, flex: '0 0 auto', textAlign: 'left',
      boxShadow: `0 22px 40px -22px ${fAlpha(FU_GENRE_ACCENT[c.genre], 50)}, 0 6px 18px rgba(20,28,48,.12), inset 0 1px 0 rgba(255,255,255,.6)` }}>
      <div style={{ position: 'relative', height: 194, borderRadius: 18, overflow: 'hidden' }}>
        <Photo scene={c.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(140deg, color-mix(in srgb,' + c.accent + ' 55%, transparent) -10%, transparent 50%)', mixBlendMode: 'soft-light' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.86) 4%, rgba(8,12,24,.3) 44%, transparent 66%)' }} />
        <span style={{ position: 'absolute', top: 10, left: 10, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 10px 3px 3px', borderRadius: 'var(--r-pill)',
          background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.26)',
          fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 600, color: '#fff' }}>
          <FPuck icon={FU_GENRE_ICON[c.genre]} c={FU_GENRE_ACCENT[c.genre]} size={20} iconSize={11} solid />{tr('spilleliste', 'playlist')}</span>
        <span style={{ position: 'absolute', top: 10, right: 10, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '5px 9px', borderRadius: 'var(--r-pill)',
          background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.26)',
          fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 600, color: '#fff' }}>
          <Icon name="list-music" size={11} color="rgba(255,255,255,.85)" />{c.n}</span>
        <div style={{ position: 'absolute', left: 13, right: 13, bottom: 12, color: '#fff' }}>
          <FSerif size={20} style={{ color: '#fff', textShadow: '0 1px 12px rgba(0,0,0,.35)' }}>{fCollTitle(c)}</FSerif>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'rgba(255,255,255,.86)', marginTop: 4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{fCollSub(c)}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(255,255,255,.92)', color: '#14233F', borderRadius: 'var(--r-pill)', padding: '6px 11px',
              fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 11, boxShadow: '0 6px 18px rgba(0,0,0,.28)' }}>{tr('Start', 'Start')} <Icon name="arrow-right" size={12} color="#14233F" /></span>
          </div>
        </div>
      </div>
    </button>
  );
}

/* ---- event mini (horizontal) ---- */
function FEventMini({ e, member, onOpen, onJoin }) {
  const instr = FU_INSTR(e.instr);
  const locked = e.ex && !member;
  return (
    <button onClick={() => locked ? onJoin() : onOpen()} className="vibe-press" style={{ ...FFRAME, cursor: 'pointer', width: 230, flex: '0 0 auto',
      display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
      <div style={{ position: 'relative', height: 120, borderRadius: 18, overflow: 'hidden' }}>
        <Photo scene={e.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.6), transparent 60%)' }} />
        <span style={{ position: 'absolute', top: 10, left: 10 }}><FOutcomeTag outcome={e.outcome} light /></span>
        {e.ex && <span style={{ position: 'absolute', top: 10, right: 10 }}><FLock /></span>}
        <span style={{ position: 'absolute', bottom: 10, left: 12, fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, color: '#fff' }}>{fEcat(e.cat)}</span>
      </div>
      <div style={{ padding: '11px 8px 8px' }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14, color: 'var(--ink)', lineHeight: 1.25 }}>{fEvtTitle(e)}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)' }}>
          <Icon name="calendar" size={13} color="var(--ink-3)" />{fDate(e.date)} · {e.time}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--ink)' }}>{e.price}</span>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: e.spots <= 4 ? 'var(--alert)' : 'var(--ink-3)', fontWeight: 600 }}>{e.spots} {tr('plasser igjen', 'spots left')}</span>
        </div>
      </div>
    </button>
  );
}

/* ---- event card (full width) ---- */
function FEventCard({ e, member, onOpen, onJoin }) {
  const instr = FU_INSTR(e.instr);
  const locked = e.ex && !member;
  return (
    <button onClick={() => locked ? onJoin() : onOpen()} className="vibe-press" style={{ ...FFRAME, cursor: 'pointer', width: '100%', textAlign: 'left', display: 'flex' }}>
      <div style={{ position: 'relative', width: 110, flex: '0 0 auto', borderRadius: 18, overflow: 'hidden' }}>
        <Photo scene={e.scene} style={{ position: 'absolute', inset: 0 }} />
        {e.ex && <span style={{ position: 'absolute', top: 8, left: 8 }}><FLock /></span>}
      </div>
      <div style={{ flex: 1, padding: '7px 8px 7px 13px', minWidth: 0 }}>
        <FOutcomeTag outcome={e.outcome} />
        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14.5, color: 'var(--ink)', marginTop: 8, lineHeight: 1.25 }}>{fEvtTitle(e)}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', marginTop: 5 }}>{instr.name} · {e.place.split(',')[0]}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 9 }}>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)' }}>{fDate(e.date)}</span>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--ink)' }}>{e.price}</span>
        </div>
      </div>
    </button>
  );
}

/* ===================== INSTRUCTOR PAGE ===================== */
function FutureInstructor({ instr = {}, nav, onBack, member, onJoin }) {
  const i = FU_INSTR(instr.id);
  const go = nav || (() => {});
  const acc = FU_GENRE_ACCENT[i.genre];
  const first = i.name.split(' ')[0];
  const events = FU_EVENTS.filter(e => e.instr === i.id);
  const series = FU_COLLECTIONS.filter(c => c.items.includes(i.id));
  const openVideo = (v) => (v.ex && !member) ? onJoin() : go('videodetail', { title: v.t, scene: v.scene, cat: v.genre, dur: v.dur, instr: i.name, role: i.role });
  const stats = [
    { n: i.videos.length, label: tr('videoer', 'videos') },
    { n: series.length, label: fPlural(series.length, 'serie', 'serier', 'series', 'series') },
    { n: events.length, label: fPlural(events.length, 'event', 'eventer', 'event', 'events') },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 96 }}>
        {/* ---- portrait banner: instructor's own photo (drop-in slot, persists per id) ---- */}
        <div style={{ position: 'relative', height: 358 }}>
          <Photo scene={i.scene} kenburns slotId={'instr-' + i.id} placeholder={tr('slipp inn portrett · ', 'drop in a portrait · ') + i.name}
            style={{ position: 'absolute', inset: 0 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--cream) 4%, var(--banner-tint-1) 20%, var(--banner-tint-2) 38%, rgba(10,14,28,.18) 70%, rgba(10,14,28,.46))' }} />
          <div style={{ position: 'absolute', top: 54, left: 22 }}><BackBtn onClick={onBack} /></div>
          <div style={{ position: 'absolute', left: 22, right: 22, bottom: 16, color: 'var(--ink)' }}>
            <FTag icon={FU_GENRE_ICON[i.genre]} label={fGenre(i.genre) + ' · ' + i.city} accent={acc} />
            <FSerif size={34} style={{ marginTop: 11, textShadow: '0 1px 10px var(--banner-text-sh)' }}>{i.name}</FSerif>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)', marginTop: 4, textShadow: '0 1px 8px var(--banner-text-sh)' }}>{fRole(i.role)} · {tr('på VIBE siden', 'on VIBE since')} {i.since}</div>
          </div>
        </div>

        <div style={{ padding: '6px 22px 0' }}>
          {/* ---- at-a-glance stats ---- */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
            {stats.map((s, k) => (
              <div key={k} style={{ background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 16,
                boxShadow: 'var(--sh-sm)', padding: '13px 8px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 25, lineHeight: 1, color: 'var(--ink)' }}>{s.n}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 6 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* ---- pull quote ---- */}
          {i.quote && (
            <div style={{ display: 'flex', gap: 13, margin: '22px 2px 2px' }}>
              <div style={{ width: 3, borderRadius: 3, background: acc, flex: '0 0 auto' }} />
              <FSerif italic size={19} style={{ color: 'var(--ink-2)' }}>«{fQuote(i)}»</FSerif>
            </div>
          )}

          {/* ---- bio ---- */}
          <FSectionHead>{tr('om', 'about')} {first}</FSectionHead>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, lineHeight: 1.62, color: 'var(--ink-2)', margin: 0 }}>{fBio(i)}</p>

          {/* ---- specialties ---- */}
          {i.specialties && i.specialties.length > 0 && <>
            <FSectionHead>{tr('spesialiteter', 'specialties')}</FSectionHead>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {i.specialties.map((sp, k) => (
                <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '8px 14px', borderRadius: 'var(--r-pill)',
                  background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs)',
                  fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: acc, flex: '0 0 auto' }} />{fSpec(sp)}</span>
              ))}
            </div>
          </>}

          {/* ---- serier (collections featuring this instructor) → collection page ---- */}
          {series.length > 0 && <>
            <FSectionHead>{tr('serier med', 'series with')} {first}</FSectionHead>
            <div className="vibe-scroll" style={{ display: 'flex', gap: 14, overflowX: 'auto', margin: '0 -22px', padding: '0 22px 4px' }}>
              {series.map(c => <FCollectionCard key={c.id} c={c} onClick={() => go('course', { title: fCollTitle(c), about: fCollSub(c), n: c.n, scene: c.scene, instr: i.name, role: fRole(i.role), cat: fGenre(i.genre) })} />)}
            </div>
          </>}

          {/* ---- courses / videos → video player ---- */}
          <FSectionHead>{tr('kurs & økter', 'courses & sessions')}</FSectionHead>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {i.videos.map((v, k) => <FVideoRow key={k} v={{ ...v, instr: i.name }} member={member} onOpen={() => openVideo(v)} onJoin={onJoin} />)}
          </div>

          {/* ---- live events → event detail ---- */}
          {events.length > 0 && <>
            <FSectionHead action={tr('Alle', 'All')} onAction={() => go('events')}>{tr('kommende live-eventer', 'upcoming live events')}</FSectionHead>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {events.map(e => <FEventCard key={e.id} e={e} member={member} onOpen={() => go('event', e)} onJoin={onJoin} />)}
            </div>
          </>}
        </div>
      </div>
    </div>
  );
}

/* ===================== COLLECTION PAGE ===================== */
function FutureCollection({ collection = {}, nav, onBack, member, onJoin }) {
  const c = FU_COLLECTION(collection.id);
  const go = nav || (() => {});
  const vids = c.items.flatMap(id => FU_INSTR(id).videos.map(v => ({ ...v, instr: FU_INSTR(id).name, instrId: id }))).slice(0, c.n);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 96 }}>
        <div style={{ position: 'relative', height: 240 }}>
          <Photo scene={c.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(140deg, color-mix(in srgb,' + c.accent + ' 55%, transparent) -10%, transparent 52%)', mixBlendMode: 'soft-light' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--cream) 1%, rgba(10,14,28,.2) 46%, rgba(10,14,28,.4))' }} />
          <div style={{ position: 'absolute', top: 54, left: 22 }}><BackBtn onClick={onBack} /></div>
          <div style={{ position: 'absolute', left: 22, right: 22, bottom: 18, color: 'var(--ink)' }}>
            <FEyb>{tr('spilleliste', 'playlist')} · {c.n} {tr('økter', 'sessions')}</FEyb>
            <FSerif size={32} style={{ marginTop: 6 }}>{fCollTitle(c)}</FSerif>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)', marginTop: 3 }}>{fCollSub(c)}</div>
          </div>
        </div>
        <div style={{ padding: '10px 22px 0' }}>
          <button onClick={() => go('player')} className="vibe-press" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, width: '100%',
            border: 'none', cursor: 'pointer', background: 'var(--grad-brand)', color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: 14,
            fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15, boxShadow: 'var(--sh-glow)', marginBottom: 6 }}>
            <Icon name="play" size={17} color="var(--on-brand)" /> {tr('Spill av alle', 'Play all')}</button>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {vids.map((v, k) => (
              <div key={k} onClick={() => (v.ex && !member) ? onJoin() : go('video', { title: fVid(v.t), scene: v.scene, cat: v.genre, dur: v.dur, instr: v.instr })}
                className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 0', cursor: 'pointer',
                borderTop: k ? '1px solid var(--hairline-2)' : 'none' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, color: 'var(--ink-3)', width: 22 }}>{k + 1}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, fontWeight: 600, color: 'var(--ink)' }}>{fVid(v.t)}</div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{v.instr} · {v.dur}</div>
                </div>
                <Icon name={(v.ex && !member) ? 'lock' : 'play'} size={16} color="var(--brand-violet)" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================== EVENTS LIST ===================== */
function FutureEvents({ nav, onBack, member, onJoin }) {
  const go = nav || (() => {});
  const cats = ['Alle', 'Yoga & retreat', 'Sauna-ritual', 'Pusteteknikk', 'Energikurs', 'Energibehandling'];
  const catIcon = { 'Alle': 'sparkles', 'Yoga & retreat': 'person-standing', 'Sauna-ritual': 'flame',
    'Pusteteknikk': 'wind', 'Energikurs': 'zap', 'Energibehandling': 'hand-heart' };
  const [cat, setCat] = React.useState('Alle');
  const [view0, setView] = React.useState('live');   // live (digital) · irl (real life)
  const view = window.VIBE_DIGITAL_ONLY ? 'live' : view0;
  const list = FU_EVENTS.filter(e => cat === 'Alle' || e.cat === cat);
  const liveCount = FU_LIVE.filter(l => l.status === 'live').length;
  return (
    <FScroll>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
        <BackBtn onClick={onBack} dark={false} />
        <FSerif size={28}>{tr('eventer', 'events')}</FSerif>
      </div>
      <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-3)', margin: '0 0 16px' }}>
        {window.VIBE_DIGITAL_ONLY ? tr('Møt instruktørene dine – live, der du er.', 'Meet your instructors – live, wherever you are.') : tr('Møt instruktørene dine – live digitalt og i virkeligheten.', 'Meet your instructors – live digitally and in real life.')}</p>

      {/* segmented filter — frosted glass, sliding thumb (matches Sound hub) */}
      {!window.VIBE_DIGITAL_ONLY && <div style={{ position: 'relative', display: 'flex', marginBottom: 18, padding: 4, borderRadius: 'var(--r-pill)',
        background: 'color-mix(in srgb, var(--surface) 55%, transparent)',
        backdropFilter: 'blur(18px) saturate(1.4)', WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
        border: '1px solid var(--hairline)', boxShadow: '0 8px 22px rgba(20,28,48,.12), inset 0 1px 0 rgba(255,255,255,.5)' }}>
        <div aria-hidden style={{ position: 'absolute', top: 4, bottom: 4, left: 4, width: 'calc(50% - 4px)', borderRadius: 'var(--r-pill)',
          background: 'linear-gradient(180deg, color-mix(in srgb, var(--ink) 78%, #8A93C8), var(--ink))', boxShadow: '0 10px 22px -8px rgba(20,28,48,.55), 0 2px 6px rgba(20,28,48,.18), inset 0 1px 0 rgba(255,255,255,.22), inset 0 -3px 6px rgba(0,0,0,.35)',
          transform: view === 'live' ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform .42s cubic-bezier(.45,1.08,.45,1)' }} />
        {[['live', 'radio', tr('Live digitalt', 'Live digital')], ['irl', 'map-pin', tr('I virkeligheten', 'In real life')]].map(([v, ic, label]) => {
          const on = view === v;
          return (
            <button key={v} onClick={() => setView(v)} className="vibe-press" style={{ position: 'relative', zIndex: 1, flex: 1, border: 'none', cursor: 'pointer',
              borderRadius: 'var(--r-pill)', padding: '11px 8px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7,
              background: 'transparent', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14,
              color: on ? 'var(--cream)' : 'var(--ink-2)', transition: 'color .3s var(--ease-calm)' }}>
              {v === 'live' && liveCount > 0
                ? <span className="vibe-livedot" style={{ width: 8, height: 8, borderRadius: '50%', background: on ? '#FF8FA3' : '#C8506B' }} />
                : <Icon name={ic} size={16} color={on ? 'var(--cream)' : 'var(--ink-3)'} />}
              {label}</button>
          );
        })}
      </div>}

      {view === 'live' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {FU_LIVE.map(l => (
            <LiveCourseCard key={l.id} l={l} member={member} onOpen={() => go('livecourse', { id: l.id })} onJoin={onJoin} wide />
          ))}
        </div>
      ) : (
        <React.Fragment>
          <div className="vibe-scroll" style={{ display: 'flex', gap: 7, overflowX: 'auto', marginBottom: 16, padding: '0 1px' }}>
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)} className="vibe-press" style={{ border: 'none', cursor: 'pointer', flex: '0 0 auto',
                fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, borderRadius: 'var(--r-pill)', padding: '8px 14px',
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: cat === c ? 'var(--ink)' : 'var(--surface)', color: cat === c ? 'var(--cream)' : 'var(--ink-2)',
                border: cat === c ? 'none' : '1px solid var(--hairline)' }}>
                <Icon name={catIcon[c]} size={14} color={cat === c ? 'var(--cream)' : 'var(--ink-3)'} />{fEcat(c)}</button>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {list.map(e => <FEventCard key={e.id} e={e} member={member} onOpen={() => go('event', e)} onJoin={onJoin} />)}
          </div>
        </React.Fragment>
      )}
    </FScroll>
  );
}

/* ===================== EVENT DETAIL + BOOKING ===================== */
function FutureEventDetail({ event = {}, nav, onBack, member, onJoin }) {
  const e = FU_EVENT(event.id);
  const instr = FU_INSTR(e.instr);
  const go = nav || (() => {});
  const [step, setStep] = React.useState('detail');   // detail · review · done
  const [qty, setQty] = React.useState(1);
  const [vid, setVid] = React.useState(!!e.hasVideo);
  const o = FU_OUTCOME[e.outcome] || FU_OUTCOME['Indre ro'];
  const priceNum = Number(e.price.replace(/[^\d]/g, '')) || 0;
  const total = (priceNum * qty).toLocaleString('nb-NO');

  if (step === 'done') {
    return (
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <NatureBg scene={e.scene} scrim="full" />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 28, textAlign: 'center', color: '#fff' }}>
          <div className="vibe-breathe" style={{ width: 92, height: 92, borderRadius: '50%', display: 'grid', placeItems: 'center',
            background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.4)', backdropFilter: 'blur(10px)' }}>
            <Icon name="check" size={40} color="#fff" /></div>
          <FSerif size={30} italic style={{ color: '#fff', marginTop: 24 }}>{tr('du er påmeldt', 'you’re booked')}</FSerif>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, color: 'rgba(255,255,255,.85)', marginTop: 10, maxWidth: 280, lineHeight: 1.55 }}>
            {tr('Vi gleder oss til å se deg. Bekreftelse og billett er sendt på e-post.', 'We can’t wait to see you. Confirmation and ticket sent by email.')}</p>
          <div style={{ marginTop: 22, width: '100%', maxWidth: 300, background: 'rgba(255,255,255,.14)', backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,.25)', borderRadius: 20, padding: 18, textAlign: 'left' }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15, color: '#fff' }}>{fEvtTitle(e)}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10, fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(255,255,255,.85)' }}>
              <Icon name="calendar" size={14} color="rgba(255,255,255,.85)" />{fDate(e.date)} · {e.time}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(255,255,255,.85)' }}>
              <Icon name="map-pin" size={14} color="rgba(255,255,255,.85)" />{e.place}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(255,255,255,.85)' }}>
              <Icon name="ticket" size={14} color="rgba(255,255,255,.85)" />{qty} {fPlural(qty, 'billett', 'billetter', 'ticket', 'tickets')} · kr {total}</div>
          </div>
          <button onClick={onBack} className="vibe-press" style={{ marginTop: 24, border: 'none', cursor: 'pointer', background: 'rgba(255,255,255,.92)',
            color: 'var(--ink)', borderRadius: 'var(--r-pill)', padding: '14px 30px', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15 }}>{tr('Ferdig', 'Done')}</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 110 }}>
        <MediaBanner scene={e.scene} video={vid} height={280} title={fEvtTitle(e)} showToggle onToggle={setVid}>
          <div style={{ position: 'absolute', top: 54, left: 22, right: 22, display: 'flex', justifyContent: 'space-between', zIndex: 4 }}>
            <BackBtn onClick={step === 'review' ? () => setStep('detail') : onBack} />
            {e.ex && <FLock style={{ alignSelf: 'center' }} />}
          </div>
          <div style={{ position: 'absolute', left: 22, right: 22, bottom: 18, zIndex: 4 }}>
            <FOutcomeTag outcome={e.outcome} light />
            <FSerif size={30} style={{ color: 'var(--ink)', marginTop: 10 }}>{fEvtTitle(e)}</FSerif>
          </div>
        </MediaBanner>

        <div style={{ padding: '8px 22px 0' }}>
          {/* meta rows */}
          <div style={{ background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 18, padding: 16, border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)', marginTop: 8 }}>
            {[['calendar', fDate(e.date) + ' · ' + e.time], ['map-pin', e.place], ['tag', fEcat(e.cat)],
              ['users', e.spots + ' ' + tr('plasser igjen', 'spots left')]].map(([ic, t], k) => (
              <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0',
                borderTop: k ? '1px solid var(--hairline-2)' : 'none' }}>
                <Icon name={ic} size={18} color="var(--brand-violet)" />
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--ink)' }}>{t}</span>
              </div>
            ))}
          </div>

          {step === 'detail' && <>
            {/* instructor — linked to their app content */}
            <FSectionHead action={tr('Se profil', 'See profile')} onAction={() => go('instructor', instr)}>{tr('Din instruktør', 'Your instructor')}</FSectionHead>
            <button onClick={() => go('instructor', instr)} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 13, width: '100%', textAlign: 'left',
              cursor: 'pointer', background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 16, padding: 12, boxShadow: 'var(--sh-sm)' }}>
              <Photo scene={instr.scene} radius={'50%'} style={{ width: 52, height: 52, flex: '0 0 auto' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14.5, color: 'var(--ink)' }}>{instr.name}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>{fRole(instr.role)} · {instr.videos.length} {tr('økter i appen', 'sessions in the app')}</div>
              </div>
              <Icon name="chevron-right" size={18} color="var(--ink-3)" />
            </button>

            <FSectionHead>{tr('Om opplevelsen', 'About the experience')}</FSectionHead>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, lineHeight: 1.6, color: 'var(--ink-2)', margin: 0 }}>
              {tr('En fysisk ', 'A physical ')}{tr(e.cat.toLowerCase(), fEcat(e.cat).toLowerCase())}{tr(' med ', ' with ')}{instr.name.split(' ')[0]}{tr('. Vi jobber mot ett mål: ', '. We work toward one goal: ')}<strong style={{ color: o.c, fontWeight: 600 }}>{tr(e.outcome.toLowerCase(), fOutcomeT(e.outcome).toLowerCase())}</strong>{tr('. Ta med deg det du har øvd på i appen ut i den virkelige verden.', '. Bring what you’ve practised in the app out into the real world.')}</p>
          </>}

          {step === 'review' && <>
            <FSectionHead>{tr('Antall billetter', 'Number of tickets')}</FSectionHead>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 16, padding: '12px 16px', border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)' }}>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, color: 'var(--ink)' }}>{tr('Billetter', 'Tickets')}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="vibe-press" style={{ width: 34, height: 34, borderRadius: '50%', border: '1px solid var(--hairline)', background: 'var(--cream-hi)', cursor: 'pointer', display: 'grid', placeItems: 'center' }}><Icon name="minus" size={16} color="var(--ink)" /></button>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--ink)', minWidth: 18, textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(q => Math.min(e.spots, q + 1))} className="vibe-press" style={{ width: 34, height: 34, borderRadius: '50%', border: '1px solid var(--hairline)', background: 'var(--cream-hi)', cursor: 'pointer', display: 'grid', placeItems: 'center' }}><Icon name="plus" size={16} color="var(--ink)" /></button>
              </div>
            </div>
            <div style={{ background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 16, padding: 16, border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)', marginTop: 12 }}>
              {[[fEvtTitle(e), e.price], [tr('Antall', 'Quantity'), '× ' + qty]].map(([a, b], k) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)' }}>
                  <span>{a}</span><span>{b}</span></div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 10, marginTop: 6, borderTop: '1px solid var(--hairline-2)' }}>
                <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14.5, color: 'var(--ink)' }}>{tr('Totalt', 'Total')}</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)' }}>kr {total}</span>
              </div>
            </div>
            {member && <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--brand-violet)' }}>
              <Icon name="sparkles" size={14} color="var(--brand-violet)" />{tr('Medlem · prioritert plass bekreftet', 'Member · priority spot confirmed')}</div>}
          </>}
        </div>
      </div>

      {/* sticky CTA */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 24px', zIndex: 5,
        background: 'linear-gradient(to top, var(--cream) 64%, transparent)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {step === 'detail' && <>
            <div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)' }}>{tr('fra', 'from')}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)' }}>{e.price}</div>
            </div>
            <button onClick={() => setStep('review')} className="vibe-press" style={{ flex: 1, border: 'none', cursor: 'pointer', background: 'var(--grad-brand)',
              color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: 16, fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15.5, boxShadow: 'var(--sh-glow)' }}>{tr('Velg plass', 'Choose seat')}</button>
          </>}
          {step === 'review' && (
            <button onClick={() => setStep('done')} className="vibe-press" style={{ flex: 1, border: 'none', cursor: 'pointer', background: 'var(--grad-brand)',
              color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: 16, fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15.5, boxShadow: 'var(--sh-glow)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
              <Icon name="check" size={18} color="var(--on-brand)" /> {tr('Bekreft · kr ' + total, 'Confirm · kr ' + total)}</button>
          )}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  FU_GENRE_ACCENT, FU_GENRES, FU_INSTRUCTORS, FU_INSTR, FU_OUTCOME, FU_EVENTS, FU_EVENT, FU_COLLECTIONS, FU_COLLECTION,
  FSerif, FEyb, FAvatar, FScroll, FSectionHead, FLock, FOutcomeTag,
  FutureDiscover, FInstrRow, FVideoRow, FCollectionCard, FEventMini, FEventCard,
  FutureInstructor, FutureCollection, FutureEvents, FutureEventDetail,
});
