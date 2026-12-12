/* VIBE Launch — behovsskjerm (fokus / ro / energi).
   Åpnes fra ringene på hjemskjermen. Tid + aktivitet filtrerer forslagene. */
const LN_NEEDS = {
  fokus: { c: '#4F6BD0', c2: '#9AA1DB', ic: 'target', t: ['Fokus', 'Focus'],
    acts: [['pust', 'wind', 'Pust', 'Breathing'], ['meditasjon', 'brain', 'Meditasjon', 'Meditation'], ['boks', 'square', 'Boksepust', 'Box breathing'], ['lyd', 'audio-lines', 'Lydfrekvenser', 'Sound frequencies'], ['skann', 'scan', 'Kroppsskanning', 'Body scan'], ['journal', 'pen-line', 'Journal', 'Journaling']],
    sug: [
      { t: ['Boksepust', 'Box breathing'], d: ['Fire like faser som samler tankene før du går i gang.', 'Four equal phases that gather the mind before you begin.'], min: 5, who: 'Malin', tags: ['pust', 'wind', 'boks'], dest: 'breathplay', id: 'box' },
      { t: ['Ett punkt', 'One point'], d: ['Enkel fokusmeditasjon med ett anker.', 'Simple focus meditation with a single anchor.'], min: 10, who: 'Ingrid', tags: ['meditasjon'], scene: 'forest' },
      { t: ['Klar start', 'Clear start'], d: ['Tre dype pust og en setning om det du skal gjøre.', 'Three deep breaths and one sentence about what you will do.'], min: 1, who: 'Malin', tags: ['pust', 'wind', 'journal'], dest: 'breathplay', id: 'koherent' },
      { t: ['Beta-frekvens', 'Beta frequency'], d: ['Toner for jevn konsentrasjon mens du arbeider.', 'Tones for steady concentration while you work.'], min: 20, who: 'Malin', tags: ['lyd'], dest: 'sound' },
      { t: ['Skann og land', 'Scan and land'], d: ['Kroppsskanning som henter oppmerksomheten hjem.', 'A body scan that brings attention back home.'], min: 10, who: 'Ingrid', tags: ['skann', 'scan', 'meditasjon'], scene: 'fjord' },
    ] },
  ro: { c: '#4FA3B5', c2: '#8FD3DC', ic: 'waves', t: ['Ro', 'Calm'],
    acts: [['pust', 'wind', 'Pust', 'Breathing'], ['meditasjon', 'brain', 'Meditasjon', 'Meditation'], ['yin', 'moon', 'Yin yoga', 'Yin yoga'], ['natur', 'trees', 'Naturlyd', 'Nature sound'], ['hypnose', 'eye', 'Hypnose', 'Hypnosis'], ['takk', 'heart', 'Takknemlighet', 'Gratitude']],
    sug: [
      { t: ['Forlenget utpust', 'Extended exhale'], d: ['Lengre utpust enn innpust roer nervesystemet.', 'A longer exhale than inhale settles the nervous system.'], min: 5, who: 'Malin', tags: ['pust'], dest: 'breathplay', id: 'utpust' },
      { t: ['Landing etter dagen', 'Landing after the day'], d: ['Guidet nedtrapping til kveldsro.', 'A guided wind-down into evening calm.'], min: 10, who: 'Ingrid', tags: ['meditasjon', 'brain', 'hypnose'], scene: 'aurora' },
      { t: ['Havbølger', 'Ocean waves'], d: ['Bølger i rolig rytme, uten ord.', 'Waves in a slow rhythm, without words.'], min: 20, who: 'Malin', tags: ['natur'], dest: 'sound' },
      { t: ['Kveldsyin', 'Evening yin'], d: ['Lange, stille stillinger nær gulvet.', 'Long, quiet poses close to the floor.'], min: 20, who: 'Malin', tags: ['yin'], scene: 'forest' },
      { t: ['Tre ting', 'Three things'], d: ['Ett minutt takknemlighet før du legger deg.', 'One minute of gratitude before bed.'], min: 1, who: 'Ingrid', tags: ['takk'], scene: 'fjord' },
    ] },
  energi: { c: '#E3A857', c2: '#F4D6A0', ic: 'sun', t: ['Energi', 'Energy'],
    acts: [['pust', 'wind', 'Pust', 'Breathing'], ['rolig', 'footprints', 'Rolig bevegelse', 'Low energy movement'], ['aktiv', 'zap', 'Aktiv bevegelse', 'High energy movement'], ['yoga', 'person-standing', 'Yoga', 'Yoga'], ['kjenne', 'hand', 'Kjenne', 'Feeling'], ['hopp', 'activity', 'Hopping', 'Bouncing'], ['rop', 'megaphone', 'Roping', 'Shouting'], ['kundalini', 'flame', 'Kundalini', 'Kundalini']],
    sug: [
      { t: ['Bøy og gøy', 'Bøy og gøy'], d: ['Rytmisk hopping, vridning og risting som får kroppen i gang.', 'Rhythmic bouncing, twisting and shaking to get the body moving.'], min: 5, who: 'Malin', tags: ['hopp', 'activity', 'aktiv'], scene: 'forest' },
      { t: ['Morgenbevegelse', 'Morning movement'], d: ['Myk mobilitet og helkroppsbevegelse som vekker kroppen.', 'Gentle mobility and whole-body movement to wake up the body.'], min: 5, who: 'Malin', tags: ['rolig', 'footprints', 'yoga'], scene: 'fjord' },
      { t: ['Energipust', 'Energy breath'], d: ['Korte, aktive pust som løfter deg på ett minutt.', 'Short, active breaths that lift you in a minute.'], min: 1, who: 'Malin', tags: ['pust'], dest: 'breathplay', id: 'energi' },
      { t: ['Solhilsen', 'Sun salutation'], d: ['Fem runder i jevnt tempo.', 'Five rounds at an even pace.'], min: 10, who: 'Ingrid', tags: ['yoga', 'person-standing', 'rolig'] , scene: 'forest' },
      { t: ['Kundalini-oppvåkning', 'Kundalini awakening'], d: ['Ildpust, armer og lyd som setter fart på systemet.', 'Breath of fire, arms and sound to charge the system.'], min: 20, who: 'Ingrid', tags: ['kundalini', 'flame', 'rop', 'kjenne'], scene: 'aurora' },
    ] },
};
(function () {
  if (typeof document === 'undefined' || document.getElementById('ln-kf')) return;
  const st = document.createElement('style'); st.id = 'ln-kf';
  st.textContent = '@keyframes lnCardIn{0%{opacity:0}100%{opacity:1}}@keyframes lnFade{from{opacity:0}to{opacity:1}}'
    + '@keyframes lnHalo{0%,100%{transform:scale(1);opacity:.55}45%{transform:scale(1.14);opacity:.95}}'
    + '@keyframes lnSheen{0%{transform:translateX(-120%) skewX(-16deg)}55%,100%{transform:translateX(320%) skewX(-16deg)}}'
    + '@keyframes lnSpark{0%{opacity:1;transform:translate(0,0) scale(.5)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1.1)}}'
    + '@keyframes lnRoll{0%{opacity:0;transform:translateY(7px)}100%{opacity:1;transform:none}}'
    + '@keyframes lnHint{0%,100%{transform:translateX(0);opacity:.55}50%{transform:translateX(7px);opacity:1}}'
    + '@keyframes lnRing{0%{transform:scale(.35);opacity:0}18%{opacity:.95}80%{opacity:.6}100%{transform:scale(1);opacity:0}}'
    + '@keyframes lnWaveDrift{0%{transform:translateX(-3px)}50%{transform:translateX(3px)}100%{transform:translateX(-3px)}}'
    + '@keyframes lnSunSpin{to{transform:rotate(360deg)}}'
    + '@keyframes lnSunCore{0%,100%{transform:scale(1);opacity:.9}45%{transform:scale(1.12);opacity:1}}'
    + '@media (prefers-reduced-motion: reduce){.ln-rm{animation:none !important}}';
  document.head.appendChild(st);
})();
const LN_TIMES = [[5, '1–5 min'], [10, '5–10 min'], [15, '10–15 min'], [99, '15+ min']];

