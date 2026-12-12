/* VIBE Final — Sesongfokus: hero-bilde med tittel · sitat · ditt senter nå (energisenter + VIBE-sekvenser) · anbefalte økter · Årshjulet med de syv energisentrene (final-centers.jsx). */
const FS_EASE = 'cubic-bezier(.42,0,.18,1)';
const fsRise = (d) => ({ animation: `fsRise .8s ${FS_EASE} ${d}s both` });
const fsMix = (c, p) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
const fsGloss = (r) => <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: r, pointerEvents: 'none', zIndex: 3, background: 'linear-gradient(to bottom, rgba(255,255,255,.16), transparent 42%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />;
const fsCard = (c) => ({ position: 'relative', borderRadius: 24, padding: 7,
  background: 'color-mix(in srgb, var(--surface) 70%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--fi-rim)',
  boxShadow: `0 24px 40px -20px ${fsMix(c, 62)}, 0 10px 20px -12px rgba(16,28,60,.32), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` });
const fsDome = (c, s) => ({ width: s, height: s, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
  background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
  boxShadow: `0 8px 16px -6px ${fsMix(c, 60)}, 0 2px 4px rgba(20,28,48,.14), inset 0 1.5px 0 #fff, inset 0 -2px 5px ${fsMix(c, 20)}` });

function FsMiniWheel({ size = 96 }) {
  const Y = LS_YEAR, N = Y.length, seg = 360 / N;
  const cur = Math.max(0, Y.findIndex(y => y.state === 'active'));
  const stops = Y.map((y, k) => `${y.c} ${k * seg + 2}deg ${(k + 1) * seg - 2}deg, transparent ${(k + 1) * seg - 2}deg ${(k + 1) * seg + 2}deg`).join(', ');
  return (
    <span style={{ position: 'relative', width: size, height: size, flex: '0 0 auto', animation: `fsSpin 1.6s ${FS_EASE} .5s both` }}>
      <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `conic-gradient(from ${-cur * seg - seg / 2}deg, ${stops})`, opacity: .85,
        WebkitMask: 'radial-gradient(circle, transparent 54%, #000 55%)', mask: 'radial-gradient(circle, transparent 54%, #000 55%)', filter: 'saturate(.9)' }} />
      <span aria-hidden style={{ position: 'absolute', left: '50%', top: -3, marginLeft: -5, width: 10, height: 10, borderRadius: '50%', background: '#fff', boxShadow: `0 0 0 2px ${LS_V}, 0 2px 6px rgba(0,0,0,.2)` }} />
      <span style={{ ...fsDome(LS_V, size * .46), position: 'absolute', left: '50%', top: '50%', marginLeft: -size * .23, marginTop: -size * .23 }}>
        <LsEye level={3} size={size * .34} glow={false} /></span>
    </span>
  );
}

