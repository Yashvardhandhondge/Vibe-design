/* VIBE Final — hjemskjermen etter den nye strukturen:
   logo · dato · hilsen · «Hva trenger du nå?» (Fokus/Ro/Energi) · Grunnkurs 7 dager ·
   Anbefalt til deg · Dine siste økter · Neste live-økt.
   Alt design (himmel, glass, pucker, aurora) er hentet fra Launch. */
const FI_TABS = [
  { id: 'home', icon: 'house', label: ['Hjem', 'Home'] },
  { id: 'explore', icon: 'compass', label: ['Utforsk', 'Explore'] },
  { id: 'live', icon: 'radio', label: ['Live', 'Live'] },
  { id: 'profile', icon: 'user', label: ['Min profil', 'Profile'] },
];
/* fast lengde: aktiv plass har alltid samme bredde (ON), de andre OFF — linjen endrer aldri lengde.
   Én pebble glir mellom plassene (kun transform, fjærende ankomst); ikon og tekst toner inn/ut i plassen sin. */
const FI_TAB_ON = 122, FI_TAB_OFF = 50, FI_TAB_PAD = 8;
function FiTabBar({ active, onChange }) {
  const ease = 'cubic-bezier(.42,0,.18,1)', glide = 'cubic-bezier(.32,1.22,.42,1)';
  const idx = Math.max(0, FI_TABS.findIndex(t => t.id === active));
  const nightNow = typeof glNight === 'function' && glNight();
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'center', padding: '0 16px 26px', zIndex: 20, pointerEvents: 'none' }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', pointerEvents: 'auto', width: FI_TAB_ON + FI_TAB_OFF * (FI_TABS.length - 1) + FI_TAB_PAD * 2, padding: FI_TAB_PAD, boxSizing: 'border-box',
        background: 'var(--surface)', backdropFilter: 'blur(26px) saturate(1.5)', WebkitBackdropFilter: 'blur(26px) saturate(1.5)', borderRadius: 30,
        border: '1px solid var(--fi-tab-bd, var(--hairline))',
        boxShadow: 'var(--fi-tab-sh, 0 16px 38px rgba(20,28,48,.20), 0 3px 10px rgba(20,28,48,.10), inset 0 1px 0 rgba(255,255,255,.45), inset 0 -1px 0 rgba(20,28,48,.05))' }}>
        {/* pebblen — én flate som glir */}
        <span aria-hidden style={{ position: 'absolute', left: FI_TAB_PAD, top: FI_TAB_PAD, width: FI_TAB_ON, height: 48, borderRadius: 17, overflow: 'hidden', pointerEvents: 'none',
          transform: `translate3d(${idx * FI_TAB_OFF}px,-2px,0)`, transition: `transform .62s ${glide}`, willChange: 'transform',
          boxShadow: 'var(--fi-peb-sh, 0 10px 22px rgba(43,42,106,.38), 0 3px 7px rgba(43,42,106,.24))' }}>
          <span className="vibe-navspin" style={{ position: 'absolute', top: '50%', left: '50%', width: 220, height: 220, margin: '-110px 0 0 -110px',
            background: 'var(--fi-peb-ring, conic-gradient(from 0deg, #6FB6C0, #3E6EA0, #2B2A6A, #3E6EA0, #6FB6C0))' }} />
          <span style={{ position: 'absolute', inset: 2.5, borderRadius: 15,
            background: 'var(--fi-peb-in, linear-gradient(165deg, rgba(255,255,255,.98), rgba(241,246,252,.86)))',
            boxShadow: 'var(--fi-peb-inset, inset 0 1.5px 1.5px rgba(255,255,255,.95), inset 0 -2px 4px rgba(43,62,120,.14))' }} />
        </span>
        {FI_TABS.map((t, i) => {
          const on = i === idx;
          const lbl = tr(t.label[0], t.label[1]);
          const showDiv = i > 0 && i !== idx && i - 1 !== idx;
          return (
            <button key={t.id} onClick={() => onChange(t.id)} className="vibe-press" aria-label={lbl} title={lbl} aria-current={on ? 'page' : undefined}
              style={{ position: 'relative', zIndex: 1, flex: '0 0 auto', width: on ? FI_TAB_ON : FI_TAB_OFF, height: 48, padding: 0, border: 'none', background: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', transition: `width .62s ${glide}` }}>
              <span aria-hidden style={{ position: 'absolute', left: 0, top: 13, width: 1, height: 22, background: 'var(--hairline-2)', opacity: showDiv ? 1 : 0, transition: 'opacity .3s' }} />
              <span style={{ display: 'flex', alignItems: 'center', transform: on ? 'translateY(-2px)' : 'none', transition: `transform .5s ${glide}` }}>
                <span className="fi-tabic" style={{ position: 'relative', display: 'grid', placeItems: 'center', flex: '0 0 auto', width: 24, height: 24, transform: 'translateZ(0)' }}>
                  {t.id === 'home'
                    ? <img src={(on && nightNow && window.VIBE_MARK) || window.VIBE_MARK_LIGHT || window.VIBE_MARK || '../../assets/vibe-logo.png'} alt="" style={{ width: 24, height: 24, opacity: on ? 1 : .72, transition: 'opacity .3s' }} />
                    : <Icon name={t.icon} size={22} color={on ? 'var(--fi-peb-ink, var(--brand-violet))' : 'var(--fi-tab-ink, var(--ink-2))'} />}
                </span>
                <span style={{ overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: on ? 80 : 0, marginLeft: on ? 7 : 0, opacity: on ? 1 : 0,
                  fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 700, letterSpacing: '.01em', color: 'var(--fi-peb-ink, var(--brand-violet))',
                  transition: `max-width .62s ${glide}, margin-left .62s ${glide}, opacity .35s ${ease} ${on ? '.18s' : '0s'}` }}>{lbl}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* seksjonsoverskrift med «Se alle ›» */
function FiHead({ children, action, onAction, style }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, margin: '22px 0 10px', ...style }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, color: 'var(--ink)', lineHeight: 1.15, whiteSpace: 'nowrap' }}>{children}</div>
      {action && <button onClick={onAction} className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 2, whiteSpace: 'nowrap',
        fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, color: 'var(--ink-3)' }}>{action}<Icon name="chevron-right" size={13} color="var(--ink-3)" /></button>}
    </div>
  );
}
/* miniatyrbilde i glassramme */
function FiThumb({ scene, size = 56, radius = 14, children }) {
  return (
    <span style={{ position: 'relative', width: size, height: size, borderRadius: radius, overflow: 'hidden', flex: '0 0 auto', boxShadow: '0 8px 16px -8px rgba(8,14,30,.55)' }}>
      <Photo scene={scene} style={{ position: 'absolute', inset: 0 }} />
      <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: radius, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.16), transparent 45%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />{children}</span>
  );
}
/* liten glass-avspillingspuck */
function FiPlay({ size = 32, c = 'var(--brand-violet)', icon, it }) {
  /* innholdslås: med et låst innhold (it) står låsmerket der avspillingssymbolet ellers står */
  if (it && window.FacMark && window.facOn && facOn()) return <FacMark it={it} size={size} c={c}><FiPlay size={size} c={c} icon={icon} /></FacMark>;
  return (
    <span className="vibe-press" style={{ width: size, height: size, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', cursor: 'pointer',
      background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
      boxShadow: `0 8px 16px -6px color-mix(in srgb, ${c} 55%, transparent), inset 0 1px 0 rgba(255,255,255,.95), inset 0 -2px 4px color-mix(in srgb, ${c} 18%, transparent)` }}>
      {icon ? <Icon name={icon} size={size * .42} color={c} />
        : <svg viewBox="0 0 24 24" width={size * .42} height={size * .42} fill={c} style={{ marginLeft: 2 }}><path d="M8 5v14l11-7z" /></svg>}</span>
  );
}
/* liste-rad: bilde · tittel · under · meta · høyre */
function FiRow({ scene, title, sub, meta, right, onClick, thumb = 58, style }) {
  return (
    <div onClick={onClick} className="vibe-press" role="button" tabIndex={0} style={fiPop({ display: 'flex', alignItems: 'center', gap: 12, padding: 8, borderRadius: 22, cursor: 'pointer', ...glass('auto'),
      background: 'var(--surface)', boxShadow: '0 12px 28px -18px rgba(20,28,48,.28), inset 0 1px 0 rgba(255,255,255,.5)', ...style })}>
      <FiThumb scene={scene} size={thumb} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.25, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</div>
        {sub && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-2)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{sub}</div>}
        {meta && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)', marginTop: 2, whiteSpace: 'nowrap' }}>{meta}</div>}
      </div>
      {right}
    </div>
  );
}

