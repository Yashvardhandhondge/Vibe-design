/* ============================================================
   VIBE Final — «Din tid med VIBE»: pille på Hjem og kort på Profil.
   En stille oversikt: aldri mas, aldri en null som refser, ingen mål, ingen feiring.
   Tall følger tweaks (window.FTM_TW) + minutter fra økter som fullføres i prototypen.
   ============================================================ */
const FTM_E = 'cubic-bezier(.42,0,.18,1)';
const FTM_RM = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FTM = { extra: 0, homeShown: null, pillSeen: false, cardSeen: false, open: null, subs: new Set() };
const FTM_DAYS = [['Man', 'Mon'], ['Tir', 'Tue'], ['Ons', 'Wed'], ['Tor', 'Thu'], ['Fre', 'Fri'], ['Lør', 'Sat'], ['Søn', 'Sun']];
const FTM_WEEK = [8, 12, 5, 15, 0, 9, 6];

if (typeof document !== 'undefined' && !document.getElementById('ftm-css')) {
  const st = document.createElement('style'); st.id = 'ftm-css';
  st.textContent = '@keyframes ftmRise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}@keyframes ftmFade{from{opacity:0}to{opacity:1}}'
    + '.stage{--ftm-card:linear-gradient(160deg,rgba(255,255,255,.82),rgba(244,241,253,.7));--ftm-pill:linear-gradient(180deg,rgba(255,255,255,.9),rgba(246,244,252,.82));--ftm-bar:linear-gradient(180deg,#D6CCF8,#B8A8EE);--ftm-today:linear-gradient(180deg,#B6A2F0,#8E6FD0);--ftm-zero:rgba(142,111,208,.22);--ftm-cap:linear-gradient(180deg,rgba(142,111,208,.16),rgba(142,111,208,.05));--ftm-ic:#6E58B8;--ftm-base:rgba(43,42,106,.12)}'
    + '.stage[data-vibe-mode="night"]{--ftm-card:linear-gradient(160deg,rgba(42,44,84,.92),rgba(22,24,52,.94));--ftm-pill:linear-gradient(180deg,rgba(46,48,92,.9),rgba(28,30,64,.92));--ftm-bar:linear-gradient(180deg,rgba(200,186,250,.62),rgba(160,140,232,.5));--ftm-today:linear-gradient(180deg,#C9B8FF,#9A80E6);--ftm-zero:rgba(200,186,250,.22);--ftm-cap:linear-gradient(180deg,rgba(192,176,245,.2),rgba(192,176,245,.06));--ftm-ic:#D9CFFF;--ftm-base:rgba(255,255,255,.1)}';
  document.head.appendChild(st);
}

function ftmTw() { const t = (typeof window !== 'undefined' && window.FTM_TW) || {}; return { today: parseInt(t.today, 10) || 0, mid: t.mid || 'dager på rad', streak: parseInt(t.streak, 10) || 0, fresh: t.user === 'helt ny', sunday: t.day === 'søndag' }; }
function ftmEmit() { FTM.subs.forEach(f => f()); }
function useFtm() { const [, f] = React.useState(0); React.useEffect(() => { const fn = () => f(n => n + 1); FTM.subs.add(fn); return () => FTM.subs.delete(fn); }, []); return FTM; }
function ftmAdd(min) { FTM.extra += Math.max(1, Math.round(min || 0)); ftmEmit(); }
function ftmReset() { FTM.extra = 0; FTM.homeShown = null; ftmEmit(); }
/* minutter i dag — samme tall i pillen og på kortet */
function ftmToday() { const t = ftmTw(); return (t.fresh ? 0 : t.today) + FTM.extra; }
function ftmData() {
  const t = ftmTw(); const T = ftmToday(); const ti = t.sunday ? 6 : 1;
  const fresh = t.fresh && FTM.extra === 0;
  const week = FTM_DAYS.map((d, i) => ({ name: tr(d[0], d[1]), state: i === ti ? 'today' : i < ti && !t.fresh ? 'past' : 'future', min: i === ti ? T : FTM_WEEK[i] }));
  const inWeek = week.filter(d => d.state !== 'future' && d.min > 0).length;
  const streak = t.fresh ? (T > 0 ? 1 : 0) : t.streak;
  const mid = t.mid === 'dager på rad' && streak > 0
    ? { n: streak, label: streak === 1 ? tr('Dag på rad', 'Day in a row') : tr('Dager på rad', 'Days in a row') }
    : { n: inWeek, label: inWeek === 1 ? tr('Dag denne uken', 'Day this week') : tr('Dager denne uken', 'Days this week') };
  const total = t.fresh ? (T > 0 ? 1 : 0) : 31;
  return { fresh, T, week, mid, total, scale: Math.max(20, ...week.filter(d => d.state !== 'future').map(d => d.min)) };
}

