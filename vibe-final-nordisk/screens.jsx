/* ============================================================
   VIBE App UI Kit — screens
   HomeScreen, ExploreScreen, PlayerScreen, GuideScreen, ProgressScreen
   ============================================================ */
const { useState: useS } = React;

const Eyebrow = ({ children, dark }) => (
  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px',
    letterSpacing: 0, textTransform: 'none',
    color: dark ? 'rgba(255,255,255,.6)' : 'var(--ink-3)' }}>{children}</div>
);
const Serif = ({ children, size = 30, style }) => (
  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, lineHeight: (size >= 25 ? '38px' : size >= 18 ? '28px' : size >= 14 ? '24px' : '20px'), fontSize: (size >= 25 ? 30 : size >= 18 ? 20 : size >= 14 ? 16 : 13), fontWeight: 500, letterSpacing: 0, ...style }}>{children}</div>
);

/* ---------- ARRIVE / INTENTION row (shared) ----------
   A gamified, multisensory way to set today's intention: each tap pops the
   chip, bursts a ring + sparks, and plays a soft bell tone (Web Audio) tuned
   to that intention — steering the user into a calm, mindful state. */
function IntentionRow({ onPick }) {
  const INTENT_EN = { ro: 'calm', 'nærvær': 'presence', fokus: 'focus', energi: 'energy', takknemlighet: 'gratitude' };
  const intents = [
    { id: 'ro',            ic: 'waves',    c: '#4FA3B5', note: 392.00 },
    { id: 'nærvær',        ic: 'sparkles', c: '#8E6FD0', note: 440.00 },
    { id: 'fokus',         ic: 'target',   c: '#4F6BD0', note: 523.25 },
    { id: 'energi',        ic: 'sun',      c: '#E3A857', note: 587.33 },
    { id: 'takknemlighet', ic: 'heart',    c: '#C77FA8', note: 659.25 },
  ];
  const [active, setActive] = useS('ro');
  const [burst, setBurst] = useS({ id: 'ro', k: 0 });
  const acRef = React.useRef(null);
  const trackRef = React.useRef(null);
  const secondRef = React.useRef(null);
  const [paused, setPaused] = useS(false);
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  React.useEffect(() => {
    if (typeof document === 'undefined' || document.getElementById('vibe-intent-kf')) return;
    const st = document.createElement('style'); st.id = 'vibe-intent-kf';
    st.textContent =
      '@keyframes vibePop{0%{transform:scale(1)}32%{transform:scale(1.13)}62%{transform:scale(.97)}100%{transform:scale(1)}}' +
      '@keyframes vibeRing{0%{opacity:.6;transform:scale(.7)}100%{opacity:0;transform:scale(1.8)}}' +
      '@keyframes vibeSpark{0%{opacity:0;transform:translate(0,0) scale(.3)}22%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1)}}' +
      '@keyframes vibeWordIn{from{opacity:0;transform:translateY(7px);filter:blur(3px)}to{opacity:1;transform:none;filter:blur(0)}}' +
      '@keyframes vibeMarquee{from{transform:translate3d(0,0,0)}to{transform:translate3d(calc(-1 * var(--mq,600px)),0,0)}}';
    document.head.appendChild(st);
  }, []);

  /* seamless, constant marquee — measured once so one full set lines up perfectly,
     then driven entirely by the compositor (a CSS transform animation) so it never
     stutters. Pauses on hover/press. Honors reduced-motion. */
  React.useEffect(() => {
    const track = trackRef.current; if (!track) return;
    const measure = () => {
      const a = track.firstElementChild, b = secondRef.current;
      if (a && b) {
        const w = b.offsetLeft - a.offsetLeft;   // exact width of one repeated set (incl. gap)
        if (w > 4) {
          track.style.setProperty('--mq', w + 'px');
          track.style.setProperty('--mq-dur', Math.round(w / 15) + 's'); // ~15px/s, calm + constant
        }
      }
    };
    measure();
    window.addEventListener('resize', measure);
    const id = setTimeout(measure, 400); // re-measure once fonts/layout settle
    return () => { window.removeEventListener('resize', measure); clearTimeout(id); };
  }, []);

  const playTone = (freq) => {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ctx = acRef.current || (acRef.current = new AC());
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;
      const master = ctx.createGain(); master.connect(ctx.destination);
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(0.2, now + 0.02);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 1.7);
      [[1, 0.6], [2, 0.16], [3, 0.07]].forEach(([mult, g]) => {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = freq * mult;
        const og = ctx.createGain(); og.gain.value = g;
        o.connect(og); og.connect(master); o.start(now); o.stop(now + 1.8);
      });
    } catch (e) {}
  };

  const pick = (x) => { setActive(x.id); setBurst(b => ({ id: x.id, k: b.k + 1 })); playTone(x.note); if (onPick) setTimeout(() => onPick(x), 720); };
  const sparks = [[-26, -30], [0, -42], [26, -30], [-18, -8], [18, -8], [0, -22]];

  return (
    <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}
      onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)}
      style={{ overflow: 'hidden', margin: '0 -4px', padding: '6px 4px 8px' }}>
      <div ref={trackRef} style={{ display: 'flex', gap: 9, width: 'max-content', willChange: 'transform',
        animation: reduceMotion ? 'none' : 'vibeMarquee var(--mq-dur, 40s) linear infinite',
        animationPlayState: paused ? 'paused' : 'running' }}>
      {intents.concat(intents).map((x, i) => {
        const on = active === x.id;
        const bursting = burst.id === x.id;
        return (
          <button key={i + '-' + x.id} ref={i === intents.length ? secondRef : undefined} onClick={() => pick(x)} className="vibe-press" style={{
            position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 9, flex: '0 0 auto', cursor: 'pointer',
            padding: '7px 16px 7px 8px', borderRadius: 'var(--r-pill)', overflow: 'visible',
            background: on ? `linear-gradient(135deg, ${x.c}26, ${x.c}10)` : 'var(--surface)',
            border: on ? `1.5px solid ${x.c}` : '1px solid var(--hairline)',
            boxShadow: on ? `0 12px 30px -8px ${x.c}30` : 'var(--sh-xs)',
            transition: 'background .3s, border-color .3s, box-shadow .3s' }}>
            <span key={x.id + '-' + (on ? burst.k : 'i')} style={{ display: 'inline-flex', alignItems: 'center', gap: 9,
              animation: on && bursting ? 'vibePop .52s var(--ease-calm)' : 'none' }}>
              <span style={{ position: 'relative', width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto',
                background: on ? `linear-gradient(140deg, color-mix(in srgb, ${x.c} 85%, #fff), ${x.c})` : `linear-gradient(140deg, color-mix(in srgb, ${x.c} 13%, #fff), color-mix(in srgb, ${x.c} 25%, #fff))`,
                boxShadow: on ? `0 6px 15px -3px ${x.c}59, inset 0 1px 1px rgba(255,255,255,.45)` : `0 4px 11px -2px ${x.c}3d, inset 0 1px 1px rgba(255,255,255,.9)`,
                transition: 'background .3s, box-shadow .3s' }}>
                <Icon name={x.ic} size={16} color={on ? '#fff' : x.c} />
                {on && bursting && <span key={'r' + burst.k} aria-hidden style={{ position: 'absolute', inset: -3, borderRadius: '50%',
                  border: `2px solid ${x.c}`, animation: 'vibeRing .6s var(--ease-calm) forwards', pointerEvents: 'none' }} />}
                {on && bursting && <span key={'s' + burst.k} aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                  {sparks.map((d, i) => (
                    <span key={i} style={{ position: 'absolute', top: '50%', left: '50%', width: 5, height: 5, borderRadius: '50%',
                      background: x.c, marginLeft: -2.5, marginTop: -2.5, '--dx': d[0] + 'px', '--dy': d[1] + 'px',
                      animation: 'vibeSpark .62s var(--ease-calm) forwards', animationDelay: (i * 0.012) + 's' }} />
                  ))}
                </span>}
              </span>
              <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: on ? 'var(--ink)' : 'var(--ink-2)', paddingRight: 2 }}>{tr(x.id, INTENT_EN[x.id])}</span>
            </span>
          </button>
        );
      })}
      </div>
    </div>
  );
}

