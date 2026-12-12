/* ============================================================
   VIBE — Subscription management (subscription.jsx)
   Manage plan, price & renewal, payment method, upgrade/downgrade,
   pause/cancel, invoice history, and a clear access overview.
   variant 'mvp' → VIBE Premium · variant 'future' → ties to the
   VIBE Sirkel community / membership layer.
   Shared by both shells. Unique Su* names.
   ============================================================ */

const SuSerif = ({ children, size = 28, style }) => (
  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, lineHeight: (size >= 25 ? '38px' : size >= 18 ? '28px' : size >= 14 ? '24px' : '20px'), fontSize: (size >= 25 ? 30 : size >= 18 ? 20 : size >= 14 ? 16 : 13), fontWeight: 500, letterSpacing: 0, ...style }}>{children}</div>
);
const SuEyb = ({ children, style }) => (
  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', ...style }}>{children}</div>
);
const SuSection = ({ children, style }) => (
  <div style={{ margin: '24px 0 12px', ...style }}><SuEyb>{children}</SuEyb></div>
);

/* 3D icon puck — same lavender-glass treatment used across the app */
const SU_PUCK = { background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, var(--brand-violet) 10%, #fff) 56%, color-mix(in srgb, var(--brand-violet) 26%, #fff) 100%)', boxShadow: '0 6px 14px -4px color-mix(in srgb, var(--brand-violet) 55%, transparent), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, var(--brand-violet) 22%, transparent)' };

const SU_INVOICES = [
  ['14. jun 2026', 'kr 99', 'Betalt'], ['14. mai 2026', 'kr 99', 'Betalt'],
  ['14. apr 2026', 'kr 99', 'Betalt'], ['14. mar 2026', 'kr 99', 'Betalt'],
];

function Subscription({ onBack, variant = 'mvp', member = true, planInfo, onJoin, onManageMembership, onChangePlan }) {
  const future = variant === 'future';
  const active = future ? member : true;
  const founding = future && planInfo && planInfo.founding;
  const planName = future ? fuPlanTitle(planInfo) : 'VIBE Premium';
  const price = future ? fuPlanPrice(planInfo) : 'kr 99 / mnd';
  const [showCancel, setShowCancel] = React.useState(false);
  const [terms, setTerms] = React.useState(false);
  const [invoice, setInvoice] = React.useState(null);
  const futRows = founding
    ? [[tr('Founding Standard', 'Founding Standard'), fuNOK(FU_PRICING.founding.aar) + tr(' / år', ' / yr'), true]]
    : [[tr('Standard · Månedlig', 'Standard · Monthly'), fuNOK(FU_PRICING.standard.mnd) + tr(' / mnd', ' / mo'), planInfo && planInfo.billing === 'mnd'],
       [tr('Founding Standard', 'Founding Standard'), fuNOK(FU_PRICING.founding.aar) + tr(' / år', ' / yr'), !planInfo || planInfo.billing === 'aar']];

  const access = future
    ? [['headphones', tr('Ubegrensede økter & kurs', 'Unlimited sessions & courses')], ['video', tr('Eksklusive instruktørvideoer', 'Exclusive instructor videos')], ['calendar-heart', window.VIBE_DIGITAL_ONLY ? tr('Prioritert tilgang til live-eventer', 'Priority access to live events') : tr('Prioritert tilgang til real world events', 'Priority access to real-world events')],
       ...(window.VIBE_DIGITAL_ONLY ? [] : [['users', tr('VIBE Sirkel-fellesskap', 'VIBE Sirkel community')]]), ['download', tr('Ubegrensede nedlastinger', 'Unlimited downloads')]]
    : [['headphones', tr('Ubegrensede økter', 'Unlimited sessions')], ['graduation-cap', tr('Alle kurs & serier', 'All courses & series')], ['moon', tr('Søvnhistorier & lydlandskap', 'Sleep stories & soundscapes')],
       ['download', tr('Ubegrensede nedlastinger', 'Unlimited downloads')], ['sparkles', tr('AI-veiviser uten grenser', 'Unlimited AI guide')]];

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingTop: 78, paddingBottom: 40, paddingLeft: 22, paddingRight: 22 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <BackBtn onClick={onBack} dark={false} />
          <SuSerif size={28}>{tr('Abonnement', 'Subscription')}</SuSerif>
        </div>

        {/* current plan card — mirrors the "Du er medlem" welcome card exactly */}
        <div data-vcard={founding ? 'gold' : 'light'} style={{ position: 'relative', overflow: 'hidden', borderRadius: 22, padding: '20px 20px 18px', color: founding ? '#fff' : 'var(--on-brand)', transform: 'translateY(-2px)',
          background: founding ? 'linear-gradient(135deg,#2A2440 0%,#4A3F73 55%,#6E5FA6 100%)' : 'var(--grad-brand)', border: founding ? '1px solid #C99A3A' : '1px solid rgba(255,255,255,.35)',
          boxShadow: '0 22px 46px rgba(154,161,219,.5), 0 8px 18px rgba(111,105,190,.28), inset 0 1px 0 rgba(255,255,255,.45), inset 0 -10px 24px rgba(74,64,136,.14)' }}>
          <span aria-hidden="true" style={{ position: 'absolute', top: -70, right: -50, width: 200, height: 200, borderRadius: '50%',
            background: founding ? 'radial-gradient(circle, rgba(243,217,164,.28), transparent 66%)' : 'radial-gradient(circle, rgba(255,255,255,.4), transparent 68%)', opacity: .85 }} />
          <span aria-hidden="true" className="vibe-breathe" style={{ position: 'absolute', bottom: -60, left: -40, width: 170, height: 170, borderRadius: '50%',
            background: founding ? 'radial-gradient(circle, rgba(150,135,210,.34), transparent 70%)' : 'radial-gradient(circle, rgba(255,255,255,.22), transparent 70%)' }} />
          <span aria-hidden="true" className="vibe-sheen" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '38%',
            background: founding ? 'linear-gradient(105deg, transparent 0%, rgba(255,255,255,.2) 50%, transparent 100%)' : 'linear-gradient(105deg, transparent 0%, rgba(255,255,255,.55) 50%, transparent 100%)', pointerEvents: 'none' }} />
          {/* top row: mark + VIBE Sirkel + badges */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 11 }}>
            <span data-vmark="" style={{ width: 38, height: 38, borderRadius: 11, background: 'rgba(255,255,255,.2)', border: '1px solid rgba(255,255,255,.4)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
              <img src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="VIBE" style={{ width: 20, height: 20, objectFit: 'contain', filter: 'brightness(0) invert(1)' }} /></span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: '24px', letterSpacing: '.02em' }}>VIBE Sirkel</span>
            <span style={{ flex: 1 }} />
            {founding && <FoundingBadge size="sm" style={{ marginRight: 6 }} />}
            <span data-vpill="" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500,
              background: 'rgba(255,255,255,.2)', border: '1px solid rgba(255,255,255,.36)', borderRadius: 'var(--r-pill)', padding: '4px 10px' }}>
              <Icon name={active ? 'check' : 'circle'} size={13} color="#fff" />{active ? tr('Aktiv', 'Active') : tr('Inaktiv', 'Inactive')}</span>
          </div>
          {/* big title */}
          <div style={{ position: 'relative', fontFamily: 'var(--font-display)', fontSize: 30, marginTop: 18, lineHeight: '38px' }}>{active ? planName : tr('Gratis', 'Free')}</div>
          {/* body */}
          <div style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontSize: 13, color: founding ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.9)', marginTop: 6, lineHeight: '20px' }}>
            {active ? (window.VIBE_DIGITAL_ONLY ? tr('Alt eksklusivt innhold er låst opp — videoer, kurs og live-eventer.', 'All exclusive content is unlocked — videos, courses and live events.') : tr('Alt eksklusivt innhold er låst opp — videoer, eventer og fellesskapet.', 'All exclusive content is unlocked — videos, events and the community.')) : tr('Begrenset tilgang — lås opp alt med medlemskap.', 'Limited access — unlock everything with membership.')}</div>
          {/* divider + stat row */}
          {active && (
            <div data-vdiv="" style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, marginTop: 18, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,.22)' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.7)' }}>{(window.FI_POP ? tr('Abonnement', 'Subscription') : tr('Plan', 'Plan'))}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', marginTop: 3 }}>{price}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.7)' }}>{tr('Fornyes', 'Renews')}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', marginTop: 3 }}>{tr('14. juli 2026', '14 Jul 2026')}</div>
              </div>
            </div>
          )}
        </div>

        {!active && future && (
          <button onClick={() => onJoin && onJoin()} className="vibe-press" style={{ position: 'relative', width: '100%', marginTop: 14, cursor: 'pointer', border: '1px solid var(--hairline)',
            borderRadius: 'var(--r-pill)', padding: '17px 24px', background: 'var(--surface)', boxShadow: 'var(--sh-md), inset 0 1px 0 rgba(255,255,255,.75)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 11 }}>
            <Icon name="sparkles" size={19} color="var(--brand-violet)" />
            <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr('Bli medlem av Sirkel', 'Join Sirkel')}</span>
            <Icon name="chevron-right" size={18} color="var(--brand-violet)" style={{ position: 'absolute', right: 20 }} />
          </button>
        )}

        {/* access overview */}
        <SuSection>{(window.FI_POP ? tr('Dette gir abonnementet deg', 'What your subscription gives you') : tr('Dette gir planen deg', 'What your plan gives you'))}</SuSection>
        <div style={{ background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 20, padding: 6, border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)' }}>
          {access.map(([ic, t], i) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '13px 12px', borderTop: i ? '1px solid var(--hairline-2)' : 'none' }}>
              <span style={{ width: 36, height: 36, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', ...SU_PUCK }}>
                <Icon name={ic} size={18} color="var(--brand-violet)" /></span>
              <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{t}</span>
              <Icon name="check" size={17} color={active ? 'var(--positive)' : 'var(--ink-3)'} />
            </div>
          ))}
        </div>

        {future && active && (
          <button onClick={() => onManageMembership && onManageMembership()} className="vibe-press" style={{ width: '100%', marginTop: 14, cursor: 'pointer',
            border: '1px solid var(--hairline)', borderRadius: 16, padding: 15, background: 'var(--grad-brand-soft)', display: 'flex', alignItems: 'center', gap: 13, textAlign: 'left' }}>
            <span style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--surface)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
              <Icon name="users" size={19} color="var(--brand-violet)" /></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr('VIBE Sirkel-medlemskap', 'VIBE Sirkel membership')}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', marginTop: 1 }}>{tr('Se eksklusivt innhold & events', 'See exclusive content & events')}</div>
            </div>
            <Icon name="chevron-right" size={18} color="var(--brand-violet)" />
          </button>
        )}

        {/* payment method */}
        <SuSection>{tr('Betalingsmetode', 'Payment method')}</SuSection>
        <div style={{ display: 'flex', alignItems: 'center', gap: 13, background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 16, padding: 14, border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)' }}>
          <span style={{ width: 46, height: 32, borderRadius: 9, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: '#FF5B24', boxShadow: '0 2px 7px rgba(255,91,36,.36)',
            fontFamily: 'Helvetica Neue, Arial, sans-serif', fontWeight: 500, fontSize: 16, lineHeight: '24px', letterSpacing: '-.02em', color: '#fff' }}>vipps</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>Vipps</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>+47 ••• •• 412</div>
          </div>
        </div>

        {/* change plan */}
        <SuSection>{(window.FI_POP ? tr('Endre abonnement', 'Change subscription') : tr('Endre plan', 'Change plan'))}</SuSection>
        {window.FI_POP ? <FiPlanRows rows={future ? futRows : [['Månedlig', 'kr 149 / mnd', false], ['Årlig', 'kr 99 / mnd', true]]} future={future} founding={founding} onChangePlan={onChangePlan} /> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {(future ? futRows : [['Månedlig', 'kr 149 / mnd', false], ['Årlig', 'kr 99 / mnd', true]]).map(([t, p, cur]) => (
            <div key={t} onClick={() => { if (!cur && future && onChangePlan) onChangePlan(); }} className={(!cur && future) ? 'vibe-press' : ''} style={{ display: 'flex', alignItems: 'center', gap: 13, background: 'var(--surface)', borderRadius: 16, padding: 15,
              border: cur ? '2px solid var(--brand-violet)' : '1px solid var(--hairline)', boxShadow: 'var(--sh-sm)', cursor: (!cur && future) ? 'pointer' : 'default' }}>
              <Icon name={cur ? 'check-circle-2' : 'circle'} size={20} color={cur ? 'var(--brand-violet)' : 'var(--ink-3)'} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{future ? t : tr(t, t === 'Månedlig' ? 'Monthly' : 'Annual')} {cur && <span style={{ fontSize: 13, lineHeight: '20px', color: 'var(--brand-violet)', fontWeight: 500 }}>· {tr('Nåværende', 'Current')}</span>}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>{p}</div>
              </div>
              {!cur && <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--brand-violet)' }}>{tr('Bytt', 'Switch')}</span>}
            </div>
          ))}
          {future && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 13, borderRadius: 16, padding: 15, border: '1px dashed var(--hairline)', opacity: .9 }}>
              <Icon name="lock" size={19} color="var(--ink-3)" />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)' }}>Premium</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>{founding ? tr('Founding-oppgradering kr 2490 første år', 'Founding upgrade kr 2490 first year') : tr('Fordypninger & programmer', 'Deep-dives & programs')}</div>
              </div>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', background: 'var(--hairline-2)', borderRadius: 'var(--r-pill)', padding: '4px 9px' }}>{tr('kommer jan 2027', 'jan 2027')}</span>
            </div>
          )}
        </div>
        )}

        {/* invoices */}
        <SuSection>{tr('Fakturahistorikk', 'Invoice history')}</SuSection>
        {window.FI_POP ? <FiInvoiceList list={SU_INVOICES} onOpen={setInvoice} /> : (
        <div style={{ background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 18, padding: 6, border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)' }}>
          {SU_INVOICES.map(([d, a, s], i) => (
            <button key={i} onClick={() => setInvoice({ d, a, s })} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 11, width: '100%', textAlign: 'left', border: 'none', background: 'none', cursor: 'pointer', padding: '12px', borderTop: i ? '1px solid var(--hairline-2)' : 'none' }}>
              <span style={{ width: 32, height: 32, borderRadius: 9, flex: '0 0 auto', display: 'grid', placeItems: 'center', ...SU_PUCK }}>
                <Icon name="receipt" size={15} color="var(--brand-violet)" /></span>
              <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink)' }}>{tr(d, d.replace('.', '').replace('jun', 'Jun').replace('mai', 'May').replace('apr', 'Apr').replace('mar', 'Mar'))}</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)' }}>{a}</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--positive)', background: 'color-mix(in srgb, var(--positive) 12%, transparent)', borderRadius: 'var(--r-pill)', padding: '3px 9px' }}>{tr(s, 'Paid')}</span>
              <Icon name="chevron-right" size={16} color="var(--ink-3)" />
            </button>
          ))}
        </div>
        )}

        {/* pause / cancel */}
        {window.FI_POP ? <FiSubActions onCancel={() => setShowCancel(true)} /> : (
        <div style={{ display: 'flex', gap: 12, marginTop: 22 }}>
          <button className="vibe-press" style={{ flex: 1, cursor: 'pointer', border: '1px solid var(--hairline)', background: 'var(--surface)', borderRadius: 16, padding: '14px',
            fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)', boxShadow: 'var(--sh-sm), inset 0 1px 0 rgba(255,255,255,.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Icon name="pause" size={16} color="var(--ink-2)" /> {tr('Sett på pause', 'Pause')}</button>
          <button onClick={() => setShowCancel(true)} className="vibe-press" style={{ flex: 1, cursor: 'pointer', border: '1px solid color-mix(in srgb, var(--alert) 38%, transparent)',
            background: 'color-mix(in srgb, var(--alert) 9%, var(--surface))', borderRadius: 16, padding: '14px',
            fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--alert)', boxShadow: '0 8px 20px -8px color-mix(in srgb, var(--alert) 36%, transparent)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Icon name="x-circle" size={16} color="var(--alert)" /> {tr('Avslutt', 'Cancel')}</button>
        </div>
        )}

        {/* vilkår — oppsigelse (krav fra Vipps) */}
        <SuSection>{tr('Vilkår og oppsigelse', 'Terms and cancellation')}</SuSection>
        <SuTermsCard onOpen={() => setTerms(true)} />
      </div>
      {terms && <SuTermsSheet onClose={() => setTerms(false)} />}

      {/* cancel confirm sheet */}
      {showCancel && window.FI_POP && <FiCancelSheet founding={founding} onClose={() => setShowCancel(false)} />}
      {showCancel && !window.FI_POP && (
        <div onClick={() => setShowCancel(false)} style={{ position: 'absolute', inset: 0, zIndex: 40, background: 'rgba(12,16,32,.46)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'flex-end' }}>
          <div onClick={e => e.stopPropagation()} className="screen-rise" style={{ width: '100%', background: 'var(--cream-hi)', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: '12px 22px 30px', boxShadow: '0 -10px 40px rgba(8,12,24,.3)' }}>
            <div style={{ width: 38, height: 4, borderRadius: 2, background: 'var(--hairline)', margin: '0 auto 18px' }} />
            <SuSerif size={23} style={{ textAlign: 'center' }}>{tr('Avslutte abonnementet?', 'Cancel subscription?')}</SuSerif>
            {founding && (
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 9, margin: '14px 0 4px', padding: '12px 13px', borderRadius: 14, background: 'linear-gradient(135deg,#FBEFD2,#F6E3BC)', border: '1px solid rgba(193,150,72,.4)' }}>
                <Icon name="crown" size={16} color="#B8860B" style={{ flex: '0 0 auto', marginTop: 1 }} />
                <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 13, color: '#7A5A1E', lineHeight: '20px', textAlign: 'left' }}>
                  {tr('Du er Founding Member. Avslutter du nå, mister du den rabatterte prisen for godt — den kan ikke fås tilbake.', 'You are a Founding Member. If you cancel now, you lose your discounted price for good — it cannot be regained.')}</span>
              </div>
            )}
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', textAlign: 'center', lineHeight: '20px', margin: '10px 0 20px', maxWidth: 300, marginLeft: 'auto', marginRight: 'auto' }}>
              {tr('Du beholder tilgangen ut perioden, til 14. juli 2026, og det skjer ingen nye trekk. Du kan også stoppe avtalen direkte i Vipps under Avtaler. Vil du heller pause i stedet?', 'You keep access through the period, until 14 Jul 2026, and no further charges are made. You can also stop the agreement directly in Vipps under Agreements. Would you rather pause instead?')}</p>
            <button onClick={() => setShowCancel(false)} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', borderRadius: 14, padding: 15,
              background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow)' }}>{tr('Behold abonnementet', 'Keep subscription')}</button>
            <button onClick={() => setShowCancel(false)} className="vibe-press" style={{ width: '100%', marginTop: 10, border: 'none', background: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--alert)', padding: 12 }}>{tr('Avslutt likevel', 'Cancel anyway')}</button>
          </div>
        </div>
      )}
      {/* invoice receipt sheet */}
      {invoice && window.FI_POP && <FiReceiptSheet inv={invoice} planLabel={active ? planName : tr('Gratis', 'Free')} onClose={() => setInvoice(null)} />}
      {invoice && !window.FI_POP && (
        <div onClick={() => setInvoice(null)} style={{ position: 'absolute', inset: 0, zIndex: 40, background: 'rgba(12,16,32,.46)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'flex-end' }}>
          <div onClick={e => e.stopPropagation()} className="screen-rise" style={{ width: '100%', background: 'var(--cream-hi)', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: '12px 22px 30px', boxShadow: '0 -10px 40px rgba(8,12,24,.3)' }}>
            <div style={{ width: 38, height: 4, borderRadius: 2, background: 'var(--hairline)', margin: '0 auto 18px' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
              <span style={{ width: 46, height: 46, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', ...SU_PUCK }}><Icon name="receipt" size={22} color="var(--brand-violet)" /></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <SuSerif size={22}>{tr('Kvittering', 'Receipt')}</SuSerif>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 2 }}>{tr(invoice.d, invoice.d.replace('.', '').replace('jun', 'Jun').replace('mai', 'May').replace('apr', 'Apr').replace('mar', 'Mar'))}</div>
              </div>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--positive)', background: 'color-mix(in srgb, var(--positive) 12%, transparent)', borderRadius: 'var(--r-pill)', padding: '4px 10px' }}>{tr(invoice.s, 'Paid')}</span>
            </div>
            <div style={{ marginTop: 18, background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 16, padding: '4px 14px', border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)' }}>
              {[[(window.FI_POP ? tr('Abonnement', 'Subscription') : tr('Plan', 'Plan')), active ? planName : tr('Gratis', 'Free')], [tr('Beløp', 'Amount'), invoice.a], [tr('Betalingsmetode', 'Payment method'), 'Vipps'], [tr('Status', 'Status'), tr(invoice.s, 'Paid')]].map(([k, v], i) => (
                <div key={k} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderTop: i ? '1px solid var(--hairline-2)' : 'none' }}>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>{k}</span>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)' }}>{v}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setInvoice(null)} className="vibe-press" style={{ width: '100%', marginTop: 16, border: 'none', cursor: 'pointer', borderRadius: 14, padding: 15,
              background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}><Icon name="download" size={17} color="var(--on-brand)" />{tr('Last ned PDF', 'Download PDF')}</button>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { Subscription });
