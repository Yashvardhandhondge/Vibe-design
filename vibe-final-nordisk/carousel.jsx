/* ============================================================
   CalmCarousel — a slow, breathing carousel of VIBE instructors
   & categories for the home screen. Auto-advances one card at a
   time and gently ping-pongs at the ends (never a jarring jump
   back to the start). Neighbours soften so the eye rests on the
   centre card. Pauses on touch; still under reduced-motion.
   Shares Babel global scope with shared/atmosphere/screens.
   ============================================================ */
function CalmCarousel({ go }) {
  const CAR_CAT_EN = { 'Pusteøvelser': 'Breathing exercises', 'Meditasjon': 'Meditation', 'Søvn': 'Sleep', 'Lydlandskap': 'Soundscape', 'Lindring': 'Relief' };
  const CAR_GENRE_EN = { 'Pust': 'Breath', 'Yoga': 'Yoga', 'Søvn': 'Sleep', 'Lyd': 'Sound', 'Bevegelse': 'Movement' };
  const CAR_TITLE_EN = { 'Morgenpust': 'Morning breath', 'Stille nærvær': 'Quiet presence', 'Inn i natten': 'Into the night', 'Dype toner': 'Deep tones', 'Mykne opp': 'Loosen up' };
  const nav = go || (() => {});
  const data = [
    { cat: 'Pusteøvelser', accent: 'var(--c-breath)',  scene: 'forest',   slot: 'instr-ingrid', title: 'Morgenpust',    instr: 'Ingrid Solberg',  dur: '8 min',  ny: true,  route: 'breath', genre: 'Pust',      city: 'Oslo',      gicon: 'wind',             gAccent: 'var(--c-breath)'   },
    { cat: 'Meditasjon',   accent: 'var(--c-presence)', scene: 'yoga',     slot: 'instr-henrik', title: 'Stille nærvær', instr: 'Henrik Lund',     dur: '12 min', ny: false, route: 'video',  genre: 'Yoga',      city: 'Bergen',    gicon: 'person-standing',  gAccent: 'var(--c-move)'     },
    { cat: 'Søvn',         accent: 'var(--c-rest)',     scene: 'rest',     slot: 'instr-sofie',  title: 'Inn i natten',  instr: 'Sofie Birkeland', dur: '22 min', ny: true,  route: 'sleep',  genre: 'Søvn',      city: 'Tromsø',    gicon: 'moon',             gAccent: 'var(--c-rest)'     },
    { cat: 'Lydlandskap',  accent: 'var(--c-sound)',    scene: 'bowl',     slot: 'instr-mari',   title: 'Dype toner',    instr: 'Mari Aas',        dur: '30 min', ny: false, route: 'sound',  genre: 'Lyd',       city: 'Trondheim', gicon: 'audio-lines',      gAccent: 'var(--c-sound)'    },
    { cat: 'Lindring',     accent: 'var(--c-move)',     scene: 'mountain', slot: 'instr-jonas',  title: 'Mykne opp',     instr: 'Jonas Vik',       dur: '15 min', ny: false, route: 'video',  genre: 'Bevegelse', city: 'Stavanger', gicon: 'activity',         gAccent: 'var(--c-move)'     },
  ];
  const n = data.length;
  const hasSlot = typeof window !== 'undefined' && window.customElements && window.customElements.get('image-slot');
  // only redirect to the instructor profile where that route + data exist (Future); else keep legacy routes
  const supportsInstr = typeof window !== 'undefined' && typeof window.FU_INSTR === 'function';
  const openCard = (c) => {
    const id = c.slot.replace('instr-', '');
    if (supportsInstr) { nav('instructor', { id }); return; }
    if (c.route === 'video') nav('video', { title: c.title, scene: c.scene, cat: c.cat, instr: c.instr, dur: c.dur });
    else nav(c.route);
  };

  const VIEW = 356;   // full screen-width (380 frame − 2×12 bezel)
  const CARD = 228;
  const GAP = 14;
  const STEP = CARD + GAP;
  const offset = (VIEW - CARD) / 2 - 0 * STEP; // centring constant

  const reduce = typeof window !== 'undefined' && window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [i, setI] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const dir = React.useRef(1);
  const resumeT = React.useRef(null);

  // auto-advance: one calm step every 5.4s, ping-pong at the ends
  React.useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => {
      setI(prev => {
        let d = dir.current;
        if (prev + d > n - 1) d = -1;
        else if (prev + d < 0) d = 1;
        dir.current = d;
        return prev + d;
      });
    }, 5400);
    return () => clearInterval(id);
  }, [paused, reduce, n]);

  function holdThenResume() {
    setPaused(true);
    if (resumeT.current) clearTimeout(resumeT.current);
    resumeT.current = setTimeout(() => setPaused(false), 9000);
  }
  function step(d) {
    holdThenResume();
    setI(prev => {
      const next = Math.min(n - 1, Math.max(0, prev + d));
      dir.current = next >= n - 1 ? -1 : next <= 0 ? 1 : d;
      return next;
    });
  }
  function jump(k) { holdThenResume(); dir.current = k > i ? 1 : -1; setI(k); }

  const trackX = offset - i * STEP;
  const arrow = (name, d, disabled) => (
    <button onClick={() => step(d)} className="vibe-press" aria-label={name === 'chevron-left' ? tr('forrige', 'previous') : tr('neste', 'next')}
      style={{ width: 30, height: 30, borderRadius: '50%', cursor: disabled ? 'default' : 'pointer',
        border: '1px solid var(--hairline)', background: 'var(--surface)', boxShadow: 'var(--sh-xs)',
        display: 'grid', placeItems: 'center', opacity: disabled ? .38 : 1,
        transition: 'opacity .3s var(--ease-calm)' }}>
      <Icon name={name} size={16} color="var(--ink-2)" />
    </button>
  );

  return (
    <div style={{ marginTop: 26 }}>
      {/* header: eyebrow + calm prev/next, echoing the reference's "Popular now" row */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px',
            letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)' }}>{tr('Stemmer & retninger', 'Voices & directions')}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginTop: 3, letterSpacing: '-.01em' }}>
            {tr('Fagpersoner', 'Experts')}</div>
        </div>
        <div style={{ display: 'flex', gap: 8, flex: '0 0 auto' }}>
          {arrow('chevron-left', -1, i === 0)}
          {arrow('chevron-right', 1, i === n - 1)}
        </div>
      </div>

      {/* full-bleed viewport (escapes the 22px page padding both sides) */}
      <div style={{ marginLeft: -22, marginRight: -22, marginTop: 14, overflow: 'hidden' }}
        onPointerDown={holdThenResume}>
        <div style={{ display: 'flex', gap: GAP, width: 'max-content',
          transform: `translateX(${trackX}px)`,
          transition: reduce ? 'none' : 'transform 1100ms var(--ease-calm)' }}>
          {data.map((c, k) => {
            const active = k === i;
            return (
              <div key={c.title} onClick={() => { jump(k); openCard(c); }}
                style={{ width: CARD, flex: '0 0 auto', cursor: 'pointer',
                  transform: active ? 'scale(1)' : 'scale(.935)',
                  opacity: active ? 1 : .58,
                  transition: reduce ? 'none' : 'transform 1100ms var(--ease-calm), opacity 1100ms var(--ease-calm)' }}>
                <div style={{ position: 'relative', height: 276, borderRadius: 22, overflow: 'hidden',
                  background: `linear-gradient(165deg, ${c.accent} -45%, rgba(12,16,32,.94) 82%)`,
                  boxShadow: active ? '0 26px 60px -16px rgba(12,18,40,.22)' : '0 16px 40px -14px rgba(12,18,40,.13)',
                  border: '1px solid rgba(255,255,255,.14)', transition: 'box-shadow 1100ms var(--ease-calm)' }}>
                  {/* instructor portrait — user drops a real photo; persists per slot id */}
                  {hasSlot && React.createElement('image-slot', { id: c.slot, fit: 'cover',
                    placeholder: `${tr('slipp inn portrett · ', 'drop in a portrait · ')}${c.instr}`,
                    style: { position: 'absolute', inset: 0, width: '100%', height: '100%' } })}
                  {/* category wash + legibility scrim over the portrait */}
                  <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'soft-light', opacity: .5,
                    background: `linear-gradient(150deg, ${c.accent} -8%, transparent 58%)` }} />
                  <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
                    background: 'linear-gradient(to top, rgba(8,12,24,.92) 6%, rgba(8,12,24,.32) 46%, rgba(8,12,24,.02) 76%)' }} />

                  {/* genre · location pill — frosted glass (matches the outcome-tag style) */}
                  <span style={{ position: 'absolute', top: 14, left: 14, display: 'inline-flex', alignItems: 'center', gap: 7,
                    padding: '3px 13px 3px 3px', borderRadius: 'var(--r-pill)', pointerEvents: 'none',
                    background: 'rgba(255,255,255,.16)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,.30)', boxShadow: '0 2px 8px rgba(0,0,0,.18)',
                    fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#fff', whiteSpace: 'nowrap' }}>
                    <span style={{ width: 23, height: 23, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
                      background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, var(--brand-violet) 10%, #fff) 56%, color-mix(in srgb, var(--brand-violet) 26%, #fff) 100%)', boxShadow: '0 6px 14px -4px color-mix(in srgb, var(--brand-violet) 55%, transparent), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, var(--brand-violet) 22%, transparent)' }}>
                      <Icon name={c.gicon} size={12} color={c.gAccent} /></span>
                    {tr(c.genre, CAR_GENRE_EN[c.genre])} · {c.city}
                  </span>

                  {c.ny && (
                    <span style={{ position: 'absolute', top: 14, right: 14, fontFamily: 'var(--font-ui)',
                      fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none',
                      color: 'var(--ink)', background: 'rgba(251,248,242,.92)', borderRadius: 'var(--r-pill)',
                      padding: '4px 10px', boxShadow: '0 4px 12px rgba(0,0,0,.18)', pointerEvents: 'none' }}>{tr('ny', 'new')}</span>
                  )}

                  <div style={{ position: 'absolute', left: 16, right: 16, bottom: 16, color: '#fff', pointerEvents: 'none' }}>
                    <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px',
                      letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.82)',
                      textShadow: '0 1px 8px rgba(0,0,0,.4)' }}>{tr(c.cat, CAR_CAT_EN[c.cat])}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px',
                      marginTop: 4, textShadow: '0 2px 14px rgba(0,0,0,.5)' }}>{c.instr}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.82)',
                      marginTop: 6, textShadow: '0 1px 8px rgba(0,0,0,.45)' }}>{tr(c.title, CAR_TITLE_EN[c.title])} · {c.dur}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* dot pagination — gently elongates the active dot */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 7, marginTop: 14 }}>
        {data.map((c, k) => (
          <button key={c.title} onClick={() => jump(k)} aria-label={`${tr('gå til ', 'go to ')}${tr(c.title, CAR_TITLE_EN[c.title])}`} className="vibe-press"
            style={{ height: 6, width: k === i ? 20 : 6, borderRadius: 'var(--r-pill)', border: 'none', cursor: 'pointer',
              padding: 0, background: k === i ? 'var(--accent, var(--brand-violet))' : 'var(--hairline)',
              transition: reduce ? 'none' : 'width 700ms var(--ease-calm), background 700ms var(--ease-calm)' }} />
        ))}
      </div>
    </div>
  );
}