/* ---------- INTENTION GUIDE — the VIBE AI orb pops up and speaks ----------
   A few mindful sentences (typewritten + spoken aloud) that gently ease the
   user into the chosen state. Overlays the screen; tap anywhere to dismiss. */
const INTENT_GUIDE = {
  ro:             { c: '#4FA3B5', glyph: 'waves',    title: 'ro',
    lines: ['Pust langsomt inn … og slipp alt du ikke trenger å bære nå.', 'Skuldrene senker seg. Du er trygg, akkurat her.'],
    en: { title: 'calm', lines: ['Breathe slowly in … and let go of all you don’t need to carry now.', 'Your shoulders soften. You are safe, right here.'] } },
  'nærvær':       { c: '#8E6FD0', glyph: 'sparkles', title: 'nærvær',
    lines: ['Kjenn at du er her – akkurat nå.', 'Ingen steder å skynde seg. Bare dette ene pustet.'],
    en: { title: 'presence', lines: ['Feel that you are here – right now.', 'Nowhere to rush. Just this one breath.'] } },
  fokus:          { c: '#4F6BD0', glyph: 'target',   title: 'fokus',
    lines: ['La tankene legge seg, som vann som blir stille.', 'Ett pust. Én ting. Du er klar.'],
    en: { title: 'focus', lines: ['Let your thoughts settle, like water turning still.', 'One breath. One thing. You are ready.'] } },
  energi:         { c: '#E3A857', glyph: 'sun',      title: 'energi',
    lines: ['Kjenn varmen vokse i brystet.', 'Hvert pust fyller deg med ny, rolig kraft.'],
    en: { title: 'energy', lines: ['Feel the warmth grow in your chest.', 'Each breath fills you with new, calm strength.'] } },
  takknemlighet:  { c: '#C77FA8', glyph: 'heart',    title: 'takknemlighet',
    lines: ['Legg en hånd på hjertet, og kjenn det slå.', 'La én ting du er takknemlig for fylle deg med varme.'],
    en: { title: 'gratitude', lines: ['Place a hand on your heart, and feel it beat.', 'Let one thing you’re grateful for fill you with warmth.'] } },
};
function IntentionGuide({ intent, onClose }) {
  const g0 = INTENT_GUIDE[intent.id] || INTENT_GUIDE.ro;
  const en = window.__vibeLang === 'en';
  const g = { c: g0.c, glyph: g0.glyph, title: en ? g0.en.title : g0.title, lines: en ? g0.en.lines : g0.lines };
  const [li, setLi] = useS(0);
  const done = li >= g.lines.length;

  // smooth word-by-word reveal, then auto-advance through the lines
  React.useEffect(() => {
    if (li >= g.lines.length) return;
    const words = g.lines[li].split(' ').length;
    const next = setTimeout(() => setLi(l => l + 1), 1200 + words * 340 + 3200);
    return () => clearTimeout(next);
  }, [li]);

  // speak each line as it begins (Norwegian voice when available)
  React.useEffect(() => {
    if (li >= g.lines.length) return;
    try {
      const ss = window.speechSynthesis; if (!ss) return;
      const u = new SpeechSynthesisUtterance(g.lines[li]);
      const wantEn = window.__vibeLang === 'en';
      u.lang = wantEn ? 'en-US' : 'nb-NO'; u.rate = .78; u.pitch = 1.0;
      const v = ss.getVoices().find(vo => wantEn ? /en/i.test(vo.lang) : /nb|no/i.test(vo.lang)); if (v) u.voice = v;
      ss.speak(u);
    } catch (e) {}
  }, [li]);
  React.useEffect(() => () => { try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {} }, []);

  // smooth entrance + a gentle auto-finish once the lines have settled
  const [vis, setVis] = useS(false);
  const [leaving, setLeaving] = useS(false);
  const shown = vis && !leaving;
  React.useEffect(() => { const r = requestAnimationFrame(() => setVis(true)); return () => cancelAnimationFrame(r); }, []);
  React.useEffect(() => {
    if (!done) return;
    const hold = setTimeout(() => setLeaving(true), 1300);
    return () => clearTimeout(hold);
  }, [done]);
  React.useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => onClose && onClose(), 1200);
    return () => clearTimeout(t);
  }, [leaving]);

  return (
    <div onClick={onClose} style={{ position: 'absolute', inset: 0, zIndex: 30, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', padding: 30, textAlign: 'center', cursor: 'pointer' }}>
      <div aria-hidden style={{ position: 'absolute', inset: 0,
        background: `radial-gradient(120% 78% at 50% 32%, ${g.c}40, rgba(12,16,32,.66) 60%), rgba(12,16,32,.52)`,
        backdropFilter: 'blur(9px)', WebkitBackdropFilter: 'blur(9px)',
        opacity: shown ? 1 : 0, transition: 'opacity .9s var(--ease-calm)' }} />
      <div style={{ position: 'relative', opacity: shown ? 1 : 0, transform: leaving ? 'translateY(-440px) scale(.6)' : (vis ? 'scale(1)' : 'scale(.82)'),
        transition: 'opacity .95s var(--ease-calm), transform 1.15s var(--ease-calm)' }}>
        <HigherSelfOrb size={150} talking light />
      </div>
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center',
        opacity: shown ? 1 : 0, transform: leaving ? 'translateY(26px)' : (vis ? 'none' : 'translateY(12px)'),
        transition: 'opacity .6s var(--ease-calm) .25s, transform .7s var(--ease-calm) .25s' }}>
      <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none',
        color: 'rgba(255,255,255,.72)', marginTop: 22, display: 'inline-flex', alignItems: 'center', gap: 7 }}>
        <Icon name={g.glyph} size={14} color="#fff" />{g.title}</div>
      <div style={{ minHeight: 100, marginTop: 14, maxWidth: 304, display: 'flex', flexDirection: 'column', gap: 9 }}>
        {g.lines.map((l, i) => (
          <div key={i} style={{ fontFamily: 'var(--font-display)', fontStyle: 'normal', fontSize: 20, lineHeight: '28px',
            color: '#fff', opacity: i < li ? .46 : (i === li ? 1 : 0), transition: 'opacity .5s var(--ease-calm)' }}>
            {i === li
              ? l.split(' ').map((w, wi) => (
                  <span key={wi} style={{ display: 'inline-block', whiteSpace: 'pre',
                    animation: 'vibeWordIn 1.15s var(--ease-calm) both', animationDelay: (wi * 0.34) + 's' }}>{w + ' '}</span>
                ))
              : (i < li ? l : '')}</div>
        ))}
      </div>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.55)', marginTop: 26,
        opacity: done ? 0 : .5, transition: 'opacity .5s var(--ease-calm)' }}>{tr('pust med ordene …', 'breathe with the words …')}</div>
      </div>
    </div>
  );
}

