/* VIBE Final — tilgangsmodellen. Porten er betalingsøyeblikket: alt kan utforskes som gjest,
   kontoen opprettes først når noe krever den, og innholdet åpner rett etterpå.
   Nivåer: free · member · course. Tilstander: guest · registered · trial · member · expired.
   Låst innhold = slør + én tekstlinje (handling + utfall). Aldri hengelås, aldri nedtelling. */
const FA_EASE = 'cubic-bezier(.42,0,.18,1)';
const FA_V = '#8E6FD0';
const FA_AURORA = 'linear-gradient(120deg, #96E8D2, #B6D4F4, #C0B0F5, #E6B7E0, #F6B17A)';
const FA_STATES = ['Gjest', 'Registrert uten medlemskap', 'Prøveperiode (dag 3 av 7)', 'Medlem', 'Medlem + kjøpt kurs', 'Prøveperiode utløpt'];
const FA_CAMPAIGNS = ['Ingen', 'Midlertidig gratis (alle)', 'Midlertidig gratis (registrerte)', 'Medlemskapsbundel (3 kurs)'];
const FA_CAMP_ID = { 'Ingen': 'none', 'Midlertidig gratis (alle)': 'free-all', 'Midlertidig gratis (registrerte)': 'free-reg', 'Medlemskapsbundel (3 kurs)': 'bundle' };
const FA_MEMBER = { level: 'member', direct: true };        // «Bli medlem» som eksplisitt handling
const FA_REGISTER = { level: 'member', registerOnly: true }; // «Opprett konto» fra profilen
const FA_MONTHS = [['januar', 'January'], ['februar', 'February'], ['mars', 'March'], ['april', 'April'], ['mai', 'May'], ['juni', 'June'], ['juli', 'July'], ['august', 'August'], ['september', 'September'], ['oktober', 'October'], ['november', 'November'], ['desember', 'December']];
const faPlus = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
const faDate = (d) => d ? tr(`${d.getDate()}. ${FA_MONTHS[d.getMonth()][0]}`, `${FA_MONTHS[d.getMonth()][1]} ${d.getDate()}`) : '';
const faNOK = (n) => n.toLocaleString('no-NO') + ' kr';

function faPreset(label) {
  switch (label) {
    case 'Registrert uten medlemskap': return { user: 'registered', trialUsed: false, owned: [] };
    case 'Prøveperiode (dag 3 av 7)': return { user: 'trial', trialUsed: true, trialEnd: faPlus(4), owned: [] };
    case 'Medlem': return { user: 'member', trialUsed: true, owned: [] };
    case 'Medlem + kjøpt kurs': return { user: 'member', trialUsed: true, owned: ['pust-anker'], progress: { 'pust-anker': { week: 2, done: ['1-1', '1-2', '1-3', '1-4', '2-1'] } } };
    case 'Prøveperiode utløpt': return { user: 'expired', trialUsed: true, owned: [] };
    default: return { user: 'guest', trialUsed: false, owned: [] };
  }
}
const faLabelOf = (s) => s.user === 'guest' ? 'Gjest' : s.user === 'registered' ? 'Registrert uten medlemskap' : s.user === 'trial' ? 'Prøveperiode (dag 3 av 7)' : s.user === 'expired' ? 'Prøveperiode utløpt' : ((s.owned || []).length ? 'Medlem + kjøpt kurs' : 'Medlem');

