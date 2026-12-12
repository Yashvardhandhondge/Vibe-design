/* ============================================================
   VIBE — Community & usernames (community.jsx)  ·  Vibe Future only
   A premium social layer for Sirkel / Founder members:
     · VIBE-brukernavn — auto-generated at account creation,
       editable in profile (live availability check + rules)
     · Vibe Community room — search by username, friend REQUESTS
       (not one-way follows), contacts list, share content,
       start "pust sammen", block, be non-searchable.
   Privacy is built in: requests + approval, username-only search,
   opt-out of discovery, per-contact blocking.
   Social graph is UI/flow only — sync is deferred (like audio/RT).
   Reuses aurora palette, pucks, frosted glass, BottomSheet pattern,
   and the "pust sammen" orb-avatar vocabulary. Unique Comm* names.
   ============================================================ */

const COMM_PALETTE = ['#6F69BE', '#5FA0AE', '#8E6FD0', '#5F86C4', '#6FB2A6', '#A07EC8', '#5E8FA8', '#7C86C8'];
function commAccent(seed) {
  let h = 0; const s = String(seed || '');
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return COMM_PALETTE[Math.abs(h) % COMM_PALETTE.length];
}

/* directory of other members (only members are discoverable). `name` (display)
   is shown only once you're contacts; search & discovery is on username. */
const COMM_DIRECTORY = [
  { id: 'u_sara', username: 'sara_oslo', name: 'Sara Lindqvist', tier: 'sirkel', mutual: 2 },
  { id: 'u_didrik', username: 'didrik', name: 'Didrik Hauge', tier: 'founder', mutual: 1 },
  { id: 'u_ingrid', username: 'ingrid.s', name: 'Ingrid Solberg', tier: 'founder', mutual: 4 },
  { id: 'u_jonas', username: 'jonas_b', name: 'Jonas Berg', tier: 'sirkel', mutual: 0 },
  { id: 'u_marit', username: 'maritlien', name: 'Marit Lien', tier: 'sirkel', mutual: 3 },
  { id: 'u_henrik', username: 'henrik.dahl', name: 'Henrik Dahl', tier: 'sirkel', mutual: 1 },
  { id: 'u_tomas', username: 'tomasberg', name: 'Tomas Berg', tier: 'founder', mutual: 0 },
  { id: 'u_aud', username: 'aud_92', name: 'Aud Myhre', tier: 'sirkel', mutual: 2 },
  { id: 'u_kari', username: 'kari.no', name: 'Kari Vold', tier: 'sirkel', mutual: 1 },
  { id: 'u_lars', username: 'larsmoen', name: 'Lars Moen', tier: 'founder', mutual: 0 },
].map(m => ({ ...m, accent: commAccent(m.username) }));

const COMM_TAKEN = new Set([...COMM_DIRECTORY.map(m => m.username), 'vibe', 'admin', 'didrik_82', 'anna', 'erik']);

const COMM_FIND = (id) => COMM_DIRECTORY.find(m => m.id === id);
const COMM_INIT_FRIENDS = ['u_ingrid', 'u_marit'];     // already-approved contacts
const COMM_INIT_REQUESTS = ['u_sara', 'u_jonas'];       // incoming requests awaiting approval

/* content the user can hand to a contact (reuses the gift vocabulary) */
const COMM_SHAREABLE = [
  { kind: 'video', id: 'morgenyoga', name: 'Morgenyoga ved fjorden', name_en: 'Morning yoga by the fjord', scene: 'forest', icon: 'circle-play' },
  { kind: 'breath', id: 'koherent', name: 'Koherent pust', name_en: 'Coherent breath', scene: 'fjord', icon: 'wind' },
  { kind: 'sound', id: 'regn', name: 'Regn mot tak', name_en: 'Rain on the roof', scene: 'aurora', icon: 'cloud-rain' },
  { kind: 'video', id: 'kveldsro', name: 'Kveldsro & innsovning', name_en: 'Evening calm & sleep', scene: 'rest', icon: 'circle-play' },
];
/* something a friend already shared with you — visible in the room */
const COMM_INIT_SHARED = [{ from: 'u_ingrid', item: COMM_SHAREABLE[0], note: 'Denne starter dagen min.' }];

/* ---- username helpers ---- */
function commSlug(first) {
  return (first || 'vibe').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[æ]/g, 'ae').replace(/[ø]/g, 'o').replace(/[å]/g, 'a').replace(/[^a-z0-9_.]/g, '').slice(0, 18) || 'vibe';
}
function genUsername(first) {
  const base = commSlug(first);
  if (!COMM_TAKEN.has(base)) return base;
  for (let i = 2; i < 99; i++) { const c = base + '_' + i; if (!COMM_TAKEN.has(c)) return c; }
  return base + '_' + Math.floor(Math.random() * 900 + 100);
}
function commValidate(u) {
  const v = (u || '').trim().toLowerCase();
  if (v.length < 3) return { ok: false, msg: tr('Minst 3 tegn', 'At least 3 characters') };
  if (v.length > 20) return { ok: false, msg: tr('Maks 20 tegn', 'Max 20 characters') };
  if (!/^[a-z0-9_.]+$/.test(v)) return { ok: false, msg: tr('Kun a–å, 0–9, _ og .', 'Only a–z, 0–9, _ and .') };
  return { ok: true, value: v };
}
/* availability against the taken-set, excluding the user's own current handle */
function commAvailable(u, ownCurrent) {
  const v = (u || '').trim().toLowerCase();
  if (v === (ownCurrent || '').toLowerCase()) return true;
  return !COMM_TAKEN.has(v);
}

