/* VIBE Final Offline — praksistyper.
   Seks typer (hva slags øvelse) ved siden av modus (hvordan du vil ha det).
   Regel: farge = modus, ikon = type. Typene er ensfargede og er informasjon og filter, aldri et mål.
   Tilstand kommer fra tweaks (window.FT_TW settes av App under render): ftToday, ftDone*, ftFilter, ftContent. */
const FT_TYPES = [
  { key: 'hverdagsbevegelse', no: 'Hverdagsbevegelse', en: 'Everyday movement', d: ['Myke bevegelser som passer inn i dagen.', 'Gentle movement that fits into the day.'] },
  { key: 'styrke', no: 'Styrke', en: 'Strength', d: ['Øvelser som bygger styrke og stabilitet.', 'Practices that build strength and stability.'] },
  { key: 'somatisk', no: 'Somatisk', en: 'Somatic', d: ['Øvelser som hjelper kroppen å slippe taket.', 'Practices that help the body let go.'] },
  { key: 'meditasjon', no: 'Meditasjon', en: 'Meditation', d: ['Guidet oppmerksomhet og stillhet.', 'Guided attention and stillness.'] },
  { key: 'pust', no: 'Pust', en: 'Breath', d: ['Pusteøvelser for ro, fokus og energi.', 'Breathing practices for calm, focus and energy.'] },
  { key: 'hypnose', no: 'Hypnose', en: 'Hypnosis', d: ['Guidet nedtrapping og indre ro.', 'Guided wind-down and inner calm.'] },
];
const FT = Object.fromEntries(FT_TYPES.map(t => [t.key, t]));
const FT_DONE_KEY = { hverdagsbevegelse: 'ftDoneHverdag', styrke: 'ftDoneStyrke', somatisk: 'ftDoneSomatisk', meditasjon: 'ftDoneMeditasjon', pust: 'ftDonePust', hypnose: 'ftDoneHypnose' };
const FT_MISS_LABEL = 'To typer mangler innhold', FT_MISSING = ['styrke', 'hypnose'];
const ftTw = () => (typeof window !== 'undefined' && window.FT_TW) || {};
const ftName = (k) => FT[k] ? tr(FT[k].no, FT[k].en) : '';
const ftHas = (k) => !!FT[k] && !(ftTw().ftContent === FT_MISS_LABEL && FT_MISSING.includes(k));
const ftDone = (k) => !!ftTw()[FT_DONE_KEY[k]];
const ftSel = () => String(ftTw().ftFilter || '').split(',').filter(ftHas);
const ftSetSel = (keys) => window.__ftSetTweak && window.__ftSetTweak('ftFilter', keys.join(','));
const ftToggleSel = (k) => { const s = ftSel(); ftSetSel(s.includes(k) ? s.filter(x => x !== k) : [...s, k]); };
const ftMarkDone = (k) => { if (FT_DONE_KEY[k] && window.__ftSetTweak) window.__ftSetTweak(FT_DONE_KEY[k], true); };
const ftKey = () => ftSel().join('+');
const ftReduce = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typeof document !== 'undefined' && !document.getElementById('ftype-kf')) { const st = document.createElement('style'); st.id = 'ftype-kf';
  st.textContent = '.stage{--ft-ic:#5B4BA8;--ft-fill:#2B2A6A;--ft-fill-ink:#FFFFFF;--ft-line:rgba(43,42,106,.16)}'
    + '.stage[data-vibe-mode="night"]{--ft-ic:#CFC4FF;--ft-fill:#E4DEFF;--ft-fill-ink:#1E1B4B;--ft-line:rgba(255,255,255,.18)}'
    + '@keyframes ftypeFade{from{opacity:0}to{opacity:1}}@keyframes ftLand{0%{opacity:0;transform:translateY(-5px) scale(.6)}100%{opacity:1;transform:none}}';
  document.head.appendChild(st); }