/* ===================== HOME ===================== */
/* season switcher — replaces the old day/night toggle. icon-only segmented pill. */
const SEASON_OPTS = [
  ['day', 'sun', 'linear-gradient(140deg,#FFE08A,#F2A93C)'],
  ['spring', 'flower-2', 'linear-gradient(140deg,#BBD2B8,#6E9472)'],
  ['sommer', 'sunset', 'linear-gradient(140deg,#FFD2B0,#E0896B)'],
  ['autumn', 'leaf', 'linear-gradient(140deg,#F0A878,#C56A45)'],
  ['winter', 'snowflake', 'linear-gradient(140deg,#DCEAF4,#7B8FAF)'],
  ['night', 'moon', 'linear-gradient(140deg,#C9D6F2,#8FA9DC)'],
];
function SeasonSwitch({ mode, onChange, day }) {
  const idx = Math.max(0, SEASON_OPTS.findIndex(([k]) => k === mode));
  const grad = (SEASON_OPTS[idx] || SEASON_OPTS[0])[2];
  return (
    <div role="radiogroup" aria-label={tr('Sesong', 'Season')} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 2, padding: 3,
      borderRadius: 'var(--r-pill)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
      border: `1px solid ${day ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.22)'}`,
      background: day ? 'rgba(255,255,255,.5)' : 'rgba(12,20,44,.5)' }}>
      {/* sliding active thumb */}
      <div aria-hidden style={{ position: 'absolute', top: 3, left: 3, width: 30, height: 30, borderRadius: '50%',
        background: grad, boxShadow: '0 2px 7px rgba(0,0,0,.28)',
        transform: `translateX(${idx * 32}px)`,
        transition: 'transform .42s cubic-bezier(.45,1.08,.45,1), background .35s var(--ease-calm)' }} />
      {SEASON_OPTS.map(([key, ic]) => {
        const on = mode === key;
        return (
          <button key={key} onClick={() => onChange(key)} className="vibe-press" role="radio" aria-checked={on} aria-label={key}
            style={{ position: 'relative', zIndex: 1, width: 30, height: 30, borderRadius: '50%', border: 'none', cursor: 'pointer', padding: 0,
              display: 'grid', placeItems: 'center', background: 'transparent' }}>
            <Icon name={ic} size={15} color={on ? '#fff' : (day ? 'rgba(20,35,64,.55)' : 'rgba(255,255,255,.6)')} style={{ transition: 'color .3s var(--ease-calm)' }} />
          </button>
        );
      })}
    </div>
  );
}