/* et innholdsobjekt → nivå. Korte økter (≤ 5 min) og introduksjoner er gratis; resten krever medlemskap. */
function faItem(s) {
  if (!s) return { level: 'free' };
  if (s.level) return s;
  const min = s.min || parseInt(s.dur) || 10;
  const level = (s.intro || min <= 5) ? 'free' : 'member';
  return { ...s, level, camp: level === 'member' && min <= 10 };
}
/* hva brukeren ser og hvilke porter som må åpnes. label = handling + utfall. */
function faAccess(item0, st, camp) {
  const it = faItem(item0);
  const hasMember = st.user === 'member' || st.user === 'trial';
  const guest = st.user === 'guest';
  let open = false, steps = [], label = null, badge = null, owned = false;
  if (it.registerOnly) { open = !guest; steps = open ? [] : ['register']; }
  else if (it.level === 'free') { open = true; badge = it.freeTag ? ['Gratis', 'Free'] : null; }
  else if (it.level === 'course') {
    owned = (st.owned || []).includes(it.id);
    if (owned) { open = true; label = ['Fortsett', 'Continue']; }
    else { label = ['Kjøp kurs', 'Buy course']; steps = guest ? ['register', 'buy', 'confirm'] : ['buy', 'confirm']; }
  } else {
    if (hasMember) open = true;
    else if (camp === 'free-all' && it.camp) { open = true; badge = ['Gratis til søndag', 'Free until Sunday']; }
    else if (camp === 'free-reg' && it.camp) { if (guest) { label = ['Gratis for registrerte', 'Free for registered']; steps = ['register']; } else { open = true; badge = ['Gratis for registrerte', 'Free for registered']; } }
    else if (it.direct) { label = ['Bli medlem', 'Become a member']; steps = guest ? ['register', 'member'] : ['member']; }
    else if (guest) { label = ['Prøv gratis', 'Try free']; steps = ['register', 'trial']; }
    else if (st.user === 'registered') { label = ['Prøv gratis', 'Try free']; steps = ['trial']; }
    else { label = ['Bli medlem', 'Become a member']; steps = ['expired']; }
  }
  return { ...it, open, steps, owned, label: label && tr(label[0], label[1]), badge: badge && tr(badge[0], badge[1]) };
}

/* App-staten for tilgang: tweaken setter utgangspunktet, portene flytter den videre. */
function useFaAccess(tw, setTweak) {
  const [st, setSt] = React.useState(() => faPreset(tw.userState));
  const labelRef = React.useRef(tw.userState);
  React.useEffect(() => { if (tw.userState !== labelRef.current) { labelRef.current = tw.userState; setSt(faPreset(tw.userState)); } }, [tw.userState]);
  React.useEffect(() => { const l = faLabelOf(st); if (l !== labelRef.current) { labelRef.current = l; setTweak('userState', l); } }, [st]);
  const camp = FA_CAMP_ID[tw.campaign] || 'none';
  const [gate, setGate] = React.useState(null);
  const [welcome, setWelcome] = React.useState(false);
  const stRef = React.useRef(st); stRef.current = st;
  const gateRef = React.useRef(gate); gateRef.current = gate;
  const request = (item, onOpen) => {
    const a = faAccess(item, stRef.current, camp);
    if (a.open) { onOpen && onOpen(); return; }
    setGate({ steps: a.steps, idx: 0, item: a, onOpen, intent: a.level === 'course' ? 'buy' : (camp === 'free-reg' && a.camp && !a.direct) ? 'camp' : a.direct ? 'member' : 'trial' });
  };
  const advance = (res) => {
    const g = gateRef.current; if (!g) return;
    const step = g.steps[g.idx];
    if (step === 'register') { setSt(s => ({ ...s, user: s.trialUsed ? 'expired' : 'registered' })); setWelcome(true); }
    else if (step === 'trial') setSt(s => ({ ...s, user: 'trial', trialUsed: true, trialEnd: faPlus(7) }));
    else if (step === 'member' || step === 'expired') setSt(s => ({ ...s, user: 'member', trialUsed: true, founding: !!(res && res.founding),
      owned: camp === 'bundle' ? Array.from(new Set([...(s.owned || []), ...(window.FA_BUNDLE || [])])) : (s.owned || []), bundled: camp === 'bundle' || !!s.bundled }));
    else if (step === 'buy') setSt(s => ({ ...s, owned: Array.from(new Set([...(s.owned || []), g.item.id])) }));
    if (g.idx + 1 < g.steps.length) setGate({ ...g, idx: g.idx + 1 });
    else { setGate(null); if (g.onOpen) setTimeout(g.onOpen, 480); }
  };
  const hasMember = st.user === 'member' || st.user === 'trial';
  return { st, camp, hasMember, isGuest: st.user === 'guest', info: (it) => faAccess(it, st, camp), request, gate, advance, cancel: () => setGate(null),
    welcome, clearWelcome: () => setWelcome(false), setUser: (patch) => setSt(s => ({ ...s, ...patch })) };
}