/* tallet teller rolig opp til den nye verdien */
function FtmCount({ value }) {
  const [n, setN] = React.useState(() => (FTM.homeShown != null && FTM.homeShown < value && !FTM_RM ? FTM.homeShown : value));
  React.useEffect(() => {
    const from = FTM.homeShown != null && FTM.homeShown < value && !FTM_RM ? FTM.homeShown : value; FTM.homeShown = value;
    if (from === value) { setN(value); return; }
    const steps = Math.min(28, value - from); let i = 0;
    const start = setTimeout(() => { id = setInterval(() => { i++; const k = i / steps; const e = 1 - Math.pow(1 - k, 2.2); setN(Math.round(from + (value - from) * e)); if (i >= steps) clearInterval(id); }, Math.max(45, 1500 / steps)); }, 700);
    let id = 0; return () => { clearTimeout(start); clearInterval(id); };
  }, [value]);
  return <React.Fragment>{n} {n === 1 ? tr('minutt', 'minute') : tr('minutter', 'minutes')}</React.Fragment>;
}

/* ---------- pillen på Hjem: en liten, stille linje i hilsenen — mellom ordmerket og datoen. Vises først når brukeren har gjort noe i dag ---------- */
function FtmHomePill({ show, top, mode }) {
  useFtm(); const T = ftmToday(); const night = mode === 'night';
  if (T < 1 || ftmData().fresh) return null;
  const ink = night ? '#FFFFFF' : '#1B2652'; const mint = night ? '#96E8D2' : '#2E8796';
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top, height: 44, zIndex: 2, display: 'grid', placeItems: 'center', pointerEvents: 'none' }}>
      <button onClick={() => { ftmSetOpen(true); window.__ftmOpen && window.__ftmOpen(); }} className="vibe-press" aria-label={T + (T === 1 ? tr(' minutt med VIBE i dag', ' minute with VIBE today') : tr(' minutter med VIBE i dag', ' minutes with VIBE today'))}
        style={{ height: 44, padding: '0 8px', border: 'none', background: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', pointerEvents: show ? 'auto' : 'none',
          opacity: show ? 1 : 0, transform: show || FTM_RM ? 'none' : 'translateY(6px) scale(.96)', transition: `opacity .9s ${FTM_E}, transform 1s cubic-bezier(.34,1.3,.5,1)` }}>
        <span data-fi-keep="" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, height: 30, padding: '0 8px 0 6px', borderRadius: 15, whiteSpace: 'nowrap',
          background: night ? 'linear-gradient(180deg, #30326ab8, #1e2048c7)' : 'linear-gradient(180deg, #ffffffd1, #ffffff99)',
          boxShadow: night ? 'inset 0 1px 0 #ffffff2e, 0 10px 20px -14px #000000b3' : 'inset 0 1.5px 0 #ffffffe6, 0 12px 22px -16px #142850a6' }}>
          <span style={{ position: 'relative', width: 18, height: 18, flex: '0 0 auto', display: 'grid', placeItems: 'center' }}>
            <span aria-hidden className="vibe-breathe" data-fi-keep="" style={{ position: 'absolute', inset: -3, borderRadius: '50%', background: `radial-gradient(circle, ${mint}59, ${mint}00 70%)` }} />
            <Icon name="flower-2" size={14} color={mint} style={{ position: 'relative' }} /></span>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: ink, fontVariantNumeric: 'tabular-nums' }}><strong style={{ fontWeight: 500 }}><FtmCount value={T} /></strong>{tr(' med VIBE i dag', ' with VIBE today')}</span>
          <Icon name="chevron-right" size={13} color={ink} style={{ opacity: .8 }} />
        </span>
      </button>
    </div>
  );
}

