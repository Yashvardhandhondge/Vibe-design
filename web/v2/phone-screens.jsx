/* VIBE Landing v2 — §8 mini-screens: MiniPlayer · MiniSleep · MiniVeiviser */
const { useState: uS5, useEffect: uE5, useRef: uR5 } = React;

/* MiniPlayer — dark island, rotating conic ring, breath text, creeping seek */
function MiniPlayer() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [playing, setPlaying] = uS5(true);
  const [phase, setPhase] = uS5(0);
  const [t, setT] = uS5(18);
  const PH = [t2('pust inn'), t2('hold'), t2('pust ut')];
  uE5(() => {
    if (reduce || !playing) return;
    const iv = setInterval(() => setPhase(p => (p + 1) % 3), 3000);
    return () => clearInterval(iv);
  }, [playing, reduce]);
  uE5(() => {
    if (!playing) return;
    const iv = setInterval(() => setT(x => (x + 1) % 90), 1000);
    return () => clearInterval(iv);
  }, [playing]);
  const mm = v => Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0');
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'var(--grad-night)', color: '#EDEAF4', display: 'flex', flexDirection: 'column' }}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(70% 45% at 50% 22%, rgba(143,169,220,.28), transparent 62%)' }} />
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px 0', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 12.5, color: '#EDEAF4' }}>
          <span>9:41</span><span style={{ display: 'flex', gap: 5 }}><Icon2 name="signal" size={12} color="#EDEAF4" /><Icon2 name="wifi" size={13} color="#EDEAF4" /><Icon2 name="battery-full" size={16} color="#EDEAF4" /></span>
        </div>
        <div style={{ padding: '16px 18px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)' }}>
            <Icon2 name="chevron-left" size={15} color="#EDEAF4" /></span>
          <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 9.5, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(237,234,244,.66)' }}>{t2('pust · økt')}</span>
        </div>
        <div style={{ position: 'relative', display: 'grid', placeItems: 'center', margin: '18px 0 0', height: 210 }}>
          <span className={'ring-rot' + (playing ? '' : ' paused')} style={{ position: 'absolute', width: 186, height: 186, borderRadius: '50%',
            background: 'conic-gradient(from 0deg, #9AA1DB, #C0B0F5 30%, #E6B7E0 55%, #9FE0EC 78%, #9AA1DB)', filter: 'blur(.5px)', opacity: .92 }} />
          <span style={{ position: 'absolute', width: 158, height: 158, borderRadius: '50%', background: '#0F1024' }} />
          <span className={playing && !reduce ? 'ring-breathe' : ''} style={{ position: 'absolute', width: 132, height: 132, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(192,176,245,.34), transparent 70%)' }} />
          <div style={{ position: 'relative', textAlign: 'center' }}>
            <VibeMark size={62} stroke={2.2} />
            <div key={phase} className="phase-in" style={{ fontFamily: 'var(--font-display)', fontSize: 15, color: '#EDEAF4', marginTop: 6 }}>{PH[phase]}</div>
          </div>
        </div>
        <div style={{ padding: '20px 22px 0', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 24, color: '#F4F2FA' }}>{t2('morgenfokus')}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'rgba(237,234,244,.7)', marginTop: 3 }}>Sofie · 12 min</div>
        </div>
        <div style={{ padding: '20px 22px 0' }}>
          <div style={{ height: 4, borderRadius: 4, background: 'rgba(255,255,255,.16)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: (t / 90 * 100) + '%', borderRadius: 4, background: 'var(--grad-brand)', transition: 'width 1s linear' }} /></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 7, fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'rgba(237,234,244,.6)' }}>
            <span>{mm(t)}</span><span>12:00</span></div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, padding: '22px 0 0' }}>
          <Icon2 name="rotate-ccw" size={19} color="rgba(237,234,244,.8)" />
          <button onClick={() => setPlaying(p => !p)} aria-label={playing ? 'pause' : t2('spill av')} className="vibe-press"
            style={{ width: 56, height: 56, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', background: 'var(--grad-brand)', boxShadow: 'var(--sh-glow)' }}>
            <Icon2 name={playing ? 'pause' : 'play'} size={21} color="#2E2F44" /></button>
          <Icon2 name="rotate-cw" size={19} color="rgba(237,234,244,.8)" />
        </div>
      </div>
    </div>
  );
}

