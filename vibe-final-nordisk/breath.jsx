/* ============================================================
   VIBE — Breath (Pust) world  ·  breath.jsx
   Pressing "Pust" opens a hub of breathing techniques shown as
   image + monoline-icon cards (same vocabulary as the Lyd section),
   each opening a shared breathing session that reuses BreathOrb.
   Unique identifiers (BRTH_ / Breath*) to avoid Babel global collisions.
   Reuses window globals from shared.jsx + atmosphere.jsx.
   ============================================================ */

/* ---- state palette: tint + label per breathing intent ---- */
const BRTH_STATE = {
  fokus:  { label: 'fokus · nærvær',  accent: '#6F8FCF' },
  sovn:   { label: 'innsovning',      accent: '#6A5FB8' },
  ro:     { label: 'ro · balanse',    accent: '#7F93D6' },
  energi: { label: 'morgen · energi', accent: '#D9A05E' },
  stress: { label: 'ro ned · slipp',  accent: '#5FA0AE' },
};

/* ---- the breathing techniques (categories) ---- */
const BRTH_TECH = [
  { id: 'box',      name: 'Boks-pust',        name_en: 'Box breathing',     line: 'Fire like faser som roer nervesystemet', line_en: 'Four equal phases that calm the nervous system', state: 'fokus',  icon: 'square-dashed', scene: 'fjord',    pattern: '4 · 4 · 4 · 4', dur: '5 min',
    phases: [['pust inn', 4], ['hold', 4], ['pust ut', 4], ['hold', 4]] },
  { id: '478',      name: '4 · 7 · 8 pust',   name_en: '4 · 7 · 8 breath',   line: 'Lang utpust som leder deg mot søvn',      line_en: 'A long exhale that leads you toward sleep', state: 'sovn',   icon: 'moon',          scene: 'aurora',   pattern: '4 · 7 · 8',     dur: '6 min',
    phases: [['pust inn', 4], ['hold', 7], ['pust ut', 8]] },
  { id: 'koherent', name: 'Koherent pust',    name_en: 'Coherent breathing', line: 'Jevn rytme for hjertero og balanse',      line_en: 'Even rhythm for heart calm and balance', state: 'ro',     icon: 'heart',         scene: 'fjord',    pattern: '5 · 5',         dur: '6 min',
    phases: [['pust inn', 5], ['pust ut', 5]] },
  { id: 'energi',   name: 'Energipust',       name_en: 'Energy breath',     line: 'Vekker kroppen mykt til en ny dag',       line_en: 'Wakes the body softly to a new day', state: 'energi', icon: 'sunrise',       scene: 'mountain', pattern: '4 · 2',         dur: '4 min',
    phases: [['pust inn', 4], ['pust ut', 2]] },
  { id: 'utpust',   name: 'Forlenget utpust', name_en: 'Extended exhale',   line: 'Slipp spenning med lengre utpust',        line_en: 'Release tension with a longer exhale', state: 'stress', icon: 'wind',          scene: 'forest',   pattern: '4 · 6',         dur: '5 min',
    phases: [['pust inn', 4], ['pust ut', 6]] },
  { id: 'hav',      name: 'Havpust',          name_en: 'Ocean breath',      line: 'Følg bølgen — inn og ut med havet',       line_en: 'Follow the wave — in and out with the sea', state: 'ro',     icon: 'waves',         scene: 'fjord',    pattern: 'ujjayi',        dur: '7 min',
    phases: [['pust inn', 4], ['pust ut', 6]] },
];
const BRTH_FIND = (id) => BRTH_TECH.find(t => t.id === id) || BRTH_TECH[0];

/* ---- one technique card: nature photo + monoline icon + name + mood line + pattern ---- */
function BreathCard({ item, onClick }) {
  const st = BRTH_STATE[item.state];
  return <MediaCard visual={<Photo scene={item.scene} kenburns style={{ position: 'absolute', inset: 0 }} />} icon={item.icon} tag={item.pattern}
    title={tr(item.name, item.name_en)} line={<React.Fragment><FtMeta of={{ kind: 'breath' }} dur={item.dur} light style={{ marginRight: 5 }} />· {tr(item.line, item.line_en)}</React.Fragment>} accent={st.accent} onClick={onClick} label={'Pust-kort ' + item.name} />;
}