/* ---------- kortet på Profil: kan åpnes og lukkes. Lukket viser det bare overskriften og én stille linje ---------- */
const FTM_OPEN_KEY = 'vibe_ftm_open_nk';
if (typeof document !== 'undefined' && !document.getElementById('ftm-css2')) {
  const st = document.createElement('style'); st.id = 'ftm-css2';
  st.textContent = '.stage{--ftm-hero:linear-gradient(150deg,rgba(192,176,245,.5),rgba(230,183,224,.34));--ftm-tile:linear-gradient(180deg,rgba(255,255,255,.78),rgba(255,255,255,.5));--ftm-glow:rgba(142,111,208,.28)}'
    + '.stage[data-vibe-mode="night"]{--ftm-hero:linear-gradient(150deg,rgba(168,148,240,.36),rgba(120,100,200,.14));--ftm-tile:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.05));--ftm-glow:rgba(192,176,245,.3)}'
    + '.ftm-head{outline:none;-webkit-tap-highlight-color:transparent;transition:opacity .25s ease}.ftm-head:active{opacity:.72}.ftm-head:focus-visible{box-shadow:inset 0 0 0 3px color-mix(in srgb,var(--brand-violet) 30%,transparent);border-radius:28px}';
  document.head.appendChild(st);
}
function ftmIsOpen() { if (FTM.open == null) { try { FTM.open = localStorage.getItem(FTM_OPEN_KEY) !== '0'; } catch (e) { FTM.open = true; } } return FTM.open; }
function ftmSetOpen(v) { FTM.open = !!v; try { localStorage.setItem(FTM_OPEN_KEY, v ? '1' : '0'); } catch (e) {} ftmEmit(); }

