/* ============================================================
   VIBE — Landing page data + shared helpers
   Season token sets are lifted VERBATIM from the app prototype
   (.stage[data-vibe-mode="…"] in VIBE Prototype.html) so the
   marketing site retints exactly like the product.
   ============================================================ */
const { useState: useLS, useEffect: useLE, useRef: useLR } = React;

/* ---- Lucide icon helper ---- */
function Icon({ name, size = 22, color, strokeWidth = 1.6, style }) {
  useLE(() => { if (window.lucide) window.lucide.createIcons(); });
  return (
    <span className="vibe-ic" style={{ width: size, height: size, color, ...style }}
      dangerouslySetInnerHTML={{ __html: `<i data-lucide="${name}" style="width:${size}px;height:${size}px;stroke-width:${strokeWidth}"></i>` }} />
  );
}

/* ---- Wordmark (mark + tracked VIBE). invert => white mark for dark/photo backgrounds ---- */
/* ---- Wordmark (mark + tracked VIBE). invert => white mark for dark/photo
   backgrounds; dark => deepened mark so it holds up on light/cream surfaces ---- */
function Wordmark({ size = 24, color = 'var(--ink)', invert = false, dark = false }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12, whiteSpace: 'nowrap' }}>
      <img src="assets/vibe-mark.png" alt="" style={{ width: size * 1.28, display: 'block',
        filter: invert ? 'brightness(0) invert(1)' : dark ? 'saturate(1.35) brightness(.52) contrast(1.15)' : 'none',
        transition: 'filter .35s var(--ease-calm)' }} />
      <span style={{ fontFamily: 'var(--font-mark)', fontWeight: 200, letterSpacing: '.4em',
        textTransform: 'uppercase', fontSize: size, color, paddingLeft: '.4em' }}>VIBE</span>
    </span>
  );
}

/* ============================================================
   SEASONS — the six "stemninger" (moods that follow the year).
   tok = the exact CSS custom-property set applied in the app.
   ============================================================ */
