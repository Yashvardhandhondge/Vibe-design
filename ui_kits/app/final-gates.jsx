/* VIBE Final — portene: registrering · prøveperiode · medlemskap (og prøve utløpt) · kjøp (systemets ark) · bekreftelse.
   Frostet glass-ark som stiger. Orben snakker én linje. «Ikke nå» er alltid like synlig som primærvalget.
   Portene kjeder seg sømløst (FiGateFlow) og innholdet åpner rett etter siste port. */
const fgBtn = (kind) => {
  const base = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, width: '100%', height: 54, cursor: 'pointer', borderRadius: 'var(--r-pill)', border: 'none',
    fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15, whiteSpace: 'nowrap', backdropFilter: 'blur(16px) saturate(1.3)', WebkitBackdropFilter: 'blur(16px) saturate(1.3)' };
  if (kind === 'vipps') return { ...base, color: '#fff', background: 'linear-gradient(135deg, #FF7A3D, #FF5B24)', boxShadow: '0 18px 36px -16px rgba(255,91,36,.7), inset 0 1.5px 0 rgba(255,255,255,.4), inset 0 -2px 6px rgba(160,40,0,.2)' };
  if (kind === 'quiet') return { ...base, height: 44, color: 'var(--ink-3)', background: 'none', backdropFilter: 'none', WebkitBackdropFilter: 'none', fontSize: 13.5 };
  return { ...base, color: 'var(--ink)', background: 'color-mix(in srgb, var(--surface) 82%, transparent)', border: '1px solid rgba(255,255,255,.85)',
    boxShadow: '0 16px 28px -18px rgba(70,90,160,.6), inset 0 1.5px 0 #fff, inset 0 -2px 4px rgba(120,110,170,.1)' };
};

/* ---------- registreringsporten ---------- */
function FiRegisterSheet({ intent, onDone, onCancel }) {
  const [leaving, close] = useFshClose(null);
  const line = intent === 'buy' ? tr('Opprett en konto, så kan du kjøpe kurset.', 'Create an account, and you can buy the course.')
    : intent === 'camp' ? tr('Opprett en konto, så er dette gratis for deg.', 'Create an account, and this is free for you.')
    : intent === 'member' ? tr('Opprett en konto, så kan du bli medlem.', 'Create an account, and you can become a member.')
    : intent === 'profile' ? tr('Opprett en konto, så tar vi vare på det du gjør.', 'Create an account, and we keep what you do.')
    : tr('Opprett en konto, så starter prøveperioden din.', 'Create an account, and your trial begins.');
  return (
    <FiSheetShell leaving={leaving} onScrim={() => close(onCancel)}>
      <div style={{ position: 'relative', padding: '12px 20px 18px' }}>
        <FaOrbLine line={line} />
        <div style={{ display: 'grid', gap: 10, marginTop: 20 }}>
          <button onClick={() => close(onDone)} className="vibe-press" style={{ ...fgBtn('vipps'), ...fshRise(.18) }}><LoLogo kind="vipps" />{tr('Fortsett med Vipps', 'Continue with Vipps')}</button>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <button onClick={() => close(onDone)} className="vibe-press" style={{ ...fgBtn('glass'), ...fshRise(.24) }}><span style={{ display: 'grid', placeItems: 'center', width: 22, height: 22, borderRadius: '50%', background: '#111' }}><LoLogo kind="apple" /></span>Apple</button>
            <button onClick={() => close(onDone)} className="vibe-press" style={{ ...fgBtn('glass'), ...fshRise(.28) }}><LoLogo kind="google" />Google</button>
          </div>
          <button onClick={() => close(onDone)} className="vibe-press" style={{ ...fgBtn('quiet'), ...fshRise(.32) }}>{tr('E-post eller telefon', 'Email or phone')}</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 2, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', whiteSpace: 'nowrap', ...fshRise(.36) }}>
          <Icon name="shield-check" size={13} color="var(--ink-3)" />{tr('Vi tar vare på det du har gjort.', 'We keep what you have done.')}</div>
        <button onClick={() => close(onCancel)} className="vibe-press" style={{ ...fgBtn('glass'), marginTop: 14, ...fshRise(.4) }}>{tr('Ikke nå', 'Not now')}</button>
      </div>
    </FiSheetShell>
  );
}