function FtmCard({ style }) {
  useFtm(); const d = ftmData(); const open = ftmIsOpen() && !d.fresh;
  const [grown, setGrown] = React.useState(FTM_RM);
  React.useEffect(() => { if (FTM_RM) return; if (!open) { const t = setTimeout(() => setGrown(false), 500); return () => clearTimeout(t); } const t = setTimeout(() => setGrown(true), FTM.cardSeen ? 420 : 600); FTM.cardSeen = true; return () => clearTimeout(t); }, [open]);
  const SOFT = 'cubic-bezier(.22,1,.36,1)';
  const hair = { height: 1, background: 'linear-gradient(to right, transparent, color-mix(in srgb, var(--ink-3) 34%, transparent) 18%, color-mix(in srgb, var(--ink-3) 34%, transparent) 82%, transparent)' };
  const tileSh = 'inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo), 0 10px 18px -14px rgba(16,28,60,.35)';
  const puck = (icon) => <span style={{ width: 30, height: 30, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'color-mix(in srgb, var(--brand-violet) 16%, transparent)' }}><Icon name={icon} size={15} color="var(--ftm-ic)" /></span>;
  const row = (icon, n, label) => (
    <div style={{ flex: 1, minHeight: 48, borderRadius: 18, padding: '0 8px 0 10px', display: 'flex', alignItems: 'center', gap: 7, background: 'var(--ftm-tile)', boxShadow: tileSh }}>
      <Icon name={icon} size={16} color="var(--ftm-ic)" style={{ flex: '0 0 auto' }} />
      <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', fontVariantNumeric: 'tabular-nums', flex: '0 0 auto' }}>{n}</span>
      <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', whiteSpace: 'nowrap', flex: '0 0 auto' }}>{label}</span>
    </div>);
  const sum = d.fresh ? tr('Her ser du tiden din med VIBE etter den første pausen.', 'Here you will see your time with VIBE after the first pause.')
    : open ? tr('Små pauser som støtter deg i hverdagen', 'Small pauses that support you in everyday life')
    : [d.T > 0 ? d.T + tr(' min i dag', ' min today') : null, d.mid.n > 0 ? d.mid.n + ' ' + d.mid.label.toLowerCase() : null].filter(Boolean).join(' · ') || tr('Små pauser som støtter deg i hverdagen', 'Small pauses that support you in everyday life');
  const toggle = () => ftmSetOpen(!ftmIsOpen());
  return (
    <div data-screen-label="Din tid med VIBE" style={{ position: 'relative', borderRadius: 28, marginTop: 16, overflow: 'hidden', background: 'var(--ftm-card)',
      boxShadow: '0 26px 44px -26px color-mix(in srgb, var(--brand-violet) 75%, transparent), 0 8px 18px -12px rgba(16,28,60,.26), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)', ...style }}>
      <span aria-hidden data-fi-keep="" style={{ position: 'absolute', right: -80, top: -110, width: 280, height: 280, borderRadius: '50%', pointerEvents: 'none', background: 'radial-gradient(closest-side, var(--ftm-glow), transparent)', opacity: open ? 1 : .55, transition: `opacity .8s ${FTM_E}` }} />
      <span aria-hidden data-fi-keep="" style={{ position: 'absolute', left: -90, bottom: -150, width: 260, height: 260, borderRadius: '50%', pointerEvents: 'none', background: 'radial-gradient(closest-side, #96E8D224, #96E8D200)', opacity: open ? 1 : 0, transition: `opacity .8s ${FTM_E}` }} />

      {/* overskriften — trykk åpner og lukker */}
      <div data-fi-keep="" {...(d.fresh ? {} : { role: 'button', tabIndex: 0, onClick: toggle, onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } }, 'aria-expanded': open, className: 'ftm-head' })}
        style={{ position: 'relative', boxSizing: 'border-box', height: d.fresh ? 'auto' : 88, display: 'flex', alignItems: 'center', gap: 13, padding: '12px 14px 12px 16px', cursor: d.fresh ? 'default' : 'pointer', userSelect: 'none', WebkitUserSelect: 'none' }}>
        <span aria-hidden data-fi-keep="" style={{ position: 'relative', width: 42, height: 42, flex: '0 0 auto', display: 'grid', placeItems: 'center' }}>
          <span className="vibe-breathe" data-fi-keep="" style={{ position: 'absolute', inset: -6, borderRadius: '50%', background: 'radial-gradient(circle, var(--ftm-glow), transparent 70%)' }} />
          <span data-fi-keep="" style={{ position: 'relative', width: 42, height: 42, borderRadius: '50%', display: 'grid', placeItems: 'center',
            background: 'radial-gradient(120% 120% at 32% 22%, #4A47A0 0%, #33317A 55%, #24235C 100%)', boxShadow: '0 12px 20px -10px #8E6FD0, inset 0 1.5px 0 #ffffff4d, inset 0 -3px 6px #0a082859' }}>
            <img src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="" style={{ width: 27, height: 27, objectFit: 'contain', filter: 'brightness(0) invert(1) drop-shadow(0 0 4px rgba(192,176,245,.85))' }} /></span>
        </span>
        <span style={{ flex: 1, minWidth: 0, display: 'block' }}>
          <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr('Din tid med VIBE', 'Your time with VIBE')}</span>
          <span key={open ? 'o' : 'c'} style={{ display: 'block', height: d.fresh ? 'auto' : 36, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', marginTop: 3, textWrap: 'pretty', fontVariantNumeric: 'tabular-nums', animation: `ftmFade .6s ${FTM_E} both` }}>{sum}</span>
        </span>
        {!d.fresh && <span aria-hidden style={{ width: 34, height: 34, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--ftm-tile)', boxShadow: tileSh }}>
          <span style={{ display: 'grid', placeItems: 'center', transform: open ? 'rotate(180deg)' : 'none', transition: FTM_RM ? 'none' : `transform .7s ${FTM_E}` }}><Icon name="chevron-down" size={17} color="var(--ink-2)" /></span></span>}
      </div>

      {!d.fresh && <div style={{ display: 'grid', gridTemplateRows: open ? '1fr' : '0fr', transition: FTM_RM ? 'none' : `grid-template-rows .8s ${FTM_E}` }}>
        <div style={{ overflow: 'hidden', minHeight: 0 }}>
          <div style={{ position: 'relative', padding: '2px 14px 16px', opacity: open ? 1 : 0, transition: `opacity ${open ? .8 : .35}s ${FTM_E} ${open ? .18 : 0}s` }}>
            {/* i dag står fram; de to andre feltene ligger rolig ved siden av */}
            <div style={{ display: 'flex', gap: 10, alignItems: 'stretch' }}>
              <div style={{ flex: '0 0 108px', boxSizing: 'border-box', borderRadius: 22, padding: '12px 10px 12px 12px', background: 'var(--ftm-hero)', boxShadow: 'inset 0 1.5px 0 var(--fi-hi), 0 14px 24px -16px color-mix(in srgb, var(--brand-violet) 80%, transparent)' }}>
                <Icon name="flower-2" size={18} color="var(--ftm-ic)" />
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', color: 'var(--ink)', marginTop: 6, fontVariantNumeric: 'tabular-nums', letterSpacing: '-.01em' }}>{d.T}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', marginTop: 4, whiteSpace: 'nowrap' }}>{d.T === 1 ? tr('Minutt i dag', 'Minute today') : tr('Minutter i dag', 'Minutes today')}</div>
              </div>
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {row('sprout', d.mid.n, d.mid.label)}
                {row('calendar', d.total, d.total === 1 ? tr('Dag med VIBE', 'Day with VIBE') : tr('Dager med VIBE', 'Days with VIBE'))}
              </div>
            </div>

            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', margin: '18px 2px 10px' }}>{tr('Denne uken', 'This week')}</div>
            <div role="list" style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 4 }}>
              <span aria-hidden style={{ position: 'absolute', left: 2, right: 2, top: 86, height: 1, background: 'var(--ftm-base)' }} />
              {d.week.map((w, i) => { const today = w.state === 'today', future = w.state === 'future'; const h = w.min > 0 ? Math.max(10, Math.round(w.min / d.scale * 50)) : 4; return (
                <div key={i} role="listitem" aria-label={w.name + (future ? '' : ', ' + w.min + ' min')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span style={{ height: 24, display: 'grid', placeItems: 'center' }}>
                    <span data-fi-keep={today ? '' : undefined} style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: today ? 500 : 500, whiteSpace: 'nowrap', padding: today ? '3px 8px' : 0, borderRadius: 10,
                      background: today ? 'var(--grad-brand)' : 'none', boxShadow: today ? '0 8px 14px -8px #8E6FD0, inset 0 1px 0 #ffffff80' : 'none',
                      color: today ? 'var(--on-brand)' : future ? 'color-mix(in srgb, var(--ink-3) 80%, transparent)' : 'var(--ink-2)' }}>{w.name}</span></span>
                  <span style={{ position: 'relative', height: 62, width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                    {!future && <span aria-hidden data-fi-keep="" style={{ position: 'relative', width: 26, height: h, borderRadius: w.min > 0 ? '9px 9px 3px 3px' : 2, transformOrigin: '50% 100%', transform: grown ? 'none' : 'scaleY(.06)', opacity: grown ? 1 : 0,
                      transition: grown ? `transform 1.1s ${SOFT} ${.1 + i * .06}s, opacity .6s ${FTM_E} ${.1 + i * .06}s` : 'none',
                      background: w.min <= 0 ? 'var(--ftm-zero)' : today ? 'var(--ftm-today)' : 'var(--ftm-bar)',
                      boxShadow: w.min > 0 ? (today ? '0 10px 16px -8px #8E6FD0, inset 0 1.5px 0 #ffffff73' : 'inset 0 1.5px 0 #ffffff59') : 'none' }} />}
                  </span>
                  <span style={{ height: 26, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: today ? 500 : 500, color: today ? 'var(--ink)' : 'var(--ink-2)', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>{future ? '' : w.min + ' min'}</span>
                </div>); })}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
              <span aria-hidden style={{ ...hair, flex: 1 }} />
              <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'normal', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>{tr('Hver pause teller', 'Every pause counts')}</span>
              <span aria-hidden style={{ ...hair, flex: 1 }} />
            </div>
          </div>
        </div>
      </div>}
    </div>
  );
}

Object.assign(window, { ftmSetOpen, ftmIsOpen, FTM, FtmHomePill, FtmCard, useFtm, ftmToday, ftmData, ftmAdd, ftmReset });