/* de tre behovene — pucker med levende glyfer, valgt puck får merkegradient */
const FI_NEEDS = ['fokus', 'ro', 'energi'];
function FiNeedTiles({ m, onPick }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
      {FI_NEEDS.map(n => {
        const N = LN_NEEDS[n]; const on = m === n;
        return (
          <button key={n} onClick={() => onPick(n)} className="vibe-press" style={{ cursor: 'pointer', border: '1px solid var(--fi-rim)', borderRadius: 20, transform: 'translateY(-2px)', padding: '12px 8px 11px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, ...glass('auto'), border: '1px solid var(--fi-rim)',
            background: 'var(--surface)',
            boxShadow: `0 24px 38px -18px ${N.c}88, 0 10px 20px -12px rgba(16,28,60,.34), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)`, transition: 'box-shadow .5s, background .5s' }}>
            <span style={{ ...glDome(N.c, 44), border: 'none', boxShadow: glNight()
              ? `0 12px 26px -12px rgba(4,8,20,.8), 0 0 22px -10px ${N.c}, inset 0 0 0 1px rgba(255,255,255,.07), inset 0 2px 3px -1px rgba(255,255,255,.2), inset 0 -3px 8px rgba(0,0,0,.3)`
              : `0 10px 22px -10px ${N.c}99, 0 2px 6px rgba(43,42,106,.12), inset 0 0 0 1px rgba(255,255,255,.5), inset 0 2px 3px -1px #fff, inset 0 -3px 6px rgba(120,130,190,.16)` }}>
              <span aria-hidden style={{ position: 'absolute', inset: 4, borderRadius: '50%', background: `radial-gradient(circle at 50% 38%, ${N.c}30, ${N.c}0e 70%)` }} />
              <span style={{ position: 'relative', display: 'grid', placeItems: 'center' }}><LnGlyph need={n} c={N.c} size={20} /></span></span>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr(N.t[0], N.t[1])}</span>
          </button>
        );
      })}
    </div>
  );
}

