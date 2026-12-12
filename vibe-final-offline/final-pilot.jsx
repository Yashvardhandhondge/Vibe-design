/* VIBE Final Offline — pilotpris-arket (glider opp over skjermen): «Alt du trenger, på ett sted.» kr 249 krysses ut, kr 5 / mnd i pilotperioden.
   Vilkår må godtas før «Start medlemskapet». Bevegelse: lande (kort), stige (tekst), streken tegnes over ordinær pris. */
const FPI_E = 'cubic-bezier(.42,0,.18,1)', FPI_ARR = 'cubic-bezier(.3,1.25,.5,1)';
const FPI_RM = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fpiRise = (d) => ({ animation: FPI_RM ? 'none' : `fpiUp .7s ${FPI_E} ${d}s both` });

function FiPilotPaywall({ onBack, onSelect, nav }) {
  const [ok, setOk] = React.useState(false);
  const [nudge, setNudge] = React.useState(0);
  const [leaving, setLeaving] = React.useState(false);
  const close = (then) => { if (leaving) return; setLeaving(true); setTimeout(() => { onBack && onBack(); then && then(); }, 320); };
  const start = () => { if (!ok) { setNudge(n => n + 1); return; } close(() => onSelect({ tier: 'standard', billing: 'mnd', founding: false, pilot: true })); };
  return (
    <FiSheetShell leaving={leaving} onScrim={() => close()} maxH="92%">
      <style>{`@keyframes fpiUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes fpiStrike{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes fpiShake{0%,100%{transform:none}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}`}</style>
      <div className="vibe-scroll" style={{ position: 'relative', flex: '1 1 auto', minHeight: 0, overflowY: 'auto', padding: '14px 20px 4px', textAlign: 'center' }}>
        <span style={{ ...fshDome(54), margin: '0 auto', ...fpiRise(.06) }}><img src={(typeof glNight === 'function' && glNight()) ? (window.VIBE_MARK || window.VIBE_MARK_LIGHT) : (window.VIBE_MARK_LIGHT || window.VIBE_MARK)} alt="" style={{ width: 30, height: 30, objectFit: 'contain' }} /></span>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: FSH_V, marginTop: 12, whiteSpace: 'nowrap', ...fpiRise(.1) }}>{tr('VIBE medlemskap · Pilotpris', 'VIBE membership · Pilot price')}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 25, color: 'var(--ink)', lineHeight: 1.15, marginTop: 5, letterSpacing: '-.01em', textWrap: 'balance', ...fpiRise(.14) }}>{tr('Alt du trenger, på ett sted.', 'Everything you need, in one place.')}</div>
        <div style={{ marginTop: 16, padding: '16px 16px 14px', borderRadius: 24, background: 'color-mix(in srgb, var(--surface) 70%, transparent)', border: '1px solid var(--fi-rim)', boxShadow: '0 18px 34px -22px rgba(70,90,160,.55), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)', ...fpiRise(.2) }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 12 }}>
            <span aria-label={tr('Før kr 249 per måned', 'Was kr 249 per month')} style={{ position: 'relative', fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>
              kr 249
              <span aria-hidden style={{ position: 'absolute', left: -3, right: -3, top: '52%', height: 2.5, transform: 'rotate(-8deg)' }}>
                <span style={{ display: 'block', height: '100%', borderRadius: 2, background: '#F6B17A', transformOrigin: 'left center', animation: FPI_RM ? 'none' : `fpiStrike .55s ${FPI_E} .7s both` }} />
              </span>
            </span>
            <span style={{ display: 'flex', alignItems: 'baseline', gap: 6, whiteSpace: 'nowrap', ...fpiRise(.9) }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 46, lineHeight: 1, color: 'var(--ink)' }}>kr 5</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 16, color: 'var(--ink-3)' }}>{tr('/ mnd', '/ mo')}</span>
            </span>
          </div>
          <div style={{ marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, color: '#C9773A', whiteSpace: 'nowrap', ...fpiRise(1) }}>{tr('Kun for VIBE pilot brukere', 'Only for VIBE pilot users')}</div>
        </div>
        <p style={{ ...facBody, margin: '14px 0 0', ...fpiRise(.26) }}>{tr('Full tilgang til pust, meditasjon, bevegelse, hvile, lyd og alle serier.', 'Full access to breathwork, meditation, movement, rest, sound and all series.')}</p>
        <p style={{ margin: '6px 0 0', fontFamily: 'var(--font-ui)', fontSize: 12.5, lineHeight: 1.5, color: 'var(--ink-3)', textWrap: 'pretty', ...fpiRise(.3) }}>{tr('kr 5 trekkes i dag via Vipps. Fornyes månedlig. Avslutt når du vil.', 'kr 5 charged today via Vipps. Renews monthly. Cancel anytime.')}</p>
        <div key={nudge} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 14, animation: nudge && !FPI_RM ? 'fpiShake .35s ease 2' : 'none', ...(nudge ? {} : fpiRise(.34)) }}>
          <button onClick={() => setOk(v => !v)} role="checkbox" aria-checked={ok} aria-label={tr('Godta vilkårene', 'Accept the terms')} className="vibe-press" style={{ width: 26, height: 26, flex: '0 0 auto', borderRadius: 8, cursor: 'pointer', display: 'grid', placeItems: 'center', border: ok ? 'none' : `1.5px solid ${nudge ? '#F6B17A' : 'var(--ink-3)'}`, background: ok ? 'var(--grad-brand)' : 'transparent', transition: `background .35s ${FPI_E}` }}>{ok && <Icon name="check" size={15} color="var(--on-brand)" />}</button>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>{tr('Jeg godtar ', 'I accept the ')}<span onClick={() => close(() => nav && nav('legal', { start: 'terms' }))} style={{ textDecoration: 'underline', textUnderlineOffset: 4, cursor: 'pointer' }}>{tr('vilkårene', 'Terms & Conditions')}</span></span>
        </div>
      </div>
      <div style={{ position: 'relative', flex: '0 0 auto', padding: '12px 20px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button onClick={start} className="vibe-press" style={{ ...facPill, opacity: ok ? 1 : .55, transition: `opacity .5s ${FPI_E}` }}>{tr('Start medlemskapet', 'Start membership')}</button>
        <button onClick={() => close()} className="vibe-press" style={facGhost}>{tr('Fortsett uten bruker', 'Continue without an account')}</button>
      </div>
    </FiSheetShell>
  );
}

/* pris på medlemskortene: kr 249 strøket, kr 5 / mnd (når pilotprisen er aktiv) */
function fpiOn() { const t = window.__fac && window.__fac.tw; return !t || t.betalingsmur !== 'planvelger'; }
function FiPilotPrice() {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 8, whiteSpace: 'nowrap' }}>
      <span aria-label={tr('Før kr 249 per måned', 'Was kr 249 per month')} style={{ position: 'relative', opacity: .72, fontWeight: 500 }}>{tr('kr 249 / mnd', 'kr 249 / mo')}
        <span aria-hidden style={{ position: 'absolute', left: -2, right: -2, top: '54%', height: 2, borderRadius: 2, background: '#F6B17A', transform: 'rotate(-8deg)' }} />
      </span>
      <span>{tr('kr 5 / mnd', 'kr 5 / mo')}</span>
    </span>
  );
}
Object.assign(window, { FiPilotPaywall, FiPilotPrice, fpiOn });
