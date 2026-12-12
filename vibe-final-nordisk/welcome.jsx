/* ============================================================
   VIBE — Welcome video (welcome.jsx)
   A bottom-sheet that slides up the first time the user lands
   on home after onboarding. A short video greeting from
   Malin Olsen (founder & CEO). Simulated playback with poster,
   glossy play button, captions and scrubber. "Hopp over" skips.
   Reuses window globals (Photo, GlossyPlayButton, Icon, tr).
   ============================================================ */

const WV_TOTAL = 46; // seconds (simulated)
// Malin's welcome, timed (start second → caption). Calm VIBE voice, bokmål.
const WV_CAPTIONS = [
  [0,  'Hei, og hjertelig velkommen til Vibe.', 'Hi, and a warm welcome to Vibe.'],
  [7,  'Jeg er Malin – og dette er rommet vi har laget for deg.', 'I’m Malin – and this is the space we built for you.'],
  [15, 'Her finner du pust, yoga og ro – tilpasset deg.', 'Here you’ll find breath, yoga and calm – tailored to you.'],
  [24, 'Vår veiviser lærer hvordan du har det, dag for dag.', 'Our guide learns how you feel, day by day.'],
  [33, 'Små valg. Stor forskjell.', 'Small choices. Big difference.'],
  [39, 'Pust rolig. Vi gleder oss til å bli kjent med deg.', 'Breathe easy. We can’t wait to get to know you.'],
];
function wvFmt(s) {
  s = Math.max(0, Math.round(s));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

function WelcomeVideo({ onClose }) {
  const [leaving, setLeaving] = React.useState(false);
  const [started, setStarted] = React.useState(false);
  const [playing, setPlaying] = React.useState(false);
  const [t, setT] = React.useState(0);
  const [ui, setUi] = React.useState(true);
  const hideRef = React.useRef(null);

  const close = () => { if (leaving) return; setLeaving(true); setTimeout(() => onClose && onClose(), 400); };

  // simulated playback clock
  React.useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT(p => Math.min(WV_TOTAL, p + 0.5)), 250);
    return () => clearInterval(id);
  }, [playing]);
  const done = t >= WV_TOTAL;
  React.useEffect(() => { if (done) setPlaying(false); }, [done]);

  // auto-hide transport while playing
  const poke = () => {
    setUi(true);
    clearTimeout(hideRef.current);
    if (playing) hideRef.current = setTimeout(() => setUi(false), 2400);
  };
  React.useEffect(() => { poke(); return () => clearTimeout(hideRef.current); }, [playing]); // eslint-disable-line

  const begin = () => { setStarted(true); setPlaying(true); };
  const toggle = () => {
    if (!started) return begin();
    if (done) { setT(0); setPlaying(true); return; }
    setPlaying(p => !p); poke();
  };

  const pct = (t / WV_TOTAL) * 100;
  let cap = WV_CAPTIONS[0];
  for (const c of WV_CAPTIONS) { if (t >= c[0]) cap = c; }

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 90, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      {/* scrim */}
      <div onClick={close} style={{ position: 'absolute', inset: 0, background: 'rgba(12,16,32,.5)',
        backdropFilter: 'blur(2px)', WebkitBackdropFilter: 'blur(2px)',
        opacity: leaving ? 0 : 1, transition: 'opacity .4s var(--ease-calm)', animation: 'obScrimIn .4s var(--ease-calm)' }} />

      {/* sheet */}
      <div style={{ position: 'relative', borderTopLeftRadius: 30, borderTopRightRadius: 30, overflow: 'hidden',
        background: 'var(--cream-hi)', boxShadow: '0 -20px 60px rgba(16,28,60,.34)',
        transform: leaving ? 'translateY(108%)' : 'none', transition: 'transform .4s var(--ease-calm)',
        animation: 'obSheetUp .56s var(--ease-calm)' }}>
        {/* drag handle */}
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 42, height: 5, borderRadius: 3,
          zIndex: 5, background: 'rgba(120,120,150,.32)' }} />
        {/* close (X) */}
        <button onClick={close} aria-label={tr('Lukk', 'Close')} className="vibe-press" style={{ position: 'absolute', top: 16, right: 16, zIndex: 6,
          width: 34, height: 34, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center',
          background: 'rgba(20,24,44,.42)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
          <Icon name="x" size={18} color="#fff" /></button>

        {/* header */}
        <div style={{ padding: '26px 26px 14px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none',
            color: 'var(--brand-violet)' }}>{tr('en hilsen fra grunnleggeren', 'a word from our founder')}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, color: 'var(--ink)', marginTop: 7, lineHeight: '38px' }}>
            {tr('Velkommen til VIBE', 'Welcome to VIBE')}</div>
        </div>

        {/* video window */}
        <div style={{ padding: '0 18px' }}>
          <div onClick={toggle} style={{ position: 'relative', width: '100%', aspectRatio: '16 / 10', borderRadius: 20, overflow: 'hidden',
            background: '#0C1020', cursor: 'pointer', boxShadow: '0 18px 40px -16px rgba(16,24,52,.55), inset 0 0 0 1px rgba(255,255,255,.08)' }}>
            <Photo scene="aurora" kenburns={playing} style={{ position: 'absolute', inset: 0 }} />
            <div style={{ position: 'absolute', inset: 0,
              background: 'radial-gradient(130% 100% at 50% 28%, transparent 38%, rgba(8,12,28,.5)), linear-gradient(to top, rgba(8,12,28,.78), transparent 52%)' }} />

            {/* duration badge */}
            <div style={{ position: 'absolute', top: 12, right: 14, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500,
              letterSpacing: '.05em', color: '#fff', background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.28)',
              borderRadius: 6, padding: '3px 8px', opacity: started && !ui ? 0 : 1, transition: 'opacity .3s' }}>
              {wvFmt(WV_TOTAL)}</div>

            {/* center play / pause */}
            <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center',
              opacity: (!started || ui || !playing) ? 1 : 0, transition: 'opacity .3s', pointerEvents: 'none' }}>
              <GlossyPlayButton playing={playing && started && !done} size={66} glyph={26} onClick={(e) => { e.stopPropagation(); toggle(); }} />
            </div>

            {/* founder name plate — fades once playing */}
            <div style={{ position: 'absolute', left: 16, bottom: 14, right: 16, display: 'flex', alignItems: 'center', gap: 11,
              opacity: started && playing ? 0 : 1, transform: started && playing ? 'translateY(6px)' : 'none',
              transition: 'opacity .4s var(--ease-calm), transform .4s var(--ease-calm)' }}>
              <span style={{ width: 42, height: 42, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
                background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: '24px',
                border: '1.5px solid rgba(255,255,255,.55)', boxShadow: '0 6px 16px rgba(8,12,28,.4)' }}>MO</span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: '#fff' }}>Malin Olsen</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.78)' }}>
                  {tr('grunnlegger & CEO', 'founder & CEO')}</div>
              </div>
            </div>

            {/* captions */}
            {started && (
              <div style={{ position: 'absolute', left: 18, right: 18, bottom: 40, textAlign: 'center',
                opacity: playing || done ? 1 : 0, transition: 'opacity .3s' }}>
                <span key={cap[0]} style={{ display: 'inline', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px',
                  color: '#fff', background: 'rgba(10,14,30,.5)', padding: '5px 11px', borderRadius: 9, boxDecorationBreak: 'clone',
                  WebkitBoxDecorationBreak: 'clone', animation: 'wvCapIn .4s var(--ease-calm)' }}>{tr(cap[1], cap[2])}</span>
              </div>
            )}

            {/* scrubber */}
            {started && (
              <div style={{ position: 'absolute', left: 14, right: 14, bottom: 12, display: 'flex', alignItems: 'center', gap: 9,
                opacity: ui || !playing ? 1 : 0, transition: 'opacity .3s' }}>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: '#fff', minWidth: 28 }}>{wvFmt(t)}</span>
                <div style={{ position: 'relative', flex: 1, height: 4, borderRadius: 3, background: 'rgba(255,255,255,.22)' }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: pct + '%', borderRadius: 3, background: 'var(--accent)' }} />
                  <div style={{ position: 'absolute', left: pct + '%', top: '50%', width: 12, height: 12, marginLeft: -6, marginTop: -6,
                    borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 0 3px rgba(155,150,224,.3), 0 2px 5px rgba(20,18,48,.5)' }} />
                </div>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.78)', minWidth: 28, textAlign: 'right' }}>{wvFmt(WV_TOTAL)}</span>
              </div>
            )}
          </div>
        </div>

        {/* body + actions */}
        <div style={{ padding: '16px 26px 30px' }}>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', textAlign: 'center',
            margin: '0 auto', maxWidth: 320 }}>
            {tr('Ta deg et øyeblikk – Malin forteller hva Vibe kan bli for deg.',
                'Take a moment – Malin shares what Vibe can become for you.')}</p>

          <button onClick={close} className="vibe-press" style={{ width: '100%', height: 54, marginTop: 20, border: 'none', cursor: 'pointer',
            borderRadius: 16, background: 'var(--grad-brand)', color: 'var(--on-brand)',
            fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', letterSpacing: '.01em',
            boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.5)' }}>
            {tr('Kom i gang', 'Get started')}</button>
          <button onClick={close} className="vibe-press" style={{ width: '100%', marginTop: 6, padding: 13, border: 'none', cursor: 'pointer',
            background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>
            {tr('Hopp over', 'Skip')}</button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { WelcomeVideo });