/* anbefalt — ett stort kort av gangen, myk snap, prikker */
function fiStart(go, s, need) {
  const N = LN_NEEDS[need];
  return s.dest ? go(s.dest, s.id ? { id: s.id, nhFilter: need } : { nhFilter: need })
    : go('video', { title: tr(s.t[0], s.t[1]), scene: s.scene || 'forest', cat: tr(N.t[0], N.t[1]), dur: s.min + ' min', instr: s.who });
}
function FiRecommended({ m, go }) {
  const N = LN_NEEDS[m] || LN_NEEDS.ro;
  const c = N.c;
  const list = N.sug.slice(0, 4);
  const ref = React.useRef(null);
  const raf = React.useRef(null);
  const [idx, setIdx] = React.useState(0);
  const [sound, setSound] = React.useState(false);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STEP = () => { const el = ref.current; return el && el.firstElementChild ? el.firstElementChild.offsetWidth + 12 : 324; };
  const onScroll = () => { if (raf.current) return; raf.current = requestAnimationFrame(() => { raf.current = null; const el = ref.current; if (!el) return;
    const i = Math.max(0, Math.min(list.length - 1, Math.round(el.scrollLeft / STEP()))); setIdx(f => { if (f !== i) setSound(false); return i; }); }); };
  const jump = (i) => { const el = ref.current; if (el) el.scrollTo({ left: i * STEP(), behavior: reduce ? 'auto' : 'smooth' }); };
  /* trykk på kortet → reels i stående fullskjerm, bla vertikalt mellom anbefalingene */
  const openReels = (i) => { const clips = list.map((x, k) => ({ id: 'fi-' + m + k, t: x.t[0], te: x.t[1], dur: x.min + ':00', scene: x.scene || 'forest', m, k: m })); go('clip', { list: clips, index: i, clip: clips[i] }); };
  React.useEffect(() => { const el = ref.current; if (el) el.scrollTo({ left: 0 }); setIdx(0); setSound(false); }, [m]);
  /* innholdslås: for den som ikke er medlem åpner kortet økten (forhåndsvisning eller port) i stedet for reels */
  const lockOn = !!(window.facOn && facOn() && facUser() !== 'member');
  const pill = { display: 'inline-flex', alignItems: 'center', borderRadius: 'var(--r-pill)', background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.26)', fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap' };
  return (
    <div style={{ position: 'relative' }}>
      <div aria-hidden style={{ position: 'absolute', left: -4, right: -4, top: 18, bottom: 22, borderRadius: 40, background: c + '30', filter: 'blur(34px)', transition: 'background 1.2s var(--ease-calm)', pointerEvents: 'none' }} />
      <div key={m} style={{ position: 'relative', animation: reduce ? 'none' : 'nhFade .8s var(--ease-calm) both' }}>
      <div ref={ref} onScroll={onScroll} className="vibe-scroll" style={{ display: 'flex', gap: 12, overflowX: 'auto', scrollSnapType: 'x mandatory', margin: '-20px -22px -64px', padding: '28px 22px 70px', scrollPaddingLeft: 22 }}>
        {list.map((s, i) => {
          const focused = i === idx; const fa = lockOn ? facOf(s) : null;
          return (
          <div key={m + s.t[0]} style={{ flex: '0 0 100%', scrollSnapAlign: 'start' }}>
            <div style={{ position: 'relative', borderRadius: 24, padding: 6, background: 'color-mix(in srgb, var(--surface) 66%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--fi-rim)',
              boxShadow: focused ? `0 30px 48px -18px ${c}bb, 0 14px 26px -12px rgba(16,28,60,.4), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` : 'var(--sh-sm)',
              transform: focused ? 'translateY(-2px)' : 'scale(.95) translateY(5px)', opacity: focused ? 1 : .7, willChange: 'transform, opacity', backfaceVisibility: 'hidden',
              transition: 'transform .8s var(--ease-calm), opacity .8s var(--ease-calm), box-shadow 1s var(--ease-calm)' }}>
              <div onClick={() => !focused ? jump(i) : lockOn ? fiStart(go, s, m) : openReels(i)} style={{ position: 'relative', height: 172, borderRadius: 19, overflow: 'hidden', cursor: 'pointer', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>
                <Photo scene={s.scene || 'forest'} kenburns={focused} style={{ position: 'absolute', inset: 0 }} />
                <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 19, zIndex: 3, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.14), transparent 40%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.86) 4%, rgba(8,12,24,.3) 48%, rgba(8,12,24,.1) 70%, rgba(8,12,24,.24))' }} />
                {fa && <FacFree it={fa} light style={{ position: 'absolute', top: 10, right: 10, zIndex: 4 }} />}
                {focused && fa && facLocked(fa) ? <FacMark it={fa} tone="glass" size={44} style={{ position: 'absolute', top: '40%', left: '50%', margin: '-22px 0 0 -22px' }} /> : focused && <span className="vibe-press" style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%,-50%)', width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center',
                  background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,.45)', boxShadow: '0 10px 30px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.4)' }}>
                  {!reduce && <span aria-hidden style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: '1px solid rgba(255,255,255,.5)', animation: 'nhHalo 5.5s ease-in-out infinite' }} />}
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="#fff" style={{ marginLeft: 2, filter: 'drop-shadow(0 1px 6px rgba(0,0,0,.35))' }}><path d="M8 5v14l11-7z" /></svg></span>}
                <div style={{ position: 'absolute', left: 14, right: 12, bottom: 12, color: '#fff', display: 'flex', alignItems: 'flex-end', gap: 10,
                  transform: `translateX(${(i - idx) * 14}px)`, transition: reduce ? 'none' : 'transform 1s var(--ease-calm)' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, lineHeight: 1.15, letterSpacing: '-.005em', textShadow: '0 1px 12px rgba(0,0,0,.35)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(s.t[0], s.t[1])}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'rgba(255,255,255,.86)', marginTop: 4, whiteSpace: 'nowrap' }}><FtMeta of={s} dur={s.min + ' min'} tail={s.who} light /></div>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); focused && setSound(v => !v); }} aria-label={tr('lyd av/på', 'sound on/off')} className="vibe-press" style={{
                    width: 34, height: 34, borderRadius: '50%', border: '1px solid rgba(255,255,255,.3)', cursor: 'pointer', background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
                    <Icon name={sound && focused ? 'volume-2' : 'volume-x'} size={15} color="#fff" /></button>
                </div>
                {focused && <span key={'p' + m + idx} aria-hidden style={{ position: 'absolute', left: 0, bottom: 0, height: 2.5, width: 0, background: c, opacity: .6, animation: reduce ? 'none' : 'nhProg 46s linear both' }} />}
              </div>
            </div>
          </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: 10 }}>
        {list.map((s, k) => (
          <button key={s.t[0]} onClick={() => jump(k)} aria-label={tr('gå til kort ' + (k + 1), 'go to card ' + (k + 1))} className="vibe-press"
            style={{ height: 6, width: k === idx ? 18 : 6, borderRadius: 'var(--r-pill)', border: 'none', cursor: 'pointer', padding: 0, background: k === idx ? c : 'var(--hairline)', transition: 'width .7s var(--ease-calm), background .7s var(--ease-calm)' }} />
        ))}
      </div>
      </div>
    </div>
  );
}

