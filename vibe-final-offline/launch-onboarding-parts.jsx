/* VIBE Launch — ONBOARDING «Finn din VIBE». Kun Vibe Launch.
   Fem beats som flyter i hverandre: sommerfuglen puster (3 s inn · 4 s ut) → «Finn din VIBE» →
   sommerfuglen folder seg til orben mens mørket blir dagens stemning → Kom i gang → Medlemskap → hjem.
   Orben er ett objekt hele veien. Lyd/haptikk: markert med  // SOUND:  og navigator.vibrate. */
(function () {
  if (typeof document === 'undefined' || document.getElementById('lo-kf')) return;
  const st = document.createElement('style'); st.id = 'lo-kf';
  st.textContent =
    '@keyframes loLand{0%{opacity:0;transform:translateY(14px)}70%{transform:translateY(-1.5px)}100%{opacity:1;transform:none}}' +
    '@keyframes loRise{0%{opacity:0;transform:translateY(38px);filter:blur(8px)}100%{opacity:1;transform:none;filter:blur(0)}}' +
    '@keyframes loFade{from{opacity:0}to{opacity:1}}' +
    '@keyframes loMicro{0%{opacity:0;transform:translateY(6px)}18%,70%{opacity:.8;transform:none}100%{opacity:0;transform:translateY(-6px)}}' +
    '@keyframes loDissolve{to{opacity:0;filter:blur(8px);transform:translateY(-6px) scale(.98)}}' +
    '@keyframes loParticle{0%{opacity:0;transform:translate(0,0) scale(.5)}15%{opacity:.95}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.2)}}' +
    '@keyframes loPill{0%,100%{transform:scale(1);box-shadow:0 0 0 0 transparent}50%{transform:scale(1.05);box-shadow:0 0 0 6px var(--pc)}}' +
    '@keyframes loRing{0%{transform:scale(.86);opacity:.55}43%{transform:scale(1.06);opacity:.9}100%{transform:scale(.86);opacity:.55}}' +
    '@keyframes loGlow{0%,100%{opacity:.5}45%{opacity:.9}}' +
    '@media (prefers-reduced-motion: reduce){.lo-rm{animation:none !important}}';
  document.head.appendChild(st);
})();
const LO_EASE = 'cubic-bezier(.42,0,.18,1)';                 // pust: mykt inn, mykt ut
const LO_ARRIVE = 'cubic-bezier(.34,1.18,.42,1)';            // ankomst: lett overshoot, lande
const LO_REDUCE = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const LO_IN = 3000, LO_OUT = 4000, LO_HOLD = 500, LO_PHRASE = 2200, LO_MORPH = 3000;
const LO_ORB_Y = 139;                                        // der orben bor på hjemmen (senter)
const LO_MODES = [['Fokus', 'Focus', '#7B6FE0'], ['Ro', 'Calm', '#4FA3B5'], ['Energi', 'Energy', '#E3A857']];
const loEaseOut = (p) => 1 - Math.pow(1 - p, 3);
const loEaseInOutLong = (p) => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
const loEaseInOut = (p) => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
const loLerp = (a, b, t) => a + (b - a) * t;