/* ---- avatar: same orb vocabulary as the "pust sammen" screen ---- */
function CommAvatar({ name, username, accent, size = 46, ring }) {
  const a = accent || commAccent(username || name);
  const initial = ((name || username || '?').trim()[0] || '?').toUpperCase();
  return (
    <span style={{ width: size, height: size, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
      background: `radial-gradient(120% 120% at 34% 24%, ${a}F2, ${a}C8 52%, ${a}99 100%)`, color: '#fff',
      fontFamily: 'var(--font-display)', fontSize: size * 0.4, letterSpacing: '.01em',
      boxShadow: `0 6px 16px ${a}59, inset 0 1.5px 1px rgba(255,255,255,.55), inset 0 -3px 7px rgba(20,18,48,.22)` + (ring ? `, 0 0 0 3px var(--cream-hi), 0 0 0 4.5px ${a}66` : '') }}>
      {initial}</span>
  );
}

/* small status pill used on search rows */
function CommStatusBtn({ state, onClick }) {
  const map = {
    add: { bg: 'var(--grad-brand)', fg: 'var(--on-brand)', ic: 'user-plus', label: tr('Legg til', 'Add'), solid: true },
    pending: { bg: 'var(--cream-deep)', fg: 'var(--ink-3)', ic: 'clock', label: tr('Forespurt', 'Requested'), solid: false },
    friend: { bg: 'var(--c-guide-bg)', fg: 'var(--brand-violet)', ic: 'check', label: tr('Venn', 'Friend'), solid: false },
    approve: { bg: 'var(--grad-brand)', fg: 'var(--on-brand)', ic: 'user-check', label: tr('Godkjenn', 'Approve'), solid: true },
  };
  const m = map[state] || map.add;
  return (
    <button onClick={onClick} disabled={state === 'pending' || state === 'friend'} className="vibe-press" style={{ flex: '0 0 auto', cursor: (state === 'pending' || state === 'friend') ? 'default' : 'pointer',
      border: m.solid ? 'none' : '1px solid var(--hairline)', background: m.bg, color: m.fg, borderRadius: 'var(--r-pill)', padding: '8px 13px',
      fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', display: 'inline-flex', alignItems: 'center', gap: 6,
      boxShadow: m.solid ? '0 6px 14px -4px rgba(111,105,190,.5)' : 'none' }}>
      <Icon name={m.ic} size={14} color={m.fg} />{m.label}</button>
  );
}

/* ===================== LOCKED (free users) ===================== */
function CommunityLocked({ onJoin, onBack }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div style={{ position: 'absolute', top: -120, left: -40, right: -40, height: 340, pointerEvents: 'none',
        background: 'radial-gradient(58% 70% at 28% 6%, rgba(154,161,219,.34), transparent 62%), radial-gradient(54% 64% at 88% 2%, rgba(120,200,210,.26), transparent 62%)' }} />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '54px 22px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <BackBtn onClick={onBack} dark={false} />
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: 'var(--ink)' }}>{tr('Fellesskap', 'Community')}</div>
        </div>

        {/* a calm peek behind frosted glass — preview of contacts, blurred */}
        <div style={{ position: 'relative', marginTop: 22, borderRadius: 26, overflow: 'hidden', border: '1px solid rgba(255,255,255,.55)',
          boxShadow: '0 20px 46px -22px rgba(74,64,136,.34), inset 0 1px 0 rgba(255,255,255,.7)' }}>
          <div style={{ padding: '22px 20px', background: 'var(--surface)', opacity: .55 }} aria-hidden="true">
            {COMM_DIRECTORY.slice(0, 4).map((m, i) => (
              <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderTop: i ? '1px solid var(--hairline-2)' : 'none' }}>
                <CommAvatar username={m.username} accent={m.accent} size={42} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>@{m.username}</div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>{m.mutual} {tr('felles', 'mutual')}</div>
                </div>
                <Icon name="user-plus" size={18} color="var(--ink-3)" />
              </div>
            ))}
          </div>
          {/* frosted lock overlay — app-standard frosted glass; background reads as a soft wash, not legible rows */}
          <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center', zIndex: 3,
            background: 'rgba(247,245,251,.66)', backdropFilter: 'blur(30px) saturate(1.4)', WebkitBackdropFilter: 'blur(30px) saturate(1.4)' }}>
            <div>
              <span style={{ width: 56, height: 56, borderRadius: 18, margin: '0 auto', display: 'grid', placeItems: 'center',
                background: 'var(--grad-brand)', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.5)' }}>
                <Icon name="users" size={26} color="var(--on-brand)" /></span>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, color: 'var(--ink)', marginTop: 16, lineHeight: '28px' }}>
                {tr('Vibe Community er en del av Sirkel', 'Vibe Community is part of Sirkel')}</div>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', lineHeight: '20px', margin: '10px auto 0', maxWidth: 290 }}>
                {tr('Finn venner på brukernavn, pust sammen og del økter — i et trygt, privat rom for medlemmer.', 'Find friends by username, breathe together and share sessions — in a safe, private space for members.')}</p>
            </div>
          </div>
        </div>

        {/* gentle benefits, no pressure */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
          {[['user-plus', tr('Legg til venner på brukernavn', 'Add friends by username')], ['wind', tr('Pust sammen, hver på sin telefon', 'Breathe together, each on your phone')], ['gift', tr('Del kurs og økter direkte', 'Share courses & sessions directly')], ['shield-check', tr('Trygt: forespørsel, godkjenning, blokkering', 'Safe: requests, approval, blocking')]].map(([ic, t]) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs)' }}>
              <span style={{ width: 38, height: 38, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--grad-brand-soft)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6), inset 0 -3px 8px rgba(111,105,190,.16)' }}>
                <Icon name={ic} size={18} color="var(--brand-violet)" /></span>
              <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink)' }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* non-pushy CTA */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 26px', background: 'linear-gradient(to top, var(--cream) 60%, transparent)' }}>
        <button onClick={onJoin} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'var(--grad-brand)', color: 'var(--on-brand)',
          borderRadius: 'var(--r-pill)', padding: 16, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.45)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
          <Icon name="sparkles" size={17} color="var(--on-brand)" />{(window.FI_POP ? tr('Se abonnementer & bli medlem', 'See subscriptions & join') : tr('Se planer & bli medlem', 'See plans & join'))}</button>
        <div style={{ marginTop: 10, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', textAlign: 'center' }}>{tr('Når du er klar — ingen hast.', 'Whenever you’re ready — no rush.')}</div>
      </div>
    </div>
  );
}