/* dine siste økter — tre små kort */
const FI_RECENT = [
  { t: 'Forlenget utpust', te: 'Extended exhale', who: 'Malin', min: 5, scene: 'fjord', ic: 'video', dest: 'breathplay', id: 'utpust' },
  { t: 'Stille nærvær', te: 'Quiet presence', who: 'Marit', min: 12, scene: 'forest', ic: 'headphones' },
  { t: 'Skann og land', te: 'Scan and land', who: 'Ingrid', min: 10, scene: 'aurora', ic: 'video' },
];
const FI_RECENT_TINT = { fjord: 'rgba(70,100,170,.62)', forest: 'rgba(70,120,60,.58)', aurora: 'rgba(40,150,130,.6)' };
function FiRecent({ go }) {
  /* sveipbar rad: myk snap, kortene løfter seg når de kommer inn i midten */
  const ref = React.useRef(null); const raf = React.useRef(0);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const paint = () => { raf.current = 0; const el = ref.current; if (!el || reduce) return; const W = el.clientWidth, mid = el.scrollLeft + W / 2;
    [...el.children].forEach(c => { const cm = c.offsetLeft + c.offsetWidth / 2; const d = Math.min(1, Math.abs(cm - mid) / (W * .75));
      const inner = c.firstElementChild; if (inner) { inner.style.transform = `translateY(${(d * 6).toFixed(1)}px) scale(${(1 - d * .06).toFixed(3)})`; inner.style.opacity = (1 - d * .28).toFixed(3); } }); };
  const onScroll = () => { if (!raf.current) raf.current = requestAnimationFrame(paint); };
  React.useEffect(() => { paint(); return () => cancelAnimationFrame(raf.current); }, []);
  return (
    <div ref={ref} onScroll={onScroll} className="vibe-scroll" style={{ display: 'flex', gap: 12, overflowX: 'auto', scrollSnapType: 'x mandatory', scrollBehavior: 'smooth', margin: '-12px -22px -30px', padding: '12px 22px 34px', scrollPaddingLeft: 22 }}>
      {FI_RECENT.map(r => (
        <div key={r.t} style={{ flex: '0 0 44%', scrollSnapAlign: 'start' }}><div style={{ transition: 'transform .5s cubic-bezier(.22,1,.36,1), opacity .5s', willChange: 'transform' }}><div key={r.t} onClick={() => r.dest ? go(r.dest, { id: r.id }) : go('video', { title: tr(r.t, r.te), scene: r.scene, dur: r.min + ' min', instr: r.who })} className="vibe-press" style={{ cursor: 'pointer', ...FFRAME, borderRadius: 20, padding: 5, transform: 'translateY(-2px)', border: '1px solid var(--fi-rim)',
          boxShadow: `0 24px 38px -18px ${FI_RECENT_TINT[r.scene] || 'rgba(70,100,170,.6)'}, 0 10px 20px -12px rgba(16,28,60,.36), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` }}>
          <div style={{ position: 'relative', height: 66, borderRadius: 15, overflow: 'hidden', boxShadow: '0 8px 14px -8px rgba(8,14,30,.55)' }}>
            <Photo scene={r.scene} style={{ position: 'absolute', inset: 0 }} />
            <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 15, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.18), transparent 46%), linear-gradient(to top, rgba(8,12,24,.28), transparent 55%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
            <span style={{ position: 'absolute', top: 6, right: 6, width: 24, height: 24, borderRadius: '50%', display: 'grid', placeItems: 'center',
              background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', boxShadow: `0 5px 10px -3px ${FI_RECENT_TINT[r.scene] || 'rgba(70,100,170,.6)'}, inset 0 1px 0 #fff, inset 0 -2px 4px rgba(120,100,180,.18)` }}>
              {window.FacMark && window.facOn && facOn() ? <FacMark it={facOf(r)} tone="bare" size={12} quiet><Icon name={r.ic} size={12} color="var(--brand-violet)" /></FacMark> : <Icon name={r.ic} size={12} color="var(--brand-violet)" />}</span>
          </div>
          <div style={{ padding: '7px 4px 3px' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(r.t, r.te)}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--ink-3)', marginTop: 2, whiteSpace: 'nowrap' }}><FtMeta of={{ title: r.t, dest: r.dest }} dur={r.min + ' min'} tail={r.who} compact size={10} color="var(--ink-3)" /></div>
          </div>
        </div></div></div>
      ))}
    </div>
  );
}

/* neste live-økt */
function FiNextLive({ go }) {
  /* samme kilde som Live-fanen (FI_LIVE_UP) — uten kommende økt står det én rolig linje */
  const up = typeof FI_LIVE_UP === 'function' ? FI_LIVE_UP() : FU_LIVE.filter(x => x.status !== 'recorded');
  const l = up.find(x => x.status === 'upcoming') || up[0];
  if (!l) return <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', padding: '6px 2px' }}>{tr('Ingen kommende økter', 'No upcoming sessions')}</div>;
  const i = FU_INSTR(l.instr);
  return (
    <div onClick={() => go('livecourse', { id: l.id })} className="vibe-press" style={{ cursor: 'pointer', ...FFRAME, borderRadius: 24, padding: 6, transform: 'translateY(-2px)', border: '1px solid var(--fi-rim)', boxShadow: '0 28px 44px -18px rgba(70,100,170,.62), 0 12px 22px -12px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' }}>
      <div style={{ position: 'relative', height: 86, borderRadius: 18, overflow: 'hidden', display: 'flex', alignItems: 'center', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>
        <Photo scene={l.scene} style={{ position: 'absolute', inset: 0 }} />
        <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 18, zIndex: 3, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.14), transparent 40%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(8,12,24,.86) 0%, rgba(8,12,24,.62) 55%, rgba(8,12,24,.1) 100%)' }} />
        <div style={{ position: 'relative', padding: '0 14px', color: '#fff', flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'rgba(255,255,255,.8)', whiteSpace: 'nowrap' }}>{fuLiveDate(l)} · {l.time}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, lineHeight: 1.1, marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{fuLiveTitle(l)}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'rgba(255,255,255,.82)', marginTop: 3, whiteSpace: 'nowrap' }}>{tr('Med', 'With')} {i.name.split(' ')[0]}</div>
        </div>
        <span style={{ position: 'relative', marginRight: 12, padding: '5px 11px', borderRadius: 'var(--r-pill)', background: 'rgba(255,255,255,.92)', color: '#14233F', fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, whiteSpace: 'nowrap', boxShadow: '0 6px 18px rgba(0,0,0,.28)' }}>{l.dur}</span>
      </div>
    </div>
  );
}