/* ---- SOMMERFUGLEN / ORBEN — ett objekt. flap 0..1 (lukket→åpent), morph 0..1 (sommerfugl→lagdelt logo) ---- */
const LO_WING = [{ x: 30, y: 43, r: -26, s: 1.3 }, { x: 70, y: 43, r: 26, s: 1.3 }, { x: 37, y: 63, r: -64, s: .86 }, { x: 63, y: 63, r: 64, s: .86 }];
const LO_LOGO = [{ x: 33, y: 33, r: 45, s: 1 }, { x: 67, y: 33, r: -45, s: 1 }, { x: 33, y: 67, r: -45, s: 1 }, { x: 67, y: 67, r: 45, s: 1 }];
function LoMark({ flap = 1, morph = 0, glow = 1, size = 260, night = true, style }) {
  const sx = .08 + .92 * flap;
  const fold = 1 - morph;                                    // vingeslaget forsvinner når merket samles
  const loops = LO_WING.map((w, i) => { const o = LO_LOGO[i]; return { x: loLerp(w.x, o.x, morph), y: loLerp(w.y, o.y, morph), r: loLerp(w.r, o.r, morph), s: loLerp(w.s, o.s, morph) }; });
  const body = { rx: loLerp(2.6, 6, morph), ry: loLerp(15, 6, morph), y: loLerp(52, 50, morph) };
  const aur = ['#96E8D2', '#B6D4F4', '#C0B0F5', '#E6B7E0'], logo = night ? ['#7FE3D8', '#7FB4F0', '#A9B6F5'] : ['#3FB6B0', '#2E6FB8', '#1E3F96'];
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={Object.assign({ display: 'block', overflow: 'visible' }, style)} aria-hidden>
      <defs>
        <linearGradient id="loAur" x1="0" y1="0" x2="1" y2="1">{aur.map((c, i) => <stop key={i} offset={i / 3} stopColor={c} />)}</linearGradient>
        <linearGradient id="loLogo" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stopColor={logo[0]} /><stop offset=".45" stopColor={logo[1]} /><stop offset="1" stopColor={logo[2]} /></linearGradient>
        <filter id="loBlur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={3.2 + glow * 2.5} /></filter>
        <filter id="loBlurWide" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      {/* glød — lag 1 (vid) og lag 2 (nær), begge følger vingene */}
      {[['loBlurWide', .32 * glow, 12], ['loBlur', .55 * glow, 7]].map(([f, op, sw], k) => (
        <g key={k} filter={`url(#${f})`} opacity={op} transform={`translate(50 ${body.y}) scale(${loLerp(sx, 1, morph)} 1) translate(-50 -${body.y})`}>
          {loops.map((l, i) => <ellipse key={i} cx="0" cy="0" rx="27" ry="12.5" fill="none" stroke="url(#loAur)" strokeWidth={sw} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`} />)}
          <ellipse cx="50" cy={body.y} rx={body.rx + 2} ry={body.ry + 2} fill="none" stroke="url(#loAur)" strokeWidth={sw * .7} />
        </g>
      ))}
      {/* vingene / løkkene — venstre og høyre side foldes mot kroppen */}
      {[0, 1].map(side => (
        <g key={side} transform={`translate(50 ${body.y}) scale(${loLerp(sx, 1, morph)} 1) translate(-50 -${body.y})`}>
          {loops.filter((_, i) => i % 2 === side).map((l, j) => (
            <g key={j} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}>
              <ellipse cx="0" cy="0" rx="27" ry="12.5" fill="none" stroke={night ? 'rgba(10,16,34,.45)' : 'rgba(255,255,255,.55)'} strokeWidth="5.2" opacity={morph} />
              <ellipse cx="0" cy="0" rx="27" ry="12.5" fill="none" stroke="url(#loAur)" strokeWidth="3.4" opacity={fold * .9 + .1} />
              <ellipse cx="0" cy="0" rx="27" ry="12.5" fill="none" stroke="url(#loLogo)" strokeWidth="3.4" opacity={morph} />
              {/* vingens indre lys — trekkes mot kroppen på innpust */}
              <ellipse cx="0" cy="0" rx={27 * (.55 + .3 * flap)} ry={12.5 * (.5 + .3 * flap)} fill="url(#loAur)" opacity={fold * (.08 + .16 * flap)} />
            </g>))}
        </g>
      ))}
      {/* kroppen → kjernen */}
      <ellipse cx="50" cy={body.y} rx={body.rx} ry={body.ry} fill={morph > .5 ? 'none' : 'url(#loAur)'} stroke={morph > .5 ? 'url(#loLogo)' : 'none'} strokeWidth="3.4" opacity={.95} />
      {morph <= .5 && <ellipse cx="50" cy={body.y} rx={body.rx} ry={body.ry} fill="none" stroke="url(#loLogo)" strokeWidth="3.4" opacity={morph * 2} />}
    </svg>
  );
}

/* ---- partikler: tekst som oppløses og driver inn i orben ---- */
function LoParticles({ from, to, n = 18, color = '#C0B0F5' }) {
  const bits = React.useMemo(() => Array.from({ length: n }, (_, i) => ({ ox: (i / n - .5) * from.w + (Math.random() - .5) * 10, oy: (Math.random() - .5) * 14, d: Math.random() * .5, dur: 1.4 + Math.random() * .8 })), []);
  return <span aria-hidden style={{ position: 'absolute', left: from.x, top: from.y, pointerEvents: 'none' }}>
    {bits.map((b, i) => <span key={i} style={{ position: 'absolute', left: b.ox, top: b.oy, width: 4, height: 4, borderRadius: '50%', background: color, boxShadow: `0 0 8px ${color}`,
      '--dx': (to.x - from.x - b.ox) + 'px', '--dy': (to.y - from.y - b.oy) + 'px', animation: `loParticle ${b.dur}s ${LO_EASE} ${b.d}s both` }} />)}
  </span>;
}

/* ---- Vipps / Apple / Google-merker ---- */
const LoLogo = ({ kind }) => kind === 'vipps'
  ? <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="11" fill="#FF5B24" /><path d="M8.2 9.1c1.1 2.6 2.4 4 3.9 4.1 1.4 0 2.6-1 3.7-2.9" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" /><circle cx="15.6" cy="7.3" r="1.5" fill="#fff" /></svg>
  : kind === 'apple'
    ? <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden><path fill="#fff" d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.8 3-.8s1.8.8 3 .8c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.8zM14.2 5.8c.6-.8 1.1-1.8 1-2.8-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.7-1 2.7 1 .1 2.1-.5 2.7-1.3z" /></svg>
    : <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z" /><path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.4 7.4 24 12 24z" /><path fill="#FBBC05" d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5H1.4C.5 8.2 0 10 0 12s.5 3.8 1.4 5.5l4-3.1z" /><path fill="#EA4335" d="M12 4.7c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.6 1.4 6.5l4 3.1C6.3 6.8 8.9 4.7 12 4.7z" /></svg>;

Object.assign(window, { LoMark, LoParticles, LoLogo, LO_EASE, LO_ARRIVE, LO_REDUCE, LO_IN, LO_OUT, LO_HOLD, LO_PHRASE, LO_MORPH, LO_ORB_Y, LO_MODES, loEaseOut, loEaseInOutLong, loEaseInOut, loLerp });