/* ---------- SLØRET — svakt frostet over bildet, én liten tekstlinje. Oppløses når tilgangen gis. ---------- */
function FaVeil({ info, radius = 19, pos = 'br', size = 12, label = true }) {
  const [show, setShow] = React.useState(!info.open);
  React.useEffect(() => {
    if (info.open && show) { const t = setTimeout(() => setShow(false), 1000); return () => clearTimeout(t); }
    if (!info.open && !show) setShow(true);
  }, [info.open]);
  if (!show) return null;
  const at = pos === 'bc' ? { left: 0, right: 0, bottom: 7, textAlign: 'center' } : pos === 'tl' ? { left: 12, top: 12 } : { right: 14, bottom: 15 };
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: radius, pointerEvents: 'none', opacity: info.open ? 0 : 1, transition: `opacity .9s ${FA_EASE}`,
      background: 'linear-gradient(to top, rgba(255,255,255,.18), rgba(255,255,255,.26) 60%, rgba(255,255,255,.3))', backdropFilter: 'blur(5px) saturate(1.1)', WebkitBackdropFilter: 'blur(5px) saturate(1.1)' }}>
      {label && <span style={{ position: 'absolute', ...at, fontFamily: 'var(--font-ui)', fontSize: size, fontWeight: 600, color: '#fff', textShadow: '0 1px 2px rgba(8,12,24,.5), 0 2px 12px rgba(8,12,24,.45)', letterSpacing: '.01em', whiteSpace: 'nowrap' }}>{info.label}</span>}
    </div>
  );
}
/* slørets tekstlinje når den står i kortets egen bunnrad (der lydknappen ellers står) */
const faVeilLabel = { flex: '0 0 auto', alignSelf: 'flex-end', paddingBottom: 3, fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, color: '#fff', textShadow: '0 1px 2px rgba(8,12,24,.5), 0 2px 12px rgba(8,12,24,.45)', whiteSpace: 'nowrap' };
/* aurora-merkelapp: «Gratis til søndag» · «Gratis for registrerte» · «Gratis». Dato, aldri klokke. */
function FaBadge({ children, style }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px 4px 6px', borderRadius: 'var(--r-pill)', background: 'rgba(255,255,255,.92)', border: '1px solid rgba(255,255,255,.9)',
      boxShadow: '0 6px 14px -6px rgba(16,28,60,.4), inset 0 1px 0 #fff', fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, color: '#2B2A6A', whiteSpace: 'nowrap', flex: '0 0 auto', ...style }}>
      <span aria-hidden style={{ width: 11, height: 11, borderRadius: '50%', background: FA_AURORA, boxShadow: '0 0 8px rgba(192,176,245,.9), inset 0 1px 0 rgba(255,255,255,.7)' }} />{children}</span>
  );
}