if (typeof document !== 'undefined' && !document.getElementById('fi-orb-kf')) { const st = document.createElement('style'); st.id = 'fi-orb-kf'; st.textContent = '@keyframes lnFlip{0%{transform:scale(.6) rotate(-40deg);opacity:0}100%{transform:none;opacity:1}}'; document.head.appendChild(st); }
/* glass-orben over VIBE-merket: trykk bytter behov (Fokus → Ro → Energi), hold inne åpner Veiviseren */
function FiGlassOrb({ m, onCycle, onHold, flash, open, hint, calm }) {
  const N = LN_NEEDS[m] || LN_NEEDS.ro; const c = N.c;
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hold = React.useRef(null); const held = React.useRef(false);
  const [lbl, setLbl] = React.useState(false);
  React.useEffect(() => { if (!flash) return; setLbl(true); const t = setTimeout(() => setLbl(false), 1700); return () => clearTimeout(t); }, [flash]);
  const down = () => { held.current = false; if (onHold) hold.current = setTimeout(() => { held.current = true; onHold(); }, 600); };
  const up = () => { clearTimeout(hold.current); };
  /* alle løkker (glorie, pust, ringer, merket) låses til dokumentets klokke — to orber (splash og hjem) står da i nøyaktig samme fase */
  const orbRef = React.useRef(null);
  React.useEffect(() => { const el = orbRef.current; if (!el || !el.getAnimations) return;
    const sync = () => el.getAnimations({ subtree: true }).forEach(a => { try { const t = a.effect && a.effect.getTiming(); if (t && t.iterations === Infinity && a.startTime !== 0) a.startTime = 0; } catch (e) {} });
    const r = requestAnimationFrame(sync), t = setTimeout(sync, 1700); return () => { cancelAnimationFrame(r); clearTimeout(t); }; }, []);
  return (
    <div ref={orbRef} style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
      <span aria-hidden style={{ position: 'absolute', width: 96, height: 96, borderRadius: '50%', background: `radial-gradient(circle, ${c}66, transparent 68%)`, transition: 'background 1.2s var(--ease-calm)', animation: reduce ? 'none' : 'lnHalo 8s ease-in-out infinite', pointerEvents: 'none' }} />
      {hint && !open && <span aria-hidden style={{ position: 'absolute', left: '50%', top: 'calc(100% + 34px)', transform: 'translateX(-50%)', whiteSpace: 'nowrap', pointerEvents: 'none', zIndex: 3, animation: 'nhBubble 5s var(--ease-calm) both' }}>
        <span style={{ position: 'absolute', left: '50%', top: -4, marginLeft: -5, width: 10, height: 10, transform: 'rotate(45deg)', borderRadius: 2, background: 'rgba(255,255,255,.94)', borderTop: `1px solid ${c}55`, borderLeft: `1px solid ${c}55` }} />
        <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 11px 6px 13px', borderRadius: 999, background: 'rgba(255,255,255,.94)', border: `1px solid ${c}55`,
          backdropFilter: 'blur(14px) saturate(1.3)', WebkitBackdropFilter: 'blur(14px) saturate(1.3)', boxShadow: `0 8px 18px -10px ${c}, 0 2px 6px rgba(20,60,120,.16)`,
          fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, color: 'var(--on-light)' }}>
          {tr('Trykk for kategorier', 'Tap for categories')}<Icon name="chevron-down" size={11} color={c} /></span>
      </span>}
      <span aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: calm ? .38 : 1, transform: calm ? 'scale(.7)' : 'none', transition: 'opacity 1.2s var(--ease-calm), transform 1.2s var(--ease-calm)' }}>
      {!open && <span aria-hidden className="lh-ripple" style={{ position: 'absolute', width: 66, height: 66, left: '50%', top: '50%', marginLeft: -33, marginTop: -33, borderRadius: '50%', border: '1.5px solid ' + c, pointerEvents: 'none' }} />}
      {!open && <span aria-hidden className="nh-halo" style={{ position: 'absolute', width: 76, height: 76, left: '50%', top: '50%', marginLeft: -38, marginTop: -38, borderRadius: '50%', border: '1.5px solid ' + c, opacity: 0, pointerEvents: 'none' }} />}
      </span>
      <button onClick={() => { if (!held.current) onCycle(); }} onPointerDown={down} onPointerUp={up} onPointerLeave={up}
        aria-pressed={!!open} aria-label={tr('vis kategorier', 'show categories')} className="vibe-press nh-orbbreathe"
        style={{ position: 'relative', width: 60, height: 60, borderRadius: '50%', border: 'none', padding: 0, cursor: 'pointer', display: 'grid', placeItems: 'center', overflow: 'hidden',
          background: `radial-gradient(120% 120% at 30% 22%, rgba(255,255,255,.75) 0%, rgba(255,255,255,.18) 42%, transparent 62%), radial-gradient(90% 90% at 70% 85%, ${c}88, transparent 70%), rgba(255,255,255,.16)`,
          backdropFilter: 'blur(14px) saturate(1.5)', WebkitBackdropFilter: 'blur(14px) saturate(1.5)',
          boxShadow: `0 16px 30px -12px ${c}cc, 0 4px 10px rgba(16,44,88,.18), inset 0 1.5px 0 rgba(255,255,255,.85), inset 0 -6px 12px ${c}55, inset 0 0 0 1px rgba(255,255,255,.4)`,
          transition: 'background 1.2s var(--ease-calm), box-shadow 1.2s var(--ease-calm)' }}>
        <span aria-hidden style={{ position: 'absolute', left: 12, top: 7, width: 24, height: 11, borderRadius: '50%', background: 'rgba(255,255,255,.7)', filter: 'blur(3px)', transform: 'rotate(-18deg)' }} />
        <span key={m} style={{ position: 'relative', display: 'grid', placeItems: 'center', animation: flash && !reduce ? 'lnFlip .7s cubic-bezier(.34,1.4,.5,1) both' : 'none' }}>
          <span style={{ display: 'block', transform: open ? 'rotate(45deg) scale(.9)' : 'none', transition: 'transform .7s cubic-bezier(.34,1.35,.4,1)' }}><NhOrbMark size={32} hint={hint && !open} open={open} idle /></span></span>
        <Icon name="x" size={14} color="var(--ink-2)" style={{ position: 'absolute', left: '50%', top: '50%', marginLeft: -7, marginTop: -7, pointerEvents: 'none', opacity: open ? 1 : 0, transform: open ? 'none' : 'scale(.3) rotate(-90deg)',
          transition: open ? 'opacity .35s var(--ease-calm) .28s, transform .5s var(--ease-calm) .28s' : 'opacity .2s ease, transform .3s ease' }} />
      </button>
      <span style={{ position: 'absolute', left: '100%', marginLeft: 8, top: '50%', display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 11px 5px 5px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', pointerEvents: 'none',
        background: 'rgba(255,255,255,.55)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', boxShadow: '0 10px 22px -12px rgba(16,44,88,.5), inset 0 1px 0 rgba(255,255,255,.9)',
        fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 700, color: 'var(--ink)',
        opacity: lbl ? 1 : 0, transform: `translate(${lbl ? 0 : -6}px, -50%)`, transition: 'opacity .5s var(--ease-calm), transform .6s var(--ease-calm)' }}>
        <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'radial-gradient(120% 120% at 32% 24%, #fff, #F3F0F9 52%, #E2DCF0)', boxShadow: `0 3px 8px -2px ${c}`, display: 'grid', placeItems: 'center' }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: c }} /></span>
        {tr(N.t[0], N.t[1])}</span>
    </div>
  );
}

