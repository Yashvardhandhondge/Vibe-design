/* ============================================================
   VIBE Final Nordisk — Meg og Innstillinger
   Rekkefølge: VIBE-logo · «Meg» og innstillinger · personlig profil ·
   Din tid med VIBE · Denne uken · «Hver pause teller.» · Medlemskap ·
   VIBE-brukernavn · Bibliotek · Eventer & billetter · øvrige rader · bunnmeny.
   ============================================================ */
/* Din tid med VIBE: tre tall i 30/400, ingen skillelinjer, ingen belønningssymboler */
function NkTimeCard() {
  if (typeof useFtm === 'function') useFtm();
  const d = ftmData(); const night = typeof glNight === 'function' && glNight();
  const mark = (night ? (window.VIBE_MARK || window.VIBE_MARK_LIGHT) : (window.VIBE_MARK_LIGHT || window.VIBE_MARK)) || 'assets/vibe-mark.png';
  const cols = [[d.T, d.T === 1 ? tr('Minutt i dag', 'Minute today') : tr('Minutter i dag', 'Minutes today')], [d.mid.n, d.mid.label], [d.total, d.total === 1 ? tr('Dag med VIBE', 'Day with VIBE') : tr('Dager med VIBE', 'Days with VIBE')]];
  return (
    <div data-screen-label="Din tid med VIBE" style={{ ...nkCard(), padding: 16, marginTop: 12 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <img src={mark} alt="" style={{ width: 28, height: 28, display: 'block', flex: '0 0 auto' }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={NK_T.h2}>{tr('Din tid med VIBE', 'Your time with VIBE')}</div>
          <div style={{ ...NK_T.meta, marginTop: 2 }}>{d.fresh ? tr('Her ser du tiden din med VIBE etter den første pausen.', 'Here you will see your time with VIBE after the first pause.') : tr('Små pauser som støtter deg i hverdagen.', 'Small pauses that support you in everyday life.')}</div>
        </div>
      </div>
      {!d.fresh && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12, marginTop: 16 }}>
        {cols.map(([n, l], k) => <div key={k}><div style={NK_T.num}>{n}</div><div style={NK_T.meta}>{l}</div></div>)}
      </div>}
    </div>
  );
}
/* Denne uken: enkle, duse søyler. Dagens dag er diskret markert; dager uten aktivitet viser 0. */
function NkWeekCard() {
  if (typeof useFtm === 'function') useFtm();
  const d = ftmData(); if (d.fresh) return null;
  return (
    <div data-screen-label="Denne uken" style={{ ...nkCard(), padding: 16, marginTop: 12 }}>
      <div style={NK_T.h2}>{tr('Denne uken', 'This week')}</div>
      <div style={{ ...NK_T.meta, marginTop: 2 }}>{tr('Minutter per dag', 'Minutes per day')}</div>
      <div role="list" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 4, marginTop: 12 }}>
        {d.week.map((w, i) => { const today = w.state === 'today', future = w.state === 'future'; const h = w.min > 0 ? Math.max(8, Math.round(w.min / d.scale * 52)) : 3; return (
          <div key={i} role="listitem" aria-label={w.name + (future ? '' : ', ' + w.min + ' min')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ ...NK_T.meta, color: 'var(--ink)', fontVariantNumeric: 'tabular-nums', minHeight: 20 }}>{future ? '' : w.min}</span>
            <span aria-hidden="true" style={{ height: 56, width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', marginTop: 2 }}>
              {!future && <span style={{ width: 20, height: h, borderRadius: w.min > 0 ? 6 : 2, background: w.min <= 0 ? 'var(--nk-track)' : today ? 'var(--nk-fill)' : 'var(--nk-fill-2)' }} />}</span>
            <span style={{ ...NK_T.meta, color: 'var(--ink)', fontWeight: today ? 500 : 400, marginTop: 6 }}>{w.name}</span>
          </div>); })}
      </div>
      <div style={{ ...NK_T.body, textAlign: 'center', marginTop: 16 }}>{tr('Hver pause teller.', 'Every pause counts.')}</div>
    </div>
  );
}