/* per-category glyph animation when a home tile is tapped */
const GLYPH_ANIM = { 'Kurs': 'glyphTossKurs', 'Lyd': 'glyphEqLyd', 'Søvn': 'glyphRockSovn', 'Pust': 'glyphGustPust' };
const GLYPH_ORIGIN = { 'Søvn': 'top center' };

/* ---- "Din balanse i dag" placeholder ring (no wearable yet) ---- */
function GhostRing({ label, tint, size = 68 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <div style={{ position: 'relative', width: size, height: size, borderRadius: '50%',
        background: 'var(--ring-track)',
        boxShadow: 'inset 0 2px 4px rgba(255,255,255,.5), inset 0 -3px 6px rgba(20,18,40,.10)',
        display: 'grid', placeItems: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `2px dashed ${tint || 'var(--hairline-2)'}` }} />
        <div style={{ position: 'absolute', width: size - 15, height: size - 15, borderRadius: '50%',
          background: 'var(--ring-core, #FBF7F1)',
          boxShadow: 'inset 0 2px 3px rgba(255,255,255,.9), inset 0 -3px 7px rgba(40,34,60,.08), 0 4px 9px rgba(43,42,106,.10)' }} />
        <span style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: size * .3, color: 'var(--ink-3)' }}>–</span>
      </div>
      <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>{label}</span>
    </div>
  );
}

/* ---- shown on home when no wearable is connected: keeps the balance layout,
   but invites the user to connect so the rings can fill with live data ---- */
function BalanceConnectCard({ onConnect }) {
  const go = onConnect || (() => {});
  return (
    <TiltCard max={6} radius={20} onClick={go} className="vibe-press" style={{ background: 'var(--surface)', padding: '20px 16px 16px',
      marginTop: 10, border: '1px solid var(--hairline)', cursor: 'pointer',
      boxShadow: '0 16px 32px -12px rgba(43,42,106,.28), 0 4px 9px rgba(43,42,106,.12), inset 0 1px 0 rgba(255,255,255,.75)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', opacity: .85 }}>
        <GhostRing label={tr('fokus', 'focus')} tint="rgba(150,134,201,.38)" />
        <GhostRing label={tr('ro', 'calm')} tint="rgba(143,169,220,.38)" />
        <GhostRing label={tr('energi', 'energy')} tint="rgba(227,179,115,.42)" />
      </div>
      <div style={{ height: 1, background: 'var(--hairline-2)', margin: '14px 2px 12px' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
        <span style={{ width: 36, height: 36, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
          background: 'var(--grad-brand-soft)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.7)' }}>
          <Icon name="watch" size={18} color="var(--brand-violet)" /></span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr('Wearable-måling', 'Wearable tracking')}</span>
            <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', letterSpacing: '.04em', color: 'var(--brand-violet)',
              padding: '2px 8px', borderRadius: 'var(--r-pill)', background: 'var(--grad-brand-soft)', border: '1px solid var(--hairline)' }}>{tr('Kommer snart', 'Coming soon')}</span>
          </div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', marginTop: 3, lineHeight: '20px' }}>{tr('Snart måler VIBE wearable-dataen din og beregner fokus, ro, energi, stressnivå og HRV.', 'Soon VIBE will read your wearable data and compute focus, calm, energy, stress and HRV.')}</div>
        </div>
      </div>
    </TiltCard>
  );
}