/* Grunnkurs 7 dager — kompakt seriekort som åpner serien direkte. Lyset går rolig gjennom sju prikker (én per dag), glorien puster 3 s inn / 4 s ut. */
const FI_BAS_DOTS = ['#96E8D2', '#A6DEE3', '#B6D4F4', '#C0B0F5', '#D3B4EA', '#E6B7E0', '#F6B17A'];
const fiBasicsCourse = () => ({ title: 'Grunnkurs 7 dager', instr: 'Malin R. Olsen', role: 'mindfulness-veileder', scene: 'forest', n: 7, cat: 'Meditasjon', level: ['Nybegynner', 'Beginner'],
  eps: [[['Introduksjon til tilstedeværelse', 'Introduction to presence'], '5 min'], [['Finn en grunnstilling', 'Find a base position'], '5 min'], [['Tilstede i kroppen', 'Present in the body'], '7 min'],
    [['Ankeret ditt-Pusten', 'Your anchor – the breath'], '10 min'], [['Sanse meditasjon', 'Sense meditation'], '13 min'], [['Verdier', 'Values'], '10 min'], [['Ny episode', 'New episode'], '9 min']],
  bio: tr('Malin har over 20 års erfaring med undervisning i ulike former for bevegelse for både barn og voksne, og har en lang bakgrunn som profesjonell danser og akrobat. Hun er videreutdannet innen yoga, pust og NLP-coaching.', 'Malin has over 20 years of experience teaching various forms of movement to children and adults, and a long background as a professional dancer and acrobat. She has further training in yoga, breath and NLP coaching.') });
if (typeof document !== 'undefined' && !document.getElementById('fi-bas-kf')) { const st = document.createElement('style'); st.id = 'fi-bas-kf'; st.textContent =
  '@keyframes fiBasDot{0%,34%,100%{opacity:.45;transform:scale(1)}17%{opacity:1;transform:scale(1.45)}}' +
  '@keyframes fiBasHalo{0%,100%{transform:scale(.94);opacity:.35}43%{transform:scale(1.14);opacity:.85}}' +
  '@keyframes fiBasSweep{0%{transform:translateX(-160%) skewX(-16deg);opacity:0}8%{opacity:.55}40%,100%{transform:translateX(420%) skewX(-16deg);opacity:0}}' +
  '.fi-bas-sweep{opacity:0}' +
  '@media (prefers-reduced-motion: no-preference){.fi-bas-dot{animation:fiBasDot 7s cubic-bezier(.42,0,.18,1) infinite}.fi-bas-halo{animation:fiBasHalo 7s cubic-bezier(.42,0,.18,1) infinite}.fi-bas-sweep{animation:fiBasSweep 9s cubic-bezier(.42,0,.18,1) 1.2s infinite}}';
  document.head.appendChild(st); }