/* ---------- hvilken type er en økt? Hovedtypen først, så eventuelle tilleggstyper ---------- */
const FT_TITLE = {
  'Gi slipp med sukk': ['pust'], 'Stillhetsmeditasjon': ['meditasjon'], 'Beroligende berøring – hals, nakke og kjeve': ['somatisk', 'pust'], 'Myk morgenbevegelse': ['hverdagsbevegelse'], 'Stabil kjerne': ['styrke'], 'Nedtrapping før søvn': ['hypnose'],
  'Boksepust': ['pust'], 'Ett punkt': ['meditasjon'], 'Klar start': ['pust'], 'Skann og land': ['meditasjon', 'somatisk'], 'Forlenget utpust': ['pust'], 'Landing etter dagen': ['hypnose', 'meditasjon'], 'Kveldsyin': ['hverdagsbevegelse', 'somatisk'], 'Tre ting': ['meditasjon'],
  'Bøy og gøy': ['somatisk', 'hverdagsbevegelse'], 'Morgenbevegelse': ['hverdagsbevegelse'], 'Energipust': ['pust'], 'Solhilsen': ['hverdagsbevegelse', 'styrke'], 'Kundalini-oppvåkning': ['pust', 'somatisk'],
  'Morgenpust': ['pust'], 'Stille nærvær': ['meditasjon'], 'Solhilsen ved daggry': ['hverdagsbevegelse', 'styrke'], 'Innsovning': ['hypnose'], 'Guidet innsovning': ['hypnose'], 'Kveldsmeditasjon': ['meditasjon'], 'Pust deg rolig': ['pust'],
  'Ro i en travel hverdag': ['meditasjon', 'pust'], 'Yoga for nybegynnere': ['hverdagsbevegelse', 'styrke'], 'Bedre søvn på 14 dager': ['hypnose', 'meditasjon'], 'Pusten som anker': ['pust'], 'Nærvær i hverdagen': ['meditasjon'], 'Morgenyoga ved fjorden': ['hverdagsbevegelse'], 'Kveldsro & innsovning': ['hypnose', 'meditasjon'],
  'Morgenfokus': ['pust', 'meditasjon'], 'Kveldsro': ['hypnose'], 'Fjellro': ['pust'], 'Mykne skuldrene': ['somatisk', 'hverdagsbevegelse'], 'Hvilepust': ['pust'], 'Dyp hvile': ['meditasjon'], 'Skogsbad': ['meditasjon'],
};
const FT_CAT = { pust: 'pust', meditasjon: 'meditasjon', yoga: 'hverdagsbevegelse', bevegelse: 'hverdagsbevegelse', 'søvn': 'hypnose', sovn: 'hypnose', fokus: 'meditasjon', restitusjon: 'meditasjon', dyphvile: 'meditasjon', indre: 'meditasjon', hypnose: 'hypnose', styrke: 'styrke', somatisk: 'somatisk' };
const FT_KW = [
  [/styrke|kjerne|stabil|sterk|holdning/i, 'styrke'], [/somatisk|berøring|rist|vagus|spenning/i, 'somatisk'], [/hypno|nedtrapp|innsovn|nidra/i, 'hypnose'],
  [/pust|breath|sukk/i, 'pust'], [/yoga|yin|beveg|mobil|gange|tøy|strekk|solhilsen/i, 'hverdagsbevegelse'], [/medita|skann|nærvær|stillhet|takk/i, 'meditasjon'],
];
function ftTypes(x) {
  const o = typeof x === 'string' ? { title: x } : (x || {});
  if (o.ftypes) return o.ftypes;
  const title = String(o.title || (Array.isArray(o.t) ? o.t[0] : o.t) || o.name || '');
  const cat = String(o.cat || o.genre || '').toLowerCase();
  if (cat === 'lyd' || o.dest === 'sound' || o.kind === 'sound' || (o.tags && (o.tags.includes('lyd') || o.tags.includes('natur')))) return ['lyd'];
  if (FT_TITLE[title]) return FT_TITLE[title];
  if (o.dest === 'breathplay' || o.kind === 'breath') return ['pust'];
  for (const [re, k] of FT_KW) if (re.test(title)) return [k];
  if (FT_CAT[cat]) return [FT_CAT[cat]];
  for (const [re, k] of FT_KW) if (re.test(cat)) return [k];
  return ['meditasjon'];
}
/* hovedtypen — har den ikke innhold, vises neste aktive type */
const ftType = (x) => { const ts = ftTypes(x); return ts.find(k => k === 'lyd' || ftHas(k)) || ts[0]; };
const ftLibOf = (it) => ({ title: it[0], cat: it[3] });
const ftSearchOf = (r) => ({ title: r.t, cat: r.cat });
const ftInstrOf = (v) => ({ title: v.t, genre: v.genre });
const ftFyOf = (it) => ({ title: it.t, cat: it.cat });
const ftSearchHit = (r, q) => { const k = ftType(ftSearchOf(r)); return !!FT[k] && (FT[k].no.toLowerCase().includes(q) || q.includes(FT[k].no.toLowerCase())); };
/* hvilke typer finnes i akkurat denne listen */
function ftAvail(items, get) { const g = get || (x => x); const s = new Set();
  (items || []).forEach(it => ftTypes(g(it)).forEach(k => { if (ftHas(k)) s.add(k); }));
  return FT_TYPES.map(t => t.key).filter(k => s.has(k)); }