/* levende behovsglyf: fokus = ringer som samler seg, ro = bølger som driver, energi = sol som gløder */
function LnGlyph({ need, c, size = 20 }) {
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const s = { stroke: c, strokeWidth: 1.8, fill: 'none', strokeLinecap: 'round' };
  const o = { transformOrigin: '12px 12px' };
  if (need === 'ro') return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      {[6.5, 12, 17.5].map((y, i) => <path key={y} d={`M2 ${y}c2-2.2 3.6-2.2 5.6 0s3.6 2.2 5.6 0 3.6-2.2 5.6 0`} {...s}
        style={{ animation: reduce ? 'none' : `lnWaveDrift ${7 + i * 1.4}s ease-in-out ${i * .5}s infinite` }} />)}
    </svg>);
  if (need === 'energi') return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <g style={{ ...o, animation: reduce ? 'none' : 'lnSunSpin 26s linear infinite' }}>
        {Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, r0 = 7.4, r1 = 10.6;
          return <line key={i} x1={12 + Math.cos(a) * r0} y1={12 + Math.sin(a) * r0} x2={12 + Math.cos(a) * r1} y2={12 + Math.sin(a) * r1} {...s} strokeWidth="1.6"
            style={{ opacity: .55 + (i % 2) * .4 }} />; })}
      </g>
      <circle cx="12" cy="12" r="4.6" {...s} style={{ ...o, animation: reduce ? 'none' : 'lnSunCore 6s ease-in-out infinite' }} />
    </svg>);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <circle cx="12" cy="12" r="2.6" fill={c} style={{ ...o, animation: reduce ? 'none' : 'lnSunCore 6s ease-in-out infinite' }} />
      {[9.5, 6].map((r, i) => <circle key={r} cx="12" cy="12" r={r} {...s} strokeWidth="1.8"
        style={{ ...o, willChange: 'transform, opacity', animation: reduce ? 'none' : `lnRing 6s cubic-bezier(.25,.6,.35,1) ${i * 3}s infinite` }} />)}
    </svg>);
}