/* ---------- ORBEN I PORTEN — samme tilstedeværelse som på hjemmen, én linje ---------- */
function FaOrb({ size = 58, c = FA_V }) {
  return (
    <span style={{ position: 'relative', width: size, height: size, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
      <span aria-hidden style={{ position: 'absolute', inset: -8, borderRadius: '50%', border: `1.5px solid color-mix(in srgb, ${c} 30%, transparent)`, animation: `fshRing 8s ${FA_EASE} infinite` }} />
      <span aria-hidden style={{ position: 'absolute', inset: -22, borderRadius: '50%', background: `radial-gradient(circle, ${c}44, transparent 68%)`, pointerEvents: 'none' }} />
      <span style={{ position: 'relative', width: size, height: size, borderRadius: '50%', display: 'grid', placeItems: 'center', overflow: 'hidden',
        background: `radial-gradient(120% 120% at 30% 22%, rgba(255,255,255,.9) 0%, rgba(255,255,255,.3) 42%, transparent 62%), radial-gradient(90% 90% at 70% 85%, ${c}77, transparent 70%), rgba(255,255,255,.42)`,
        backdropFilter: 'blur(14px) saturate(1.5)', WebkitBackdropFilter: 'blur(14px) saturate(1.5)',
        boxShadow: `0 16px 30px -12px ${c}bb, 0 4px 10px rgba(16,44,88,.14), inset 0 1.5px 0 rgba(255,255,255,.9), inset 0 -6px 12px ${c}44, inset 0 0 0 1px rgba(255,255,255,.5)` }}>
        <span aria-hidden style={{ position: 'absolute', left: size * .2, top: size * .11, width: size * .4, height: size * .18, borderRadius: '50%', background: 'rgba(255,255,255,.75)', filter: 'blur(3px)', transform: 'rotate(-18deg)' }} />
        <span style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>{window.NhOrbMark ? <NhOrbMark size={Math.round(size * .52)} idle /> : <img src={window.VIBE_MARK} alt="" style={{ width: size * .5 }} />}</span>
      </span>
    </span>
  );
}
function FaOrbLine({ line, sub }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: 6 }}>
      <span style={fshRise(.04)}><FaOrb /></span>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1.2, color: 'var(--ink)', letterSpacing: '-.01em', marginTop: 16, maxWidth: 300, textWrap: 'balance', ...fshRise(.12) }}>{line}</div>
      {sub && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, lineHeight: 1.5, color: 'var(--ink-3)', marginTop: 7, maxWidth: 290, textWrap: 'pretty', ...fshRise(.18) }}>{sub}</div>}
    </div>
  );
}