/* ===================== BREATH HUB (pusteteknikker) ===================== */
function BreathHub({ onBack, onOpen }) {
  const go = onOpen || (() => {});
  // "Pust sammen" is a mode you opt into here — never a popup elsewhere
  const [together, setTogether] = React.useState(false);
  return (
    <div data-screen-label="Pust – hub" style={{ position: 'absolute', inset: 0, background: 'var(--cream)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -120, left: -40, right: -40, height: 320, pointerEvents: 'none',
        background: 'radial-gradient(60% 70% at 30% 8%, rgba(154,161,219,.30), transparent 62%), radial-gradient(56% 64% at 88% 4%, rgba(120,200,210,.24), transparent 62%)' }} />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '54px 22px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <BackBtn onClick={onBack} />
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: 'var(--ink)' }}>{tr('Pust', 'Breath')}</div>
        </div>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', margin: '12px 0 18px', maxWidth: 300 }}>
          {tr('Velg en pusteteknikk og følg pusteboblens bevegelse. Den guider deg gjennom innpust og utpust.', 'Choose a breathing technique and follow the breath bubble. It guides you through each inhale and exhale.')}</p>

        <TogetherBanner onClick={() => setTogether(true)} />

        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', margin: '22px 2px 12px' }}>{tr('teknikker', 'techniques')}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {BRTH_TECH.map(item => <BreathCard key={item.id} item={item} onClick={() => go(item.id)} />)}
        </div>
      </div>
      {together && <TogetherInvite session={shareSession('breath', BRTH_FIND('koherent'))}
        onClose={() => setTogether(false)}
        onStart={(sess, partner) => { setTogether(false); go(sess.id, { together: partner }); }} />}
    </div>
  );
}

/* ---- the breathing orb: a glowing dot the user follows around a fixed guide track
   (circle, or square for boks-pust), with the VIBE mark + rings breathing continuously ---- */
function BrthOrb({ phases, accent, playing, square, onPhase }) {
  const size = 252;
  const RG = size * 0.46;                       // fixed guide-track radius / half-side
  const total = phases.reduce((a, p) => a + p[1], 0);
  // per-phase timing + scale endpoints (inhale grows .66→1, exhale shrinks 1→.66, hold holds)
  const segs = React.useMemo(() => {
    const out = []; let acc = 0, last = 0.66;
    phases.forEach(([label, sec]) => {
      let s1 = last;
      if (label.indexOf('inn') >= 0) s1 = 1;
      else if (label.indexOf('ut') >= 0) s1 = 0.66;
      out.push({ label, sec, start: acc, end: acc + sec, s0: last, s1 });
      acc += sec; last = s1;
    });
    return out;
  }, [phases]);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const wrapRef = React.useRef(null);
  const dotRef = React.useRef(null);
  const accRef = React.useRef(0);
  const lastK = React.useRef(-1);

  // position on the guide perimeter for progress p∈[0,1) — circle or square, starting top, clockwise
  function pos(p, r) {
    if (!square) { const a = (p % 1) * 6.283185 - 1.570796; return [Math.cos(a) * r, Math.sin(a) * r]; }
    const seg = (p % 1) * 4, s = ((Math.floor(seg) % 4) + 4) % 4, f = seg - Math.floor(seg), H = r;
    if (s === 0) return [-H + 2 * H * f, -H];   // top  L→R
    if (s === 1) return [H, -H + 2 * H * f];    // right T→B
    if (s === 2) return [H - 2 * H * f, H];     // bottom R→L
    return [-H, H - 2 * H * f];                 // left B→T
  }

  React.useEffect(() => {
    const apply = (e) => {
      let k = segs.findIndex(s => e < s.end); if (k < 0) k = segs.length - 1;
      const sg = segs[k], within = sg.sec ? (e - sg.start) / sg.sec : 0;
      const sc = sg.s0 + (sg.s1 - sg.s0) * within;
      if (wrapRef.current) wrapRef.current.style.setProperty('--bs', sc.toFixed(4));
      const xy = pos(e / total, RG);
      if (dotRef.current) dotRef.current.style.transform = `translate(${xy[0].toFixed(2)}px, ${xy[1].toFixed(2)}px)`;
      return k;
    };
    if (reduce) { apply(0); return; }
    let prev = performance.now(), raf = 0;
    const loop = (now) => {
      const dt = (now - prev) / 1000; prev = now;
      if (playing) accRef.current += dt;
      const e = accRef.current % total;
      const k = apply(e);
      if (k !== lastK.current) { lastK.current = k; if (onPhase) onPhase(k); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, reduce, segs, total, square, RG]);

  // a breathing layer scales via the live --bs CSS var (no transition — driven every frame)
  const lay = (d, extra) => Object.assign({ gridArea: '1 / 1', width: size * d, height: size * d,
    borderRadius: square ? '15%' : '50%', transform: 'scale(var(--bs, .66))' }, extra);

  // phase-boundary ticks on the fixed guide track
  const ticks = segs.map((s, k) => {
    const xy = pos(s.start / total, RG), rot = Math.atan2(xy[1], xy[0]) * 57.2958 + 90;
    return React.createElement('span', { key: k, style: { gridArea: '1 / 1', width: 2, height: 9, borderRadius: 1,
      background: 'rgba(255,255,255,.5)', transform: `translate(${xy[0].toFixed(2)}px, ${xy[1].toFixed(2)}px) rotate(${rot.toFixed(1)}deg)` } });
  });

  return (
    <div ref={wrapRef} style={{ position: 'relative', width: size, height: size, display: 'grid', placeItems: 'center' }}>
      {/* breathing accent halo */}
      <div style={lay(0.92, { borderRadius: '50%', background: `radial-gradient(circle, ${accent}5C, rgba(176,166,235,.14) 56%, transparent 72%)`, filter: 'blur(12px)' })} />
      {/* fixed guide track + boundary ticks */}
      <div style={{ gridArea: '1 / 1', width: RG * 2, height: RG * 2, borderRadius: square ? '15%' : '50%', border: '1.5px solid rgba(255,255,255,.18)' }} />
      {ticks}
      {/* breathing inner ring */}
      <div style={lay(0.72, { border: '1.5px solid rgba(255,255,255,.42)', boxShadow: `0 0 24px ${accent}33` })} />
      {/* frosted backing disc — subtle frost so the busy scene is calmed but the mark stays the hero */}
      <div style={{ gridArea: '1 / 1', width: size * 0.52, height: size * 0.52, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,.1) 0%, rgba(255,255,255,.05) 58%, transparent 80%)',
        backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)',
        border: '1px solid rgba(255,255,255,.3)',
        boxShadow: 'inset 0 1px 14px rgba(255,255,255,.28), 0 8px 24px rgba(8,12,24,.26)' }} />
      {/* VIBE mark — same standard as the onboarding breath: crisp + bright, no heavy shadowing */}
      <img src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="" style={{ gridArea: '1 / 1', width: size * 0.32, height: size * 0.32, objectFit: 'contain',
        opacity: 'calc(.82 + .14 * var(--bs, .66))', transform: 'scale(calc(.86 + .14 * var(--bs, .66)))',
        filter: 'brightness(1.1) saturate(1.06) drop-shadow(0 1px 4px rgba(8,12,24,.55)) drop-shadow(0 0 1.5px rgba(255,255,255,.5))' }} />
      {/* the dot the user follows around the track */}
      <div ref={dotRef} style={{ gridArea: '1 / 1', width: 18, height: 18, borderRadius: '50%', background: '#fff',
        boxShadow: `0 0 0 5px ${accent}3D, 0 0 18px 2px ${accent}, 0 2px 8px rgba(0,0,0,.45)`, willChange: 'transform' }} />
    </div>
  );
}