/* smalner en liste: typer uten innhold faller ut, aktivt filter treffer ALLE øktens typer (flervalg = eller) */
function ftApply(items, get, universe) { const g = get || (x => x); const av = ftAvail(universe || items, g); const sel = ftSel().filter(k => av.includes(k));
  return (items || []).filter(it => { const ts = ftTypes(g(it)); if (ts[0] === 'lyd') return !sel.length;
    const act = ts.filter(ftHas); if (!act.length) return false; return !sel.length || act.some(k => sel.includes(k)); }); }

/* ---------- de seks ikonene — monoline, én farge, lesbare i 16 px ---------- */
function FtIcon({ type, size = 16, color = 'currentColor', sw = 1.9, style }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: sw, strokeLinecap: 'round', strokeLinejoin: 'round' };
  let g = null;
  if (type === 'hverdagsbevegelse') g = <g {...p}><ellipse cx="8.2" cy="12.4" rx="2.5" ry="3.4" transform="rotate(-10 8.2 12.4)" /><circle cx="9.1" cy="19" r="1.3" /><ellipse cx="15.8" cy="6.6" rx="2.5" ry="3.4" transform="rotate(10 15.8 6.6)" /><circle cx="14.9" cy="13.2" r="1.3" /></g>;
  else if (type === 'styrke') g = <path {...p} d="M2.8 19.2 9.6 6.2l3.7 6.6 2.4-3.5 5.5 9.9z" />;
  else if (type === 'somatisk') g = <g {...p}><path d="M8.2 12.6V6.4a1.45 1.45 0 0 1 2.9 0V5.1a1.45 1.45 0 0 1 2.9 0v1.3a1.45 1.45 0 0 1 2.9 0v4.9a4.6 4.6 0 0 1-4.6 4.6h-.5a4.5 4.5 0 0 1-3.3-1.5L5.6 11a1.35 1.35 0 0 1 2-1.8l.6.6" /><path d="M3.5 20.4c1.5-1.4 2.9-1.4 4.3 0s2.8 1.4 4.2 0 2.8-1.4 4.2 0 2.8 1.4 4.3 0" /></g>;
  else if (type === 'meditasjon') g = <g {...p}><path d="M3 15.5h18" /><path d="M7 15.5a5 5 0 0 1 10 0" /><path d="M8.5 19.3h7" /></g>;
  else if (type === 'pust') g = <g {...p}><path d="M14.74 4.48A8 8 0 1 0 19.25 8.62" /><circle cx="17.5" cy="6" r="1.05" fill="currentColor" stroke="none" /></g>;
  else if (type === 'hypnose') g = <g {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5.3" /><circle cx="12" cy="12" r="1.5" /></g>;
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden style={{ flex: '0 0 auto', display: 'block', color, ...style }}>{g}</svg>;
}
/* haken — en stille markør. Lander mykt første gang, ellers helt rolig. */
const FT_SEEN = {};
function FtCheck({ type, size = 12, color = 'var(--ft-ic)' }) {
  const first = React.useRef(!FT_SEEN[type]).current;
  React.useEffect(() => { FT_SEEN[type] = true; }, []);
  return <svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label={tr('gjort i dag', 'done today')} style={{ flex: '0 0 auto', display: 'block', color, transformOrigin: '50% 50%', animation: first && !ftReduce() ? 'ftLand .8s cubic-bezier(.3,1.3,.5,1) both' : 'none' }}>
    <path d="M5 12.6l4.4 4.4L19 7.4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

/* kortetikett: typeetiketten (ikon + «Pust») står for seg; undertekstlinjen er alltid «Med Anette · 5 min». Lydlandskap beholder «Lyd»-merket.
   compact: bare ikonet som typeetikett (smale kort), så ingenting kuttes. */
function FtMeta({ of, dur, tail, light, compact, size = 11.5, color, style }) {
  const k = ftType(of); const lyd = k === 'lyd'; const none = !lyd && !ftHas(k);
  const col = color || (light ? 'rgba(255,255,255,.9)' : 'var(--ink-2)');
  const name = none ? null : lyd ? tr('Lyd', 'Sound') : ftName(k);
  const sub = [tail ? tr('Med', 'With') + ' ' + tail : null, dur].filter(Boolean).join(' · ');
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, minWidth: 0, maxWidth: '100%', whiteSpace: 'nowrap', verticalAlign: 'middle', color: col, ...style }}>
      {none ? <Icon name="clock" size={size + 1} color={col} /> : lyd ? <Icon name="audio-lines" size={size + 1.5} color={col} /> : <FtIcon type={k} size={Math.round(size + 3)} color={light ? '#fff' : 'var(--ft-ic)'} />}
      {name && !compact && <span style={{ flex: '0 0 auto', fontWeight: 600 }}>{name}</span>}
      {sub && <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', marginLeft: name && !compact ? 3 : 0 }}>{sub}</span>}</span>
  );
}
/* filterpille: glass som standard, fylt når valgt, hake når typen er gjort i dag. Trykkflate 44 pt. */
function FtPill({ type, on, done, onClick }) {
  if (!FT[type]) return null;
  if (!done) FT_SEEN[type] = false;
  const ease = 'cubic-bezier(.42,0,.18,1)';
  return (
    <button onClick={onClick} className="vibe-press" aria-pressed={!!on} style={{ flex: '0 0 auto', border: 'none', background: 'none', padding: '4px 0', minHeight: 44, cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, height: 36, padding: '0 13px 0 10px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap',
        fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: on ? 'var(--ft-fill-ink)' : 'var(--ink)',
        background: on ? 'var(--ft-fill)' : 'color-mix(in srgb, var(--surface) 62%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
        border: on ? '1px solid transparent' : '1px solid var(--fi-rim)',
        boxShadow: on ? '0 14px 22px -14px rgba(43,42,106,.75), inset 0 1px 0 rgba(255,255,255,.2)' : '0 10px 20px -16px rgba(16,28,60,.45), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)',
        transition: ftReduce() ? 'none' : `background .7s ${ease}, color .7s ${ease}, box-shadow .7s ${ease}, border-color .7s ${ease}` }}>
        <FtIcon type={type} size={16} color={on ? 'var(--ft-fill-ink)' : 'var(--ft-ic)'} />
        {ftName(type)}
        {done && <FtCheck type={type} color={on ? 'var(--ft-fill-ink)' : 'var(--ft-ic)'} />}
      </span>
    </button>
  );
}
/* kompakt filterknapp: bare ikonet når den er av; valgt vokser den mykt ut til ikon + navn i merkegradienten, med glans og gnister ved trykk */
function FtDot({ type, on, done, onClick }) {
  const [burst, setBurst] = React.useState(0);
  if (!FT[type]) return null;
  if (!done) FT_SEEN[type] = false;
  const rd = ftReduce(), ease = 'cubic-bezier(.42,0,.18,1)', spring = 'cubic-bezier(.34,1.25,.5,1)', name = ftName(type);
  const press = () => { if (!rd) setBurst(b => b + 1); try { navigator.vibrate && navigator.vibrate(6); } catch (e) {} onClick && onClick(); };
  return (
    <button onClick={press} className="vibe-press" aria-pressed={!!on} aria-label={name} title={name} style={{ flex: '0 0 auto', border: 'none', background: 'none', padding: '5px 0', minHeight: 44, minWidth: 34, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', outline: 'none', WebkitTapHighlightColor: 'transparent' }}>
      <span style={{ position: 'relative', overflow: 'hidden', display: 'inline-flex', alignItems: 'center', gap: 6, height: 34, padding: '0 13px 0 9px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap',
        background: on ? 'var(--grad-brand)' : 'color-mix(in srgb, var(--surface) 62%, transparent)',
        boxShadow: on ? '0 10px 20px -10px rgba(192,176,245,.9), 0 0 0 1px rgba(255,255,255,.35), inset 0 1px 0 rgba(255,255,255,.45)' : '0 8px 16px -14px rgba(16,28,60,.4), inset 0 0 0 1px var(--fi-rim), inset 0 1.5px 0 var(--fi-hi)',
        transform: on ? 'translateY(-1px)' : 'none',
        transition: rd ? 'none' : `background .45s ${ease}, box-shadow .5s ${ease}, transform .5s ${spring}` }}>
        {on && !rd && <span aria-hidden style={{ position: 'absolute', top: '-60%', bottom: '-60%', width: '40%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.55), transparent)', animation: 'lnSheen 4.5s ease-in-out infinite', pointerEvents: 'none' }} />}
        <FtIcon type={type} size={17} color={on ? 'var(--on-brand)' : 'var(--ft-ic)'} style={{ position: 'relative', transition: rd ? 'none' : `color .4s ${ease}` }} />
        <span style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: on ? 'var(--on-brand)' : 'var(--ink)', transition: rd ? 'none' : `color .4s ${ease}` }}>{name}</span>
        {done && (on ? <span style={{ position: 'relative', display: 'inline-flex' }}><FtCheck type={type} color="var(--on-brand)" /></span>
          : <span style={{ position: 'relative', display: 'inline-flex' }}><FtCheck type={type} /></span>)}
        {typeof LnSparks !== 'undefined' && <LnSparks k={on ? burst : 0} c="#8E6FD0" />}
      </span>
    </button>
  );
}
/* karuselloverskrift: ikon + navn + hake + tynn linje mot høyre */
function FtHead({ type, done, dim }) {
  if (!done) FT_SEEN[type] = false;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 7, height: 24, opacity: dim ? .55 : 1, transition: ftReduce() ? 'none' : 'opacity .8s cubic-bezier(.42,0,.18,1)' }}>
      <FtIcon type={type} size={18} color="var(--ft-ic)" />
      <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{ftName(type)}</span>
      {done && <FtCheck type={type} size={13} />}
      <span aria-hidden style={{ flex: 1, height: 1, marginLeft: 3, background: 'var(--ft-line)' }} />
    </div>
  );
}
/* filterrekke: flervalg, typer uten innhold i listen skjules, «Nullstill» når noe er valgt.
   Med onOpen åpner pillene typelisten i stedet (der det ikke finnes en liste å smalne). */