const SEASONS = [
  {
    key: 'day', label: 'dag', no: 'dagslys', icon: 'sun',
    blurb: 'Åpen himmel og klart lys. For morgener som vil noe.',
    greet: 'god morgen, Malin', swatch: 'linear-gradient(140deg,#FFE08A,#F2A93C)',
    sky: 'linear-gradient(180deg,#A9D0F0 0%,#C6E1F7 55%,#D6EAFA 100%)',
    scene: 'assets/nordic-forest.jpg', sceneTint: 'rgba(34,120,208,.10)',
    glyphColor: '#E59A3C',
    rings: ['#1A5FA8', '#5B86C4', '#E0A23C'],
    tok: {
      '--cream': '#BFDCF4', '--cream-deep': '#B2D2EE', '--cream-hi': '#D6EAFA',
      '--surface': 'rgba(255,255,255,.72)', '--surface-soft': 'rgba(255,255,255,.54)',
      '--ink': '#14233F', '--ink-2': '#39496A', '--ink-3': '#5E7596',
      '--hairline': 'rgba(40,72,120,.16)', '--hairline-2': 'rgba(40,72,120,.09)',
      '--ring-core': '#F2F9FF', '--ring-ink': '#14233F',
      '--pill-on': 'rgba(80,140,220,.2)', '--pill-on-bd': 'rgba(80,140,220,.5)',
      '--accent': '#1A5FA8', '--accent-soft': 'rgba(34,120,208,.14)', '--accent-bd': 'rgba(34,120,208,.34)',
    },
  },
  {
    key: 'spring', label: 'vår', no: 'spirende', icon: 'flower-2',
    blurb: 'Dis, sevje og spede knopper. En myk ny begynnelse.',
    greet: 'god morgen, Malin', swatch: 'linear-gradient(140deg,#BBD2B8,#6E9472)',
    sky: 'linear-gradient(180deg,#CBD3DC 0%,#DDDCE4 55%,#EAE9EE 100%)',
    scene: 'assets/nordic-forest.jpg', sceneTint: 'rgba(95,132,102,.16)',
    glyphColor: '#5F8466',
    rings: ['#5F8466', '#8AA98C', '#A98C6B'],
    tok: {
      '--cream': '#EAE9EE', '--cream-deep': '#E1DEE8', '--cream-hi': '#F4F2F7',
      '--surface': 'rgba(255,255,255,.72)', '--surface-soft': 'rgba(255,255,255,.54)',
      '--ink': '#3E4A56', '--ink-2': '#5C6B7A', '--ink-3': '#77889E',
      '--hairline': 'rgba(90,107,122,.16)', '--hairline-2': 'rgba(90,107,122,.09)',
      '--ring-core': '#F4F2F7', '--ring-ink': '#3E4A56',
      '--pill-on': 'rgba(120,160,125,.20)', '--pill-on-bd': 'rgba(95,132,102,.5)',
      '--accent': '#5F8466', '--accent-soft': 'rgba(120,160,125,.20)', '--accent-bd': 'rgba(95,132,102,.42)',
    },
  },
  {
    key: 'sommer', label: 'sommer', no: 'lyse netter', icon: 'sunset',
    blurb: 'Drømmende kystpastell og lange, lyse kvelder.',
    greet: 'god morgen, Malin', swatch: 'linear-gradient(140deg,#FFD2B0,#E0896B)',
    sky: 'linear-gradient(180deg,#F8DEC9 0%,#F3E6DA 55%,#F4EEE7 100%)',
    scene: 'assets/nordic-forest.jpg', sceneTint: 'rgba(217,120,92,.16)',
    glyphColor: '#E0896B',
    rings: ['#D9785C', '#E0A07E', '#8C7AA0'],
    tok: {
      '--cream': '#F4EEE7', '--cream-deep': '#EBE3D9', '--cream-hi': '#FBF6EF',
      '--surface': 'rgba(255,255,255,.72)', '--surface-soft': 'rgba(255,255,255,.54)',
      '--ink': '#38324A', '--ink-2': '#564E68', '--ink-3': '#837A92',
      '--hairline': 'rgba(80,70,110,.16)', '--hairline-2': 'rgba(80,70,110,.09)',
      '--ring-core': '#FBF6EF', '--ring-ink': '#38324A',
      '--pill-on': 'rgba(217,120,92,.20)', '--pill-on-bd': 'rgba(217,120,92,.5)',
      '--accent': '#D9785C', '--accent-soft': 'rgba(255,170,140,.22)', '--accent-bd': 'rgba(217,120,92,.44)',
    },
  },
  {
    key: 'autumn', label: 'høst', no: 'gyllen ro', icon: 'leaf',
    blurb: 'Terrakotta, rav og fallende løv. Tid for å trekke pusten.',
    greet: 'god morgen, Malin', swatch: 'linear-gradient(140deg,#F0A878,#C56A45)',
    sky: 'linear-gradient(180deg,#F0C396 0%,#F4DCC0 55%,#F7E8D7 100%)',
    scene: 'assets/nordic-fjord.jpg', sceneTint: 'rgba(197,106,69,.20)',
    glyphColor: '#C56A45',
    rings: ['#C56A45', '#D89A4E', '#8C6A52'],
    tok: {
      '--cream': '#F7E8D7', '--cream-deep': '#F0DAC2', '--cream-hi': '#FBF3E8',
      '--surface': 'rgba(255,252,248,.74)', '--surface-soft': 'rgba(255,252,248,.54)',
      '--ink': '#5A4638', '--ink-2': '#74604E', '--ink-3': '#A88D6B',
      '--hairline': 'rgba(90,70,56,.18)', '--hairline-2': 'rgba(90,70,56,.10)',
      '--ring-core': '#FBF3E8', '--ring-ink': '#5A4638',
      '--pill-on': 'rgba(226,140,110,.20)', '--pill-on-bd': 'rgba(226,140,110,.55)',
      '--accent': '#C56A45', '--accent-soft': 'rgba(226,140,110,.20)', '--accent-bd': 'rgba(226,140,110,.46)',
    },
  },
  {
    key: 'winter', label: 'vinter', no: 'stille snø', icon: 'snowflake',
    blurb: 'Bleke isblåtoner og snøstillhet. Klarhet i kulden.',
    greet: 'god morgen, Malin', swatch: 'linear-gradient(140deg,#DCEAF4,#7B8FAF)',
    sky: 'linear-gradient(180deg,#C5D8EE 0%,#D8E3F1 55%,#E6EDF7 100%)',
    scene: 'assets/nordic-fjord.jpg', sceneTint: 'rgba(84,101,140,.18)',
    glyphColor: '#5E86A6',
    rings: ['#54658C', '#7B8FAF', '#3D6A8C'],
    tok: {
      '--cream': '#E6EDF7', '--cream-deep': '#D8E2F0', '--cream-hi': '#F1F5FB',
      '--surface': 'rgba(255,255,255,.76)', '--surface-soft': 'rgba(255,255,255,.56)',
      '--ink': '#1E2537', '--ink-2': '#3D4B66', '--ink-3': '#5C6B8A',
      '--hairline': 'rgba(60,80,120,.18)', '--hairline-2': 'rgba(60,80,120,.10)',
      '--ring-core': '#F1F5FB', '--ring-ink': '#1E2537',
      '--pill-on': 'rgba(123,143,175,.22)', '--pill-on-bd': 'rgba(92,107,138,.55)',
      '--accent': '#54658C', '--accent-soft': 'rgba(123,143,175,.22)', '--accent-bd': 'rgba(92,107,138,.44)',
    },
  },
  {
    key: 'night', label: 'natt', no: 'nordlys', icon: 'moon',
    blurb: 'Dyp marineblå og nordlys. For kvelder som lander.',
    greet: 'god kveld, Malin', swatch: 'linear-gradient(140deg,#C9D6F2,#8FA9DC)',
    sky: 'linear-gradient(180deg,#16284a 0%,#101c38 55%,#0b1326 100%)',
    scene: 'assets/nordic-aurora.jpg', sceneTint: 'rgba(90,232,224,.12)',
    glyphColor: '#CFE0FF',
    rings: ['#86C5E6', '#8FA9DC', '#5AE8E0'],
    tok: {
      '--cream': '#0b1326', '--cream-deep': '#0f1830', '--cream-hi': '#16213e',
      '--surface': 'rgba(34,46,78,.62)', '--surface-soft': 'rgba(34,46,78,.46)',
      '--ink': '#EAF1FB', '--ink-2': '#BCC8E0', '--ink-3': '#8494B2',
      '--hairline': 'rgba(255,255,255,.14)', '--hairline-2': 'rgba(255,255,255,.08)',
      '--ring-core': '#16213e', '--ring-ink': '#EAF1FB',
      '--pill-on': 'rgba(143,169,220,.26)', '--pill-on-bd': 'rgba(143,169,220,.6)',
      '--accent': '#86C5E6', '--accent-soft': 'rgba(134,197,230,.16)', '--accent-bd': 'rgba(134,197,230,.34)',
    },
  },
];

/* ---- Content pillars (from the app's utforsk + the marketing site) ---- */
const CATEGORIES = [
  { ic: 'flower-2', t: 'tilstedeværelse', d: 'Mindfullness. Meditasjoner.', c: 'presence', n: 12 },
  { ic: 'wind', t: 'pust', d: 'Kalibrer nervesystemet.', c: 'breath', n: 16 },
  { ic: 'moon', t: 'restitusjon', d: 'Dypere hvile. God søvn.', c: 'rest', n: 18 },
  { ic: 'person-standing', t: 'bevegelse', d: 'Balanser energi.', c: 'move', n: 15 },
  { ic: 'audio-lines', t: 'lyd', d: 'Frekvenser for hele deg.', c: 'sound', n: 24 },
  { ic: 'sparkles', t: 'ai veiviser', d: 'En personlig hjelper.', c: 'guide', n: 0 },
];

Object.assign(window, { Icon, Wordmark, SEASONS, CATEGORIES });