function HomeScreen({ onOpenPlayer, nav, mode = 'night', onSetMode, onGuide, connected = false, onConnect }) {
  const go = nav || (() => {});
  const [pulse, setPulse] = useS({ t: null, k: 0 });
  const day = mode !== 'night';
  const glyph = { day: 'sun', sommer: 'sunset', spring: 'flower-2', autumn: 'leaf', winter: 'snowflake', night: 'moon' }[mode] || 'sun';
  const glyphColor = { day: '#E59A3C', sommer: '#E0896B', spring: '#5F8466', autumn: '#C56A45', winter: '#5E86A6', night: '#CFE0FF' }[mode] || '#E59A3C';
  const openSession = () => nav ? go('session', { title: tr('Morgenfokus', 'Morning focus'), scene: 'forest', cat: tr('Fokus', 'Focus'), dur: '5 min', instr: 'Ingrid Solberg', role: tr('pustelærer', 'breath coach') }) : onOpenPlayer();
  const onSky = day ? '#1A2540' : '#fff';
  const onSkySub = day ? '#3A4663' : 'rgba(255,255,255,.82)';
  const skyShadow = day ? '0 1px 12px rgba(255,255,255,.5)' : '0 1px 10px rgba(0,0,0,.2)';
  return (
    <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto',
      paddingBottom: 96, background: 'var(--cream)' }}>
      <AmbientSky mode={mode} />
      <SkyHeader mode={mode} height={252}>
        {/* greeting sits low, just above the mood chips — away from the busy sky rays */}
        <div style={{ position: 'absolute', left: 22, right: 22, bottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Icon name={glyph} size={16} color={glyphColor} />
            <Serif size={24} style={{ whiteSpace: 'nowrap', color: onSky, textShadow: skyShadow, transition: 'none' }}>{mode === 'night' ? tr('God kveld, Malin', 'Good evening, Malin') : tr('God morgen, Malin', 'Good morning, Malin')}</Serif>
          </div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: onSkySub, margin: '6px 0 0', textShadow: skyShadow, transition: 'none' }}>
            {tr('La oss sette tonen sammen.', 'Let’s set the tone together.')}</p>
        </div>
        {/* top header row — language toggle (left) + season switch (right) on one line,
           part of the scrollable sky header so it stays only on home and scrolls away */}
        <div style={{ position: 'absolute', top: 50, left: 22, right: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 2 }}>
          <LangToggle dark={mode === 'night'} />
          <SeasonSwitch mode={mode} onChange={onSetMode} day={day} />
        </div>
      </SkyHeader>

      <div style={{ padding: '0 22px', position: 'relative', zIndex: 1 }}>
        <div style={{ marginTop: 2 }}><IntentionRow onPick={onGuide} /></div>

      <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
        {[['Kurs', 'graduation-cap', 'courses', tr('Kurs', 'Courses')], ['Lyd', 'audio-lines', 'sound', tr('Lyd', 'Sound')], ['Søvn', 'moon', 'sleep', tr('Søvn', 'Sleep')], ['Pust', 'wind', 'breath', tr('Pust', 'Breathe')]].map(([t, ic, dest, lbl]) => {
          const playing = pulse.t === t;
          const tap = () => { setPulse({ t, k: pulse.k + 1 }); setTimeout(() => go(dest), 470); };
          return (
          <button key={t} onClick={tap} className="vibe-press" style={{ border: 'none', cursor: 'pointer',
            background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 16, padding: '13px 5px', border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 40, height: 40, borderRadius: '50%',
              background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #EFEAF7 56%, #E2DCF0 100%)',
              boxShadow: 'var(--sh-sm), inset 0 1.5px 0 rgba(255,255,255,.85)',
              display: 'grid', placeItems: 'center', overflow: 'visible' }}>
              <Icon key={playing ? pulse.k : 'i'} name={ic} size={19} color="var(--brand-violet)"
                style={{ display: 'grid', placeItems: 'center', transformOrigin: GLYPH_ORIGIN[t] || 'center',
                  animation: playing ? `${GLYPH_ANIM[t]} .62s var(--ease-calm)` : 'none' }} /></span>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink)' }}>{lbl}</span>
          </button>
          );
        })}
      </div>

      <CalmCarousel go={go} />

      {/* VIBE helhetlig helse-lynkurs — gratis introløp */}
      <button onClick={() => go('healthcourse')} className="vibe-press" style={{ width: '100%', textAlign: 'left', cursor: 'pointer', border: 'none', padding: 0, marginTop: 22, background: 'none' }}>
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 22, padding: '18px 18px',
          background: 'linear-gradient(135deg,#2A2440 0%,#4A3F73 52%,#3E6E78 100%)', color: '#fff',
          boxShadow: '0 18px 40px -14px rgba(74,63,115,.6), inset 0 1px 0 rgba(255,255,255,.18)' }}>
          <span aria-hidden="true" className="vibe-breathe" style={{ position: 'absolute', top: -60, right: -40, width: 180, height: 180, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(150,232,210,.4), transparent 68%)' }} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 13 }}>
            <span style={{ width: 46, height: 46, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.3)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
              <img src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="" className="vibe-breathe" style={{ width: 24, filter: 'brightness(0) invert(1)' }} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.78)' }}>
                <Icon name="unlock" size={11} color="rgba(255,255,255,.78)" />{tr('Gratis · Start med VIBE', 'Free · Start with VIBE')}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, marginTop: 4, lineHeight: '28px' }}>{tr('Helhetlig helse-lynkurs', 'Holistic health crash course')}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.8)', marginTop: 3 }}>{tr('Vanens kraft – små steg, stor effekt', 'The power of habit – small steps, big effect')}</div>
            </div>
            <Icon name="chevron-right" size={20} color="rgba(255,255,255,.8)" />
          </div>
        </div>
      </button>

      <div style={{ marginTop: 26 }}>
        <Eyebrow>{tr('Din balanse i dag', 'Your balance today')}</Eyebrow>
        {connected ? (
        <TiltCard max={6} radius={20} style={{ background: 'var(--surface)', padding: '20px 12px',
          marginTop: 10, border: '1px solid var(--hairline)', display: 'flex', justifyContent: 'space-around',
          boxShadow: '0 16px 32px -12px rgba(43,42,106,.28), 0 4px 9px rgba(43,42,106,.12), inset 0 1px 0 rgba(255,255,255,.75)' }}>
          <EnergyRing value={72} color="#9686C9" c2="#C0ACEC" glow="rgba(150,134,201,.5)" label={tr('fokus', 'focus')} size={68} />
          <EnergyRing value={68} color="#8FA9DC" c2="#B6D4F4" glow="rgba(143,169,220,.5)" label={tr('ro', 'calm')} size={68} />
          <EnergyRing value={81} color="#E3B373" c2="#F4D6A0" glow="rgba(227,179,115,.55)" label={tr('energi', 'energy')} size={68} />
        </TiltCard>
        ) : (
        <BalanceConnectCard onConnect={onConnect} />
        )}
      </div>

      <div style={{ marginTop: 26 }}>
        <Eyebrow>{tr('Dagens anbefaling', 'Today’s recommendation')}</Eyebrow>
        <TiltCard radius={24} onClick={openSession} style={{ marginTop: 10 }}>
        <Photo scene="forest" radius={24} kenburns style={{ height: 200 }}>
          <div style={{ position: 'absolute', inset: 0,
            background: 'linear-gradient(to top,rgba(20,18,28,.78),transparent 60%)' }} />
          <div style={{ position: 'absolute', left: 18, right: 84, bottom: 18, color: '#fff' }}>
            <Serif size={24} style={{ color: '#fff' }}>{tr('Morgenfokus', 'Morning focus')}</Serif>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', opacity: .92, marginTop: 3, whiteSpace: 'nowrap' }}>
              {tr('Pust & tilstedeværelse', 'Breath & presence')}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', opacity: .82, marginTop: 5 }}>
              {tr('5 min · Fokus', '5 min · Focus')}</div>
          </div>
          <div style={{ position: 'absolute', right: 16, bottom: 16 }}>
            <PlayButton dark size={48} onClick={openSession} />
          </div>
        </Photo>
        </TiltCard>
      </div>

      <div style={{ marginTop: 24 }}>
        <Eyebrow>{tr('Fortsett hvor du slapp', 'Pick up where you left off')}</Eyebrow>
        <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
          {[{ s: 'forest', t: tr('Pust & nærvær', 'Breath & presence'), m: '3 min', cat: tr('Pust', 'Breathe') }, { s: 'sunset', t: tr('Kveldsro', 'Evening calm'), m: '8 min', cat: tr('Søvn', 'Sleep') }].map(c => (
            <TiltCard key={c.t} radius={16} max={7} style={{ flex: 1 }} onClick={() => go('session', { title: c.t, scene: c.s, cat: c.cat, dur: c.m })}>
            <Photo scene={c.s} radius={16} kenburns style={{ height: 104, cursor: 'pointer' }}>
              <div style={{ position: 'absolute', inset: 0,
                background: 'linear-gradient(to top,rgba(20,18,28,.7),transparent 65%)' }} />
              <div style={{ position: 'absolute', left: 12, bottom: 10, color: '#fff' }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px' }}>{c.t}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', opacity: .85 }}>{c.m}</div>
              </div>
            </Photo>
            </TiltCard>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}

/* ===================== EXPLORE ===================== */
function ExploreScreen({ onOpenPlayer, nav }) {
  const go = nav || (() => {});
  const cats = [
    { s: 'forest', t: 'tilstedeværelse', l: tr('tilstedeværelse', 'presence'), d: tr('Vær her nå. Møt deg selv.', 'Be here now. Meet yourself.'), n: 12, ic: 'sparkles', accent: 'var(--c-presence)' },
    { s: 'rest', t: 'restitusjon', l: tr('restitusjon', 'recovery'), d: tr('Sov dypere. Lev bedre.', 'Sleep deeper. Live better.'), n: 18, ic: 'moon', accent: 'var(--c-rest)' },
    { s: 'mountain', t: 'bevegelse', l: tr('bevegelse', 'movement'), d: tr('Styrk kroppen. Balansér energi.', 'Strengthen the body. Balance energy.'), n: 15, ic: 'activity', accent: 'var(--c-move)' },
    { s: 'lake', t: 'lyd', l: tr('lyd', 'sound'), d: tr('Helende toner for ro.', 'Healing tones for calm.'), n: 24, ic: 'audio-lines', accent: 'var(--c-sound)' },
  ];
  return (
    <ScreenBody>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Serif size={28}>{tr('Utforsk', 'Explore')}</Serif>
        <button onClick={() => go('search')} className="vibe-press" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
          <Icon name="search" size={22} color="var(--ink-2)" /></button>
      </div>
      <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', margin: '6px 0 0' }}>
        {tr('Finn det som gir deg balanse i dag.', 'Find what brings you balance today.')}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 18 }}>
        {cats.map(c => (
          <Photo key={c.t} scene={c.s} radius={22} kenburns
            style={{ height: 134, boxShadow: '0 14px 30px rgba(12,18,40,.28)', border: '1px solid rgba(255,255,255,.14)' }} >
            {/* category-tinted + bottom scrim */}
            <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(118deg, ${c.accent} -10%, transparent 52%)`, opacity: .55, mixBlendMode: 'soft-light' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.86) 2%, rgba(8,12,24,.22) 46%, rgba(8,12,24,.04) 78%)' }} />
            <div onClick={() => c.t === 'lyd' ? go('sound') : (nav ? go('session', { title: c.t, scene: c.s, cat: c.t }) : onOpenPlayer())}
              style={{ position: 'absolute', inset: 0, padding: 16, cursor: 'pointer' }}>
              {/* top row: icon badge + count pill */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ width: 36, height: 36, borderRadius: '50%', display: 'grid', placeItems: 'center',
                  background: 'rgba(255,255,255,.16)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,.3)' }}>
                  <Icon name={c.ic} size={18} color="#fff" /></span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 11px', borderRadius: 'var(--r-pill)',
                  background: 'rgba(255,255,255,.18)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,.25)', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff' }}>
                  <Icon name="headphones" size={12} color="rgba(255,255,255,.9)" />{c.n} {tr('økter', 'sessions')}</span>
              </div>
              {/* bottom: title + sub + arrow */}
              <div style={{ position: 'absolute', left: 16, right: 16, bottom: 14, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ minWidth: 0 }}>
                  <Serif size={24} style={{ color: '#fff', textShadow: '0 1px 12px rgba(0,0,0,.4)' }}>{c.l}</Serif>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.9)', marginTop: 3, textShadow: '0 1px 8px rgba(0,0,0,.4)' }}>{c.d}</div>
                </div>
                <span style={{ width: 38, height: 38, flex: '0 0 auto', borderRadius: '50%', display: 'grid', placeItems: 'center',
                  background: 'rgba(255,255,255,.9)', boxShadow: '0 4px 14px rgba(0,0,0,.28)' }}>
                  <Icon name="arrow-right" size={18} color="#14233F" /></span>
              </div>
            </div>
          </Photo>
        ))}
      </div>
    </ScreenBody>
  );
}

/* ===================== PLAYER (dark) ===================== */
function PlayerScreen({ onClose }) {
  const [playing, setPlaying] = useS(true);
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'var(--grad-night)', color: 'var(--ink-on-dark)' }}>
      {/* 3D parallax nature header */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '62%', overflow: 'hidden' }}>
        <TiltScene max={11}>
          {/* background photo — drifts opposite the pointer, oversized so edges never show */}
          <Parallax depth={-24} z={-40} style={{ inset: '-8%' }}>
            <div className="vibe-kenburns" style={{ position: 'absolute', inset: 0,
              backgroundImage: `url("${(window.ASSET ? window.ASSET() : '../../assets/')}nordic-fjord.jpg")`,
              backgroundSize: 'cover', backgroundPosition: 'center' }} />
          </Parallax>
          {/* mid mist sheen */}
          <Parallax depth={14} z={10} style={{ inset: 0 }}>
            <div style={{ position: 'absolute', inset: 0,
              background: 'radial-gradient(72% 48% at 50% 28%, rgba(190,210,228,.22), transparent 62%)' }} />
            <Motes n={12} tone="rgba(214,234,246,.6)" />
          </Parallax>
          {/* floating frosted "now playing" orb — pops forward */}
          <Parallax depth={46} z={80} style={{ top: '34%', left: '50%' }}>
            <div style={{ transform: 'translate(-50%,-50%)' }}>
              <HigherSelfOrb size={150} talking />
            </div>
          </Parallax>
        </TiltScene>
        {/* depth scrim + vignette (above tilt, non-interactive) */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'linear-gradient(to bottom, rgba(12,16,32,.18) 0%, rgba(12,16,32,.04) 28%, var(--night) 95%)' }} />
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
          boxShadow: 'inset 0 -40px 70px var(--night), inset 0 0 90px rgba(0,0,0,.4)' }} />
      </div>
      <div style={{ position: 'absolute', top: 54, left: 22, right: 22, display: 'flex',
        justifyContent: 'space-between', alignItems: 'center', zIndex: 5 }}>
        <button onClick={onClose} style={{ background: 'rgba(255,255,255,.14)', border: 'none', cursor: 'pointer',
          width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center' }}>
          <Icon name="chevron-down" size={22} color="#fff" />
        </button>
        <Icon name="bookmark" size={20} color="rgba(255,255,255,.8)" />
      </div>

      <div style={{ position: 'absolute', left: 24, right: 24, bottom: 40, zIndex: 5 }}>
        <Eyebrow dark>{tr('Pust & tilstedeværelse', 'Breath & presence')}</Eyebrow>
        <Serif size={32} style={{ color: '#fff', marginTop: 8 }}>{tr('Pust & tilstedeværelse', 'Breath & presence')}</Serif>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.75)', marginTop: 6 }}>
          {tr('Kom hjem til deg selv.', 'Come home to yourself.')}</div>

        {/* progress */}
        <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 10,
          fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.7)' }}>
          <span>02:24</span>
          <div style={{ flex: 1, height: 4, borderRadius: 2, background: 'rgba(255,255,255,.18)' }}>
            <div style={{ width: '24%', height: '100%', borderRadius: 2, background: 'var(--grad-brand)' }} />
          </div>
          <span>10:00</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, marginTop: 22 }}>
          <button style={ctrlBtn}><Icon name="rotate-ccw" size={22} color="#fff" /><span style={ctrlNum}>15</span></button>
          <button onClick={() => setPlaying(p => !p)} className="vibe-press" style={{
            width: 72, height: 72, borderRadius: '50%', border: 'none', cursor: 'pointer',
            background: 'rgba(255,255,255,.95)', display: 'grid', placeItems: 'center',
            boxShadow: '0 8px 28px rgba(0,0,0,.3)' }}>
            {playing
              ? <svg viewBox="0 0 24 24" width="26" height="26" fill="#2C313F"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
              : <svg viewBox="0 0 24 24" width="26" height="26" fill="#2C313F"><path d="M8 5v14l11-7z" /></svg>}
          </button>
          <button style={ctrlBtn}><Icon name="rotate-cw" size={22} color="#fff" /><span style={ctrlNum}>15</span></button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 26,
          fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.7)' }}>
          {[['download', tr('nedlastet', 'downloaded')], ['timer', tr('timer', 'timer')], ['ellipsis', tr('mer', 'more')]].map(([i, l]) => (
            <span key={l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <Icon name={i} size={20} color="rgba(255,255,255,.85)" />{l}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
const ctrlBtn = { background: 'none', border: 'none', cursor: 'pointer', position: 'relative',
  display: 'grid', placeItems: 'center' };
const ctrlNum = { position: 'absolute', fontSize: 13, lineHeight: '20px', fontFamily: 'var(--font-ui)', fontWeight: 500,
  color: '#fff', top: '52%', left: '50%', transform: 'translate(-50%,-50%)' };

/* ===================== GUIDE (AI Veiviser) ===================== */
function GuideScreen({ onOpenPlayer, onOpenChat }) {
  const go = onOpenChat || (() => {});
  const prompts = [
    tr('Jeg føler meg urolig i kveld', 'I feel restless tonight'),
    tr('Hjelp meg å finne fokus', 'Help me find focus'),
    tr('Hva passer for å sovne bedre?', 'What helps me sleep better?'),
    tr('Jeg vil bare puste litt', 'I just want to breathe a little'),
  ];
  return (
    <ScreenBody>
      <Eyebrow>{tr('din veiviser', 'your guide')}</Eyebrow>
      <div style={{ display: 'flex', justifyContent: 'center', margin: '14px 0 2px' }}>
        <HigherSelfOrb size={158} onClick={() => go()} light />
      </div>
      <Serif size={30} style={{ textAlign: 'center' }}>VIBE AI</Serif>
      <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, color: 'var(--ink-2)',
        textAlign: 'center', lineHeight: '24px', margin: '8px auto 0', maxWidth: 290 }}>
        {tr('Møt ditt høyere jeg – en rolig guide som lytter og leder deg videre.', 'Meet your higher self – a calm guide that listens and leads you on.')}</p>

      <button onClick={() => go()} className="vibe-press" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: 9, width: '100%', cursor: 'pointer', marginTop: 20,
        background: 'linear-gradient(120deg, rgba(176,160,232,0.42), rgba(150,182,232,0.36) 50%, rgba(232,176,214,0.42))',
        backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.55)', color: 'var(--ink)', borderRadius: 'var(--r-pill)', padding: '15px',
        fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px',
        boxShadow: '0 8px 24px rgba(120,130,200,0.18), inset 0 1px 0 rgba(255,255,255,0.6)' }}>
        <Icon name="sparkles" size={18} color="var(--ink)" /> {tr('Start en samtale', 'Start a conversation')}</button>

      <div style={{ marginTop: 24 }}>
        <Eyebrow>{tr('Begynn med', 'Start with')}</Eyebrow>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          {prompts.map(p => (
            <button key={p} onClick={() => go(p)} className="vibe-press" style={{ textAlign: 'left', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 12,
              background: 'color-mix(in srgb, var(--surface) 32%, transparent)',
              backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)',
              border: '1px solid color-mix(in srgb, var(--hairline) 45%, transparent)', borderRadius: 16, padding: '14px 16px',
              boxShadow: 'var(--sh-xs), inset 0 1px 0 rgba(255,255,255,0.3)',
              fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>
              <Icon name="message-circle" size={17} color="var(--brand-violet)" />
              <span style={{ flex: 1 }}>{p}</span>
              <Icon name="arrow-up-right" size={16} color="var(--ink-3)" />
            </button>
          ))}
        </div>
      </div>
    </ScreenBody>
  );
}

/* ===================== PROGRESS (Fremgang) ===================== */
function ProgressScreen() {
  const [range, setRange] = useS('uke');
  const bars = [60, 80, 52, 90, 70, 96, 64];
  const days = tr('M·T·O·T·F·L·S', 'M·T·W·T·F·S·S').split('·');
  const RANGE_EN = { uke: 'week', mnd: 'month', 'år': 'year' };
  const line = [40, 52, 46, 64, 58, 78, 72, 90];
  const pts = line.map((v, i) => `${(i / (line.length - 1)) * 100},${100 - v}`).join(' ');
  return (
    <ScreenBody>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Serif size={28}>{tr('Fremgang', 'Progress')}</Serif>
        <div style={{ display: 'flex', gap: 6 }}>
          {['uke', 'mnd', 'år'].map(r => (
            <button key={r} onClick={() => setRange(r)} style={{
              fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, cursor: 'pointer',
              border: 'none', borderRadius: 'var(--r-pill)', padding: '7px 14px',
              background: range === r ? 'var(--c-guide-bg)' : 'transparent',
              color: range === r ? 'var(--brand-violet)' : 'var(--ink-3)'
            }}>{tr(r, RANGE_EN[r])}</button>
          ))}
        </div>
      </div>

      {/* søvn */}
      <div style={card}>
        <div style={cardHead}><span style={cardTitle}>{tr('søvn', 'sleep')}</span><span style={cardMeta}>{tr('7t 24m', '7h 24m')}</span></div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginBottom: 14 }}>{tr('Gjennomsnittlig søvn', 'Average sleep')}</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 92 }}>
          {bars.map((b, i) => (
            <div key={i} style={{ flex: 1, height: `${b}%`, borderRadius: 6,
              background: i === 5 ? 'linear-gradient(180deg,#A89AD6,#9686C9)' : 'linear-gradient(180deg,rgba(150,134,201,.42),rgba(150,134,201,.16))',
              boxShadow: i === 5 ? '0 5px 16px rgba(150,134,201,.5)' : 'none' }} />
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
          {days.map((d, i) => (
            <span key={i} style={{ flex: 1, textAlign: 'center',
              fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>{d}</span>
          ))}
        </div>
      </div>

      {/* energi */}
      <div style={card}>
        <div style={cardHead}><span style={cardTitle}>{tr('energi', 'energy')}</span><span style={cardMeta}>79 / 100</span></div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginBottom: 12 }}>{tr('Gjennomsnittlig energi', 'Average energy')}</div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: 90 }}>
          <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(150,134,201,.32)" /><stop offset="1" stopColor="rgba(150,134,201,0)" />
          </linearGradient></defs>
          <polyline points={`0,100 ${pts} 100,100`} fill="url(#lg)" stroke="none" />
          <polyline points={pts} fill="none" stroke="#9686C9" strokeWidth="2.4"
            strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke"
            style={{ filter: 'drop-shadow(0 2px 5px rgba(150,134,201,.55))' }} />
        </svg>
      </div>

      {/* humør */}
      <div style={card}>
        <div style={cardHead}><span style={cardTitle}>{tr('humør', 'mood')}</span><span style={cardMeta}>{tr('4,2 / 5', '4.2 / 5')}</span></div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>{tr('Snittet er positivt', 'The average is positive')}</div>
      </div>
    </ScreenBody>
  );
}
const card = { background: 'var(--surface)', borderRadius: 20, padding: 18, marginTop: 16, boxShadow: 'var(--sh-sm)', backdropFilter: 'blur(9px)', WebkitBackdropFilter: 'blur(9px)' };
const cardHead = { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' };
const cardTitle = { fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' };
const cardMeta = { fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)' };

Object.assign(window, { HomeScreen, ExploreScreen, PlayerScreen, GuideScreen, ProgressScreen, IntentionGuide });
