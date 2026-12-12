/* VIBE — Abonnementsvilkår: oppsigelse (subscription-terms.jsx)
   Krav fra Vipps MobilePay: konkret, synlig informasjon om hvordan
   abonnementet sies opp. Brukes i planvelgeren (paywall) og under
   «Abonnement». */
const SU_TERMS = [
  { ic: 'calendar-x', t: ['Ingen bindingstid', 'No lock-in'],
    d: ['Abonnementet fornyes automatisk hver måned eller hvert år, til du selv sier det opp. Du kan si opp når som helst.', 'The subscription renews automatically each month or year until you cancel. You can cancel at any time.'] },
  { ic: 'smartphone', t: ['Slik sier du opp i appen', 'How to cancel in the app'],
    d: ['Gå til Profil → Abonnement → «Avslutt» og bekreft. Du får en bekreftelse på e-post umiddelbart.', 'Go to Profile → Subscription → “Cancel” and confirm. You receive a confirmation by email right away.'] },
  { ic: 'wallet', t: ['Eller direkte i Vipps', 'Or directly in Vipps'],
    d: ['Åpne Vipps → Profil → Avtaler → VIBE HELSE AS → «Stopp avtale». Oppsigelsen gjelder umiddelbart for videre trekk.', 'Open Vipps → Profile → Agreements → VIBE HELSE AS → “Stop agreement”. The cancellation applies immediately to further charges.'] },
  { ic: 'clock', t: ['Når oppsigelsen gjelder', 'When cancellation takes effect'],
    d: ['Du beholder full tilgang ut den perioden du allerede har betalt for. Ingen nye trekk skjer etter oppsigelse.', 'You keep full access until the end of the period you have already paid for. No new charges are made after cancellation.'] },
  { ic: 'gift', t: ['Prøveperiode', 'Free trial'],
    d: ['Sier du opp innen de 7 gratis dagene, belastes du ikke. Første trekk skjer først når prøveperioden er over.', 'If you cancel within the 7 free days you are not charged. The first charge happens only after the trial ends.'] },
  { ic: 'mail', t: ['Trenger du hjelp?', 'Need help?'],
    d: ['Skriv til hei@vibe.no, så avslutter vi for deg innen én virkedag.', 'Write to hei@vibe.no and we cancel for you within one business day.'] },
];

/* kompakt kort — brukes på abonnementssiden */
function SuTermsCard({ onOpen }) {
  const puck = { width: 34, height: 34, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
    background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, var(--brand-violet) 10%, #fff) 56%, color-mix(in srgb, var(--brand-violet) 26%, #fff) 100%)', boxShadow: '0 6px 14px -4px color-mix(in srgb, var(--brand-violet) 55%, transparent), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, var(--brand-violet) 22%, transparent)' };
  return (
    <div style={{ background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 18, padding: '6px 6px 6px', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)', border: '1px solid var(--hairline)' }}>
      {SU_TERMS.slice(0, 4).map((x, i) => (
        <div key={x.t[0]} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 12px', borderTop: i ? '1px solid var(--hairline-2)' : 'none' }}>
          <span style={puck}><Icon name={x.ic} size={16} color="var(--brand-violet)" /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr(x.t[0], x.t[1])}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', marginTop: 2, lineHeight: '20px' }}>{tr(x.d[0], x.d[1])}</div>
          </div>
        </div>
      ))}
      <button onClick={onOpen} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'none', padding: '12px 12px 10px', borderTop: '1px solid var(--hairline-2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--brand-violet)' }}>
        {tr('Les fullstendige vilkår', 'Read the full terms')} <Icon name="chevron-right" size={14} color="var(--brand-violet)" /></button>
    </div>
  );
}

/* slide-up ark med alle punktene — åpnes fra planvelgeren og kortet */
function SuTermsSheet({ onClose }) {
  if (window.FI_POP && window.FiTermsSheet) return <FiTermsSheet onClose={onClose} />;
  const [leaving, setLeaving] = React.useState(false);
  const close = () => { setLeaving(true); setTimeout(onClose, 320); };
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 90, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={close} style={{ position: 'absolute', inset: 0, background: 'rgba(12,16,32,.46)', backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)',
        opacity: leaving ? 0 : 1, transition: 'opacity .32s var(--ease-calm)', animation: 'obScrimIn .32s var(--ease-calm)' }} />
      <div style={{ position: 'relative', maxHeight: '86%', display: 'flex', flexDirection: 'column', borderTopLeftRadius: 28, borderTopRightRadius: 28, background: 'var(--cream-hi)',
        boxShadow: '0 -18px 50px rgba(16,28,60,.3)', transform: leaving ? 'translateY(105%)' : 'none', transition: 'transform .32s var(--ease-calm)', animation: 'obSheetUp .42s var(--ease-calm)' }}>
        <div style={{ padding: '14px 22px 0' }}>
          <div style={{ width: 42, height: 5, borderRadius: 3, background: 'rgba(120,120,150,.28)', margin: '0 auto 16px' }} />
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--brand-violet)' }}>{tr('Abonnementsvilkår', 'Subscription terms')}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: 'var(--ink)', lineHeight: '38px', marginTop: 6 }}>{tr('Oppsigelse av avtalen', 'Cancelling the agreement')}</div>
          <p style={{ margin: '8px 0 0', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>
            {tr('VIBE Sirkel er et løpende abonnement fra VIBE HELSE AS (org.nr. 937 442 912). Slik sier du opp:', 'VIBE Sirkel is a recurring subscription from VIBE HELSE AS (org. no. 937 442 912). How to cancel:')}</p>
        </div>
        <div className="vibe-scroll" style={{ overflowY: 'auto', padding: '14px 22px 8px' }}>
          {SU_TERMS.map((x, i) => (
            <div key={x.t[0]} style={{ display: 'flex', alignItems: 'flex-start', gap: 13, padding: '13px 0', borderTop: i ? '1px solid var(--hairline-2)' : 'none' }}>
              <span style={{ width: 30, height: 30, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--grad-brand-soft)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', color: 'var(--brand-violet)' }}>{i + 1}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr(x.t[0], x.t[1])}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', marginTop: 3, lineHeight: '20px' }}>{tr(x.d[0], x.d[1])}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: '10px 22px 28px' }}>
          <button onClick={close} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)', padding: 15,
            background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow)' }}>{tr('Forstått', 'Got it')}</button>
        </div>
      </div>
    </div>
  );
}

/* liten lenkelinje under CTA i planvelgeren */
function SuTermsLine({ onOpen }) {
  return (
    <div style={{ textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', lineHeight: '20px', marginTop: 10 }}>
      {tr('Fornyes automatisk. Si opp når som helst i appen eller i Vipps – ', 'Renews automatically. Cancel anytime in the app or in Vipps – ')}
      <button onClick={onOpen} style={{ border: 'none', background: 'none', padding: 0, cursor: 'pointer', font: 'inherit', fontWeight: 500, color: 'var(--brand-violet)', textDecoration: 'underline', textUnderlineOffset: 2 }}>{tr('slik gjør du det', 'here’s how')}</button>
    </div>
  );
}

Object.assign(window, { SU_TERMS, SuTermsCard, SuTermsSheet, SuTermsLine });