/* MiniSleep — night tokens forced inside the frame */
function MiniSleep() {
  const stars = Array.from({ length: 18 }, (_, i) => ({ l: (i * 41 + 9) % 100, t: (i * 27 + 5) % 44, s: 1 + (i % 2), d: 4 + (i % 3), del: -(i % 5) }));
  const cards = [[t2('Nordisk skogregn'), t2('natur · 45 min')], [t2('Nattlig fjellstillhet'), t2('natur · 60 min')]];
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#16284a 0%,#101c38 55%,#0b1326 100%)', color: '#EAF1FB' }}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
        {stars.map((s, i) => <span key={i} className="star" style={{ position: 'absolute', left: s.l + '%', top: s.t + '%', width: s.s, height: s.s, borderRadius: '50%', background: '#EAF1FB', animationDuration: s.d + 's', animationDelay: s.del + 's' }} />)}
        <div style={{ position: 'absolute', top: '10%', right: '14%', width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(circle, rgba(134,197,230,.26), transparent 68%)' }} />
      </div>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px 0', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 12.5 }}>
          <span>9:41</span><span style={{ display: 'flex', gap: 5 }}><Icon2 name="signal" size={12} color="#EAF1FB" /><Icon2 name="wifi" size={13} color="#EAF1FB" /><Icon2 name="battery-full" size={16} color="#EAF1FB" /></span>
        </div>
        <div style={{ padding: '46px 20px 0' }}>
          <Icon2 name="moon" size={26} color="#86C5E6" />
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 27, marginTop: 12 }}>{t2('kvelder som lander')}</div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'rgba(234,241,251,.72)', margin: '8px 0 0', maxWidth: 210, lineHeight: 1.5 }}>
            Lyd og pust som følger deg trygt inn i søvnen.</p>
        </div>
        <div style={{ padding: '22px 18px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {cards.map(([t, m], i) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderRadius: 16, background: 'rgba(34,46,78,.62)', border: '1px solid rgba(255,255,255,.12)' }}>
              <span style={{ display: 'flex', alignItems: 'flex-end', gap: 2.5, height: 22 }} aria-hidden="true">
                {[0, 1, 2].map(b => <span key={b} className="eqbar" style={{ width: 3, height: 10, borderRadius: 2, background: '#86C5E6', animationDelay: (b * 0.3 + i * 0.15) + 's' }} />)}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 12.5 }}>{t}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'rgba(234,241,251,.62)', marginTop: 2 }}>{m}</div>
              </div>
              <Icon2 name="play" size={14} color="rgba(234,241,251,.8)" />
            </div>
          ))}
        </div>
        <div style={{ padding: '18px 18px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '12px 14px', borderRadius: 16, background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.14)' }}>
            <span style={{ width: 34, height: 34, borderRadius: 11, background: 'linear-gradient(140deg,#243a63,#0f1830)', display: 'grid', placeItems: 'center' }}>
              <Icon2 name="audio-lines" size={15} color="#8FA9DC" /></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 12.5 }}>{t2('Inn i natten')}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'rgba(234,241,251,.62)', marginTop: 2 }}>Sofie Birkeland · 22 min</div>
            </div>
            <Icon2 name="chevron-right" size={15} color="rgba(234,241,251,.7)" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* MiniVeiviser — orb + typing bubble */
function MiniVeiviser({ active = false }) {
  const full = t2('La oss starte med 6 minutter pust for å lande kvelden.');
  const [n, setN] = uS5(0);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  uE5(() => {
    if (!active) { setN(0); return; }
    if (reduce) { setN(full.length); return; }
    let i = 0;
    const iv = setInterval(() => { i += 1; setN(i); if (i >= full.length) clearInterval(iv); }, 28);
    return () => clearInterval(iv);
  }, [active]);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
      <div className="th" aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'var(--cream)' }} />
      <div className="th" aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(70% 40% at 50% 22%, var(--accent-soft), transparent 64%)' }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <MiniStatusBar />
        <div style={{ display: 'grid', placeItems: 'center', padding: '34px 0 0' }}>
          <div className="orb-pulse" style={{ position: 'absolute', width: 150, height: 150, borderRadius: '50%', background: 'radial-gradient(circle, var(--accent-soft), transparent 70%)' }} />
          <div className="th" style={{ position: 'relative', width: 104, height: 104, borderRadius: '50%', background: 'var(--surface)', border: '1px solid var(--hairline)', display: 'grid', placeItems: 'center', boxShadow: 'var(--sh-md)' }}>
            <VibeMark size={58} stroke={2.2} /></div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <div className="th" style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 9.5, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--accent)' }}>{t2('ai veiviser')}</div>
        </div>
        <div style={{ padding: '16px 18px 0' }}>
          <div className="th" style={{ padding: '12px 14px', borderRadius: '18px 18px 18px 4px', background: 'var(--surface)', border: '1px solid var(--hairline)', boxShadow: 'var(--sh-sm)', minHeight: 54 }}>
            <span className="th" style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, lineHeight: 1.5, color: 'var(--ink)' }}>«{full.slice(0, n)}{n < full.length ? '' : '»'}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 7, padding: '14px 18px 0', flexWrap: 'wrap' }}>
          {[t2('jeg er sliten'), t2('trenger fokus')].map(c => (
            <span key={c} className="th" style={{ padding: '7px 12px', borderRadius: 999, background: 'var(--surface)', border: '1px solid var(--hairline)',
              fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, color: 'var(--ink-2)' }}>{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { MiniPlayer, MiniSleep, MiniVeiviser });
