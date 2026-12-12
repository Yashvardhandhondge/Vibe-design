/* VIBE Final — profilen: én rolig statuslinje øverst (Gjest · Prøveperiode · Medlem · Founding Member),
   Mine kurs når noen finnes, Administrer medlemskap. Ingen oppsalgsbannere. */
function FiStatusLine({ acc, onCreate }) {
  const s = acc.st;
  const label = s.user === 'guest' ? tr('Gjest', 'Guest') : s.user === 'trial' ? tr(`Prøveperiode · til ${faDate(s.trialEnd)}`, `Trial · until ${faDate(s.trialEnd)}`)
    : s.user === 'member' ? (s.founding ? tr('Founding Member', 'Founding Member') : tr('Medlem', 'Member')) : s.user === 'expired' ? tr('Prøveperiode avsluttet', 'Trial ended') : tr('Registrert', 'Registered');
  const c = s.user === 'member' && s.founding ? '#B8862E' : s.user === 'member' || s.user === 'trial' ? FA_V : 'var(--ink-3)';
  const dot = s.user === 'member' || s.user === 'trial';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 3, whiteSpace: 'nowrap' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: c }}>
        {dot && <span style={{ width: 7, height: 7, borderRadius: '50%', background: s.founding ? 'linear-gradient(135deg,#F3D9A4,#B8862E)' : FA_AURORA, boxShadow: `0 0 8px ${c}88` }} />}{label}</span>
      {s.user === 'guest' && <button onClick={onCreate} className="vibe-press" style={{ border: 'none', cursor: 'pointer', padding: '5px 11px', borderRadius: 'var(--r-pill)', background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, whiteSpace: 'nowrap', boxShadow: `0 10px 18px -10px ${FA_V}, inset 0 1px 0 rgba(255,255,255,.5)` }}>{tr('Opprett konto', 'Create account')}</button>}
    </div>
  );
}

function FiProfileScreen({ acc, nav, planInfo, username }) {
  const go = nav || (() => {});
  const s = acc.st; const guest = s.user === 'guest'; const member = s.user === 'member';
  const name = guest ? tr('Gjest', 'Guest') : 'Malin Berg';
  const mine = (window.FA_PROGRAMS || []).filter(c => (s.owned || []).includes(c.id));
  const rows = [
    ...(member ? [['credit-card', tr('Administrer medlemskap', 'Manage membership'), typeof fuPlanTitle === 'function' ? fuPlanTitle(planInfo || { tier: 'standard', billing: 'mnd', founding: s.founding }) : '', 'subscription']] : []),
    ...(guest ? [] : [['at-sign', tr('Vibe-brukernavn', 'Vibe username'), '@' + (username || 'malin'), null]]),
    ['bookmark', tr('Bibliotek', 'Library'), '', 'library'],
    ['bell', tr('Påminnelser', 'Reminders'), guest ? '' : tr('kl. 07:30', '07:30'), null],
    ['shield-check', tr('Personvern', 'Privacy'), tr('Trygg & privat', 'Safe & private'), null],
    ['circle-help', tr('Hjelp & støtte', 'Help & support'), '', null],
  ];
  return (
    <ScreenBody>
      <FSerif size={28}>{tr('profil', 'profile')}</FSerif>
      <div className="lh-rise" style={{ ...FFRAME, display: 'flex', alignItems: 'center', gap: 13, marginTop: 18, padding: '10px 12px 10px 10px' }}>
        <div style={{ position: 'relative', width: 54, height: 54, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', color: guest ? FA_V : 'var(--on-brand)', fontFamily: 'var(--font-display)', fontSize: 22,
          background: guest ? 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)' : 'var(--grad-brand)',
          boxShadow: `0 8px 18px -6px ${FA_V}aa, inset 0 1.5px 0 rgba(255,255,255,.55), inset 0 -3px 6px rgba(43,42,106,.2)` }}>
          <span aria-hidden style={{ position: 'absolute', left: 11, top: 7, width: 18, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,.65)', filter: 'blur(2px)' }} />
          <span style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>{guest ? <Icon name="user" size={22} color={FA_V} /> : 'M'}</span></div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 16, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{name}</div>
          <FiStatusLine acc={acc} onCreate={() => acc.request(FA_REGISTER, () => {})} />
        </div>
      </div>
      {member && window.FiMemberCard && <div className="lh-rise" style={{ animationDelay: '.08s' }}><FiMemberCard planInfo={planInfo || { tier: 'standard', billing: 'mnd', founding: s.founding }} onOpen={() => go('membership')} /></div>}
      {mine.length > 0 && <div className="lh-rise" style={{ animationDelay: '.12s' }}>
        <FiHead action={tr('Alle kurs', 'All courses')} onAction={() => go('courses')}>{tr('Mine kurs', 'My courses')}</FiHead>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>{mine.map(c => <FaProgramCard key={c.id} c={c} acc={acc} onClick={() => go('coursehome', { id: c.id })} />)}</div>
      </div>}
      <div className="lh-rise" style={fiPop({ animationDelay: '.16s', background: 'var(--surface)', borderRadius: 20, marginTop: 16, boxShadow: 'var(--sh-sm)', overflow: 'hidden' })}>
        {rows.map(([ic, t, v, dest], i) => (
          <div key={t} onClick={() => dest && go(dest)} className={dest ? 'vibe-press' : ''} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '15px 16px', borderTop: i ? '1px solid var(--hairline-2)' : 'none', cursor: dest ? 'pointer' : 'default' }}>
            <Icon name={ic} size={20} color="var(--brand-violet)" />
            <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 14.5, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{t}</span>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{v}</span>
            <Icon name="chevron-right" size={18} color="var(--ink-3)" />
          </div>
        ))}
      </div>
      {guest && <div className="lh-rise" style={{ animationDelay: '.2s', marginTop: 14, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', textAlign: 'center', textWrap: 'pretty' }}>{tr('Du kan utforske alt uten konto. Det du gjør tas vare på når du vil.', 'You can explore everything without an account. What you do is kept when you want.')}</div>}
    </ScreenBody>
  );
}

Object.assign(window, { FiStatusLine, FiProfileScreen });