function NkMeScreen({ nav, member, planInfo, username, onUsername }) {
  const go = nav || (() => {});
  const [name, setName] = React.useState('Malin Berg');
  const [email, setEmail] = React.useState('malin.berg@vibe.no');
  const [editing, setEditing] = React.useState(false);
  const [leaving, setLeaving] = React.useState(false);
  const [dName, setDName] = React.useState(name);
  const [dEmail, setDEmail] = React.useState(email);
  const [unameSheet, setUnameSheet] = React.useState(false);
  if (typeof useFgi === 'function') useFgi();
  const openEdit = () => { setDName(name); setDEmail(email); setLeaving(false); setEditing(true); };
  const closeEdit = (save) => { if (save) { setName(dName.trim() || name); setEmail(dEmail.trim() || email); } setLeaving(true); setTimeout(() => setEditing(false), 320); };
  const rows = [
    ['credit-card', tr('Medlemskap', 'Membership'), member ? fuPlanTitle(planInfo) : tr('Gratis', 'Free'), () => go('subscription')],
    ['at-sign', tr('VIBE-brukernavn', 'VIBE username'), '@' + (username || 'malin'), () => setUnameSheet(true)],
    ['bookmark', tr('Bibliotek', 'Library'), '', () => go('library')],
    ['ticket', tr('Eventer & billetter', 'Events & tickets'), '', () => go('events')],
    ['graduation-cap', tr('Mine kurs', 'My courses'), tr('3 aktive', '3 active'), () => go('courses')],
    ['bell', tr('Påminnelser', 'Reminders'), tr('kl. 07:30', '07:30'), null],
    ...(typeof fgiCanRedeem === 'function' && fgiCanRedeem() ? [['gift', tr('Har du fått en gave?', 'Have you received a gift?'), '', () => fgiOpenCode()]] : []),
    ['shield-check', tr('Vilkår og personvern', 'Terms and privacy'), '', () => go('legal')],
    ['circle-help', tr('Hjelp & støtte', 'Help & support'), '', null],
  ];
  return (
    <React.Fragment>
      <NkPage label="Meg">
        <div className="nk-rise"><NkLogo size={36} /></div>
        <div className="nk-rise" style={{ animationDelay: '.06s' }}><NkPageHead title={tr('Meg', 'Me')} icon="settings" iconLabel={tr('Innstillinger', 'Settings')} onIcon={() => go('settings')} style={{ marginTop: 12 }} /></div>

        {/* personlig profil: bilde eller initial · navn · status · pil */}
        <button onClick={openEdit} className="vibe-press nk-rise" style={{ ...nkBtnReset, ...nkCard(), animationDelay: '.12s', width: '100%', marginTop: 16, padding: '12px 12px 12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <span data-nk-keep="" style={{ width: 52, height: 52, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--nk-active)', ...NK_T.h2 }}>{(name.trim()[0] || 'M').toUpperCase()}</span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ ...NK_T.title, display: 'block' }}>{name}</span>
            <span style={{ ...NK_T.meta, display: 'block' }}>{member ? tr('VIBE Sirkel-medlem', 'VIBE Sirkel member') : tr('Registrert', 'Registered')}</span>
          </span>
          <Icon name="chevron-right" size={22} color="var(--ink-2)" />
        </button>

        <NkTimeCard />
        <NkWeekCard />

        <div style={{ ...nkCard(), marginTop: 12, padding: '4px 0' }}>
          {rows.map(([ic, t, v, fn]) => <NkMenuRow key={t} icon={ic} label={t} value={v} onClick={fn || undefined} />)}
        </div>

        {/* medlemskapet: for medlemmer kortet, ellers en rolig invitasjon */}
        {member && window.FiMemberCard ? <FiMemberCard planInfo={planInfo} onOpen={() => go('membership')} />
          : !member && <button onClick={() => go('membership')} className="vibe-press" style={{ ...nkBtnReset, ...nkCard(), width: '100%', marginTop: 12, padding: '16px 12px 16px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ ...NK_T.meta, display: 'block' }}>{tr('Du er ikke VIBE-medlem ennå', 'You’re not a VIBE member yet')}</span>
              <span style={{ ...NK_T.title, display: 'block' }}>{tr('Bli VIBE Sirkel-medlem', 'Become a VIBE Sirkel member')}</span>
              <span style={{ ...NK_T.meta, display: 'block' }}>{tr('Fra kr 99 / mnd · 7 dager gratis', 'From NOK 99 / month · 7 days free')}</span>
            </span>
            <Icon name="chevron-right" size={22} color="var(--ink-2)" />
          </button>}
        {typeof FgiProfileCard !== 'undefined' && <FgiProfileCard />}
        {typeof FlFooter !== 'undefined' && <FlFooter onOpen={(d) => go('legal', { doc: d })} style={{ marginTop: 28 }} />}
      </NkPage>
      {editing && window.FiEditSheet && <FiEditSheet name={dName} setName={setDName} email={dEmail} setEmail={setDEmail} leaving={leaving} onSave={() => closeEdit(true)} onCancel={() => closeEdit(false)} />}
      {unameSheet && <CommUsernameSheet current={username} onClose={() => setUnameSheet(false)} onSave={(v) => { setUnameSheet(false); onUsername && onUsername(v); }} />}
    </React.Fragment>
  );
}