function FtFilterRow({ avail, onOpen, style, bleed = 22 }) {
  const keys = (avail || FT_TYPES.map(t => t.key)).filter(ftHas);
  const sel = onOpen ? [] : ftSel().filter(k => keys.includes(k));
  const ref = React.useRef(null);
  const sig = sel.join('+');
  /* valgt pille rulles inn i synsfeltet (rekken blir smalere når «Nullstill» dukker opp) */
  React.useEffect(() => { const el = ref.current; if (!el || !sel.length) return;
    const go = () => { const p = el.querySelector('[data-ft="' + sel[sel.length - 1] + '"]'); if (!p) return;
      const l = p.offsetLeft, r = l + p.offsetWidth, beh = ftReduce() ? 'auto' : 'smooth';
      if (l < el.scrollLeft + bleed) el.scrollTo({ left: Math.max(0, l - bleed), behavior: beh });
      else if (r > el.scrollLeft + el.clientWidth - 18) el.scrollTo({ left: r - el.clientWidth + 18, behavior: beh }); };
    const id = requestAnimationFrame(go); return () => cancelAnimationFrame(id);
  }, [sig]);
  if (keys.length < 2) return null;
  const fade = 'linear-gradient(to right, #000 calc(100% - 22px), transparent)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', margin: `0 -${bleed}px`, ...style }}>
      <div ref={ref} className="vibe-scroll" style={{ flex: 1, minWidth: 0, display: 'flex', gap: 6, overflowX: 'auto', overflowY: 'hidden', margin: '-8px 0 -26px', padding: `8px ${bleed}px 26px ${bleed}px` }}>
        {keys.map(k => <span key={k} data-ft={k} style={{ flex: '0 0 auto', display: 'inline-flex' }}><FtDot type={k} on={sel.includes(k)} done={ftDone(k)} onClick={() => onOpen ? onOpen(k) : ftToggleSel(k)} /></span>)}
      </div>
    </div>
  );
}
/* øktdetalj / avspiller: alle øktens typer under tittelen, hovedtypen først. Trykk → typelisten. */
function FtTypePills({ of, go, style }) {
  const ts = ftTypes(of).filter(k => k !== 'lyd' && ftHas(k));
  if (!ts.length) return null;
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, ...style }}>{ts.map(k => <FtPill key={k} type={k} onClick={() => go && go('typelist', { type: k })} />)}</div>;
}