/* ---------- prøveperioden: ett kort, ingen kortopplysninger ---------- */
function FiTrialSheet({ onDone, onCancel }) {
  const [leaving, close] = useFshClose(null);
  const end = faDate(faPlus(7));
  return (
    <FiSheetShell leaving={leaving} onScrim={() => close(onCancel)}>
      <div style={{ position: 'relative', padding: '12px 20px 18px' }}>
        <FaOrbLine line={tr('7 dager gratis. Ingen betaling nå.', '7 days free. No payment now.')} sub={tr(`Prøveperioden varer til ${end}. Du bestemmer selv om du vil fortsette.`, `Your trial lasts until ${end}. You decide whether to continue.`)} />
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 18, ...fshRise(.22) }}>
          {[['wind', tr('Pust', 'Breath')], ['eye', tr('Serier', 'Series')], ['radio', tr('Live', 'Live')], ['audio-lines', tr('Lyd', 'Sound')]].map(([ic, l]) => (
            <span key={l} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 11px 6px 7px', borderRadius: 'var(--r-pill)', background: 'color-mix(in srgb, var(--surface) 70%, transparent)', border: '1px solid rgba(255,255,255,.8)', boxShadow: 'inset 0 1px 0 #fff, 0 8px 16px -12px rgba(70,90,160,.6)', fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap' }}>
              <span style={fshDome(20)}><Icon name={ic} size={11} color={FA_V} /></span>{l}</span>))}
        </div>
        <div style={{ marginTop: 20, display: 'grid', gap: 10 }}>
          <button onClick={() => close(onDone)} className="vibe-press" style={{ ...fshPill, ...fshRise(.28) }}>{tr('Start prøveperioden', 'Start the trial')}</button>
          <button onClick={() => close(onCancel)} className="vibe-press" style={{ ...fgBtn('glass'), ...fshRise(.32) }}>{tr('Ikke nå', 'Not now')}</button>
        </div>
      </div>
    </FiSheetShell>
  );
}

/* ---------- medlemskapsporten (og «prøveperioden din er over») ---------- */
function FiMemberSheet({ expired, camp, onDone, onCancel }) {
  const [leaving, close] = useFshClose(null);
  const bundle = camp === 'bundle';
  return (
    <FiSheetShell leaving={leaving} onScrim={() => close(onCancel)} maxH="92%">
      <div className="vibe-scroll" style={{ position: 'relative', padding: '12px 16px 18px', overflowY: 'auto', minHeight: 0 }}>
        <FaOrbLine line={expired ? tr('Prøveperioden din er over. Vil du fortsette?', 'Your trial is over. Would you like to continue?') : tr('Alt du trenger, på ett sted.', 'Everything you need, in one place.')} />
        <div style={{ marginTop: 18 }}>
          <FaMemberCard onStart={(info) => close(() => onDone(info))}>
            {bundle && window.FaBundleInline && <FaBundleInline />}
          </FaMemberCard>
        </div>
        <button onClick={() => close(onCancel)} className="vibe-press" style={{ ...fgBtn('glass'), marginTop: 12, ...fshRise(.34) }}>{expired ? tr('Ikke nå', 'Not now') : tr('Fortsett gratis', 'Continue for free')}</button>
      </div>
    </FiSheetShell>
  );
}