/* ===================== BREATH SESSION (brand orb, technique-synced) ===================== */
function BreathPlayer({ tech, onClose, onFinish, onPreviewGift }) {
  const t = (tech && tech.phases) ? tech : BRTH_FIND(tech && tech.id);
  const st = BRTH_STATE[t.state];
  const accent = st.accent;
  const together = tech && tech.together;
  const [playing, setPlaying] = React.useState(true);
  const [phase, setPhase] = React.useState(0);
  const [dur, setDur] = React.useState(t.dur);
  const [dl, setDl] = React.useState(false);
  const [sendOpen, setSendOpen] = React.useState(false);
  const mins = parseInt(dur, 10) || 5;
  // BrthOrb owns the continuous breath clock and reports each phase change here
  const handlePhase = React.useCallback((k) => {
    setPhase(k);
    if (typeof navigator !== 'undefined' && navigator.vibrate) { try { navigator.vibrate(10); } catch (e) {} }
  }, []);
  const phaseLabel = t.phases[phase % t.phases.length][0];
  const phaseLabelTx = tr(phaseLabel, { 'pust inn': 'breathe in', 'pust ut': 'breathe out', 'hold': 'hold' }[phaseLabel] || phaseLabel);

  return (
    <div data-screen-label="Pust – økt" style={{ position: 'absolute', inset: 0, background: '#090d20', color: '#fff', overflow: 'hidden' }}>
      {/* background visual */}
      <div className="vibe-kenburns" style={{ position: 'absolute', inset: '-6%',
        backgroundImage: `url("${photoURL(t.scene)}")`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div className="vibe-d1" style={{ position: 'absolute', width: '78%', height: '48%', top: '-8%', left: '-12%', borderRadius: '50%',
        background: `radial-gradient(circle, ${accent}4D, transparent 66%)`, filter: 'blur(26px)', pointerEvents: 'none' }} />
      {/* together: a second, interwoven aurora in a partner teal — two lights breathing as one */}
      {together && <div className="vibe-d2" style={{ position: 'absolute', width: '74%', height: '46%', top: '20%', right: '-14%', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(95,160,174,.42), transparent 66%)', filter: 'blur(28px)', pointerEvents: 'none' }} />}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'linear-gradient(180deg, rgba(8,12,24,.5), rgba(8,12,24,.18) 36%, rgba(8,12,24,.5) 64%, #090d20 96%)' }} />
      <Motes n={14} tone="rgba(214,234,246,.55)" />

      {/* top bar */}
      <div style={{ position: 'absolute', top: 54, left: 22, right: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
        <button onClick={onClose} className="vibe-press" style={{ width: 40, height: 40, borderRadius: '50%', cursor: 'pointer',
          background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.25)', display: 'grid', placeItems: 'center' }}>
          <Icon name="chevron-down" size={22} color="#fff" /></button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button onClick={() => setSendOpen(true)} className="vibe-press" aria-label={tr('Send en pust', 'Send a breath')} style={{ width: 40, height: 40, borderRadius: '50%', cursor: 'pointer',
            background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.25)', display: 'grid', placeItems: 'center' }}>
            <Icon name="gift" size={19} color="#fff" /></button>
          <FavHeart id={'breath-' + t.id} dark size={40} meta={{ title: t.name, scene: t.scene || 'fjord', dur: '', cat: 'Pust', instr: 'Pusteøvelse', role: '' }} />
          <button onClick={() => setDl(v => !v)} className="vibe-press" aria-label={dl ? tr('Lastet ned', 'Downloaded') : tr('Last ned', 'Download')} style={{ width: 40, height: 40, borderRadius: '50%', cursor: 'pointer',
            background: dl ? accent : 'rgba(255,255,255,.16)', border: '1px solid ' + (dl ? accent : 'rgba(255,255,255,.25)'), display: 'grid', placeItems: 'center' }}>
            <Icon name={dl ? 'check' : 'download'} size={20} color="#fff" /></button>
        </div>
      </div>

      {/* together: gentle presence marker — two of you, same rhythm */}
      {together && <div style={{ position: 'absolute', top: 104, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 10, pointerEvents: 'none' }}>
        <TogetherMarker partner={together} /></div>}

      {/* center: brand orb breathing in the technique's real rhythm */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', gap: 26, color: '#fff', pointerEvents: 'none', paddingBottom: 190 }}>
        <Eyb dark style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 16, lineHeight: '24px', letterSpacing: '.24em', color: 'rgba(255,255,255,.78)' }}>{tr(t.name, t.name_en)}</Eyb>
        <BrthOrb phases={t.phases} accent={accent} playing={playing} square={t.id === 'box'} onPhase={handlePhase} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'normal', fontSize: 30, lineHeight: '38px', color: '#fff', letterSpacing: '.01em', textShadow: '0 2px 16px rgba(0,0,0,.42)' }}>{phaseLabelTx}</div>
          <div style={{ display: 'flex', gap: 7 }}>
            {t.phases.map((p, k) => {
              const on = k === (phase % t.phases.length);
              return <span key={k} style={{ width: on ? 20 : 6, height: 6, borderRadius: 3, background: on ? accent : 'rgba(255,255,255,.28)', transition: 'width .4s var(--ease-calm), background .4s' }} />;
            })}
          </div>
        </div>
      </div>

      {/* bottom: one glass panel — duration · play · progress · finish */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '0 16px 22px', zIndex: 10 }}>
        <GlassPanel style={{ padding: '16px 16px 14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <GlossyPlayButton playing={playing} accent={accent} size={58} glyph={23} onClick={() => setPlaying(p => !p)} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'rgba(255,255,255,.75)', marginBottom: 2 }}>
                <span>02:10</span><span>{dur === 'uendelig' ? '∞' : dur}</span></div>
              <GlassSlider value={36} accent={accent} />
            </div>
          </div>
          <div style={{ height: 1, background: 'rgba(255,255,255,.12)', margin: '14px 0 12px' }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 7 }}>
            {['3 min', '5 min', '10 min', 'uendelig'].map(d => (
              <GlassChip key={d} on={dur === d} onClick={() => setDur(d)} style={{ padding: '9px 6px', fontSize: 13, lineHeight: '20px', justifyContent: 'center' }}>{d === 'uendelig' ? tr('uendelig', 'infinite') : d}</GlassChip>
            ))}
          </div>
          <GlassBtn full icon="check" onClick={() => onFinish && onFinish(shareSession('breath', t), mins, together)} style={{ marginTop: 10, padding: '12px 16px', fontSize: 13, lineHeight: '20px' }}>{tr('Fullf\u00f8r \u00f8kt', 'Finish session')}</GlassBtn>
        </GlassPanel>
      </div>
      {sendOpen && <SendBreathSheet session={shareSession('breath', t)} onClose={() => setSendOpen(false)}
        onPreview={(sess, greeting) => { setSendOpen(false); onPreviewGift && onPreviewGift(sess, greeting); }} />}
    </div>
  );
}

Object.assign(window, { BRTH_STATE, BRTH_TECH, BRTH_FIND, BreathCard, BreathHub, BrthOrb, BreathPlayer });