function FiBasicsCard({ go, style }) {
  return (
    <button onClick={() => go('course', fiBasicsCourse())} className="vibe-press lh-rise" style={{ animationDelay: '.22s', marginTop: 10, width: '100%', cursor: 'pointer', padding: '7px 8px 7px 7px', borderRadius: 30, display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', position: 'relative', ...glass('auto'),
      background: 'var(--surface)', border: '1px solid var(--fi-rim)', boxShadow: '0 22px 36px -20px rgba(110,100,190,.6), 0 10px 20px -12px rgba(16,28,60,.3), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)', ...style }}>
      <span style={{ position: 'relative', width: 46, height: 46, flex: '0 0 auto' }}>
        <span aria-hidden className="fi-bas-halo" style={{ position: 'absolute', inset: -4, borderRadius: '50%', background: 'conic-gradient(from 200deg, #96E8D2, #B6D4F4, #C0B0F5, #E6B7E0, #F6B17A, #96E8D2)', filter: 'blur(6px)', opacity: .55 }} />
        <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden', boxShadow: '0 6px 14px -6px rgba(8,14,30,.55), inset 0 0 0 1.5px rgba(255,255,255,.7)' }}>
          <Photo scene="forest" style={{ position: 'absolute', inset: 0 }} />
          <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', background: 'rgba(8,14,30,.16)' }}>
            <svg viewBox="0 0 24 24" width={15} height={15} fill="#fff" aria-hidden style={{ marginLeft: 2, filter: 'drop-shadow(0 1px 3px rgba(0,0,0,.4))' }}><path d="M8 5v14l11-7z" /></svg></span>
        </span>
      </span>
      <span style={{ position: 'relative', flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, lineHeight: 1.2, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr('Grunnkurs 7 dager', 'Basics in 7 days')}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, whiteSpace: 'nowrap' }}>
          <FacF it={facIt(fiBasicsCourse())} style={{ height: 18, fontSize: 9.5, padding: '0 7px' }} />
          <span aria-hidden style={{ display: window.facFreeLabel && facIt(fiBasicsCourse()) && facFreeLabel(facIt(fiBasicsCourse())) ? 'none' : 'flex', gap: 4 }}>{FI_BAS_DOTS.map((c, k) => <span key={k} className="fi-bas-dot" style={{ width: 5, height: 5, borderRadius: '50%', opacity: .7, background: `color-mix(in srgb, ${c} 78%, #6B4FC0)`, boxShadow: '0 0 6px ' + c, animationDelay: k * .4 + 's' }} />)}</span>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)' }}>{tr('7 episoder · 59 min', '7 episodes · 59 min')}</span>
        </span>
      </span>
      <span style={{ position: 'relative', width: 32, height: 32, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
        boxShadow: '0 8px 14px -8px rgba(110,90,200,.7), 0 2px 4px rgba(16,28,60,.12), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(142,111,208,.18)' }}><Icon name="arrow-right" size={14} color="#5B42B0" /></span>
    </button>
  );
}

/* tidsstyrt hilsen: God morgen 05–10 · God dag 10–17 · God kveld 17–22 · Hei 22–05. Tidsrom-tweaken overstyrer klokka, så alle fire kan vises.
   Bare hilsenteksten styres her — modus, stemning og nattdemping følger tidsrommet (nhSlot) som før. */
const FI_GREETS = [['God morgen', 'Good morning'], ['God dag', 'Good day'], ['God kveld', 'Good evening'], ['Hei', 'Hi']];
const FI_GREET_BY_SLOT = { tidligmorgen: 0, formiddag: 0, middag: 1, ettermiddag: 1, tidligkveld: 2, kveld: 2, natt: 3 };
function fiGreeting(timeSlot) {
  const forced = typeof NH_SLOT_LABEL !== 'undefined' && NH_SLOT_LABEL[timeSlot];
  if (forced) return FI_GREETS[FI_GREET_BY_SLOT[forced]];
  const h = new Date().getHours();
  return FI_GREETS[h >= 5 && h < 10 ? 0 : h >= 10 && h < 17 ? 1 : h >= 17 && h < 22 ? 2 : 3];
}