/* ===================== CONTACT SHEET (per-contact actions) ===================== */
function CommContactSheet({ contact, onClose, onTogether, onShare, onRemove, onBlock }) {
  const [leaving, setLeaving] = React.useState(false);
  const [confirm, setConfirm] = React.useState(null); // 'remove' | 'block'
  const close = (cb) => { setLeaving(true); setTimeout(() => cb && cb(), 340); };
  const actions = [
    ['wind', tr('Pust sammen', 'Breathe together'), tr('Start en synkronisert økt', 'Start a synced session'), () => close(() => onTogether(contact))],
    ['gift', tr('Del innhold', 'Share content'), tr('Send et kurs eller en økt', 'Send a course or session'), () => close(() => onShare(contact))],
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 85, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={() => close(onClose)} style={{ position: 'absolute', inset: 0, background: 'rgba(8,12,26,.5)', backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)',
        opacity: leaving ? 0 : 1, transition: 'opacity .34s var(--ease-calm)', animation: 'obScrimIn .34s var(--ease-calm)' }} />
      <div style={{ position: 'relative', borderTopLeftRadius: 28, borderTopRightRadius: 28, background: 'var(--cream-hi)', overflow: 'hidden',
        boxShadow: '0 -18px 50px rgba(16,28,60,.32)', transform: leaving ? 'translateY(105%)' : 'none', transition: 'transform .34s var(--ease-calm)', animation: 'obSheetUp .46s var(--ease-calm)' }}>
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 42, height: 5, borderRadius: 3, zIndex: 3, background: 'rgba(120,120,150,.28)' }} />
        <div style={{ padding: '30px 22px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
            <CommAvatar name={contact.name} username={contact.username} accent={contact.accent} size={56} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: 'var(--ink)' }}>{contact.name}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>@{contact.username}</div>
            </div>
          </div>

          {!confirm ? (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
                {actions.map(([ic, t, sub, fn]) => (
                  <button key={t} onClick={fn} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '13px 14px', cursor: 'pointer',
                    borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs)', textAlign: 'left', width: '100%' }}>
                    <span style={{ width: 40, height: 40, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--grad-brand-soft)',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6), inset 0 -3px 8px rgba(111,105,190,.16)' }}>
                      <Icon name={ic} size={19} color="var(--brand-violet)" /></span>
                    <span style={{ flex: 1 }}>
                      <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{t}</span>
                      <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>{sub}</span>
                    </span>
                    <Icon name="chevron-right" size={18} color="var(--ink-3)" /></button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
                <button onClick={() => setConfirm('remove')} className="vibe-press" style={{ flex: 1, cursor: 'pointer', border: '1px solid var(--hairline)', background: 'var(--surface)',
                  borderRadius: 14, padding: '12px 8px', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
                  <Icon name="user-minus" size={16} color="var(--ink-2)" />{tr('Fjern venn', 'Remove')}</button>
                <button onClick={() => setConfirm('block')} className="vibe-press" style={{ flex: 1, cursor: 'pointer', border: '1px solid rgba(200,90,110,.3)', background: 'rgba(200,90,110,.08)',
                  borderRadius: 14, padding: '12px 8px', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: '#B4566B', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
                  <Icon name="shield-x" size={16} color="#B4566B" />{tr('Blokker', 'Block')}</button>
              </div>
            </>
          ) : (
            <div style={{ marginTop: 18 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, color: 'var(--ink-2)', lineHeight: '24px' }}>
                {confirm === 'block'
                  ? tr('Blokker @' + contact.username + '? De fjernes fra kontaktene dine og kan ikke finne eller kontakte deg.', 'Block @' + contact.username + '? They’ll be removed from your contacts and can’t find or reach you.')
                  : tr('Fjern @' + contact.username + ' fra Vibe-kontaktene dine?', 'Remove @' + contact.username + ' from your Vibe contacts?')}</div>
              <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
                <button onClick={() => setConfirm(null)} className="vibe-press" style={{ flex: 1, cursor: 'pointer', border: '1px solid var(--hairline)', background: 'var(--surface)',
                  borderRadius: 14, padding: 13, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)' }}>{tr('Avbryt', 'Cancel')}</button>
                <button onClick={() => close(() => confirm === 'block' ? onBlock(contact) : onRemove(contact))} className="vibe-press" style={{ flex: 1, cursor: 'pointer', border: 'none',
                  background: confirm === 'block' ? '#B4566B' : 'var(--ink)', color: '#fff', borderRadius: 14, padding: 13, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px' }}>
                  {confirm === 'block' ? tr('Blokker', 'Block') : tr('Fjern', 'Remove')}</button>
              </div>
            </div>
          )}
          {!confirm && <button onClick={() => close(onClose)} className="vibe-press" style={{ width: '100%', marginTop: 8, padding: 12, border: 'none', cursor: 'pointer',
            background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Lukk', 'Close')}</button>}
        </div>
      </div>
    </div>
  );
}

/* ===================== SHARE-TO-CONTACT SHEET ===================== */
function CommShareSheet({ contact, onClose, onSent }) {
  const [leaving, setLeaving] = React.useState(false);
  const [picked, setPicked] = React.useState(null);
  const [sent, setSent] = React.useState(false);
  const close = (cb) => { setLeaving(true); setTimeout(() => cb && cb(), 340); };
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 90, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={() => close(onClose)} style={{ position: 'absolute', inset: 0, background: 'rgba(8,12,26,.5)', backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)',
        opacity: leaving ? 0 : 1, transition: 'opacity .34s var(--ease-calm)', animation: 'obScrimIn .34s var(--ease-calm)' }} />
      <div style={{ position: 'relative', borderTopLeftRadius: 28, borderTopRightRadius: 28, background: 'var(--cream-hi)', overflow: 'hidden',
        boxShadow: '0 -18px 50px rgba(16,28,60,.32)', transform: leaving ? 'translateY(105%)' : 'none', transition: 'transform .34s var(--ease-calm)', animation: 'obSheetUp .46s var(--ease-calm)' }}>
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 42, height: 5, borderRadius: 3, zIndex: 3, background: 'rgba(120,120,150,.28)' }} />
        <div style={{ padding: '30px 22px 24px' }}>
          {sent ? (
            <div style={{ textAlign: 'center', padding: '8px 0 6px' }}>
              <span className="dl-check" style={{ width: 56, height: 56, borderRadius: '50%', margin: '0 auto', display: 'grid', placeItems: 'center', background: 'var(--grad-brand)', boxShadow: 'var(--sh-glow)' }}>
                <Icon name="check" size={26} color="var(--on-brand)" /></span>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginTop: 14 }}>{tr('Delt med @' + contact.username, 'Shared with @' + contact.username)}</div>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', margin: '7px auto 0', maxWidth: 280, lineHeight: '20px' }}>
                {tr('Det dukker opp i deres «delt med deg» i appen.', 'It’ll appear in their “shared with you” in the app.')}</p>
              <button onClick={() => close(onClose)} className="vibe-press" style={{ width: '100%', height: 52, marginTop: 20, border: 'none', cursor: 'pointer', borderRadius: 14,
                background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow)' }}>{tr('Ferdig', 'Done')}</button>
            </div>
          ) : (
            <>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)' }}>{tr('Del med @' + contact.username, 'Share with @' + contact.username)}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginTop: 6 }}>{tr('Velg noe å dele', 'Choose something to share')}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginTop: 16 }}>
                {COMM_SHAREABLE.map(s => {
                  const on = picked && picked.id === s.id;
                  return (
                    <button key={s.id} onClick={() => setPicked(s)} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 13, padding: 11, cursor: 'pointer', width: '100%', textAlign: 'left',
                      borderRadius: 16, background: on ? 'var(--grad-brand-soft)' : 'var(--surface)', border: '1px solid ' + (on ? 'var(--brand-lavender)' : 'var(--hairline)'), boxShadow: on ? 'var(--sh-sm)' : 'var(--sh-xs)' }}>
                      <span style={{ position: 'relative', width: 52, height: 48, borderRadius: 12, flex: '0 0 auto', overflow: 'hidden', boxShadow: '0 6px 14px rgba(24,40,72,.16)' }}>
                        <span style={{ position: 'absolute', inset: 0, backgroundImage: `url("${photoURL(s.scene)}")`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                        <span style={{ position: 'absolute', inset: 0, background: 'rgba(20,28,50,.18)', display: 'grid', placeItems: 'center' }}><Icon name={s.icon} size={16} color="#fff" /></span>
                      </span>
                      <span style={{ flex: 1, minWidth: 0 }}>
                        <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr(s.name, s.name_en)}</span>
                        <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>{s.kind === 'video' ? tr('Video', 'Video') : s.kind === 'sound' ? tr('Lyd', 'Sound') : tr('Pust', 'Breath')}</span>
                      </span>
                      <span style={{ width: 22, height: 22, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', border: '2px solid ' + (on ? 'var(--brand-violet)' : 'var(--hairline)'), background: on ? 'var(--brand-violet)' : 'transparent' }}>
                        {on && <Icon name="check" size={13} color="#fff" />}</span>
                    </button>
                  );
                })}
              </div>
              <button onClick={() => picked && setSent(true)} disabled={!picked} className="vibe-press" style={{ width: '100%', height: 54, marginTop: 18, border: 'none', cursor: picked ? 'pointer' : 'default',
                borderRadius: 15, background: picked ? 'var(--grad-brand)' : 'var(--cream-deep)', color: picked ? 'var(--on-brand)' : 'var(--ink-3)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px',
                opacity: picked ? 1 : .7, boxShadow: picked ? 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.45)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
                <Icon name="send" size={17} color={picked ? 'var(--on-brand)' : 'var(--ink-3)'} />{tr('Send', 'Send')}</button>
              <button onClick={() => close(onClose)} className="vibe-press" style={{ width: '100%', marginTop: 6, padding: 12, border: 'none', cursor: 'pointer',
                background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Avbryt', 'Cancel')}</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ===================== USERNAME EDITOR (live availability) ===================== */
function CommUsernameSheet({ current, onClose, onSave }) {
  const [leaving, setLeaving] = React.useState(false);
  const [val, setVal] = React.useState(current || '');
  const close = (cb) => { setLeaving(true); setTimeout(() => cb && cb(), 340); };
  const valid = commValidate(val);
  const avail = valid.ok && commAvailable(val, current);
  const unchanged = val.trim().toLowerCase() === (current || '').toLowerCase();
  const state = unchanged ? 'same' : !valid.ok ? 'invalid' : avail ? 'free' : 'taken';
  const msg = state === 'invalid' ? valid.msg
    : state === 'taken' ? tr('@' + val.trim().toLowerCase() + ' er opptatt', '@' + val.trim().toLowerCase() + ' is taken')
    : state === 'free' ? tr('@' + val.trim().toLowerCase() + ' er ledig', '@' + val.trim().toLowerCase() + ' is available')
    : tr('Dette er brukernavnet ditt', 'This is your current username');
  const tone = state === 'free' ? '#4FA07E' : (state === 'taken' || state === 'invalid') ? '#B4566B' : 'var(--ink-3)';
  const save = () => { if (state === 'free') { COMM_TAKEN.delete((current || '').toLowerCase()); COMM_TAKEN.add(val.trim().toLowerCase()); close(() => onSave(val.trim().toLowerCase())); } };
  if (window.FI_POP && window.FiUsernameSheet) return <window.FiUsernameSheet val={val} setVal={setVal} state={state} msg={msg} save={save} leaving={leaving} onCancel={() => close(onClose)} />;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 92, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={() => close(onClose)} style={{ position: 'absolute', inset: 0, background: 'rgba(8,12,26,.5)', backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)',
        opacity: leaving ? 0 : 1, transition: 'opacity .34s var(--ease-calm)', animation: 'obScrimIn .34s var(--ease-calm)' }} />
      <div style={{ position: 'relative', borderTopLeftRadius: 28, borderTopRightRadius: 28, background: 'var(--cream-hi)', overflow: 'hidden',
        boxShadow: '0 -18px 50px rgba(16,28,60,.32)', transform: leaving ? 'translateY(105%)' : 'none', transition: 'transform .34s var(--ease-calm)', animation: 'obSheetUp .46s var(--ease-calm)' }}>
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 42, height: 5, borderRadius: 3, zIndex: 3, background: 'rgba(120,120,150,.28)' }} />
        <div style={{ padding: '30px 22px 26px' }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)' }}>{tr('VIBE-brukernavn', 'VIBE username')}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginTop: 6 }}>{tr('Velg ditt brukernavn', 'Choose your username')}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16, background: 'var(--cream)', border: '1px solid ' + (state === 'free' ? 'rgba(79,160,126,.5)' : (state === 'taken' || state === 'invalid') ? 'rgba(180,86,107,.5)' : 'var(--hairline)'),
            borderRadius: 14, padding: '13px 14px', transition: 'border-color .25s' }}>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink-3)' }}>@</span>
            <input value={val} autoFocus onChange={e => setVal(e.target.value.replace(/\s/g, '').toLowerCase().slice(0, 20))} placeholder={tr('brukernavn', 'username')}
              style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }} />
            {state === 'free' && <Icon name="check-circle-2" size={18} color="#4FA07E" />}
            {(state === 'taken' || state === 'invalid') && <Icon name="alert-circle" size={18} color="#B4566B" />}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 9, minHeight: 18 }}>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: tone }}>{msg}</span>
          </div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', marginTop: 4, lineHeight: '20px' }}>{tr('3–20 tegn · små bokstaver, tall, _ og . · må være unikt', '3–20 chars · lowercase, numbers, _ and . · must be unique')}</div>
          <button onClick={save} disabled={state !== 'free'} className="vibe-press" style={{ width: '100%', height: 54, marginTop: 18, border: 'none', cursor: state === 'free' ? 'pointer' : 'default',
            borderRadius: 15, background: state === 'free' ? 'var(--grad-brand)' : 'var(--cream-deep)', color: state === 'free' ? 'var(--on-brand)' : 'var(--ink-3)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px',
            opacity: state === 'free' ? 1 : .7, boxShadow: state === 'free' ? 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.45)' : 'none' }}>{tr('Lagre brukernavn', 'Save username')}</button>
          <button onClick={() => close(onClose)} className="vibe-press" style={{ width: '100%', marginTop: 6, padding: 12, border: 'none', cursor: 'pointer',
            background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Avbryt', 'Cancel')}</button>
        </div>
      </div>
    </div>
  );
}

/* ===================== COMMUNITY ROOM (members) ===================== */
function CommunityRoom({ username, member, planInfo, onJoin, onBack, onUsername, onForum, onTogether, onOpenShared }) {
  if (!member) return <CommunityLocked onJoin={onJoin} onBack={onBack} />;

  const [unameSheet, setUnameSheet] = React.useState(false);
  const [friends, setFriends] = React.useState(() => COMM_INIT_FRIENDS.map(COMM_FIND));
  const [reqIn, setReqIn] = React.useState(() => COMM_INIT_REQUESTS.map(COMM_FIND));
  const [reqOut, setReqOut] = React.useState(() => new Set());
  const [blocked, setBlocked] = React.useState(() => new Set());
  const [shared, setShared] = React.useState(() => COMM_INIT_SHARED.slice());
  const [searchable, setSearchable] = React.useState(true);
  const [q, setQ] = React.useState('');
  const [sheet, setSheet] = React.useState(null);      // contact for actions
  const [shareC, setShareC] = React.useState(null);    // contact to share to
  const [toast, setToast] = React.useState(null);
  const timers = React.useRef([]);
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const flash = (m) => { setToast(m); const t = setTimeout(() => setToast(null), 2400); timers.current.push(t); };

  const friendIds = new Set(friends.map(f => f.id));
  const reqInIds = new Set(reqIn.map(r => r.id));
  const statusOf = (m) => friendIds.has(m.id) ? 'friend' : reqInIds.has(m.id) ? 'approve' : reqOut.has(m.id) ? 'pending' : 'add';

  const results = q.trim().length >= 1
    ? COMM_DIRECTORY.filter(m => !blocked.has(m.id) && (m.username.includes(q.trim().toLowerCase()) || (friendIds.has(m.id) && m.name.toLowerCase().includes(q.trim().toLowerCase()))))
    : [];

  const sendRequest = (m) => {
    setReqOut(s => new Set([...s, m.id]));
    flash(tr('Forespørsel sendt til @' + m.username, 'Request sent to @' + m.username));
    // simulated acceptance (sync is deferred — this stands in for the other person approving)
    const t = setTimeout(() => {
      setReqOut(s => { const n = new Set(s); n.delete(m.id); return n; });
      setFriends(f => f.find(x => x.id === m.id) ? f : [m, ...f]);
      flash(tr('@' + m.username + ' godtok forespørselen', '@' + m.username + ' accepted your request'));
    }, 2800);
    timers.current.push(t);
  };
  const approve = (m) => { setReqIn(r => r.filter(x => x.id !== m.id)); setFriends(f => f.find(x => x.id === m.id) ? f : [m, ...f]); flash(tr('Dere er nå venner', 'You’re now friends')); };
  const decline = (m) => { setReqIn(r => r.filter(x => x.id !== m.id)); };
  const removeFriend = (m) => { setFriends(f => f.filter(x => x.id !== m.id)); flash(tr('@' + m.username + ' fjernet', '@' + m.username + ' removed')); };
  const blockFriend = (m) => { setFriends(f => f.filter(x => x.id !== m.id)); setReqIn(r => r.filter(x => x.id !== m.id)); setBlocked(s => new Set([...s, m.id])); flash(tr('@' + m.username + ' blokkert', '@' + m.username + ' blocked')); };
  const onResultAction = (m) => { const st = statusOf(m); if (st === 'add') sendRequest(m); else if (st === 'approve') approve(m); };

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div style={{ position: 'absolute', top: -120, left: -40, right: -40, height: 300, pointerEvents: 'none',
        background: 'radial-gradient(58% 70% at 28% 6%, rgba(154,161,219,.28), transparent 62%), radial-gradient(54% 64% at 88% 2%, rgba(120,200,210,.22), transparent 62%)' }} />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '54px 22px 110px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <BackBtn onClick={onBack} dark={false} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, color: 'var(--ink)', lineHeight: '38px' }}>{tr('Fellesskap', 'Community')}</div>
          </div>
          {planInfo && planInfo.founding
            ? <FoundingBadge size="sm" />
            : <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--brand-violet)', background: 'var(--c-guide-bg)', borderRadius: 'var(--r-pill)', padding: '4px 9px' }}>
              <Icon name="sparkles" size={11} color="var(--brand-violet)" />Sirkel</span>}
        </div>

        {/* your handle */}
        <button onClick={() => setUnameSheet(true)} className="vibe-press" style={{ width: '100%', textAlign: 'left', cursor: 'pointer', marginTop: 16, display: 'flex', alignItems: 'center', gap: 13,
          background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 18, padding: '12px 14px', boxShadow: 'var(--sh-xs)' }}>
          <CommAvatar name="Malin" username={username} size={46} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>@{username}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>{tr('Ditt VIBE-brukernavn', 'Your VIBE username')}</div>
          </div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', color: 'var(--brand-violet)' }}>
            <Icon name="pencil" size={14} color="var(--brand-violet)" />{tr('Endre', 'Edit')}</span>
        </button>

        {/* forum entry — the persistent space between live sessions */}
        <ForumBanner onClick={onForum} />

        {/* search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, background: 'var(--surface)', border: '1px solid var(--hairline)', borderRadius: 14, padding: '12px 14px', boxShadow: 'var(--sh-xs)' }}>
          <Icon name="search" size={18} color="var(--ink-3)" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={tr('Søk etter brukernavn …', 'Search by username …')}
            style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }} />
          {q && <button onClick={() => setQ('')} className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'grid' }}><Icon name="x" size={16} color="var(--ink-3)" /></button>}
        </div>

        {/* search results */}
        {q.trim() && (
          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {results.length === 0
              ? <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', padding: '10px 4px', textAlign: 'center' }}>{tr('Ingen medlemmer matcher «' + q + '».', 'No members match “' + q + '”.')}</div>
              : results.map(m => (
                <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs)' }}>
                  <CommAvatar name={friendIds.has(m.id) ? m.name : null} username={m.username} accent={m.accent} size={44} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>@{m.username}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>
                      {friendIds.has(m.id) ? m.name : (m.mutual > 0 ? m.mutual + tr(' felles venner', ' mutual friends') : tr('Medlem', 'Member'))}</div>
                  </div>
                  <CommStatusBtn state={statusOf(m)} onClick={() => onResultAction(m)} />
                </div>
              ))}
          </div>
        )}

        {/* shared with you */}
        {!q.trim() && shared.length > 0 && (
          <>
            <FEyb style={{ marginTop: 22, marginBottom: 10 }}>{tr('Delt med deg', 'Shared with you')}</FEyb>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {shared.map((s, i) => {
                const fr = COMM_FIND(s.from);
                return (
                  <button key={i} onClick={() => onOpenShared(s.item)} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 11, cursor: 'pointer', width: '100%', textAlign: 'left',
                    borderRadius: 18, background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-sm)' }}>
                    <span style={{ position: 'relative', width: 56, height: 52, borderRadius: 13, flex: '0 0 auto', overflow: 'hidden', boxShadow: '0 6px 14px rgba(24,40,72,.16)' }}>
                      <span style={{ position: 'absolute', inset: 0, backgroundImage: `url("${photoURL(s.item.scene)}")`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                      <span style={{ position: 'absolute', inset: 0, background: 'rgba(20,28,50,.2)', display: 'grid', placeItems: 'center' }}>
                        <span style={{ width: 26, height: 26, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.92)' }}><Icon name="play" size={13} color="var(--brand-violet)" /></span></span>
                    </span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr(s.item.name, s.item.name_en)}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                        <CommAvatar username={fr.username} accent={fr.accent} size={18} />
                        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>{tr('fra @', 'from @')}{fr.username}</span>
                      </span>
                    </span>
                    <Icon name="chevron-right" size={18} color="var(--ink-3)" /></button>
                );
              })}
            </div>
          </>
        )}

        {/* incoming friend requests */}
        {!q.trim() && reqIn.length > 0 && (
          <>
            <FEyb style={{ marginTop: 22, marginBottom: 10 }}>{tr('Venneforespørsler', 'Friend requests')} · {reqIn.length}</FEyb>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {reqIn.map(m => (
                <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 13px', borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs)' }}>
                  <CommAvatar username={m.username} accent={m.accent} size={44} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>@{m.username}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>{m.mutual > 0 ? m.mutual + tr(' felles', ' mutual') : tr('Vil bli venn', 'Wants to connect')}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 7, flex: '0 0 auto' }}>
                    <button onClick={() => decline(m)} className="vibe-press" aria-label={tr('Avslå', 'Decline')} style={{ width: 38, height: 38, borderRadius: '50%', cursor: 'pointer', border: '1px solid var(--hairline)', background: 'var(--surface)', display: 'grid', placeItems: 'center' }}>
                      <Icon name="x" size={17} color="var(--ink-3)" /></button>
                    <button onClick={() => approve(m)} className="vibe-press" aria-label={tr('Godkjenn', 'Approve')} style={{ width: 38, height: 38, borderRadius: '50%', cursor: 'pointer', border: 'none', background: 'var(--grad-brand)', display: 'grid', placeItems: 'center', boxShadow: 'var(--sh-glow)' }}>
                      <Icon name="check" size={17} color="var(--on-brand)" /></button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* contacts list */}
        {!q.trim() && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 22, marginBottom: 10 }}>
              <FEyb style={{ margin: 0 }}>{tr('Vibe-kontakter', 'Vibe contacts')} · {friends.length}</FEyb>
            </div>
            {friends.length === 0
              ? <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', padding: '16px 4px', textAlign: 'center', lineHeight: '20px' }}>{tr('Ingen kontakter ennå. Søk etter brukernavn for å legge til venner.', 'No contacts yet. Search by username to add friends.')}</div>
              : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                  {friends.map(m => (
                    <button key={m.id} onClick={() => setSheet(m)} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 13px', cursor: 'pointer', width: '100%', textAlign: 'left',
                      borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs)' }}>
                      <CommAvatar name={m.name} username={m.username} accent={m.accent} size={46} />
                      <span style={{ flex: 1, minWidth: 0 }}>
                        <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{m.name}</span>
                        <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>@{m.username}</span>
                      </span>
                      <span onClick={(e) => { e.stopPropagation(); onTogether(m); }} className="vibe-press" aria-label={tr('Pust sammen', 'Breathe together')} style={{ width: 40, height: 40, borderRadius: '50%', flex: '0 0 auto', cursor: 'pointer', display: 'grid', placeItems: 'center', background: 'var(--grad-brand-soft)', border: '1px solid var(--brand-lavender)' }}>
                        <Icon name="wind" size={18} color="var(--brand-violet)" /></span>
                      <Icon name="more-vertical" size={18} color="var(--ink-3)" />
                    </button>
                  ))}
                </div>
              )}
          </>
        )}

        {/* privacy: discoverability */}
        {!q.trim() && (
          <>
            <FEyb style={{ marginTop: 24, marginBottom: 10 }}>{tr('Personvern', 'Privacy')}</FEyb>
            <div style={{ background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 18, padding: '14px 16px', boxShadow: 'var(--sh-xs)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Icon name="search" size={19} color="var(--brand-violet)" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr('Synlig i søk', 'Discoverable in search')}</div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>{tr('Andre kan finne deg på brukernavn', 'Others can find you by username')}</div>
                </div>
                <button onClick={() => setSearchable(v => !v)} className="vibe-press" aria-label={tr('Synlig i søk', 'Discoverable in search')} style={{ width: 48, height: 28, borderRadius: 999, flex: '0 0 auto', cursor: 'pointer', border: 'none', position: 'relative',
                  background: searchable ? 'var(--brand-violet)' : 'var(--cream-deep)', transition: 'background .3s var(--ease-calm)' }}>
                  <span style={{ position: 'absolute', top: 3, left: searchable ? 23 : 3, width: 22, height: 22, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 5px rgba(20,18,48,.3)', transition: 'left .3s var(--ease-calm)' }} /></button>
              </div>
              {!searchable && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', marginTop: 11, paddingTop: 11, borderTop: '1px solid var(--hairline-2)', lineHeight: '20px' }}>
                {tr('Du er skjult i søk. Eksisterende kontakter beholdes, og du kan fortsatt sende forespørsler selv.', 'You’re hidden from search. Existing contacts stay, and you can still send requests yourself.')}</div>}
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 13, paddingTop: 13, borderTop: '1px solid var(--hairline-2)' }}>
                <Icon name="shield-check" size={17} color="var(--ink-3)" />
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', lineHeight: '20px' }}>{tr('Kun medlemmer kan søkes opp. Venner krever godkjenning. Ingen telefonnummer deles.', 'Only members are discoverable. Friends require approval. No phone numbers shared.')}</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* toast */}
      {toast && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 26, display: 'flex', justifyContent: 'center', zIndex: 95, pointerEvents: 'none' }}>
        <div style={{ maxWidth: '86%', display: 'inline-flex', alignItems: 'center', gap: 9, padding: '11px 16px', borderRadius: 999, background: 'rgba(18,24,44,.92)',
          backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', boxShadow: '0 14px 32px rgba(8,12,24,.4)', animation: 'obSheetUp .34s var(--ease-calm)' }}>
          <Icon name="check-circle-2" size={16} color="#9FE8D2" />
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff' }}>{toast}</span></div>
      </div>}

      {sheet && <CommContactSheet contact={sheet} onClose={() => setSheet(null)}
        onTogether={(c) => { setSheet(null); onTogether(c); }}
        onShare={(c) => { setSheet(null); setShareC(c); }}
        onRemove={removeFriend} onBlock={blockFriend} />}
      {shareC && <CommShareSheet contact={shareC} onClose={() => setShareC(null)} />}
      {unameSheet && <CommUsernameSheet current={username} onClose={() => setUnameSheet(false)} onSave={(v) => { setUnameSheet(false); onUsername(v); flash(tr('Brukernavn lagret', 'Username saved')); }} />}
    </div>
  );
}

Object.assign(window, {
  COMM_PALETTE, COMM_DIRECTORY, COMM_TAKEN, COMM_FIND, COMM_SHAREABLE, COMM_INIT_FRIENDS,
  commAccent, commSlug, genUsername, commValidate, commAvailable,
  CommAvatar, CommStatusBtn, CommUsernameSheet, CommunityLocked, CommContactSheet, CommShareSheet, CommunityRoom,
});