/* ---------- PLANVELGEREN — samme kort som i onboardingen: 249 kr/mnd, Founding-alternativ ---------- */
function FaMemberCard({ onStart, children, delay = .2 }) {
  const [plan, setPlan] = React.useState('month');
  const night = typeof glNight === 'function' && glNight();
  const ink = 'var(--ink)', sub = 'var(--ink-3)';
  return (
    <div style={{ padding: 1.5, borderRadius: 28, background: FA_AURORA, boxShadow: `0 30px 60px -30px ${FA_V}b0`, ...fshRise(delay) }}>
      <div style={{ borderRadius: 27, padding: '20px 18px 18px', background: night ? 'rgba(18,16,36,.86)' : 'rgba(255,255,255,.84)', backdropFilter: 'blur(22px) saturate(1.3)', WebkitBackdropFilter: 'blur(22px) saturate(1.3)', position: 'relative', overflow: 'hidden' }}>
        <span aria-hidden style={{ position: 'absolute', inset: -40, background: 'radial-gradient(50% 40% at 20% 20%, rgba(150,232,210,.22), transparent 70%), radial-gradient(50% 40% at 80% 90%, rgba(230,183,224,.22), transparent 70%)', filter: 'blur(20px)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '.2em', textTransform: 'uppercase', color: FA_V }}>{tr('VIBE medlemskap', 'VIBE membership')}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 8 }}>
            <span key={plan} style={{ fontFamily: 'var(--font-display)', fontSize: 36, lineHeight: 1, color: ink, animation: 'fshFade .5s ease both' }}>{plan === 'month' ? '249 kr' : '1 749 kr'}</span>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: sub }}>{plan === 'month' ? tr('/ måned', '/ month') : tr('/ år', '/ year')}</span>
          </div>
          <p style={{ margin: '8px 0 0', fontFamily: 'var(--font-ui)', fontSize: 13.5, lineHeight: 1.5, color: 'var(--ink-2)' }}>{tr('Full tilgang til pust, meditasjoner, bevegelse, hvile, lyd og alle serier.', 'Full access to breath, meditations, movement, rest, sound and all series.')}</p>
          <button onClick={() => setPlan(p => p === 'month' ? 'year' : 'month')} style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 10, border: 'none', background: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}>
            <span style={{ width: 34, height: 20, borderRadius: 10, position: 'relative', flex: '0 0 auto', background: plan === 'year' ? 'var(--grad-brand)' : (night ? 'rgba(255,255,255,.2)' : 'rgba(26,37,64,.18)'), transition: 'background .4s' }}>
              <span style={{ position: 'absolute', top: 2, left: plan === 'year' ? 16 : 2, width: 16, height: 16, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,.25)', transition: 'left .45s cubic-bezier(.34,1.18,.42,1)' }} /></span>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, lineHeight: 1.4, color: sub }}>{tr('eller 1 749 kr / år som Founding Member — de første 1 000', 'or 1 749 kr / year as a Founding Member — the first 1 000')}</span>
          </button>
          {children}
          <button onClick={() => onStart && onStart({ tier: 'standard', billing: plan === 'year' ? 'aar' : 'mnd', founding: plan === 'year' })} className="vibe-press" style={{ ...fshPill, marginTop: 16 }}>{tr('Start medlemskapet', 'Start membership')}</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- GJEST → KONTO: orben kjenner deg igjen, hjemmen oppdateres mykt ---------- */
function FaWelcomeBack({ name = 'Malin', onDone }) {
  const [gone, setGone] = React.useState(false);
  React.useEffect(() => { const a = setTimeout(() => setGone(true), 3600); const b = setTimeout(() => onDone && onDone(), 4500); return () => { clearTimeout(a); clearTimeout(b); }; }, []);
  const night = typeof glNight === 'function' && glNight();
  return (
    <div aria-live="polite" style={{ position: 'absolute', left: 16, right: 16, top: 54, zIndex: 60, display: 'flex', justifyContent: 'center', pointerEvents: 'none', animation: gone ? `loDissolve .9s ${FA_EASE} both` : 'none' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 18px 10px 10px', borderRadius: 'var(--r-pill)', maxWidth: '100%',
        background: night ? 'rgba(22,30,60,.72)' : 'rgba(255,255,255,.78)', backdropFilter: 'blur(22px) saturate(1.5)', WebkitBackdropFilter: 'blur(22px) saturate(1.5)', border: '1px solid rgba(255,255,255,.8)',
        boxShadow: `0 24px 48px -20px ${FA_V}aa, 0 8px 18px -10px rgba(16,28,60,.3), inset 0 1.5px 0 rgba(255,255,255,.9)`, animation: `loLand 1.1s cubic-bezier(.34,1.18,.42,1) both` }}>
        <FaOrb size={38} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, lineHeight: 1.15, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr(`Velkommen inn, ${name}.`, `Welcome in, ${name}.`)}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-2)', marginTop: 3, whiteSpace: 'nowrap', animation: `loFade 1s ${FA_EASE} 1.1s both` }}>{tr('Favorittene og fremgangen din er tatt vare på.', 'Your favourites and progress are kept safe.')}</div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FA_EASE, FA_V, FA_AURORA, FA_STATES, FA_CAMPAIGNS, FA_CAMP_ID, FA_MEMBER, FA_REGISTER, faPlus, faDate, faNOK, faPreset, faLabelOf, faItem, faAccess, useFaAccess, FaVeil, faVeilLabel, FaBadge, FaOrb, FaOrbLine, FaMemberCard, FaWelcomeBack });
