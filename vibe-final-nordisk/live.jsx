/* ============================================================
   VIBE — Live courses + Q&A (live.jsx)  ·  Vibe Future only
   Time-bound, instructor-led LIVE digital sessions, extending the
   Events layer with a live format alongside the physical events.
     discovery → enroll / remind (countdown) → live room with a
     calm Q&A panel + gentle reactions + moderation → recording.
   Premium-only (Sirkel/Founder); free users meet a calm upgrade gate.
   Live stream + realtime Q&A are deferred — this builds UI/flow.
   Also defines shared social helpers reused by the forum:
     PremiumGate · AuroraReact · ReportBlockSheet.
   Reuses aurora palette, pucks, frosted glass, CommAvatar, NatureBg.
   ============================================================ */

/* ---------- shared: calm premium upgrade gate ---------- */
function PremiumGate({ headerTitle, icon, title, sub, benefits, onJoin, onBack, preview, heroInstr }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div style={{ position: 'absolute', top: -120, left: -40, right: -40, height: 340, pointerEvents: 'none',
        background: 'radial-gradient(58% 70% at 28% 6%, rgba(154,161,219,.34), transparent 62%), radial-gradient(54% 64% at 88% 2%, rgba(120,200,210,.26), transparent 62%)' }} />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '54px 22px 118px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <BackBtn onClick={onBack} dark={false} />
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: 'var(--ink)' }}>{headerTitle}</div>
        </div>

        {heroInstr ? (
          <>
            {/* clean instructor hero — sharp photo, host identity, no blur-over-text */}
            <div style={(window.fiFrame || (x => x))({ position: 'relative', marginTop: 22, borderRadius: 26, overflow: 'hidden', border: '1px solid var(--hairline)',
              boxShadow: '0 22px 48px -18px rgba(40,52,96,.4), inset 0 1px 0 rgba(255,255,255,.6)' })}>
              <Photo scene={heroInstr.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(12,16,34,.78) 0%, rgba(12,16,34,.28) 42%, rgba(12,16,34,.04) 70%)' }} />
              {/* live/radio chip */}
              <div style={{ position: 'absolute', top: 14, left: 14, display: 'inline-flex', alignItems: 'center', gap: 7, padding: '7px 12px', borderRadius: 'var(--r-pill)',
                background: 'rgba(12,16,34,.42)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,.22)' }}>
                <span className="vibe-livedot" style={{ width: 7, height: 7, borderRadius: '50%', background: '#FF8FA3' }} />
                <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none', color: '#fff' }}>{tr('Live-kurs', 'Live courses')}</span>
              </div>
              {/* host identity */}
              <div style={{ position: 'relative', zIndex: 2, height: 244, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 52, height: 52, borderRadius: '50%', flex: '0 0 auto', overflow: 'hidden', border: '2px solid rgba(255,255,255,.5)', boxShadow: '0 6px 18px rgba(0,0,0,.3)' }}>
                    <Photo scene={heroInstr.scene} radius={'50%'} style={{ width: '100%', height: '100%' }} /></span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: '#fff', textShadow: '0 2px 10px rgba(0,0,0,.45)' }}>{heroInstr.name}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.86)', marginTop: 2, textShadow: '0 1px 8px rgba(0,0,0,.4)' }}>{fRole(heroInstr.role)} · {tr('verten din i dag', 'your host today')}</div>
                  </div>
                </div>
                <p style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontStyle: 'normal', fontSize: 16, lineHeight: '24px', color: 'rgba(255,255,255,.94)', margin: '14px 0 0', textShadow: '0 2px 10px rgba(0,0,0,.5)' }}>«{heroInstr.quote}»</p>
              </div>
            </div>
            {/* title + sub as crisp text below the photo */}
            <div style={{ marginTop: 20, textAlign: 'center' }}>
              <span style={{ width: 50, height: 50, borderRadius: 16, margin: '0 auto', display: 'grid', placeItems: 'center', background: 'var(--grad-brand)', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.5)' }}>
                <Icon name={icon} size={24} color="var(--on-brand)" /></span>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, color: 'var(--ink)', marginTop: 14, lineHeight: '28px' }}>{title}</div>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', lineHeight: '20px', margin: '9px auto 0', maxWidth: 300 }}>{sub}</p>
            </div>
          </>
        ) : (
          <div style={{ position: 'relative', marginTop: 22, borderRadius: 26, overflow: 'hidden', border: '1px solid var(--hairline)',
            boxShadow: '0 22px 48px -18px rgba(40,52,96,.4), inset 0 1px 0 rgba(255,255,255,.6)' }}>
            <div style={{ minHeight: 168, background: 'var(--surface)' }}>{preview}</div>
            <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center', zIndex: 3,
              background: 'rgba(244,242,250,.36)', backdropFilter: 'blur(13px) saturate(1.2)', WebkitBackdropFilter: 'blur(13px) saturate(1.2)' }}>
              <div>
                <span style={{ width: 56, height: 56, borderRadius: 18, margin: '0 auto', display: 'grid', placeItems: 'center', background: 'var(--grad-brand)', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.5)' }}>
                  <Icon name={icon} size={26} color="var(--on-brand)" /></span>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, color: 'var(--ink)', marginTop: 15, lineHeight: '28px' }}>{title}</div>
                <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', lineHeight: '20px', margin: '9px auto 0', maxWidth: 290 }}>{sub}</p>
              </div>
            </div>
          </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
          {benefits.map(([ic, t]) => (
            <div key={t} style={fiPop({ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs)' })}>
              <span style={fiPuck({ width: 38, height: 38, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--grad-brand-soft)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6), inset 0 -3px 8px rgba(111,105,190,.16)' })}>
                <Icon name={ic} size={18} color="var(--brand-violet)" /></span>
              <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink)' }}>{t}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 26px', background: 'linear-gradient(to top, var(--cream) 60%, transparent)' }}>
        <button onClick={onJoin} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'var(--grad-brand)', color: 'var(--on-brand)',
          borderRadius: 'var(--r-pill)', padding: 16, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
          <Icon name="sparkles" size={17} color="var(--on-brand)" />{(window.FI_POP ? tr('Se abonnementer & bli medlem', 'See subscriptions & join') : tr('Se planer & bli medlem', 'See plans & join'))}</button>
        <div style={{ marginTop: 10, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', textAlign: 'center' }}>{tr('Når du er klar — ingen hast.', 'Whenever you’re ready — no rush.')}</div>
      </div>
    </div>
  );
}

/* ---------- shared: gentle aurora-pulse reaction (not a vote score) ---------- */
function AuroraReact({ count = 0, size = 22, dark, label }) {
  const [on, setOn] = React.useState(false);
  const [n, setN] = React.useState(count);
  const [pulses, setPulses] = React.useState([]);
  const tap = (e) => { if (e) e.stopPropagation();
    setOn(o => { const nx = !o; setN(c => c + (nx ? 1 : -1)); return nx; });
    const id = Date.now(); setPulses(p => [...p, id]); setTimeout(() => setPulses(p => p.filter(x => x !== id)), 900);
  };
  const fg = on ? '#E8637E' : (dark ? 'rgba(255,255,255,.82)' : 'var(--ink-3)');
  return (
    <button onClick={tap} className="vibe-press" aria-label={label || tr('Reager', 'React')} style={{ position: 'relative', border: 'none', background: 'none', cursor: 'pointer', padding: 0,
      display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: fg }}>
      {pulses.map(id => <span key={id} aria-hidden="true" style={{ position: 'absolute', left: size / 2, top: '50%', width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(232,99,126,.5), transparent 70%)', animation: 'fuReactPulse .9s var(--ease-calm) forwards', pointerEvents: 'none' }} />)}
      <Icon name="heart" size={size} color={fg} style={{ fill: on ? '#E8637E' : 'none', transition: 'transform .2s', transform: on ? 'scale(1.08)' : 'scale(1)' }} />
      {n > 0 && <span>{n}</span>}
    </button>
  );
}

/* ---------- shared: report + block sheet (moderation, built in) ---------- */
function ReportBlockSheet({ subject, who, onClose, onReport, onBlock }) {
  const [leaving, setLeaving] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const close = (cb) => { setLeaving(true); setTimeout(() => cb && cb(), 340); };
  const reasons = [tr('Upassende eller sårende', 'Inappropriate or hurtful'), tr('Spam eller reklame', 'Spam or advertising'), tr('Feilinformasjon om helse', 'Health misinformation'), tr('Noe annet', 'Something else')];
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 92, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={() => close(onClose)} style={{ position: 'absolute', inset: 0, background: 'rgba(8,12,26,.52)', backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)',
        opacity: leaving ? 0 : 1, transition: 'opacity .34s var(--ease-calm)', animation: 'obScrimIn .34s var(--ease-calm)' }} />
      <div style={{ position: 'relative', borderTopLeftRadius: 28, borderTopRightRadius: 28, background: 'var(--cream-hi)', overflow: 'hidden',
        boxShadow: '0 -18px 50px rgba(16,28,60,.32)', transform: leaving ? 'translateY(105%)' : 'none', transition: 'transform .34s var(--ease-calm)', animation: 'obSheetUp .46s var(--ease-calm)' }}>
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 42, height: 5, borderRadius: 3, zIndex: 3, background: 'rgba(120,120,150,.28)' }} />
        <div style={{ padding: '30px 22px 24px' }}>
          {done ? (
            <div style={{ textAlign: 'center', padding: '6px 0' }}>
              <span style={{ width: 52, height: 52, borderRadius: '50%', margin: '0 auto', display: 'grid', placeItems: 'center', background: 'var(--grad-brand-soft)' }}><Icon name="shield-check" size={24} color="var(--brand-violet)" /></span>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginTop: 12 }}>{tr('Takk for at du sa fra', 'Thank you for flagging')}</div>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', margin: '7px auto 0', maxWidth: 280, lineHeight: '20px' }}>{tr('En moderator ser på det. Vi holder rommet trygt.', 'A moderator will review it. We keep this space safe.')}</p>
              <button onClick={() => close(onClose)} className="vibe-press" style={{ width: '100%', height: 50, marginTop: 18, border: 'none', cursor: 'pointer', borderRadius: 14, background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow)' }}>{tr('Ferdig', 'Done')}</button>
            </div>
          ) : (
            <>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)' }}>{tr('Rapporter', 'Report')} {subject}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginTop: 6 }}>{tr('Hva er galt?', 'What’s wrong?')}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 14 }}>
                {reasons.map(r => (
                  <button key={r} onClick={() => { setDone(true); onReport && onReport(r); }} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '13px 14px', cursor: 'pointer', width: '100%', textAlign: 'left',
                    borderRadius: 14, background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-xs)', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>
                    <Icon name="flag" size={16} color="var(--ink-3)" /><span style={{ flex: 1 }}>{r}</span><Icon name="chevron-right" size={16} color="var(--ink-3)" /></button>
                ))}
              </div>
              {who && <button onClick={() => close(() => onBlock && onBlock())} className="vibe-press" style={{ width: '100%', marginTop: 12, padding: 13, cursor: 'pointer', border: '1px solid rgba(200,90,110,.3)', background: 'rgba(200,90,110,.08)',
                borderRadius: 14, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: '#B4566B', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <Icon name="shield-x" size={16} color="#B4566B" />{tr('Blokker ', 'Block ')}{who}</button>}
              <button onClick={() => close(onClose)} className="vibe-press" style={{ width: '100%', marginTop: 6, padding: 12, border: 'none', cursor: 'pointer', background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Avbryt', 'Cancel')}</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ===================== LIVE COURSE DATA ===================== */
const FU_LIVE = [
  { id: 'lv1', title: 'Morgenpust – live', instr: 'ingrid', outcome: 'Mindre stress', scene: 'forest', dur: '30 min',
    date: 'I dag', time: '08:00', status: 'live', viewers: 214, startInSec: 0,
    desc: 'Bli med Ingrid live for en rolig morgenøkt med coherence-pust. Still spørsmål underveis og pust sammen med fellesskapet.' },
  { id: 'lv2', title: 'Yin & nervesystemet – live workshop', instr: 'henrik', outcome: 'Indre ro', scene: 'lake', dur: '45 min',
    date: 'I morgen', time: '19:00', status: 'upcoming', startInSec: 7440,
    desc: 'En live yin-workshop der Henrik viser hvordan lange hold roer nervesystemet. Q&A mot slutten.' },
  { id: 'lv3', title: 'Innsovning – live nattlytt', instr: 'sofie', outcome: 'Bedre søvn', scene: 'aurora', dur: '40 min',
    date: 'Fre 27. juni', time: '21:30', status: 'upcoming', startInSec: 183000,
    desc: 'Sofie guider deg live inn i natten med yoga nidra. Skru ned lyset, legg deg godt til rette.' },
  { id: 'lv4', title: 'Pusten som anker – live (opptak)', instr: 'ingrid', outcome: 'Mindre stress', scene: 'fjord', dur: '35 min',
    date: 'Sist tir.', time: '', status: 'recorded', viewers: 412,
    desc: 'Opptak fra forrige live-økt. Se i ditt eget tempo – Q&A-en er oppsummert under.' },
];
const FU_LIVE_FIND = (id) => FU_LIVE.find(l => l.id === id) || FU_LIVE[0];
const fuLiveTitle = (l) => tr(l.title, ({ 'lv1': 'Morning breath – live', 'lv2': 'Yin & the nervous system – live workshop', 'lv3': 'Falling asleep – live night listen', 'lv4': 'Breath as anchor – live (recording)' })[l.id] || l.title);
const fuLiveDesc = (l) => tr(l.desc, ({
  'lv1': 'Join Ingrid live for a calm morning of coherence breathing. Ask questions along the way and breathe with the community.',
  'lv2': 'A live yin workshop where Henrik shows how long holds calm the nervous system. Q&A toward the end.',
  'lv3': 'Sofie guides you live into the night with yoga nidra. Dim the lights, settle in.',
  'lv4': 'Recording from the last live session. Watch at your own pace – the Q&A is summarised below.' })[l.id] || l.desc);
const fuLiveDate = (l) => tr(l.date, ({ 'I dag': 'Today', 'I morgen': 'Tomorrow', 'Fre 27. juni': 'Fri 27 June', 'Sist tir.': 'Last Tue.' })[l.date] || l.date);

function fuFmtCountdown(sec) {
  if (sec <= 0) return null;
  const d = Math.floor(sec / 86400);
  if (d >= 1) return d + (d === 1 ? tr(' dag', ' day') : tr(' dager', ' days'));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  const p = (x) => String(x).padStart(2, '0');
  return p(h) + ':' + p(m) + ':' + p(s);
}

/* ---- LIVE badge ---- */
function LiveBadge({ status, size = 'md', where }) {
  const live = status === 'live', rec = status === 'recorded';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '4px 12px', borderRadius: 999, background: live ? 'rgba(201,195,239,.92)' : 'rgba(10,14,26,.5)',
      fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: live ? '#151D35' : '#F5F5FA', whiteSpace: 'nowrap' }}>
      {live ? tr('Live nå', 'Live now') : rec ? tr('Opptak', 'Recording') : tr('Live', 'Live')}{where ? ' · ' + where : rec ? '' : tr(' · Digitalt', ' · Digital')}</span>
  );
}

/* ---- live course card (in Events) ---- */
function LiveCourseCard({ l, member, onOpen, onJoin, wide }) {
  const instr = FU_INSTR(l.instr);
  const [cd, setCd] = React.useState(l.startInSec || 0);
  React.useEffect(() => { if (l.status !== 'upcoming' || !l.startInSec) return; const t = setInterval(() => setCd(c => Math.max(0, c - 1)), 1000); return () => clearInterval(t); }, [l.startInSec, l.status]);
  const cdText = l.status === 'upcoming' ? fuFmtCountdown(cd) : null;
  const imgH = wide ? 158 : 132;

  // compact carousel card — fixed structure so every live card matches the IRL (FEventMini) size
  if (!wide) {
    const action = l.status === 'live'
      ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, flex: '0 0 auto', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff',
          background: 'linear-gradient(120deg,#E8637E,#C8506B)', borderRadius: 999, padding: '4px 12px', boxShadow: '0 4px 12px rgba(200,80,107,.4)' }}>{tr('Bli med', 'Join')}</span>
      : l.status === 'recorded'
        ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flex: '0 0 auto', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--brand-violet)' }}><Icon name="circle-play" size={16} color="var(--brand-violet)" />{tr('Se', 'Watch')}</span>
        : <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flex: '0 0 auto', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--brand-violet)' }}><Icon name="bell" size={14} color="var(--brand-violet)" />{tr('Minn meg', 'Remind')}</span>;
    return (
      <button onClick={onOpen} className="vibe-press" style={{ border: '1px solid var(--hairline)', cursor: 'pointer', padding: 0, width: '100%',
        display: 'flex', flexDirection: 'column', borderRadius: 20, overflow: 'hidden', background: 'var(--surface)', boxShadow: 'var(--sh-md)', textAlign: 'left' }}>
        <div style={{ position: 'relative', height: 120 }}>
          <Photo scene={l.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.6), transparent 60%)' }} />
          <div style={{ position: 'absolute', top: 10, left: 10, right: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <LiveBadge status={l.status} size="sm" />
            {!member && <FLock />}
          </div>
          {l.status === 'live'
            ? <span style={{ position: 'absolute', bottom: 10, left: 12, display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff' }}>
                <Icon name="eye" size={13} color="#fff" />{l.viewers}</span>
            : cdText
              ? <span style={{ position: 'absolute', bottom: 8, left: 10, display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 999,
                  background: 'rgba(14,18,34,.5)', backdropFilter: 'blur(10px) saturate(1.3)', WebkitBackdropFilter: 'blur(10px) saturate(1.3)', border: '1px solid rgba(255,255,255,.28)' }}>
                  <Icon name="clock" size={12} color="#fff" />
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff', fontVariantNumeric: 'tabular-nums', letterSpacing: '.02em' }}>{cdText}</span></span>
              : null}
        </div>
        <div style={{ padding: '12px 14px 14px' }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, color: 'var(--ink)', lineHeight: '24px',
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: 35 }}>{fuLiveTitle(l)}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', whiteSpace: 'nowrap', overflow: 'hidden' }}>
            <Icon name="calendar" size={13} color="var(--ink-3)" />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{fuLiveDate(l)}{l.time ? ' · ' + l.time : ''} · {l.dur}</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10, height: 26 }}>
            <CommAvatar name={instr.name} size={22} />
            <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{instr.name}</span>
            {action}
          </div>
        </div>
      </button>
    );
  }

  return (
    <button onClick={onOpen} className="vibe-press" style={{ border: '1px solid var(--hairline)', cursor: 'pointer', padding: 0, width: '100%',
      borderRadius: 20, overflow: 'hidden', background: 'var(--surface)', boxShadow: 'var(--sh-sm)', textAlign: 'left', position: 'relative' }}>
      <div style={{ position: 'relative', height: imgH }}>
        <Photo scene={l.scene} style={{ position: 'absolute', inset: 0 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(14,18,34,.62), transparent 56%)' }} />
        <div style={{ position: 'absolute', top: 10, left: 10 }}><LiveBadge status={l.status} /></div>
        {!member && <span style={{ position: 'absolute', top: 10, right: 10 }}><FLock /></span>}
        {l.status === 'live' && <span style={{ position: 'absolute', bottom: 10, right: 12, display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff' }}>
          <Icon name="eye" size={13} color="#fff" />{l.viewers}</span>}
        {cdText && <span style={{ position: 'absolute', bottom: 10, right: 10, display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '6px 11px', borderRadius: 999, background: 'rgba(14,18,34,.5)', backdropFilter: 'blur(10px) saturate(1.3)',
          border: '1px solid rgba(255,255,255,.28)', boxShadow: '0 4px 12px rgba(0,0,0,.22)' }}>
          <Icon name="clock" size={13} color="#fff" />
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff', fontVariantNumeric: 'tabular-nums', letterSpacing: '.02em' }}>{cdText}</span></span>}
        <div style={{ position: 'absolute', left: 12, right: 12, bottom: cdText ? 40 : 10 }}>
          <div style={{ display: 'inline-block', maxWidth: '100%', padding: '7px 13px 8px', borderRadius: 14,
            background: 'rgba(10,14,28,.32)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,.18)',
            fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, color: '#fff', lineHeight: '28px' }}>{fuLiveTitle(l)}</div>
        </div>
      </div>
      <div style={{ padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <CommAvatar name={instr.name} size={34} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{instr.name}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>{fuLiveDate(l)}{l.time ? ' · ' + l.time : ''} · {l.dur}</div>
        </div>
        {l.status === 'live'
          ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff',
              background: 'linear-gradient(120deg,#E8637E,#C8506B)', borderRadius: 999, padding: '7px 14px', boxShadow: '0 4px 12px rgba(200,80,107,.4)' }}>
              {tr('Bli med', 'Join')}</span>
          : l.status === 'recorded'
            ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--brand-violet)' }}>
                <Icon name="circle-play" size={17} color="var(--brand-violet)" />{tr('Se', 'Watch')}</span>
            : <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--brand-violet)' }}>
                <Icon name="bell" size={15} color="var(--brand-violet)" />{tr('Minn meg', 'Remind')}</span>}
      </div>
    </button>
  );
}

/* ===================== LIVE COURSE DETAIL (discovery + enroll) ===================== */
function LiveCourseDetail({ course = {}, nav, onBack, member, onJoin, onEnter }) {
  const go = nav || (() => {});
  if (!member) return <PremiumGate headerTitle={tr('live-kurs', 'live courses')} icon="radio"
    title={tr('Live-kurs er en del av Sirkel', 'Live courses are part of Sirkel')}
    sub={tr('Bli med instruktørene dine live, still spørsmål og se opptak i etterkant.', 'Join your instructors live, ask questions and watch recordings afterward.')}
    benefits={[['radio', tr('Live-økter med fagpersonene dine', 'Live sessions with your instructors')], ['messages-square', tr('Still spørsmål i sanntid', 'Ask questions in real time')], ['circle-play', tr('Opptak i biblioteket etterpå', 'Recordings in your library after')]]}
    onJoin={onJoin} onBack={onBack} heroInstr={FU_INSTR(FU_LIVE_FIND(course.id).instr)} />;

  const l = FU_LIVE_FIND(course.id);
  const instr = FU_INSTR(l.instr);
  const o = FU_OUTCOME[l.outcome] || FU_OUTCOME['Indre ro'];
  const [cd, setCd] = React.useState(l.startInSec || 0);
  const [reminded, setReminded] = React.useState(false);
  React.useEffect(() => { if (l.status !== 'upcoming' || !l.startInSec) return; const t = setInterval(() => setCd(c => Math.max(0, c - 1)), 1000); return () => clearInterval(t); }, [l.startInSec, l.status]);
  const cdText = fuFmtCountdown(cd);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 116 }}>
        <div style={{ position: 'relative', height: 300 }}>
          <NatureBg scene={l.scene} scrim="bottom" style={{ position: 'absolute', inset: 0 }} />
          <div style={{ position: 'absolute', top: 54, left: 22, right: 22, display: 'flex', justifyContent: 'space-between', zIndex: 4 }}>
            <BackBtn onClick={onBack} />
            <LiveBadge status={l.status} />
          </div>
          <div style={{ position: 'absolute', left: 22, right: 22, bottom: 18, zIndex: 4 }}>
            <FOutcomeTag outcome={l.outcome} light />
            <div style={{ display: 'inline-block', marginTop: 10, maxWidth: '100%', padding: '10px 16px', borderRadius: 18,
              background: 'rgba(18,22,42,.36)', backdropFilter: 'blur(18px) saturate(1.3)', WebkitBackdropFilter: 'blur(18px) saturate(1.3)',
              border: '1px solid rgba(255,255,255,.22)', boxShadow: '0 12px 30px -12px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.26)' }}>
              <FSerif size={30} style={{ color: '#fff', textShadow: '0 2px 12px rgba(0,0,0,.35)' }}>{fuLiveTitle(l)}</FSerif>
            </div>
          </div>
        </div>

        <div style={{ padding: '8px 22px 0' }}>
          {/* countdown / live banner */}
          {l.status === 'upcoming' && cdText && (
            <div style={{ marginTop: 8, borderRadius: 18, padding: '16px 18px', background: 'var(--grad-brand-soft)', border: '1px solid var(--brand-lavender)', textAlign: 'center', boxShadow: 'var(--sh-sm)' }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--brand-violet)' }}>{tr('Starter om', 'Starts in')}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', color: 'var(--ink)', marginTop: 4, fontVariantNumeric: 'tabular-nums', letterSpacing: '.01em' }}>{cdText}</div>
            </div>
          )}
          {l.status === 'live' && (
            <div style={{ marginTop: 8, borderRadius: 18, padding: '14px 18px', background: 'linear-gradient(120deg,#E8637E22,#C8506B14)', border: '1px solid rgba(200,80,107,.3)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="vibe-livedot" style={{ width: 9, height: 9, borderRadius: '50%', background: '#C8506B' }} />
              <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr('Sendingen er i gang', 'The session is live')}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}><Icon name="eye" size={14} color="var(--ink-3)" />{l.viewers}</span>
            </div>
          )}

          {/* meta */}
          <div style={{ background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 18, padding: 16, border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)', marginTop: 12 }}>
            {[['calendar', fuLiveDate(l) + (l.time ? ' · ' + l.time : '')], ['clock', l.dur + tr(' · digitalt live', ' · digital live')], ['tag', fOutcomeT(l.outcome)]].map(([ic, t], k) => (
              <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderTop: k ? '1px solid var(--hairline-2)' : 'none' }}>
                <Icon name={ic} size={18} color="var(--brand-violet)" /><span style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{t}</span>
              </div>
            ))}
          </div>

          {/* instructor */}
          <FSectionHead action={tr('Se profil', 'See profile')} onAction={() => go('instructor', instr)}>{tr('Din fagperson', 'Your instructor')}</FSectionHead>
          <button onClick={() => go('instructor', instr)} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 13, width: '100%', textAlign: 'left', cursor: 'pointer', background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 16, padding: 12, boxShadow: 'var(--sh-sm)' }}>
            <Photo scene={instr.scene} radius={'50%'} style={{ width: 52, height: 52, flex: '0 0 auto' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{instr.name}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 2 }}>{fRole(instr.role)} · {instr.videos.length} {tr('økter i appen', 'sessions in the app')}</div>
            </div>
            <Icon name="chevron-right" size={18} color="var(--ink-3)" />
          </button>

          <FSectionHead>{tr('Om sendingen', 'About the session')}</FSectionHead>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', margin: 0 }}>{fuLiveDesc(l)}</p>

          {l.status === 'recorded' && (
            <button onClick={() => go('forumthread', { id: 't_live1' })} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 11, width: '100%', textAlign: 'left', cursor: 'pointer', marginTop: 16,
              background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 16, padding: '13px 14px', boxShadow: 'var(--sh-xs)' }}>
              <span style={{ width: 38, height: 38, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--grad-brand-soft)' }}><Icon name="messages-square" size={18} color="var(--brand-violet)" /></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr('Q&A oppsummert i forumet', 'Q&A summarised in the forum')}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 1 }}>{tr('Les spørsmål & svar i oppfølgings-tråden', 'Read questions & answers in the follow-up thread')}</div>
              </div>
              <Icon name="chevron-right" size={18} color="var(--ink-3)" />
            </button>
          )}
        </div>
      </div>

      {/* sticky CTA */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 24px', zIndex: 5, background: 'linear-gradient(to top, var(--cream) 64%, transparent)' }}>
        {l.status === 'live' && (
          <button onClick={onEnter} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'linear-gradient(120deg,#E8637E,#C8506B)', color: '#fff',
            borderRadius: 'var(--r-pill)', padding: 16, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: '0 12px 30px -8px rgba(200,80,107,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
            <span className="vibe-livedot" style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />{tr('Bli med i sendingen', 'Join the session')}</button>
        )}
        {l.status === 'upcoming' && (
          <button onClick={() => setReminded(r => !r)} className="vibe-press" style={{ width: '100%', cursor: 'pointer', border: reminded ? '1px solid var(--brand-lavender)' : 'none',
            background: reminded ? 'var(--grad-brand-soft)' : 'var(--grad-brand)', color: reminded ? 'var(--brand-violet)' : 'var(--on-brand)',
            borderRadius: 'var(--r-pill)', padding: 16, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: reminded ? 'none' : 'var(--sh-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
            <Icon name={reminded ? 'bell-ring' : 'bell'} size={18} color={reminded ? 'var(--brand-violet)' : 'var(--on-brand)'} />{reminded ? tr('Påminnelse satt', 'Reminder set') : tr('Meld meg på · sett påminnelse', 'Sign up · set reminder')}</button>
        )}
        {l.status === 'recorded' && (
          <button onClick={onEnter} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'var(--grad-brand)', color: 'var(--on-brand)',
            borderRadius: 'var(--r-pill)', padding: 16, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
            <Icon name="play" size={18} color="var(--on-brand)" />{tr('Se opptaket', 'Watch the recording')}</button>
        )}
      </div>
    </div>
  );
}

/* ===================== LIVE Q&A DATA ===================== */
const FU_QA_SEED = [
  { id: 'q1', user: 'maritlien', text: 'Hvor ofte bør jeg gjøre coherence-pust i uka?', highlighted: true, answered: false, reacts: 12 },
  { id: 'q2', user: 'jonas_b', text: 'Merker litt svimmelhet når jeg puster dypt – er det normalt?', highlighted: false, answered: true, reacts: 8 },
  { id: 'q3', user: 'aud_92', text: 'Finnes det en kortere versjon for travle morgener?', highlighted: false, answered: false, reacts: 5 },
  { id: 'q4', user: 'henrik.dahl', text: 'Takk Ingrid, dette var akkurat det jeg trengte i dag.', highlighted: false, answered: false, reacts: 21 },
];

/* ===================== LIVE ROOM (broadcast + Q&A) ===================== */
function LiveRoom({ course = {}, username, onLeave }) {
  const l = FU_LIVE_FIND(course.id);
  const instr = FU_INSTR(l.instr);
  const recorded = l.status === 'recorded';
  const [qaOpen, setQaOpen] = React.useState(false);
  const [host, setHost] = React.useState(false);          // moderator/host view toggle
  const [questions, setQuestions] = React.useState(FU_QA_SEED);
  const [draft, setDraft] = React.useState('');
  const [hearts, setHearts] = React.useState([]);
  const [report, setReport] = React.useState(null);
  const [viewers] = React.useState(l.viewers || 180);

  const floatHeart = () => { const id = Date.now() + Math.random(); setHearts(h => [...h, { id, x: 8 + Math.random() * 24 }]); setTimeout(() => setHearts(h => h.filter(x => x.id !== id)), 2400); };
  const ask = () => { const t = draft.trim(); if (!t) return; setQuestions(q => [...q, { id: 'q' + Date.now(), user: username, text: t, highlighted: false, answered: false, reacts: 0, mine: true }]); setDraft(''); };
  const toggleH = (id, key) => setQuestions(qs => qs.map(q => q.id === id ? { ...q, [key]: !q[key] } : q));
  const removeQ = (id) => setQuestions(qs => qs.filter(q => q.id !== id));
  // sort: highlighted first, then by reactions — a calm, curated list (not a chat stream)
  const sorted = [...questions].sort((a, b) => (b.highlighted - a.highlighted) || (b.reacts - a.reacts));

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#0a0e1e' }}>
      {/* simulated broadcast surface (live stream deferred) */}
      <NatureBg scene={l.scene} scrim="full" moteTone="rgba(180,210,240,.6)" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none' }}>
        <div style={{ textAlign: 'center', opacity: .96 }}>
          <span className="vibe-breathe" style={{ width: 96, height: 96, borderRadius: '50%', margin: '0 auto', display: 'grid', placeItems: 'center',
            background: 'rgba(255,255,255,.14)', border: '1px solid rgba(255,255,255,.32)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
            <CommAvatar name={instr.name} size={72} /></span>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: '#fff', marginTop: 16, textShadow: '0 2px 12px rgba(0,0,0,.4)' }}>{instr.name}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.7)', marginTop: 3 }}>{recorded ? tr('spiller av opptak', 'playing recording') : tr('sender live', 'broadcasting live')}</div>
        </div>
      </div>

      {/* floating hearts */}
      {hearts.map(h => <span key={h.id} aria-hidden="true" style={{ position: 'absolute', bottom: 150, right: h.x + 28, animation: 'fuHeartRise 2.4s var(--ease-calm) forwards', pointerEvents: 'none', zIndex: 14 }}>
        <Icon name="heart" size={22} color="#E8637E" style={{ fill: '#E8637E' }} /></span>)}

      {/* top bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 16, padding: '50px 18px 14px', display: 'flex', alignItems: 'center', gap: 12,
        background: 'linear-gradient(to bottom, rgba(8,12,26,.6), transparent)' }}>
        <button onClick={onLeave} className="vibe-press" aria-label={tr('Forlat', 'Leave')} style={{ width: 38, height: 38, borderRadius: '50%', cursor: 'pointer', border: '1px solid rgba(255,255,255,.25)', background: 'rgba(255,255,255,.16)', display: 'grid', placeItems: 'center' }}>
          <Icon name="chevron-down" size={20} color="#fff" /></button>
        <LiveBadge status={l.status} size="sm" />
        <div style={{ flex: 1 }} />
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 11px', borderRadius: 999, background: 'rgba(12,16,32,.4)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.2)' }}>
          <Icon name="eye" size={14} color="rgba(255,255,255,.9)" /><span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff' }}>{viewers}</span></span>
      </div>

      {/* bottom controls */}
      {!qaOpen && (
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 16, padding: '16px 18px 28px', background: 'linear-gradient(to top, rgba(8,12,26,.72), transparent)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button onClick={() => setQaOpen(true)} className="vibe-press" style={{ flex: 1, cursor: 'pointer', border: '1px solid rgba(255,255,255,.24)', background: 'rgba(255,255,255,.14)',
              backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', borderRadius: 'var(--r-pill)', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 10, color: '#fff' }}>
              <Icon name="messages-square" size={18} color="#fff" />
              <span style={{ flex: 1, textAlign: 'left', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px' }}>{tr('Q&A', 'Q&A')}</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.7)' }}>{questions.length}</span>
            </button>
            <button onClick={floatHeart} className="vibe-press" aria-label={tr('Send et hjerte', 'Send a heart')} style={{ width: 52, height: 52, borderRadius: '50%', flex: '0 0 auto', cursor: 'pointer',
              border: '1px solid rgba(255,255,255,.24)', background: 'rgba(255,255,255,.14)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', display: 'grid', placeItems: 'center' }}>
              <Icon name="heart" size={22} color="#fff" /></button>
          </div>
        </div>
      )}

      {/* Q&A drawer — calm, curated list (not a chat stream) */}
      {qaOpen && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 30, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <div onClick={() => setQaOpen(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(8,12,22,.4)', animation: 'obScrimIn .34s var(--ease-calm)' }} />
          <div style={{ position: 'relative', height: '72%', display: 'flex', flexDirection: 'column', borderTopLeftRadius: 26, borderTopRightRadius: 26, overflow: 'hidden',
            background: 'rgba(20,26,46,.86)', backdropFilter: 'blur(30px) saturate(1.4)', WebkitBackdropFilter: 'blur(30px) saturate(1.4)', border: '1px solid rgba(255,255,255,.14)',
            boxShadow: '0 -18px 50px rgba(0,0,0,.4)', animation: 'obSheetUp .42s var(--ease-calm)' }}>
            <div style={{ padding: '16px 18px 12px', borderBottom: '1px solid rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: '#fff' }}>{tr('Spørsmål & svar', 'Questions & answers')}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.6)', marginTop: 1 }}>{tr('Rolig og moderert — løftede spørsmål øverst', 'Calm & moderated — highlighted questions on top')}</div>
              </div>
              <button onClick={() => setHost(h => !h)} className="vibe-press" aria-label={tr('Vis som vert', 'Host view')} title={tr('Vertsvisning (moderering)', 'Host view (moderation)')} style={{ width: 36, height: 36, borderRadius: '50%', cursor: 'pointer',
                border: '1px solid ' + (host ? 'transparent' : 'rgba(255,255,255,.24)'), background: host ? 'var(--grad-brand)' : 'rgba(255,255,255,.12)', display: 'grid', placeItems: 'center' }}>
                <Icon name="shield-check" size={17} color="#fff" /></button>
              <button onClick={() => setQaOpen(false)} className="vibe-press" style={{ width: 36, height: 36, borderRadius: '50%', cursor: 'pointer', border: '1px solid rgba(255,255,255,.24)', background: 'rgba(255,255,255,.12)', display: 'grid', placeItems: 'center' }}>
                <Icon name="chevron-down" size={18} color="#fff" /></button>
            </div>
            {host && <div style={{ padding: '8px 18px', background: 'rgba(111,105,190,.18)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon name="shield-check" size={14} color="#C8C2F2" /><span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: '#D8D4F4' }}>{tr('Vertsvisning: løft frem, marker besvart eller fjern spørsmål.', 'Host view: highlight, mark answered, or remove questions.')}</span></div>}

            <div className="vibe-scroll" style={{ flex: 1, overflowY: 'auto', padding: '12px 16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {sorted.map(q => (
                  <div key={q.id} style={{ borderRadius: 16, padding: '12px 13px', border: '1px solid ' + (q.highlighted ? 'rgba(155,150,224,.5)' : 'rgba(255,255,255,.1)'),
                    background: q.highlighted ? 'linear-gradient(135deg, rgba(120,210,200,.16), rgba(155,150,224,.14))' : 'rgba(255,255,255,.06)' }}>
                    {q.highlighted && <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginBottom: 7, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: '#9FE8D2' }}>
                      <Icon name="sparkles" size={11} color="#9FE8D2" />{tr('Løftet frem', 'Highlighted')}</div>}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <CommAvatar username={q.user} size={26} />
                      <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', color: '#fff' }}>@{q.user}</span>
                      {q.mine && <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.5)' }}>· {tr('deg', 'you')}</span>}
                      {q.answered && <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#9FE8D2' }}><Icon name="check-circle-2" size={12} color="#9FE8D2" />{tr('besvart', 'answered')}</span>}
                    </div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(255,255,255,.92)', lineHeight: '20px', marginTop: 7 }}>{q.text}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 9 }}>
                      <AuroraReact count={q.reacts} size={16} dark label={tr('Reager på spørsmål', 'React to question')} />
                      {!host && !q.mine && <button onClick={() => setReport({ who: '@' + q.user })} className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.55)' }}>
                        <Icon name="flag" size={14} color="rgba(255,255,255,.55)" />{tr('Rapporter', 'Report')}</button>}
                      {host && <>
                        <button onClick={() => toggleH(q.id, 'highlighted')} className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: q.highlighted ? '#9FE8D2' : 'rgba(255,255,255,.7)' }}>
                          <Icon name="sparkles" size={14} color={q.highlighted ? '#9FE8D2' : 'rgba(255,255,255,.7)'} />{q.highlighted ? tr('Senk', 'Unpin') : tr('Løft', 'Highlight')}</button>
                        <button onClick={() => toggleH(q.id, 'answered')} className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: q.answered ? '#9FE8D2' : 'rgba(255,255,255,.7)' }}>
                          <Icon name="check" size={14} color={q.answered ? '#9FE8D2' : 'rgba(255,255,255,.7)'} />{tr('Besvart', 'Answered')}</button>
                        <button onClick={() => removeQ(q.id)} className="vibe-press" style={{ marginLeft: 'auto', border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(232,120,140,.9)' }}>
                          <Icon name="trash-2" size={14} color="rgba(232,120,140,.9)" />{tr('Fjern', 'Remove')}</button>
                      </>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ask composer */}
            {!recorded && <div style={{ padding: '12px 16px 18px', borderTop: '1px solid rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', gap: 9 }}>
              <CommAvatar name="Malin" username={username} size={34} />
              <input value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') ask(); }} placeholder={tr('Still et spørsmål som @' + username + ' …', 'Ask as @' + username + ' …')}
                style={{ flex: 1, border: '1px solid rgba(255,255,255,.2)', outline: 'none', background: 'rgba(255,255,255,.08)', borderRadius: 'var(--r-pill)', padding: '11px 15px', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: '#fff' }} />
              <button onClick={ask} disabled={!draft.trim()} className="vibe-press" aria-label={tr('Send', 'Send')} style={{ width: 42, height: 42, borderRadius: '50%', flex: '0 0 auto', cursor: draft.trim() ? 'pointer' : 'default', border: 'none', background: draft.trim() ? 'var(--grad-brand)' : 'rgba(255,255,255,.12)', display: 'grid', placeItems: 'center', opacity: draft.trim() ? 1 : .6 }}>
                <Icon name="send" size={18} color="#fff" /></button>
            </div>}
            {recorded && <div style={{ padding: '14px 16px 20px', borderTop: '1px solid rgba(255,255,255,.1)', textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.6)' }}>
              {tr('Dette er et opptak — Q&A er stengt, men oppsummert i forumet.', 'This is a recording — Q&A is closed, but summarised in the forum.')}</div>}
          </div>
        </div>
      )}

      {report && <ReportBlockSheet subject={tr('spørsmålet', 'the question')} who={report.who} onClose={() => setReport(null)} onReport={() => {}} onBlock={() => setReport(null)} />}
    </div>
  );
}

Object.assign(window, {
  PremiumGate, AuroraReact, ReportBlockSheet,
  FU_LIVE, FU_LIVE_FIND, fuLiveTitle, fuLiveDesc, fuLiveDate, fuFmtCountdown,
  LiveBadge, LiveCourseCard, LiveCourseDetail, LiveRoom,
});