/* ---------- «I dag» — maks ett kort per type, endelig, typen som passer best nå står først ---------- */
const FT_TODAY = [
  { type: 'pust', ftypes: ['pust'], t: ['Gi slipp med sukk', 'Let go with a sigh'], min: 4, who: 'Malin', scene: 'fjord', need: 'ro' },
  { type: 'meditasjon', ftypes: ['meditasjon'], t: ['Stillhetsmeditasjon', 'Silence meditation'], min: 10, who: 'Malin', scene: 'lake', need: 'fokus' },
  { type: 'somatisk', ftypes: ['somatisk', 'pust'], t: ['Beroligende berøring – hals, nakke og kjeve', 'Calming touch – throat, neck and jaw'], min: 6, who: 'Malin', scene: 'aurora', need: 'ro' },
  { type: 'hverdagsbevegelse', ftypes: ['hverdagsbevegelse'], t: ['Myk morgenbevegelse', 'Gentle morning movement'], min: 5, who: 'Anette', scene: 'forest', need: 'energi' },
  { type: 'styrke', ftypes: ['styrke'], t: ['Stabil kjerne', 'Stable core'], min: 8, who: 'Anette', scene: 'mountain', need: 'energi' },
  { type: 'hypnose', ftypes: ['hypnose'], t: ['Nedtrapping før søvn', 'Wind-down before sleep'], min: 15, who: 'Stian', scene: 'rest', need: 'ro' },
];
const FT_SLOT_FIT = {
  tidligmorgen: ['hverdagsbevegelse', 'pust', 'styrke', 'meditasjon', 'somatisk', 'hypnose'],
  formiddag: ['pust', 'styrke', 'hverdagsbevegelse', 'meditasjon', 'somatisk', 'hypnose'],
  middag: ['pust', 'meditasjon', 'hverdagsbevegelse', 'styrke', 'somatisk', 'hypnose'],
  ettermiddag: ['styrke', 'hverdagsbevegelse', 'pust', 'somatisk', 'meditasjon', 'hypnose'],
  tidligkveld: ['somatisk', 'meditasjon', 'pust', 'hverdagsbevegelse', 'hypnose', 'styrke'],
  kveld: ['meditasjon', 'somatisk', 'hypnose', 'pust', 'hverdagsbevegelse', 'styrke'],
  natt: ['hypnose', 'pust', 'meditasjon', 'somatisk', 'hverdagsbevegelse', 'styrke'],
};
const FT_MODE_FIT = { ro: ['somatisk', 'pust', 'meditasjon', 'hypnose'], fokus: ['pust', 'meditasjon'], energi: ['hverdagsbevegelse', 'styrke', 'pust'] };
function ftTodayOrder(slotId, mode) {
  const base = FT_SLOT_FIT[slotId] || FT_SLOT_FIT.middag; const mf = FT_MODE_FIT[mode] || [];
  const score = (k) => (6 - base.indexOf(k)) + (mf.includes(k) ? 2.5 - mf.indexOf(k) * .5 : 0);
  return base.filter(ftHas).slice().sort((a, b) => score(b) - score(a));
}
function ftGuide(who) {
  const id = String(who || '').toLowerCase();
  const G = (window.FY_GUIDES && FY_GUIDES[id]) || (window.FU_INSTRUCTORS && FU_INSTRUCTORS.find(i => i.name.split(' ')[0].toLowerCase() === id));
  return G ? { name: G.name, role: G.role, scene: G.scene } : { name: who || 'VIBE', role: 'veileder', scene: 'fjord' };
}
function ftOpen(go, s) {
  if (s.dest === 'breathplay') return go('breathplay', { id: s.id });
  const G = ftGuide(s.who); const k = ftType(s);
  go('videodetail', { type: 'okt', title: s.t[0], instr: G.name, role: G.role, scene: s.scene || 'forest', dur: s.min + ' min', cat: FT[k] ? FT[k].no : 'Meditasjon', need: s.need, ftypes: ftTypes(s) });
}
function FtToday({ m, slotId, go }) {
  const N = LN_NEEDS[m] || LN_NEEDS.ro; const c = N.c;
  const list = ftTodayOrder(slotId, m).map(k => FT_TODAY.find(x => x.type === k)).filter(Boolean);
  const sig = list.map(s => s.type).join();
  const ref = React.useRef(null); const raf = React.useRef(0);
  const [idx, setIdx] = React.useState(0);
  const reduce = ftReduce();
  React.useEffect(() => { const el = ref.current; if (el) el.scrollTo({ left: 0 }); setIdx(0); }, [sig]);
  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);
  if (ftTw().ftToday === false || !list.length) return null;
  const STEP = () => { const el = ref.current; return el && el.firstElementChild ? el.firstElementChild.offsetWidth + 12 : 310; };
  const onScroll = () => { if (raf.current) return; raf.current = requestAnimationFrame(() => { raf.current = 0; const el = ref.current; if (!el) return;
    setIdx(Math.max(0, Math.min(list.length - 1, Math.round(el.scrollLeft / STEP())))); }); };
  const jump = (i) => { const el = ref.current; if (el) el.scrollTo({ left: i * STEP(), behavior: reduce ? 'auto' : 'smooth' }); };
  const calm = 'var(--ease-calm)';
  return (
    <div>
      <FiHead>{tr('I dag', 'Today')}</FiHead>
      <div ref={ref} onScroll={onScroll} className="vibe-scroll" style={{ display: 'flex', gap: 12, overflowX: 'auto', scrollSnapType: 'x mandatory', margin: '-6px -22px -64px', padding: '6px 22px 70px', scrollPaddingLeft: 22 }}>
        {list.map((s, i) => {
          const focused = i === idx; const G = ftGuide(s.who);
          return (
            <div key={s.type} style={{ flex: '0 0 86%', minWidth: 0, scrollSnapAlign: 'start' }}>
              <FtHead type={s.type} done={ftDone(s.type)} dim={!focused} />
              <div onClick={() => focused ? ftOpen(go, s) : jump(i)} className="vibe-press" role="button" tabIndex={0} style={{ position: 'relative', marginTop: 9, cursor: 'pointer', borderRadius: 24, padding: 6,
                background: 'color-mix(in srgb, var(--surface) 66%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--fi-rim)',
                boxShadow: focused ? `0 30px 48px -18px ${c}bb, 0 14px 26px -12px rgba(16,28,60,.4), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` : 'var(--sh-sm)',
                transform: focused ? 'translateY(-2px)' : 'scale(.96) translateY(4px)', opacity: focused ? 1 : .72,
                transition: reduce ? 'none' : `transform .8s ${calm}, opacity .8s ${calm}, box-shadow 1s ${calm}` }}>
                <div style={{ position: 'relative', height: 158, borderRadius: 19, overflow: 'hidden', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>
                  <Photo scene={s.scene} kenburns={focused} style={{ position: 'absolute', inset: 0 }} />
                  {/* modus = farge: bildet tones svakt i aktiv modus, overskriften over forblir ensfarget */}
                  <span aria-hidden style={{ position: 'absolute', inset: 0, background: `linear-gradient(120deg, ${c} -30%, transparent 62%)`, opacity: .42, mixBlendMode: 'soft-light' }} />
                  <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 19, zIndex: 3, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.14), transparent 40%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.86) 4%, rgba(8,12,24,.34) 52%, rgba(8,12,24,.1) 74%, rgba(8,12,24,.2))' }} />
                  <FacM it={facIt(s)} tone="glass" size={30} style={{ position: 'absolute', top: 10, right: 10, zIndex: 4 }} />
                  <div style={{ position: 'absolute', left: 14, right: 12, bottom: 12, color: '#fff', display: 'flex', alignItems: 'flex-end', gap: 10 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 500 }}><FtMeta of={s} dur={s.min + ' min'} tail={s.who} compact light /></div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, lineHeight: 1.14, letterSpacing: '-.01em', marginTop: 5, textShadow: '0 1px 12px rgba(0,0,0,.35)', textWrap: 'balance', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{tr(s.t[0], s.t[1])}</div>
                    </div>
                    <div style={{ flex: '0 0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <span style={{ position: 'relative', width: 34, height: 34, borderRadius: '50%', overflow: 'hidden', boxShadow: '0 0 0 1.5px rgba(255,255,255,.9), 0 6px 12px -4px rgba(8,12,24,.6)' }}><Photo scene={G.scene} style={{ position: 'absolute', inset: 0 }} /></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {list.length > 1 && <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: 10 }}>
        {list.map((s, k) => (
          <button key={s.type} onClick={() => jump(k)} aria-label={ftName(s.type)} className="vibe-press"
            style={{ height: 6, width: k === idx ? 18 : 6, borderRadius: 'var(--r-pill)', border: 'none', cursor: 'pointer', padding: 0, background: k === idx ? c : 'var(--hairline)', transition: reduce ? 'none' : `width .7s ${calm}, background .7s ${calm}` }} />
        ))}
      </div>}
    </div>
  );
}

/* ---------- typelisten: stor overskrift, én setning, modus som filter, øktene som vanlige kort ---------- */
function ftCatalog() {
  const out = FT_TODAY.slice();
  ['ro', 'fokus', 'energi'].forEach(n => ((window.LN_NEEDS && LN_NEEDS[n] && LN_NEEDS[n].sug) || []).forEach(s => { const ts = ftTypes(s); if (ts[0] !== 'lyd') out.push({ ...s, need: n, ftypes: ts }); }));
  return out;
}
function FtTypeList({ type, nav, onBack }) {
  const go = nav || (() => {});
  const T = FT[type] && ftHas(type) ? FT[type] : (FT_TYPES.find(t => ftHas(t.key)) || FT_TYPES[0]);
  const [need, setNeed] = React.useState(null);
  const all = ftCatalog().filter(s => s.ftypes.includes(T.key));
  const needs = ['ro', 'fokus', 'energi'].filter(n => all.some(s => s.need === n));
  const nd = needs.includes(need) ? need : null;
  const list = all.filter(s => !nd || s.need === nd);
  const NN = nd ? LN_NEEDS[nd] : null;
  const reduce = ftReduce();
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 22px 28px' }}>
        <div className="lh-rise"><FiTopBar title="" onBack={onBack} /></div>
        <div className="lh-rise" style={{ animationDelay: '.08s', marginTop: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 52, height: 52, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
              boxShadow: '0 14px 26px -10px rgba(110,100,190,.55), 0 3px 7px rgba(43,42,106,.14), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -3px 6px rgba(120,100,180,.18)' }}>
              <FtIcon type={T.key} size={26} color="var(--ft-ic)" /></span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, lineHeight: 1.05, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{ftName(T.key)}</span>
            {ftDone(T.key) && <FtCheck type={T.key} size={16} />}
            <span aria-hidden style={{ flex: 1, height: 1, background: 'var(--ft-line)' }} />
          </div>
          <p style={{ margin: '12px 0 0', fontFamily: 'var(--font-ui)', fontSize: 13.5, lineHeight: 1.5, color: 'var(--ink-2)', textWrap: 'pretty' }}>{tr(T.d[0], T.d[1])}</p>
        </div>
        <div className="lh-rise" style={{ animationDelay: '.14s', display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 16 }}>
          <LnChip on={!nd} c="#8E6FD0" small onClick={() => setNeed(null)}>{tr('Alle', 'All')}</LnChip>
          {needs.map(n => { const N = LN_NEEDS[n]; return <LnChip key={n} on={nd === n} c={N.c} ic={N.ic} small onClick={() => setNeed(nd === n ? null : n)}>{tr(N.t[0], N.t[1])}</LnChip>; })}
        </div>
        <div key={nd || 'alle'} style={{ animation: reduce ? 'none' : 'ftypeFade .7s cubic-bezier(.42,0,.18,1) both' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, color: 'var(--ink)', margin: '20px 0 12px', whiteSpace: 'nowrap' }}>
            {NN ? tr(T.no + ' for ' + NN.t[0].toLowerCase(), T.en + ' for ' + NN.t[1].toLowerCase()) : tr('Alle økter', 'All sessions')}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {list.map(s => <FiMediaCard key={s.t[0]} s={s} N={LN_NEEDS[s.need] || LN_NEEDS.ro} onPlay={() => ftOpen(go, s)} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* tweak-kontroll: seks små av/på-brytere, én per type */
function FtTweakChips({ label, isOn, onToggle }) {
  return (
    <TweakRow label={label}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
        {FT_TYPES.map(t => { const on = !!isOn(t.key); return (
          <button key={t.key} type="button" data-no-press onClick={() => onToggle(t.key)} aria-pressed={on} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 8px 4px 6px', borderRadius: 999, cursor: 'pointer', font: 'inherit', fontSize: 11, lineHeight: 1.2,
            border: '1px solid ' + (on ? '#2B2A6A' : 'rgba(120,120,140,.4)'), background: on ? '#2B2A6A' : 'transparent', color: on ? '#fff' : 'inherit' }}>
            <FtIcon type={t.key} size={13} />{t.no}</button>); })}
      </div>
    </TweakRow>
  );
}

Object.assign(window, { FT_TYPES, FT, FT_TITLE, FT_DONE_KEY, FT_MISS_LABEL, ftTw, ftName, ftHas, ftDone, ftSel, ftSetSel, ftToggleSel, ftMarkDone, ftKey, ftTypes, ftType, ftAvail, ftApply,
  ftLibOf, ftSearchOf, ftInstrOf, ftFyOf, ftSearchHit, ftOpen, FtIcon, FtCheck, FtMeta, FtPill, FtDot, FtHead, FtFilterRow, FtTypePills, FtToday, FtTypeList, FtTweakChips });