function LnSparks({ k, c }) {
  const bits = React.useMemo(() => Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2 + (k % 3); return { dx: Math.cos(a) * 26 + 'px', dy: Math.sin(a) * 26 + 'px', d: i * .02 }; }), [k]);
  if (!k) return null;
  return <span key={k} aria-hidden style={{ position: 'absolute', left: '50%', top: '50%', pointerEvents: 'none' }}>
    {bits.map((b, i) => <span key={i} style={{ position: 'absolute', width: 4, height: 4, borderRadius: '50%', background: c, boxShadow: `0 0 8px ${c}`, '--dx': b.dx, '--dy': b.dy, animation: `lnSpark .7s cubic-bezier(.2,.7,.3,1) ${b.d}s both` }} />)}
  </span>;
}

function LnChip({ on, c, ic, small, onClick, children }) {
  const [burst, setBurst] = React.useState(0);
  const press = () => { setBurst(b => b + 1); try { navigator.vibrate && navigator.vibrate(6); } catch (e) {} onClick && onClick(); };
  return (
    <button onClick={press} className="vibe-press" style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', padding: ic ? (small ? '4px 12px 4px 5px' : '5px 15px 5px 6px') : (small ? '7px 10px' : '8px 15px'), borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: 8,
      background: on ? 'var(--grad-brand)' : 'var(--surface)', color: on ? 'var(--on-brand)' : 'var(--ink-2)',
      border: on ? '1px solid transparent' : '1px solid var(--hairline)',
      boxShadow: on ? `0 12px 24px -10px ${c}aa, 0 0 0 1px rgba(255,255,255,.35), inset 0 1px 0 rgba(255,255,255,.45)` : 'var(--sh-xs)',
      transform: on ? 'translateY(-1px)' : 'none',
      fontFamily: 'var(--font-ui)', fontSize: small ? 11.5 : 12.5, fontWeight: on ? 600 : 500, transition: 'background .35s, box-shadow .45s, color .35s, transform .45s cubic-bezier(.34,1.3,.5,1)' }}>
      {on && <span aria-hidden style={{ position: 'absolute', top: '-60%', bottom: '-60%', width: '40%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.55), transparent)', animation: 'lnSheen 4.5s ease-in-out infinite', pointerEvents: 'none' }} />}
      {ic && <span style={{ position: 'relative', width: small ? 24 : 26, height: small ? 24 : 26, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto',
        background: on ? 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)' : `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, ${c} 10%, #fff) 56%, color-mix(in srgb, ${c} 24%, #fff) 100%)`,
        boxShadow: on ? `0 5px 12px -3px rgba(43,42,106,.45), inset 0 1px 0 rgba(255,255,255,.95), inset 0 -2px 4px ${c}33` : `0 4px 10px -4px ${c}77, inset 0 1px 0 rgba(255,255,255,.95), inset 0 -2px 4px ${c}22`, transition: 'background .35s, box-shadow .35s' }}>
        <Icon name={ic} size={13} color={c} /></span>}
      <span style={{ position: 'relative' }}>{children}</span>
      <LnSparks k={on ? burst : 0} c={c} />
    </button>
  );
}