/* ---------- Innstillinger: språk og visning (flyttet fra Hjem) ---------- */
function NkChoiceRow({ label, on, onClick }) {
  return (
    <div onClick={onClick} role="radio" aria-checked={on} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }} className="vibe-press" data-nk-row=""
      style={{ display: 'flex', alignItems: 'center', gap: 14, minHeight: 52, padding: '0 16px', cursor: 'pointer', borderRadius: 16, background: on ? 'var(--nk-active)' : 'transparent', transition: NK_RM ? 'none' : 'background .4s cubic-bezier(.42,0,.18,1)' }}>
      <span style={{ ...NK_T.body, flex: 1 }}>{label}</span>
      {on && <Icon name="check" size={22} color="var(--ink)" />}
    </div>
  );
}
function NkSettingsScreen({ onBack }) {
  const [lang, setLang] = window.useLang(); const set = useNkSet();
  return (
    <div className="vibe-scroll" data-screen-label="Innstillinger" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 20px 40px' }}>
      <FiTopBar title={tr('Innstillinger', 'Settings')} onBack={onBack} />
      <NkHead>{tr('Språk', 'Language')}</NkHead>
      <div role="radiogroup" aria-label={tr('Språk', 'Language')} style={{ ...nkCard(), padding: 4, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <NkChoiceRow label="Norsk" on={lang !== 'en'} onClick={() => setLang('no')} />
        <NkChoiceRow label="English" on={lang === 'en'} onClick={() => setLang('en')} />
      </div>
      <NkHead>{tr('Visning', 'Display')}</NkHead>
      <div role="radiogroup" aria-label={tr('Visning', 'Display')} style={{ ...nkCard(), padding: 4, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <NkChoiceRow label={tr('Automatisk', 'Automatic')} on={set.view === 'auto'} onClick={() => nkSetView('auto')} />
        <NkChoiceRow label={tr('Dag', 'Day')} on={set.view === 'day'} onClick={() => nkSetView('day')} />
        <NkChoiceRow label={tr('Kveld', 'Evening')} on={set.view === 'night'} onClick={() => nkSetView('night')} />
      </div>
      <p style={{ ...NK_T.meta, margin: '12px 4px 0', textWrap: 'pretty' }}>{tr('Automatisk følger årstiden og tiden på døgnet. Søvn er alltid mørk.', 'Automatic follows the season and the time of day. Sleep is always dark.')}</p>
    </div>
  );
}
Object.assign(window, { NkMeScreen, NkSettingsScreen, NkTimeCard, NkWeekCard, NkChoiceRow });
/* gamle innganger peker til de nye flatene */
window.FtmCard = function FtmCard() { return <React.Fragment><NkTimeCard /><NkWeekCard /></React.Fragment>; };
window.FtmHomePill = function FtmHomePill() { return null; };