/* ---------- kjøpsarket er systemets (App Store / Google Play-stil) — bevisst udesignet ---------- */
function FaSystemSheet({ course, onDone, onCancel }) {
  const [leaving, setLeaving] = React.useState(false);
  const go = (fn) => { if (leaving) return; setLeaving(true); setTimeout(fn, 260); };
  const sys = { fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, sans-serif' };
  return (
    <FiPortal>
      <div style={{ position: 'absolute', inset: 0, zIndex: 96, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        <div onClick={() => go(onCancel)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.42)', opacity: leaving ? 0 : 1, transition: 'opacity .26s ease', animation: 'fshFade .3s ease' }} />
        <div style={{ position: 'relative', margin: '0 8px 8px', borderRadius: 26, background: '#F2F2F7', color: '#111', overflow: 'hidden', ...sys,
          transform: leaving ? 'translateY(110%)' : 'none', transition: 'transform .28s ease', animation: 'fshUp .42s cubic-bezier(.2,.9,.3,1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px 0' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 15, fontWeight: 600 }}><Icon name="shopping-bag" size={17} color="#1C8CF0" />{tr('App Store', 'App Store')}</span>
            <button onClick={() => go(onCancel)} aria-label={tr('Avbryt', 'Cancel')} style={{ width: 28, height: 28, borderRadius: '50%', border: 'none', background: '#DCDCE1', cursor: 'pointer', display: 'grid', placeItems: 'center' }}><Icon name="x" size={14} color="#555" /></button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 16px 0' }}>
            <span style={{ width: 54, height: 54, borderRadius: 13, overflow: 'hidden', flex: '0 0 auto', boxShadow: '0 2px 6px rgba(0,0,0,.14)' }}><img src={window.VIBE_ASSETS ? window.VIBE_ASSETS + 'vibe-app-icon.png' : 'assets/vibe-app-icon.png'} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 16, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(course.t[0], course.t[1])}</div>
              <div style={{ fontSize: 13, color: '#6E6E73', marginTop: 2, whiteSpace: 'nowrap' }}>VIBE · {tr('Engangskjøp', 'One-time purchase')}</div>
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, whiteSpace: 'nowrap' }}>{faNOK(course.price)}</div>
          </div>
          <div style={{ margin: '14px 16px 0', borderTop: '1px solid #DADADF', paddingTop: 10, display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#6E6E73' }}>
            <span>{tr('Konto', 'Account')}</span><span>malin.berg@vibe.no</span></div>
          <div style={{ padding: '16px 16px 18px', display: 'grid', gap: 8 }}>
            <button onClick={() => go(onDone)} style={{ height: 50, borderRadius: 14, border: 'none', cursor: 'pointer', background: '#0A84FF', color: '#fff', fontSize: 16, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, ...sys }}>
              <Icon name="scan-face" size={18} color="#fff" />{tr('Bekreft med Face ID', 'Confirm with Face ID')}</button>
            <button onClick={() => go(onCancel)} style={{ height: 40, border: 'none', background: 'none', cursor: 'pointer', color: '#0A84FF', fontSize: 15, ...sys }}>{tr('Avbryt', 'Cancel')}</button>
          </div>
        </div>
      </div>
    </FiPortal>
  );
}

/* ---------- bekreftelsen: orben kjenner deg igjen ---------- */
function FiPurchaseConfirm({ course, onDone }) {
  const [leaving, close] = useFshClose(null);
  const i = FU_INSTR(course.who);
  return (
    <FiSheetShell leaving={leaving} onScrim={() => close(onDone)}>
      <div style={{ position: 'relative', padding: '12px 20px 18px' }}>
        <FaOrbLine line={tr('Kurset er ditt. Første modul er åpen.', 'The course is yours. The first module is open.')} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 18, padding: 8, borderRadius: 22, background: 'color-mix(in srgb, var(--surface) 70%, transparent)', border: '1px solid rgba(255,255,255,.8)', boxShadow: '0 14px 28px -20px rgba(90,80,170,.6), inset 0 1px 0 #fff', ...fshRise(.2) }}>
          <FiThumb scene={course.scene} size={56} radius={16} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: FA_V, whiteSpace: 'nowrap' }}>{tr('Program', 'Programme')} · {course.weeks} {tr('uker', 'weeks')}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--ink)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(course.t[0], course.t[1])}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2, whiteSpace: 'nowrap' }}>{tr('Med', 'With')} {i.name} · {tr(course.access[0], course.access[1])}</div>
          </div>
          <span style={fshDome(32, '#2E9C7E')}><Icon name="check" size={15} color="#2E9C7E" /></span>
        </div>
        <button onClick={() => close(onDone)} className="vibe-press" style={{ ...fshPill, marginTop: 16, ...fshRise(.26) }}>{tr('Gå til kurset', 'Go to the course')}<Icon name="arrow-right" size={16} color="var(--on-brand)" /></button>
      </div>
    </FiSheetShell>
  );
}

/* ---------- kjeden: én port av gangen, så åpner innholdet ---------- */
function FiGateFlow({ acc }) {
  const g = acc.gate; if (!g) return null;
  const step = g.steps[g.idx]; const key = step + g.idx;
  switch (step) {
    case 'register': return <FiRegisterSheet key={key} intent={g.steps.includes('member') ? 'member' : g.item.registerOnly ? 'profile' : g.intent} onDone={() => acc.advance()} onCancel={acc.cancel} />;
    case 'trial': return <FiTrialSheet key={key} onDone={() => acc.advance()} onCancel={acc.cancel} />;
    case 'member': case 'expired': return <FiMemberSheet key={key} expired={step === 'expired'} camp={acc.camp} onDone={(info) => acc.advance(info)} onCancel={acc.cancel} />;
    case 'buy': return <FaSystemSheet key={key} course={g.item} onDone={() => acc.advance()} onCancel={acc.cancel} />;
    case 'confirm': return <FiPurchaseConfirm key={key} course={g.item} onDone={() => acc.advance()} />;
    default: return null;
  }
}

Object.assign(window, { fgBtn, FiRegisterSheet, FiTrialSheet, FiMemberSheet, FaSystemSheet, FiPurchaseConfirm, FiGateFlow });