function FiSeasonScreen({ nav, onBack, member, onJoin }) {
  const go = nav || (() => {});
  const [sy, setSy] = React.useState(0);
  const [center, setCenter] = React.useState(null);           // åpent energisenter (ark)
  const cur = FC_NOW;
  /* anbefalte økter = de fire første øvelsene i senterets praksisbank */
  const list = cur.praksis.slice(0, 4).map(([n, d], k) => ({ id: cur.id + k, t: [n, n], d, min: [8, 6, 10, 5][k], ic: /pust|nynn|stemme|lytt/i.test(n) ? 'audio-lines' : 'brain', scene: k % 2 ? 'aurora' : cur.scene, who: 'Malin R. Olsen' }));
  const raf = React.useRef(0);
  const onScroll = (e) => { const t = e.currentTarget.scrollTop; cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(() => setSy(t)); };
  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const open = (s) => s.dest ? go(s.dest) : go('video', { title: tr(s.t[0], s.t[1]), scene: s.scene || 'aurora', cat: tr('Meditasjon', 'Meditation'), dur: s.min + ' min', instr: s.who });
  const kind = (s) => s.ic === 'audio-lines' ? tr('Pust og lyd', 'Breath and sound') : tr('Meditasjon', 'Meditation');
  const kc = (s) => s.ic === 'audio-lines' ? '#4FA3B5' : cur.c;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <span aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(70% 30% at 50% 0%, rgba(246,177,122,.24), transparent 70%), radial-gradient(60% 30% at 100% 40%, rgba(192,176,245,.22), transparent 70%)' }} />
      <div className="vibe-scroll" onScroll={onScroll} style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 18px 120px' }}>
        <div style={fsRise(0)}><FiTopBar title={tr('Sesongfokus', 'Season focus')} onBack={onBack} /></div>

        {/* hero — bildet i glassramme, tittel over, parallakse ved scroll */}
        <div style={{ ...fsCard(cur.c), marginTop: 16, borderRadius: 30, padding: 6, ...fsRise(.08) }}>
          <div style={{ position: 'relative', height: 270, borderRadius: 25, overflow: 'hidden', boxShadow: '0 14px 26px -12px rgba(8,14,30,.6)' }}>
            <div style={{ position: 'absolute', inset: '-30px 0 -30px', transform: `translateY(${sy * .18}px) scale(1.04)` }}>
              <Photo scene={cur.scene} kenburns style={{ position: 'absolute', inset: 0 }} /></div>
            <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '36%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.24), transparent)', pointerEvents: 'none', zIndex: 2 }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,12,26,.86) 0%, rgba(10,12,26,.42) 45%, rgba(10,12,26,.05) 75%)' }} />
            {fsGloss(25)}
            <span style={{ ...fsDome(cur.c, 46), position: 'absolute', top: 12, right: 12, zIndex: 4, animation: `fsLand 1s ${FS_EASE} .35s both` }}><FcLive id={cur.id} size={34} color={`color-mix(in srgb, ${cur.c} 62%, #1A2540)`} /></span>
            <div style={{ position: 'absolute', left: 18, right: 18, bottom: 18, color: '#fff', zIndex: 4 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.82)', whiteSpace: 'nowrap', ...fsRise(.2) }}>{cur.period} · {cur.num}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', marginTop: 6, letterSpacing: '-.01em', textShadow: '0 2px 18px rgba(0,0,0,.35)', whiteSpace: 'nowrap', ...fsRise(.26) }}>{cur.name}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', marginTop: 7, color: 'rgba(255,255,255,.9)', textWrap: 'pretty', ...fsRise(.32) }}>{cur.sesong}</div>
            </div>
          </div>
        </div>

        {/* sitat — rett på bakgrunnen */}
        <div style={{ position: 'relative', margin: '24px 4px 0', paddingLeft: 18, ...fsRise(.4) }}>
          <span aria-hidden style={{ position: 'absolute', left: 0, top: 4, bottom: 4, width: 3, borderRadius: 3, background: 'linear-gradient(180deg, #F6B17A, #C0B0F5 55%, #96E8D2)', boxShadow: `0 0 12px ${fsMix(LS_V, 55)}`, transformOrigin: 'top', animation: `fsLine 1s ${FS_EASE} .55s both` }} />
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', textWrap: 'balance' }}>{cur.quote}</div>
        </div>

        {/* ditt senter nå — Det indre øyet er Øyenbrynssenteret (VI) i kompendiet; tre korte VIBE-sekvenser */}
        <div style={fsRise(.44)}><FiHead>{tr('Ditt senter nå', 'Your centre now')}</FiHead></div>
        <div onClick={() => setCenter(cur)} className="vibe-press" role="button" tabIndex={0} style={{ ...fsCard(cur.c), cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 13, padding: '12px 14px 12px 12px', ...fsRise(.46) }}>
          <span style={{ position: 'relative', ...fsDome(cur.c, 50) }}><FcLive id={cur.id} size={36} color={`color-mix(in srgb, ${cur.c} 62%, #1A2540)`} />
            <span style={{ position: 'absolute', right: -5, bottom: -3, minWidth: 22, height: 18, padding: '0 5px', borderRadius: 9, display: 'grid', placeItems: 'center', background: '#fff', boxShadow: `0 4px 10px -4px ${cur.c}`, fontFamily: 'var(--font-display)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: `color-mix(in srgb, ${cur.c} 62%, #1A2540)` }}>{cur.num}</span></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{cur.name}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', marginTop: 2 }}>{cur.subtitle}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 4, whiteSpace: 'nowrap' }}>{cur.element} · {cur.farge}</div>
          </div>
          <Icon name="chevron-right" size={18} color="var(--ink-3)" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10, ...fsRise(.5) }}>
          {cur.sekvenser.map(s => <FcSeqRow key={s[0]} c={cur} s={s} compact onPlay={() => fcStart(go, cur, s)} />)}
        </div>

        {/* anbefalte økter */}
        <div style={fsRise(.54)}><FiHead>{tr('Anbefalte økter for perioden', 'Recommended for this period')}</FiHead></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {list.map((s, k) => (
            <div key={s.id} onClick={() => open(s)} className="vibe-press" role="button" tabIndex={0} style={{ ...fsCard(kc(s)), cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, ...fsRise(.5 + k * .06) }}>
              <span style={{ position: 'relative', width: 84, height: 58, borderRadius: 16, overflow: 'hidden', flex: '0 0 auto', boxShadow: `0 12px 20px -8px ${fsMix(kc(s), 70)}, 0 3px 6px rgba(8,14,30,.2)` }}>
                <Photo scene={s.scene || (s.dest === 'sound' ? 'bowl' : 'aurora')} style={{ position: 'absolute', inset: 0 }} />{fsGloss(16)}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(s.t[0], s.t[1])}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', marginTop: 3, whiteSpace: 'nowrap' }}>{kind(s)} · {s.min} min</div>
              </div>
              <span style={{ marginRight: 4 }}><FiPlay size={34} c={kc(s)} /></span>
            </div>
          ))}
        </div>

        {/* årshjulet — de syv energisentrene gjennom naturens år, i mørkt glasskort med 3D-pop */}
        <div style={{ position: 'relative', marginTop: 22, padding: '20px 16px 18px', borderRadius: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'hidden',
          background: 'linear-gradient(180deg, #2A2444, #3D2F55)', border: '1px solid rgba(255,255,255,.14)',
          boxShadow: `0 30px 50px -22px ${fsMix(LS_V, 80)}, 0 12px 24px -12px rgba(16,12,40,.5), inset 0 1.5px 0 rgba(255,255,255,.18), inset 0 -3px 8px rgba(0,0,0,.2)`, ...fsRise(.72) }}>
          <span aria-hidden style={{ position: 'absolute', left: '50%', top: '55%', width: 300, height: 300, marginLeft: -150, marginTop: -150, borderRadius: '50%', background: `radial-gradient(circle, ${fsMix(LS_V, 30)}, transparent 68%)`, pointerEvents: 'none', animation: `fsGlow 8s ${FS_EASE} infinite` }} />
          <div style={{ position: 'relative', alignSelf: 'stretch', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: '#fff', whiteSpace: 'nowrap' }}>{tr('Året', 'The year')}<span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.6)', marginLeft: 8 }}>{tr('syv sentre', 'seven centres')}</span></div>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.6)', whiteSpace: 'nowrap' }}>{tr('drei med fingeren', 'turn with your finger')}</span>
          </div>
          <div style={{ position: 'relative', animation: `fsSpin 1.6s ${FS_EASE} .8s both` }}>
            <FcWheel size={236} eyeLevel={3} onPick={(p) => setCenter(p)} style={{ marginTop: 16 }} /></div>
          <div style={{ position: 'relative', marginTop: 12, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.6)', textAlign: 'center', whiteSpace: 'nowrap' }}>{tr('Trykk på et senter for å utforske det', 'Tap a centre to explore it')}</div>
        </div>
      </div>
      {center && <FcCenterSheet center={center} state={center.state} onClose={() => setCenter(null)} onPlay={(c, s) => fcStart(go, c, s)} />}
    </div>
  );
}
(() => {
  const old = document.getElementById('fs-kf'); if (old) old.remove();
  const s = document.createElement('style'); s.id = 'fs-kf';
  s.textContent = '@keyframes fsRise{0%{opacity:0;transform:translateY(16px) scale(.985)}70%{opacity:1;transform:translateY(-2px) scale(1.002)}100%{opacity:1;transform:none}}'
    + '@keyframes fsLand{0%{opacity:0;transform:translateY(-14px) scale(.6)}70%{opacity:1;transform:translateY(2px) scale(1.06)}100%{opacity:1;transform:none}}'
    + '@keyframes fsLine{from{transform:scaleY(0);opacity:0}to{transform:none;opacity:1}}'
    + '@keyframes fsSpin{from{opacity:0;transform:rotate(-70deg) scale(.85)}to{opacity:1;transform:none}}'
    + '@keyframes fsGlow{0%,100%{opacity:.7;transform:scale(.95)}50%{opacity:1;transform:scale(1.05)}}' + '@media (prefers-reduced-motion: reduce){[style*="fsRise"],[style*="fsLand"],[style*="fsLine"],[style*="fsSpin"],[style*="fsGlow"]{animation:none!important}}';
  document.head.appendChild(s);
})();
Object.assign(window, { FiSeasonScreen });