/* ---------- HJEMSKJERMEN ---------- */
function FiHomeScreen({ nav, mode = 'day', onSetMode, timeSlot = 'Auto', weekday = 'Auto', vv, weather = 'Klar', onGuide, fy }) {
  const go = nav || (() => {});
  const V = vv || {};
  const slot = nhSlot(timeSlot, weekday);
  const [m, setM] = React.useState(() => NH_SESSION.mode || (FI_NEEDS.includes(slot.mode) ? slot.mode : 'ro'));
  React.useEffect(() => { if (!NH_SESSION.mode) setM(FI_NEEDS.includes(slot.mode) ? slot.mode : 'ro'); }, [slot.id + slot.mode]);
  const pick = (n) => { NH_SESSION.mode = n; setM(n); go('need', { need: n }); };
  const [flash, setFlash] = React.useState(0);
  const cycle = () => { const n = FI_NEEDS[(FI_NEEDS.indexOf(m) + 1) % FI_NEEDS.length]; NH_SESSION.mode = n; setM(n); setFlash(Date.now()); };
  const mc = LN_NEEDS[m].c;
  const HDR = 300;
  /* «Din tid med VIBE»: pillen kommer mykt til syne under bryterne når brukeren har gjort noe i dag. Uten minutter finnes den ikke, og toppen står som før */
  if (typeof useFtm === 'function') useFtm();
  const ftmN = typeof ftmToday === 'function' && typeof ftmData === 'function' && !ftmData().fresh ? ftmToday() : 0;
  const [ftmIn, setFtmIn] = React.useState(() => ftmN > 0 && !!(window.FTM && window.FTM.pillSeen));
  React.useEffect(() => { if (ftmN <= 0) { if (window.FTM) window.FTM.pillSeen = false; setFtmIn(false); return; } if (ftmIn) return;
    const t = setTimeout(() => { window.FTM.pillSeen = true; setFtmIn(true); }, 1500); return () => clearTimeout(t); }, [ftmN > 0]);
  const ftmS = 0; const ftmTr = 'cubic-bezier(.42,0,.18,1)';
  /* gaveperioden: pillen «Gave fra …» tar plassen under ordmerket */
  if (typeof useFgi === 'function') useFgi();
  const fgiOn = typeof FgiHomePill !== 'undefined' && typeof fgiTw === 'function' && fgiTw().period === 'aktiv';
  const reduceM = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rootRef = React.useRef(null);
  const [orbHint, setOrbHint] = React.useState(() => !NH_SESSION.fiOrbHint);
  React.useEffect(() => { if (!orbHint) return; NH_SESSION.fiOrbHint = true; const id = setTimeout(() => setOrbHint(false), 5000); return () => clearTimeout(id); }, []);
  const [cats, setCats] = React.useState(false);
  const [catsClosing, setCatsClosing] = React.useState(false);
  const [catOffs, setCatOffs] = React.useState(null);
  const closeTimer = React.useRef(null);
  React.useEffect(() => () => clearTimeout(closeTimer.current), []);
  const toggleCats = () => {
    try { navigator.vibrate && navigator.vibrate(6); } catch (e) {}
    setOrbHint(false);
    if (!cats) {
      clearTimeout(closeTimer.current); setCatsClosing(false);
      const W = rootRef.current ? rootRef.current.clientWidth : 390;
      setCatOffs(NH_PETALS.map((p, i) => ({ fx: W / 2 - (22 + (W - 44) * ((i + .5) / 4)), fy: 104 - (HDR - 55) })));
      setCats(true);
    } else if (!catsClosing) {
      setCatsClosing(true);
      closeTimer.current = setTimeout(() => { setCats(false); setCatsClosing(false); }, reduceM ? 80 : 560);
    }
  };
  const showText = !cats || catsClosing;
  const day = mode !== 'night';
  const skyShadow = day ? '0 1px 2px rgba(16,44,88,.28), 0 2px 12px rgba(16,44,88,.18)' : '0 1px 3px rgba(0,0,0,.45), 0 2px 14px rgba(0,0,0,.35)';
  const [greet, greetEn] = fiGreeting(timeSlot);
  return (
    <div ref={rootRef} style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)', filter: slot.night ? 'brightness(.84) saturate(.9)' : 'none', transition: 'filter 1.2s var(--ease-calm)' }}>
      <FiSky mode={mode} fadeTop={HDR - 110} weather={weather} slotId={slot.id} />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 110, zIndex: 1 }}>
        <div style={{ position: 'relative', height: HDR, marginTop: ftmS, transition: `margin-top .9s ${ftmTr}` }}>
          {fgiOn ? <FgiHomePill show={showText} top={164} mode={mode} nav={go} /> : typeof FtmHomePill !== 'undefined' && <FtmHomePill show={ftmIn && showText && !orbHint} top={164} mode={mode} />}
          {/* merket — orben med lagdelt logo, VIBE-ordmerke under */}
          <div className="lh-seen" style={{ position: 'absolute', left: 0, right: 0, top: 74, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <FiGlassOrb m={m} onCycle={toggleCats} onHold={onGuide} flash={flash} open={cats && !catsClosing} hint={orbHint && !fgiOn} calm={ftmIn || fgiOn} />
            <span style={{ fontFamily: 'var(--font-mark)', letterSpacing: '.42em', paddingLeft: '.42em', textTransform: 'uppercase', fontSize: 15, color: '#fff', textShadow: skyShadow }}>VIBE</span>
          </div>
          <div className="lh-seen" style={{ position: 'absolute', left: 22, right: 22, top: 212, textAlign: 'center', animationDelay: '.3s' }}><div style={{ opacity: showText ? 1 : 0, transform: showText ? 'none' : 'translateY(6px)', transition: 'opacity .45s var(--ease-calm), transform .55s var(--ease-calm)', pointerEvents: showText ? 'auto' : 'none' }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 400, letterSpacing: '.16em', color: day ? 'rgba(27,38,82,.72)' : 'rgba(255,255,255,.78)', textShadow: day ? 'none' : skyShadow }}>{lhDate()}</div>
            <Serif size={27} style={{ color: day ? '#1B2652' : '#fff', textShadow: day ? '0 1px 14px rgba(255,255,255,.35)' : skyShadow, transition: 'none', lineHeight: 1.12, marginTop: 3, whiteSpace: 'nowrap' }}>{tr(greet + ', Malin', greetEn + ', Malin')}</Serif>
            <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 16, fontWeight: 500, color: day ? 'rgba(27,38,82,.86)' : 'rgba(255,255,255,.9)', textShadow: day ? 'none' : skyShadow, marginTop: 4 }}>{tr('Hva trenger du nå?', 'What do you need right now?')}</div>
          </div></div>
          {cats && <NhHeaderCats mc={mc} offs={catOffs} closing={catsClosing} reduce={reduceM} onPick={(p) => go(p.dest, { nhFilter: m })} />}
        </div>

        <div style={{ padding: '0 22px', position: 'relative', zIndex: 1 }}>
          <div className="lh-rise" style={{ animationDelay: '.15s' }}><FiNeedTiles m={m} onPick={pick} /></div>
          <FiBasicsCard go={go} />
          {window.FacHomeCard && <FacHomeCard go={go} />}

          <div className="lh-rise" style={{ animationDelay: '.3s' }}>
            <FiHead action={tr('Se alle', 'See all')} onAction={() => go('need', { need: m })}>{tr('Anbefalt til deg', 'Recommended for you')}</FiHead>
            <FiRecommended m={m} go={go} />
          </div>

          {/* «I dag» — maks ett kort per praksistype, under anbefalingene (aldri over behovspillene) */}
          <div className="lh-rise" style={{ animationDelay: '.33s' }}><FtToday m={m} slotId={slot.id} go={go} /></div>

          {/* ÅRSHJULET — ett rolig glass-kort: måneden nå, kjerneordene; trykk → hjulet med måneden valgt */}
          {fy && typeof FyHomeCard !== 'undefined' && <div className="lh-rise" style={{ animationDelay: '.35s' }}>
            <FiHead action={tr('Se hjulet', 'See the wheel')} onAction={() => go('season')}>{tr('Årshjulet', 'The year wheel')}</FiHead>
            <FyHomeCard fy={fy} onOpen={() => go('season')} /></div>}

          <div className="lh-rise" style={{ animationDelay: '.4s' }}>
            <FiHead action={tr('Se alle', 'See all')} onAction={() => go('library')}>{tr('Dine siste økter', 'Your recent sessions')}</FiHead>
            <FiRecent go={go} />
          </div>

          <div className="lh-rise" style={{ animationDelay: '.6s' }}>
            <FiHead action={tr('Se alle', 'See all')} onAction={() => go('liveall')}>{tr('Neste live-økt', 'Next live session')}</FiHead>
            <FiNextLive go={go} />
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FiGlassOrb, FiBasicsCard, fiBasicsCourse, FiHomeScreen, FiTabBar, FiHead, FiThumb, FiPlay, FiRow, FiNeedTiles, FiRecommended, fiStart, FI_NEEDS });