function LhNeedScreen({ need = 'energi', nav, onBack }) {
  const go = nav || (() => {});
  const N = LN_NEEDS[need] || LN_NEEDS.energi;
  const [tm, setTm] = React.useState(10);
  const [acts, setActs] = React.useState([]);
  const toggle = (k) => setActs(a => a.includes(k) ? a.filter(x => x !== k) : [...a, k]);
  const fits = (s) => (tm === 99 ? s.min >= 15 : s.min <= tm) && (!acts.length || s.tags.some(t => acts.includes(t)));
  let list = N.sug.filter(fits);
  if (!list.length) list = N.sug.filter(s => !acts.length || s.tags.some(t => acts.includes(t)));
  if (!list.length) list = N.sug;
  const sig = tm + ':' + acts.join(',');
  /* coverflow: kortet i midten står rett, nabokortene vender seg inn mot det */
  const GAP = 12;
  const deckRef = React.useRef(null);
  const [W, setW] = React.useState(390);
  const [sl, setSl] = React.useState(0);
  const [CH, setCH] = React.useState(400);
  const scrollRef = React.useRef(null);
  const fit = () => { const sc = scrollRef.current, el = deckRef.current; if (!sc || !el) return; setW(el.clientWidth);
    const top = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop; setCH(Math.max(300, sc.clientHeight - top - 46)); };
  React.useLayoutEffect(() => { fit(); const t = setTimeout(fit, 350); return () => clearTimeout(t); }, [need, tm, acts.length]);
  const CW = W - 44, STEP = CW + GAP;
  React.useEffect(() => { const el = deckRef.current; if (el) { el.scrollTo({ left: 0 }); setSl(0); } }, [sig]);
  const rafRef = React.useRef(null);
  const onScroll = () => { if (rafRef.current) return; rafRef.current = requestAnimationFrame(() => { rafRef.current = null; const el = deckRef.current; if (el) setSl(el.scrollLeft); }); };
  const padL = Math.max(22, (W - CW) / 2);
  const pos = (i) => (padL + i * STEP + CW / 2 - (sl + W / 2)) / STEP; // 0 = midt, ±1 = nabo
  const idx = Math.max(0, Math.min(list.length - 1, Math.round((sl + W / 2 - padL - CW / 2) / STEP)));
  const jump = (i) => { const el = deckRef.current; if (el) el.scrollTo({ left: i * STEP, behavior: 'smooth' }); };
  const actOf = (s) => N.acts.find(x => s.tags.includes(x[0]));
  const actIcon = (s) => { const a = actOf(s); return a ? a[1] : N.ic; };
  const actLabel = (s) => { const a = actOf(s); return a ? tr(a[2], a[3]) : tr(N.t[0], N.t[1]); };
  const start = (s) => s.dest ? go(s.dest, s.id ? { id: s.id, nhFilter: need } : { nhFilter: need })
    : go('video', { title: tr(s.t[0], s.t[1]), scene: s.scene || 'forest', cat: tr(N.t[0], N.t[1]), dur: s.min + ' min', instr: s.who });
  const H = ({ children }) => <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 16, color: 'var(--ink)', textAlign: 'center', margin: '14px 0 8px' }}>{children}</div>;
  const wrap = { display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' };
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: `radial-gradient(90% 40% at 50% -6%, ${N.c}33, transparent 70%), var(--cream)` }}>
      <div ref={scrollRef} className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 22px 12px' }}>
        <div className="lh-rise" style={{ position: 'relative', paddingTop: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          <div style={{ position: 'absolute', left: 0, top: 54 }}><BackBtn onClick={onBack} dark={false} /></div>
          <span style={{ position: 'relative', width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto',
            background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
            boxShadow: `0 12px 24px -8px ${N.c}99, 0 3px 7px rgba(43,42,106,.16), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -3px 6px ${N.c}22` }}>
            <span aria-hidden style={{ position: 'absolute', inset: -9, borderRadius: '50%', background: `radial-gradient(circle, ${N.c}44, transparent 70%)`, animation: 'lnHalo 8s ease-in-out infinite', pointerEvents: 'none' }} />
            <span style={{ position: 'relative', display: 'grid', placeItems: 'center' }}><LnGlyph need={need} c={N.c} size={21} /></span></span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: 'var(--ink)', lineHeight: 1 }}>{tr(N.t[0], N.t[1])}</div>
        </div>

        <div className="lh-rise" style={{ animationDelay: '.12s' }}>
          <H>{tr('Hvor mye tid har du?', 'How much time do you have?')}</H>
          <div style={wrap}>
            {LN_TIMES.map(([v, l, le]) => <LnChip key={v} on={tm === v} c={N.c} small onClick={() => setTm(v)}>{le ? tr(l, le) : l}</LnChip>)}
          </div>
        </div>

        <div className="lh-rise" style={{ animationDelay: '.2s' }}>
          <H>{tr('Hva har du lyst til å gjøre?', 'What do you feel like doing?')}</H>
          <div style={wrap}>
            {N.acts.map(([k, ic, l, le]) => <LnChip key={k} on={acts.includes(k)} c={N.c} ic={ic} small onClick={() => toggle(k)}>{tr(l, le)}</LnChip>)}
          </div>
        </div>

        <div className="lh-rise" style={{ animationDelay: '.3s', marginTop: 20 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, color: 'var(--ink)', lineHeight: 1.15 }}>{tr('Utvalg for deg', 'Picks for you')}</div>
            <span key={sig} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 10.5, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--ink-3)', animation: `lnRoll .6s var(--ease-calm) both` }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: N.c, boxShadow: `0 0 7px ${N.c}` }} />{list.length} {tr('økter', 'sessions')}</span>
          </div>
          {/* reels: ett stående kort av gangen, myk snap */}
          <div ref={deckRef} onScroll={onScroll} className="vibe-scroll" style={{ display: 'flex', gap: GAP, overflowX: 'auto', scrollSnapType: 'x mandatory', margin: '10px -22px 0',
            padding: `4px ${padL}px 8px`, scrollPaddingLeft: padL, scrollbarWidth: 'none' }}>
            {list.map((s, i) => {
              const ad = Math.min(1, Math.abs(pos(i)));
              const focused = ad < .5;
              const act = actOf(s);
              return (
              <div key={sig + s.t[0]} style={{ flex: '0 0 auto', width: CW, scrollSnapAlign: 'center', animation: `lnCardIn .8s var(--ease-calm) ${i * .07}s both` }}>
                {/* frosted glass-ramme — samme språk som Innblikk */}
                <div style={{ position: 'relative', borderRadius: 26, padding: 7,
                  background: 'color-mix(in srgb, var(--surface) 66%, transparent)',
                  backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
                  border: '1px solid var(--hairline)',
                  boxShadow: focused ? `0 30px 60px -34px ${N.c}55, 0 10px 30px -18px rgba(20,28,48,.16)` : '0 12px 28px -20px rgba(20,28,48,.2)',
                  transform: focused ? 'none' : 'scale(.95) translateY(5px)', opacity: focused ? 1 : .7,
                  willChange: 'transform, opacity', backfaceVisibility: 'hidden',
                  transition: 'transform .8s var(--ease-calm), opacity .8s var(--ease-calm), box-shadow 1s var(--ease-calm)' }}>
                  <div onClick={() => (focused ? start(s) : jump(i))} style={{ position: 'relative', height: CH - 14, borderRadius: 20, overflow: 'hidden', cursor: 'pointer' }}>
                    <Photo scene={s.scene || 'forest'} kenburns={focused} style={{ position: 'absolute', inset: 0 }} />
                    {focused && <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '36%',
                      background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.32), transparent)', pointerEvents: 'none' }} />}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.86) 4%, rgba(8,12,24,.3) 42%, rgba(8,12,24,.1) 66%, rgba(8,12,24,.24))' }} />
                    {focused && <span className="vibe-press" style={{ position: 'absolute', top: '42%', left: '50%', transform: 'translate(-50%,-50%)',
                      width: 58, height: 58, borderRadius: '50%', display: 'grid', placeItems: 'center', cursor: 'pointer',
                      background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255,255,255,.45)', boxShadow: '0 10px 30px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.4)' }}>
                      <span aria-hidden style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: '1px solid rgba(255,255,255,.5)', animation: 'lnHalo 5.5s ease-in-out infinite' }} />
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="#fff" style={{ marginLeft: 3, filter: 'drop-shadow(0 1px 6px rgba(0,0,0,.35))' }}><path d="M8 5v14l11-7z" /></svg></span>}
                    <div style={{ position: 'absolute', top: 13, left: 13, right: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '4px 12px 4px 4px', borderRadius: 'var(--r-pill)',
                        background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,.26)', fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, color: '#fff' }}>
                        <span style={{ width: 20, height: 20, borderRadius: '50%', display: 'grid', placeItems: 'center', background: N.c }}>
                          <Icon name={act ? act[1] : N.ic} size={11} color="#fff" /></span>
                        {act ? tr(act[2], act[3]).toLowerCase() : tr(N.t[0], N.t[1]).toLowerCase()}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 11px', borderRadius: 'var(--r-pill)',
                        background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,.26)', fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, color: '#fff' }}>
                        <Icon name="clock" size={11} color="rgba(255,255,255,.85)" />{s.min} min</span>
                    </div>
                    <div style={{ position: 'absolute', left: 16, right: 16, bottom: 14, color: '#fff' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, lineHeight: 1.12, letterSpacing: '-.01em', textShadow: '0 1px 12px rgba(0,0,0,.35)' }}>{tr(s.t[0], s.t[1])}</div>
                      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'rgba(255,255,255,.86)', marginTop: 5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{tr(s.d[0], s.d[1])}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 12 }}>
                        <span className="vibe-press" style={{ display: 'inline-flex', alignItems: 'center', gap: 7,
                          background: 'rgba(255,255,255,.92)', color: '#14233F', borderRadius: 'var(--r-pill)', padding: '9px 16px',
                          fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 12.5, boxShadow: '0 6px 18px rgba(0,0,0,.28)' }}>
                          {tr('Start', 'Start')} <Icon name="arrow-right" size={14} color="#14233F" /></span>
                        <span style={{ flex: 1 }} />
                        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'rgba(255,255,255,.72)' }}>{s.who}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>);
            })}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: 2, minHeight: 14 }}>
            {list.map((s, i) => <button key={s.t[0]} onClick={() => jump(i)} aria-label={tr(s.t[0], s.t[1])} style={{ height: 5, width: idx === i ? 18 : 5, padding: 0, border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)', background: idx === i ? N.c : 'color-mix(in srgb, var(--ink-3) 35%, transparent)', transition: 'width .5s var(--ease-calm), background .5s' }} />)}
            {list.length > 1 && sl < 8 && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginLeft: 6, fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--ink-3)', animation: 'lnHint 2.6s ease-in-out infinite' }}>
              {tr('dra', 'swipe')}<Icon name="arrow-right" size={11} color="var(--ink-3)" /></span>}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { LhNeedScreen, LN_NEEDS });
