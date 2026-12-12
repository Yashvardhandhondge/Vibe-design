/* VIBE Final Offline — ÅRSHJULET som levende komponent. Ytre ring: tolv måneder i bildets fargelogikk, akvarell-følelse i aurora-språket,
   tynne gullkanter, årstidsmerker med stjerner. Indre ring: seks linser (monoline). Sentrum: orben, re-tonet til måneden.
   Rotasjon med fingeren i pustetempo, detent per måned, aktiv måned puster. Kun Vibe Final Offline. */
(() => { if (typeof document === 'undefined' || document.getElementById('fy-kf')) return; const st = document.createElement('style'); st.id = 'fy-kf';
  st.textContent = '@keyframes fyBreathe{0%,100%{opacity:.55}45%{opacity:1}}@keyframes fyIn{0%{opacity:0;transform:translate(var(--dx,0),14px) scale(.985)}70%{opacity:1;transform:translate(0,-2px) scale(1.002)}100%{opacity:1;transform:none}}'
    + '@keyframes fyFade{from{opacity:0}to{opacity:1}}@keyframes fySpinIn{from{opacity:0;transform:rotate(-40deg) scale(.9)}to{opacity:1;transform:none}}@keyframes fyStar{0%,100%{opacity:.7;transform:scale(1)}50%{opacity:1;transform:scale(1.25)}}'
    + '@media (prefers-reduced-motion: reduce){[style*="fyBreathe"],[style*="fyIn"],[style*="fySpinIn"],[style*="fyStar"]{animation:none!important}}';
  document.head.appendChild(st); })();

const fyPol = (C, r, deg) => { const a = (deg - 90) * Math.PI / 180; return [C + Math.cos(a) * r, C + Math.sin(a) * r]; };
const fySector = (C, r1, r2, a0, a1) => { const [x0, y0] = fyPol(C, r2, a0), [x1, y1] = fyPol(C, r2, a1), [x2, y2] = fyPol(C, r1, a1), [x3, y3] = fyPol(C, r1, a0);
  return `M${x0} ${y0}A${r2} ${r2} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r1} ${r1} 0 0 0 ${x3} ${y3}Z`; };
/* tekstmåling — hjulets tekst tilpasses plassen den faktisk har, så ingenting krasjer */
const fyMCtx = typeof document !== 'undefined' ? document.createElement('canvas').getContext('2d') : null;
const fyFam = (v) => { try { return getComputedStyle(document.documentElement).getPropertyValue(v).trim() || 'sans-serif'; } catch (e) { return 'sans-serif'; } };
const fyMeasure = (t, px, wt, fam, ls) => { if (!fyMCtx) return t.length * px * .58; fyMCtx.font = `${wt} ${px}px ${fam}`; return fyMCtx.measureText(t).width + (ls || 0) * px * Math.max(0, t.length - 1); };
const fyWrapM = (words, px, fam, maxFor) => { const out = []; let cur = ''; words.forEach(w => { const n = cur ? cur + ' · ' + w : w; if (cur && fyMeasure(n, px, 400, fam) > maxFor(out.length)) { out.push(cur); cur = w; } else cur = n; }); if (cur) out.push(cur); return out; };
const fyStarPath = (x, y, r) => { let d = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 - Math.PI / 2, rr = i % 2 ? r * .42 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr) + ' ' + (y + Math.sin(a) * rr); } return d + 'Z'; };

/* monoline-glyfer for linsene — tegnet på 24-rutenett (Lucide-kvalitet), skarp strek uansett størrelse */
const FY_GLYPH = {
  sovn: [['path', { d: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' }]],
  hvile: [['path', { d: 'M12 20.5c-2.3-1.9-3.4-4.3-3.4-7.1S9.7 8.1 12 6.2c2.3 1.9 3.4 4.4 3.4 7.2s-1.1 5.2-3.4 7.1Z' }], ['path', { d: 'M12 20.5c-3.7.3-6.8-1.3-8.3-4.6 2.4-1.1 5-1 7.3.4' }], ['path', { d: 'M12 20.5c3.7.3 6.8-1.3 8.3-4.6-2.4-1.1-5-1-7.3.4' }]],
  bevegelse: [['circle', { cx: 14.2, cy: 4.2, r: 1.6 }], ['path', { d: 'M8 11.2l3.1-2.6 3.3.6 2.1 3.2 2.6.9' }], ['path', { d: 'M13.2 9.4l-2 5.1 3.4 2.4-.8 4.6' }], ['path', { d: 'M11.2 14.5 8.6 21' }]],
  kosthold: [['path', { d: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z' }], ['path', { d: 'M2.5 21c0-3 1.9-5.4 5.1-6 2.4-.5 4.9-2 5.9-3' }]],
  bevissthet: [['path', { d: 'M2.1 12.3a1 1 0 0 1 0-.7 10.8 10.8 0 0 1 19.8 0 1 1 0 0 1 0 .7 10.8 10.8 0 0 1-19.8 0' }], ['circle', { cx: 12, cy: 12, r: 3 }]],
  relasjoner: [['path', { d: 'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z' }]],
  /* årstidene: snøkrystall · spire · sol · lønneblad */
  vinter: [['path', { d: 'M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5' }], ['path', { d: 'M9.6 4.2 12 6l2.4-1.8M9.6 19.8 12 18l2.4 1.8M4.6 10.3l2.8.4.9-2.7M19.4 13.7l-2.8-.4-.9 2.7M4.6 13.7l2.8-.4.9 2.7M19.4 10.3l-2.8.4-.9-2.7' }]],
  var: [['path', { d: 'M7 20.5h10' }], ['path', { d: 'M12 20.5c.3-3.6-.4-6.6-2.2-9' }], ['path', { d: 'M9.8 11.5C7.3 11.8 5.2 10.6 4 7.6c2.9-.6 5 .3 5.8 3.9Z' }], ['path', { d: 'M11.6 14.2c.2-4 2.3-6.7 6.6-7.4.2 4.2-2 6.8-6.6 7.4Z' }]],
  sommer: [['circle', { cx: 12, cy: 12, r: 4 }], ['path', { d: 'M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6' }]],
  host: [['path', { d: 'M12 3l1.6 3.4 3-1.2-.8 3.8 3.8-.6-1.6 3 2.4 1.4-4.8 1.8.6 1.8-4.2-.8-4.2.8.6-1.8-4.8-1.8 2.4-1.4-1.6-3 3.8.6-.8-3.8 3 1.2Z' }], ['path', { d: 'M12 15.6V21M12 15.6V9' }]],
};
function FyLensGlyph({ id, size = 14, color = '#1B2652', x = 0, y = 0, op = .9, sw = 1.6 }) {
  const s = { stroke: color, strokeWidth: sw * 24 / size, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
  return <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`} opacity={op} shapeRendering="geometricPrecision">{(FY_GLYPH[id] || []).map(([T, p], k) => React.createElement(T, { key: k, ...p, ...s }))}</g>;
}
function FyLensIcon({ id, size = 16, color }) { return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden style={{ overflow: 'visible' }}><FyLensGlyph id={id} size={24} x={12} y={12} color={color || FY_LENSES[id].c} op={1} sw={(size < 15 ? 1.35 : 1.6) * 24 / size} /></svg>; }

const FY_SEASON_C = ['#5B80E6', '#4DB46A', '#E6AE2E', '#E0703E'];
const FY_SEASON_G = ['vinter', 'var', 'sommer', 'host'];
const FY_HY = { Stillhet: ['Still', 'het'], Retning: ['Ret', 'ning'], Flyt: ['Fl', 'yt'], Takknemlighet: ['Takknem', 'lighet'], Styrke: ['Styr', 'ke'], Glede: ['Gle', 'de'], Frihet: ['Fri', 'het'],
  Kommunikasjon: ['Kommuni', 'kasjon'], Balanse: ['Ba', 'lanse'], Fundament: ['Funda', 'ment'], Omsorg: ['Om', 'sorg'], Selvomsorg: ['Selv', 'omsorg'], 'Self-care': ['Self-', 'care'], Refleksjon: ['Reflek', 'sjon'],
  Stillness: ['Still', 'ness'], Direction: ['Direc', 'tion'], Flow: ['Fl', 'ow'], Gratitude: ['Grati', 'tude'], Strength: ['Stren', 'gth'], Joy: ['J', 'oy'], Freedom: ['Free', 'dom'],
  Communication: ['Communi', 'cation'], Balance: ['Bal', 'ance'], Foundation: ['Founda', 'tion'], Care: ['Ca', 're'], Reflection: ['Reflec', 'tion'] };
/* modulflate: ringsektor med konstant spalte (hg) mellom flatene */
const fyTile = (C, ri, ro, a0, a1, hg) => { const o = (r) => Math.asin(Math.min(.99, hg / r)) * 180 / Math.PI;
  const [x0, y0] = fyPol(C, ro, a0 + o(ro)), [x1, y1] = fyPol(C, ro, a1 - o(ro)), [x2, y2] = fyPol(C, ri, a1 - o(ri)), [x3, y3] = fyPol(C, ri, a0 + o(ri));
  return `M${x0} ${y0}A${ro} ${ro} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${ri} ${ri} 0 0 0 ${x3} ${y3}Z`; };

/* ---- HJULET — modulene ligger som løftede flater i en frostet glassramme (samme språk som kortene i appen) ---- */
function FyWheel({ size = 390, active, sel, onSel, lens, onLens, onPick, onOrb, orbState = 'rest', style }) {
  const reduce = FY_REDUCE();
  const night = typeof glNight === 'function' && glNight();
  const C = size / 2, R = C - 26, r1 = R - 60, li = r1 - 3, lo = li - 60, lm = (li + lo) / 2, SEG = 30;
  const Ro = R - 1, Ri = r1 + 2.5, Lo = li - 1, Li = lo + 2.5, BZ = R + 7, K = 5, HG = 1.5;
  /* tekstrutenett i ytre ring (fra kanten og inn): månedsnavn · tittel · kjerneord. Teksten følger flaten og snus i nedre halvdel. */
  /* hver flate viser bare månedsnavn + tittel (kjerneordene vises under hjulet) — luftig og lesbart */
  const rTit = R - 30, P1 = [R - 16, R - 32], P2 = [R - 12, R - 25.5, R - 38.5];
  const [fk, setFk] = React.useState(0);
  React.useEffect(() => { let on = true; if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => on && setFk(1)); return () => { on = false; }; }, []);
  const lay = React.useMemo(() => {
    const fD = fyFam('--font-display'), fU = fyFam('--font-ui'), tanH = Math.tan((SEG / 2 - 2.6) * Math.PI / 180);
    const tan15 = Math.tan(SEG / 2 * Math.PI / 180);
    const room = (r, h) => 2 * ((r - h / 2) * tan15 - 6.8) - 4;
    /* én felles tittelstørrelse for alle tolv: største størrelse der hver tittel får plass på én linje — eller to (med orddeling) */
    const W = (t, px) => fyMeasure(t, px, 500, fD, -.01);
    const fitsOne = (t, px) => W(t, px) <= Math.min(room(P1[0], px), room(P1[1], px));
    const fitsTwo = (h, px) => h && W(h[0] + '-', px) <= room(P2[1], px) && W(h[1], px) <= Math.min(room(P2[0], px), room(P2[2], px));
    const titles = FY_MONTHS.map(m => fyTitle(m));
    const ok = (px) => titles.every(t => fitsOne(t, px) || fitsTwo(FY_HY[t], px));
    let lo2 = 6, hi2 = 12.5; for (let k = 0; k < 24; k++) { const mid = (lo2 + hi2) / 2; if (ok(mid)) lo2 = mid; else hi2 = mid; }
    const TS = Math.floor(lo2 * 10) / 10;
    const pre = FY_MONTHS.map((m, i) => { const t = titles[i], one = fitsOne(t, TS); return { name: fyMonthName(m).toUpperCase(), tl: one ? [t] : [FY_HY[t][0] + '-', FY_HY[t][1]], pos: one ? P1 : P2 }; });
    /* og én felles størrelse på månedsnavnet */
    const NS = Math.min(7.2, ...pre.map(p => { const nw = fyMeasure(p.name, 7, 700, fU, .14); return 7 * Math.min(room(p.pos[0], 7), room(p.pos[p.pos.length - 1], 7)) / nw; }));
    const months = pre.map(p => ({ ...p, ts: TS, ns: NS }));
    const lpx = Math.min(7.8, ...FY_LENS_ORDER.map(id => 7.8 * ((Lo - Li) - 2 * K - 10) / fyMeasure(fyLensName(id), 7.8, 600, fU, .02)));
    const lenses = Object.fromEntries(FY_LENS_ORDER.map(id => [id, { n: fyLensName(id), px: lpx }]));
    return { months, lenses };
  }, [size, fk, typeof window !== 'undefined' && window.__vibeLang]);
  const INK = night ? '#101A36' : '#1B2652';
  const lensRefs = React.useRef({});
  const [lpxFit, setLpxFit] = React.useState(null);
  React.useLayoutEffect(() => {
    const maxW = (Lo - Li) - 2 * K - 8; let px = 7.8;
    FY_LENS_ORDER.forEach(id => { const el = lensRefs.current[id]; if (!el || !el.getComputedTextLength) return; const cur = parseFloat(el.style.fontSize) || 7.8, w = el.getComputedTextLength() * 7.8 / cur; if (w > 0) px = Math.min(px, 7.8 * maxW / w); });
    if (lpxFit == null || Math.abs(px - lpxFit) > .05) setLpxFit(px);
  }, [fk, size, typeof window !== 'undefined' && window.__vibeLang]);
  const rotFor = (i) => -(i + .5) * SEG;
  const start = sel != null ? sel : active;
  const [rot, setRot] = React.useState(rotFor(start));
  const g = React.useRef({ rot: rotFor(start), last: 0, moved: 0, drag: false, raf: 0, det: start });
  const ref = React.useRef(null);
  const norm = (x) => ((x % 360) + 360) % 360;
  const idxAtTop = (r) => Math.floor(norm(-r) / SEG) % 12;
  const animateTo = (target, dur) => { cancelAnimationFrame(g.current.raf); if (reduce) { g.current.rot = target; setRot(target); return; }
    const from = g.current.rot, t0 = performance.now();
    const step = (now) => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); g.current.rot = from + (target - from) * e; setRot(g.current.rot); if (p < 1) g.current.raf = requestAnimationFrame(step); };
    g.current.raf = requestAnimationFrame(step); };
  const goTo = (i, dur = 900) => { const target = rotFor(i), k = Math.round((g.current.rot - target) / 360); animateTo(target + k * 360, dur); };
  React.useEffect(() => { if (sel != null && !g.current.drag && idxAtTop(g.current.rot) !== sel) goTo(sel); }, [sel]);
  React.useEffect(() => () => cancelAnimationFrame(g.current.raf), []);
  const angleOf = (e) => { const bb = ref.current.getBoundingClientRect(); return Math.atan2(e.clientY - (bb.top + bb.height / 2), e.clientX - (bb.left + bb.width / 2)) * 180 / Math.PI; };
  const down = (e) => { if (e.target.closest && e.target.closest('[data-fy-orb]')) return; cancelAnimationFrame(g.current.raf); g.current.drag = true; g.current.last = angleOf(e); g.current.moved = 0; try { ref.current.setPointerCapture(e.pointerId); } catch (x) {} };
  const move = (e) => { if (!g.current.drag) return; const an = angleOf(e); let d = an - g.current.last; if (d > 180) d -= 360; if (d < -180) d += 360; g.current.last = an; g.current.moved += Math.abs(d);
    g.current.rot += d * .92; setRot(g.current.rot); const i = idxAtTop(g.current.rot); if (i !== g.current.det) { g.current.det = i; try { navigator.vibrate && navigator.vibrate(4); } catch (x) {} } };
  const tapSeg = (i, e) => { try { navigator.vibrate && navigator.vibrate(8); } catch (x) {} onSel && onSel(i); goTo(i, 800); onPick && onPick(i, { x: e.clientX, y: e.clientY }); };
  const tapLens = (id) => { onLens && onLens(lens === id ? null : id); };
  /* slipp: kort trykk treffes geometrisk (måned eller linse), ellers lander hjulet på måneden under merket */
  const up = (e) => { if (!g.current.drag) return; g.current.drag = false; try { ref.current.releasePointerCapture(e.pointerId); } catch (x) {}
    if (g.current.moved <= 5) { const bb = ref.current.getBoundingClientRect(), sc = bb.width / size, x = (e.clientX - bb.left) / sc - C, y = (e.clientY - bb.top) / sc - C, r = Math.hypot(x, y), an = norm(Math.atan2(y, x) * 180 / Math.PI + 90);
      if (r >= Ri - 3 && r <= BZ) { tapSeg(Math.floor(norm(an - g.current.rot) / SEG) % 12, e); return; }
      if (r >= Li - 3 && r <= Lo + 3) { tapLens(FY_LENS_ORDER[Math.floor(an / 60) % 6]); return; } }
    const i = idxAtTop(g.current.rot); goTo(i, 700); onSel && onSel(i); };
  const uid = React.useRef('fy' + Math.random().toString(36).slice(2, 6)).current;
  const order = FY_MONTHS.map((m, i) => ({ i, an: norm(rot + (i + .5) * SEG) })).sort((p, q) => Math.min(p.an, 360 - p.an) - Math.min(q.an, 360 - q.an)).map((p, k) => [p.i, k]);
  const rank = Object.fromEntries(order);
  const focus = idxAtTop(rot), mc = FY_MONTHS[focus].c;
  /* avrundede flater: kjernen trekkes inn K, og strekes med 2K og runde hjørner i samme maling */
  const shape = (ri, ro, a0, a1, ins = 0) => fyTile(C, ri + K + ins, ro - K - ins, a0, a1, HG + K + ins);
  const tile = (key, d, paint, st) => <path key={key} d={d} fill={paint} stroke={paint} strokeWidth={2 * K} strokeLinejoin="round" style={st} />;
  const disc = (r) => `M${C - r} ${C}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const rimA = night ? .2 : .55;
  return (
    <div ref={ref} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      style={Object.assign({ position: 'relative', width: size, height: size, touchAction: 'none', cursor: 'grab', userSelect: 'none', WebkitUserSelect: 'none' }, style)}>
      {/* glassrammen — modulene ligger i den og bøyer seg rundt kanten */}
      <span aria-hidden style={{ position: 'absolute', left: C - BZ, top: C - BZ, width: BZ * 2, height: BZ * 2, borderRadius: '50%',
        background: 'color-mix(in srgb, var(--surface) 62%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--fi-rim)',
        boxShadow: `0 30px 48px -20px ${fyRgba(mc, .55)}, 0 14px 24px -14px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 5px var(--fi-lo)`, transition: `box-shadow 1.6s ${FY_EASE}` }} />
      {/* ---- ytre ring: roterer som ett lag ---- */}
      <div style={{ position: 'absolute', inset: 0, transform: `rotate(${rot}deg)`, willChange: 'transform', filter: night ? 'saturate(.85) brightness(.92)' : 'none' }}>
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={{ position: 'absolute', inset: 0, overflow: 'visible' }} aria-hidden>
          <defs>
            {FY_MONTHS.map((m, i) => { const [cx, cy] = fyPol(C, (Ro + Ri) / 2, i * SEG + SEG / 2); return (
              <radialGradient key={m.id} id={uid + i} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={78}>
                <stop offset="0" stopColor={fyShade(m.c, .2)} /><stop offset=".7" stopColor={m.c} /><stop offset="1" stopColor={fyShade(m.c, -.1)} /></radialGradient>); })}
            <radialGradient id={uid + 'act'}><stop offset="0" stopColor="#fff" stopOpacity=".26" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
            <clipPath id={uid + 'acl'}><path d={fyTile(C, Ri, Ro, active * SEG, active * SEG + SEG, HG)} /></clipPath>
            {/* løft: myk glød i flatens egen farge + kort, mørk kontaktskygge i spaltene */}
            <filter id={uid + 'pop'} x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3.4" result="gl" />
              <feColorMatrix in="gl" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .6 0" result="glc" />
              <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="am" />
              <feFlood floodColor="#0E1838" floodOpacity={night ? .5 : .3} result="fl" />
              <feComposite in="fl" in2="am" operator="in" result="amc" />
              <feMerge><feMergeNode in="glc" /><feMergeNode in="amc" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g filter={`url(#${uid}pop)`}>
            {FY_MONTHS.map((m, i) => {
              const a0 = i * SEG, a1 = a0 + SEG, st = i === active ? 'active' : i < active ? 'past' : 'soon';
              const touch = lens ? m.lenses.includes(lens) : null;
              const op = (st === 'soon' ? .62 : st === 'past' ? .95 : 1) * (touch === false ? .76 : 1);
              const tt = `opacity .6s ${FY_EASE} ${(rank[i] || 0) * 40}ms, filter .6s ${FY_EASE} ${(rank[i] || 0) * 40}ms`;
              return [tile(m.id + 'r', shape(Ri, Ro, a0, a1), '#fff', { opacity: touch ? .95 : rimA, transition: tt }),
                tile(m.id + 'b', shape(Ri, Ro, a0, a1, .9), `url(#${uid + i})`, { opacity: op, filter: touch ? 'brightness(1.07) saturate(1.08)' : 'none', transition: tt })];
            })}
          </g>
          {(() => { const [ax, ay] = fyPol(C, rTit - 4, active * SEG + SEG / 2); return <circle cx={ax} cy={ay} r={38} fill={`url(#${uid}act)`} clipPath={`url(#${uid}acl)`} pointerEvents="none" style={{ animation: 'fyBreathe 10s ease-in-out infinite' }} />; })()}
          {FY_MONTHS.map((m, i) => {
            const th = i * SEG + SEG / 2, T = lay.months[i], sa = norm(th + rot), flip = sa > 90 && sa < 270, soon = i > active;
            const lines = [{ t: T.name, n: true }].concat(T.tl.map(t => ({ t })));
            return (
              <g key={m.id} transform={`rotate(${th} ${C} ${C})`} pointerEvents="none" style={{ opacity: soon ? .82 : 1 }}>
                {lines.map((L, j) => { const r = T.pos[flip ? lines.length - 1 - j : j], y = C - r;
                  return <text key={j} x={C} y={y} transform={flip ? `rotate(180 ${C} ${y})` : undefined} textAnchor="middle" dominantBaseline="central"
                    style={L.n ? { fontFamily: 'var(--font-ui)', fontSize: T.ns, fontWeight: 500, letterSpacing: '.14em', fill: INK, opacity: .8 }
                      : { fontFamily: 'var(--font-display)', fontSize: T.ts, fontWeight: 500, letterSpacing: '-.01em', fill: INK }}>{L.t}</text>; })}
              </g>);
          })}
          {/* årstidsmerker: perle-puck med årstidens ikon i rammens gullkant, navnet rett utenfor */}
          <circle cx={C} cy={C} r={BZ - 2.5} fill="none" stroke={FY_GOLD} strokeWidth=".8" opacity=".45" pointerEvents="none" />
          {FY_SEASONS.map(([no, en, an], k) => { const sa = norm(an + rot), flip = sa > 90 && sa < 270, sy = C - BZ + 2.5, ly = C - BZ - 14.5, SC = FY_SEASON_C[k], gid = uid + 'ss' + k, pr = 9;
            return (<g key={no} transform={`rotate(${an} ${C} ${C})`} pointerEvents="none">
              <defs><radialGradient id={gid} cx="34%" cy="26%" r="80%"><stop offset="0" stopColor="#FFFFFF" /><stop offset=".55" stopColor={fyShade(SC, .88)} /><stop offset="1" stopColor={fyShade(SC, .66)} /></radialGradient></defs>
              <g transform={`rotate(${-(an + rot)} ${C} ${sy})`}>
                <circle cx={C} cy={sy} r={pr + 4} fill={SC} opacity=".22" style={{ filter: 'blur(3px)', animation: `fyBreathe ${10 + k}s ease-in-out infinite` }} />
                <circle cx={C} cy={sy + 1.6} r={pr * .92} fill={SC} opacity=".38" style={{ filter: 'blur(1.6px)' }} />
                <circle cx={C} cy={sy} r={pr} fill={`url(#${gid})`} stroke="#fff" strokeWidth="1" />
                <ellipse cx={C - pr * .32} cy={sy - pr * .48} rx={pr * .42} ry={pr * .2} fill="#fff" opacity=".75" />
                <FyLensGlyph id={FY_SEASON_G[k]} size={11} x={C} y={sy} color={fyShade(SC, -.35)} op={1} sw={1.05} />
              </g>
              <text x={C} y={ly} transform={flip ? `rotate(180 ${C} ${ly})` : undefined} textAnchor="middle" dominantBaseline="central" style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: '.28em', fill: 'var(--ink)', opacity: .78 }}>{tr(no, en)}</text>
            </g>); })}
        </svg>
      </div>
      {/* ---- indre ring: seks linser — står stille, løftet mot lyset ovenfra ---- */}
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }} aria-hidden>
        <defs>
          {FY_LENS_ORDER.map(id => { const L = FY_LENSES[id]; return (
            <radialGradient key={id} id={uid + 'pk' + id} cx="34%" cy="26%" r="78%"><stop offset="0" stopColor="#FFFFFF" /><stop offset=".55" stopColor={fyShade(L.c, .9)} /><stop offset="1" stopColor={fyShade(L.c, .7)} /></radialGradient>); })}
          <filter id={uid + 'pks'} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.6" /></filter>
          <filter id={uid + 'lp'} x="-10%" y="-10%" width="120%" height="126%" colorInterpolationFilters="sRGB"><feDropShadow dx="0" dy="1.8" stdDeviation="1.7" floodColor="#0E1838" floodOpacity={night ? .45 : .24} /></filter>
          <linearGradient id={uid + 'gl'} gradientUnits="userSpaceOnUse" x1={C} y1={C - Ro} x2={C} y2={C + Ro}>
            <stop offset="0" stopColor="#fff" stopOpacity={night ? .1 : .24} /><stop offset=".34" stopColor="#fff" stopOpacity="0" /><stop offset=".7" stopColor="#0A1430" stopOpacity="0" /><stop offset="1" stopColor="#0A1430" stopOpacity={night ? .16 : .1} /></linearGradient>
        </defs>
        <g filter={`url(#${uid}lp)`}>
          {FY_LENS_ORDER.map((id, k) => { const L = FY_LENSES[id], a0 = k * 60, on = lens === id, dim = lens && !on;
            const tt = `opacity .6s ${FY_EASE}, fill .6s ${FY_EASE}, stroke .6s ${FY_EASE}`;
            return [tile(id + 'r', shape(Li, Lo, a0, a0 + 60), on ? L.c : '#fff', { opacity: on ? .9 : night ? .22 : .7, transition: tt }),
              tile(id + 'b', shape(Li, Lo, a0, a0 + 60, on ? 1.3 : .9), on ? `color-mix(in srgb, ${L.c} 24%, ${L.tint})` : L.tint, { opacity: dim ? .55 : night ? .9 : 1, transition: tt })]; })}
        </g>
        {FY_LENS_ORDER.map((id, k) => { const L = FY_LENSES[id], on = lens === id, dim = lens && !on, [tx, ty] = fyPol(C, lm + .7, k * 60 + 30);
          return (<g key={id} style={{ opacity: dim ? .55 : 1, transition: 'opacity .6s' }}>
            {(() => { const py = ty - 9, pr = on ? 14 : 13.4, ic = on ? '#fff' : fyShade(L.c, -.4); return <g style={{ transition: 'transform .5s' }}>
              <circle cx={tx} cy={py + 2.6} r={pr * .9} fill={L.c} opacity={night ? .55 : .42} filter={`url(#${uid}pks)`} />
              <circle cx={tx} cy={py} r={pr} fill={on ? L.c : `url(#${uid}pk${id})`} stroke="#fff" strokeOpacity={on ? .75 : 1} strokeWidth="1.1" style={{ transition: 'fill .5s' }} />
              <ellipse cx={tx - pr * .32} cy={py - pr * .46} rx={pr * .44} ry={pr * .22} fill="#fff" opacity={on ? .35 : .75} />
              <FyLensGlyph id={id} size={16} x={tx} y={py + .2} color={ic} op={1} sw={1.15} /></g>; })()}
            <text ref={(el) => { lensRefs.current[id] = el; }} x={tx} y={ty + 15} textAnchor="middle" dominantBaseline="central" style={{ fontFamily: 'var(--font-ui)', fontSize: lpxFit != null ? lpxFit : lay.lenses[id].px, fontWeight: 500, letterSpacing: '.02em', fill: on ? `color-mix(in srgb, ${L.c} 60%, ${INK})` : INK, opacity: .88 }}>{lay.lenses[id].n}</text>
          </g>); })}
        {/* felles glans — lyset kommer alltid ovenfra, også når hjulet dreies */}
        <path d={disc(Ro) + disc(Li - 1)} fillRule="evenodd" fill={`url(#${uid}gl)`} />
      </svg>
      {/* merket øverst */}
      <span aria-hidden style={{ position: 'absolute', left: '50%', top: C - BZ - 8, transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderTop: `7px solid ${FY_GOLD}`, filter: 'drop-shadow(0 1px 3px rgba(0,0,0,.2))' }} />
      {/* orben i sentrum — Veiviseren kjenner årstiden, uten ord */}
      <div data-fy-orb style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', cursor: 'pointer' }}>
        <VvOrb size={Math.round((lo - 5) * 2)} state={orbState} warm={.2} onClick={onOrb} ariaLabel={tr('Månedens spørsmål', 'This month’s question')}
          style={{ boxShadow: `0 0 0 8px ${fyRgba(mc, .1)}, 0 16px 34px -12px ${fyRgba(mc, .7)}, 0 3px 9px rgba(43,42,106,.14), inset 0 1px 0 rgba(255,255,255,.9)`, transition: `box-shadow 1.6s ${FY_EASE}, background 1.6s ${FY_EASE}`,
            background: night ? `radial-gradient(circle at 50% 35%, ${fyRgba(mc, .22)}, rgba(30,32,56,.9) 70%)` : `radial-gradient(circle at 50% 35%, #fff 0%, ${fyRgba(mc, .16)} 78%, ${fyRgba(mc, .3)} 100%)` }} />
      </div>
    </div>
  );
}

/* ---- MÅNEDLIG FOKUS — tolv måneder i én ring, vinter øverst, årstidsmerker på kanten, VIBE-merket i midten.
   Står stille. Trykk velger måneden (den løfter seg mot lyset), trykk på valgt måned åpner den. ---- */
function FyMonthWheel({ size = 374, active, sel, onSel, onPick, onOrb, orbState = 'rest', style }) {
  const reduce = FY_REDUCE();
  const night = typeof glNight === 'function' && glNight();
  const C = size / 2, R = C - 34, ri = Math.round(R * .4), K = 6, HG = 2, SEG = 30, rm = (ri + R) / 2 + 4, RR = R + 4;
  const uid = React.useRef('fm' + Math.random().toString(36).slice(2, 6)).current;
  const s = sel != null ? sel : active, mc = FY_MONTHS[s].c;
  const shape = (i) => fyTile(C, ri + K, R - K, i * SEG, i * SEG + SEG, HG + K);
  const arc = (r, a0, a1, cw) => { const [x0, y0] = fyPol(C, r, a0), [x1, y1] = fyPol(C, r, a1); return `M${x0} ${y0}A${r} ${r} 0 0 ${cw ? 1 : 0} ${x1} ${y1}`; };
  const lift = (i, d) => { const a = (i * SEG + SEG / 2 - 90) * Math.PI / 180; return `translate(${(Math.cos(a) * d).toFixed(2)}px, ${(Math.sin(a) * d).toFixed(2)}px)`; };
  const conic = `conic-gradient(from 15deg, ${FY_MONTHS.map((m, i) => m.c + ' ' + i * 30 + 'deg').join(', ')}, ${FY_MONTHS[0].c} 360deg)`;
  const ringMask = 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))';
  const sArc = { vinter: arc(R + 19, -40, 40, 1), var: arc(R + 19, 50, 130, 1), sommer: arc(R + 25.5, 220, 140, 0), host: arc(R + 19, 230, 310, 1) };
  const tap = (i, e) => { try { navigator.vibrate && navigator.vibrate(8); } catch (x) {} if (i === s) onPick && onPick(i, { x: e.clientX, y: e.clientY }); else onSel && onSel(i); };
  const mark = typeof window !== 'undefined' && window.VIBE_MARK;
  const glowOn = orbState !== 'rest', ease = `.7s ${FY_EASE}`, cr = ri - 6;
  return (
    <div style={Object.assign({ position: 'relative', width: size, height: size, userSelect: 'none', WebkitUserSelect: 'none' }, style)}>
      {/* bunnflaten — spaltene mellom månedene viser denne; myk glød i valgt måneds farge */}
      <span aria-hidden style={{ position: 'absolute', left: C - R - 1, top: C - R - 1, width: (R + 1) * 2, height: (R + 1) * 2, borderRadius: '50%',
        background: night ? 'radial-gradient(circle, rgba(20,20,48,.5) 30%, rgba(10,12,32,.72) 100%)' : 'color-mix(in srgb, var(--surface) 70%, transparent)',
        boxShadow: `0 34px 70px -26px ${fyRgba(mc, .6)}, 0 14px 28px -16px rgba(6,10,30,.5), inset 0 1px 0 rgba(255,255,255,.1)`, transition: `box-shadow 1.4s ${FY_EASE}` }} />
      {/* kanten — månedenes farger i en tynn, lysende ring */}
      <span aria-hidden style={{ position: 'absolute', left: C - RR, top: C - RR, width: RR * 2, height: RR * 2, borderRadius: '50%', background: conic, WebkitMaskImage: ringMask, maskImage: ringMask, filter: 'blur(4px)', opacity: .65 }} />
      <span aria-hidden style={{ position: 'absolute', left: C - RR, top: C - RR, width: RR * 2, height: RR * 2, borderRadius: '50%', background: conic, WebkitMaskImage: ringMask, maskImage: ringMask, opacity: .85 }} />
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <defs>
          {FY_MONTHS.map((m, i) => { const [cx, cy] = fyPol(C, R - 18, i * SEG + SEG / 2); return (
            <radialGradient key={m.id} id={uid + i} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={R - ri}>
              <stop offset="0" stopColor={fyShade(m.c, .18)} /><stop offset=".6" stopColor={m.c} /><stop offset="1" stopColor={fyShade(m.c, -.18)} /></radialGradient>); })}
          {FY_MONTHS.map((m, i) => <mask key={m.id} id={uid + 'm' + i} maskUnits="userSpaceOnUse" x="0" y="0" width={size} height={size}><path d={shape(i)} fill="#fff" stroke="#fff" strokeWidth={2 * K} strokeLinejoin="round" /></mask>)}
          <linearGradient id={uid + 'gl'} gradientUnits="userSpaceOnUse" x1={C} y1={C - R} x2={C} y2={C + R}>
            <stop offset="0" stopColor="#fff" stopOpacity=".3" /><stop offset=".42" stopColor="#fff" stopOpacity="0" /><stop offset=".68" stopColor="#0A1030" stopOpacity="0" /><stop offset="1" stopColor="#0A1030" stopOpacity=".22" /></linearGradient>
          <radialGradient id={uid + 'rim'} gradientUnits="userSpaceOnUse" cx={C} cy={C} r={R}><stop offset={(R - K - 3) / R} stopColor="#fff" stopOpacity="0" /><stop offset={(R - 2) / R} stopColor="#fff" stopOpacity=".32" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <filter id={uid + 'gw'} x="-35%" y="-35%" width="170%" height="170%" colorInterpolationFilters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="8" result="b" /><feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .85 0" result="bc" /><feMerge><feMergeNode in="bc" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          {Object.entries(sArc).map(([id, d]) => <path key={id} id={uid + 'sp' + id} d={d} />)}
        </defs>
        {/* skillet mot sentrum */}
        <circle cx={C} cy={C} r={ri + 1} fill="none" stroke={night ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.7)'} strokeWidth="1" />
        {FY_MONTHS.map((m, i) => { const on = i === s, now = i === active, th = i * SEG + SEG / 2, [x, y] = fyPol(C, rm, th), [dx, dy] = fyPol(C, R - K - 8, th);
          return (
            <g key={m.id} onClick={(e) => tap(i, e)} role="button" aria-label={fyMonthName(m)} style={{ cursor: 'pointer', transform: on ? lift(i, 4) : 'none', transition: `transform ${ease}` }}>
              <path d={shape(i)} fill={`url(#${uid + i})`} stroke={`url(#${uid + i})`} strokeWidth={2 * K} strokeLinejoin="round" filter={on ? `url(#${uid}gw)` : undefined}
                style={{ opacity: on ? 1 : night ? .58 : .7, transition: `opacity ${ease}` }} />
              {/* lyset kommer ovenfra — én felles glans, og en myk lyskant langs ytterkanten */}
              <rect x="0" y="0" width={size} height={size} fill={`url(#${uid}gl)`} mask={`url(#${uid}m${i})`} pointerEvents="none" />
              <rect x="0" y="0" width={size} height={size} fill={`url(#${uid}rim)`} mask={`url(#${uid}m${i})`} pointerEvents="none" style={{ opacity: on ? 1 : .5, transition: `opacity ${ease}` }} />
              {now && <circle cx={dx} cy={dy} r="2.3" fill="#fff" pointerEvents="none" style={{ filter: 'drop-shadow(0 0 3px rgba(255,255,255,.9))', animation: reduce ? 'none' : 'fyBreathe 6s ease-in-out infinite' }} />}
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" pointerEvents="none"
                style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: '.1em', fill: night || on ? '#fff' : fyShade(m.c, -.58), opacity: on ? 1 : .9, transition: `fill ${ease}, opacity ${ease}` }}>{fyMonthName(m).toUpperCase()}</text>
            </g>); })}
        {/* årstidene — perle på kanten, navnet buet utenfor med god avstand */}
        {FY_SEASONS.map(([no, en, an], k) => { const [px, py] = fyPol(C, RR - .5, an), SC = FY_SEASON_C[k], gid = uid + 'ss' + k, pr = 8.5;
          return (<g key={no} pointerEvents="none">
            <radialGradient id={gid} cx="34%" cy="26%" r="80%"><stop offset="0" stopColor="#FFFFFF" /><stop offset=".6" stopColor={fyShade(SC, .9)} /><stop offset="1" stopColor={fyShade(SC, .7)} /></radialGradient>
            <circle cx={px} cy={py} r={pr + 4} fill={SC} opacity=".3" style={{ filter: 'blur(3px)' }} />
            <circle cx={px} cy={py} r={pr} fill={`url(#${gid})`} stroke="#fff" strokeWidth="1" />
            <FyLensGlyph id={FY_SEASON_G[k]} size={10.5} x={px} y={py} color={fyShade(SC, -.42)} op={1} sw={1.1} />
            <text style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: '.34em', fill: 'var(--ink)', opacity: .78 }}>
              <textPath href={'#' + uid + 'sp' + FY_SEASON_G[k]} startOffset="50%" textAnchor="middle">{tr(no, en)}</textPath></text>
          </g>); })}
      </svg>
      {/* sentrum — VIBE-merket i en mørk, rolig skål med lys bak; trykk viser månedens spørsmål */}
      <button onClick={onOrb} className="vibe-press" aria-label={tr('Månedens spørsmål', 'This month’s question')}
        style={{ position: 'absolute', left: C - cr, top: C - cr, width: cr * 2, height: cr * 2, borderRadius: '50%', border: 'none', padding: 0, cursor: 'pointer', display: 'grid', placeItems: 'center', overflow: 'hidden',
          background: night ? 'radial-gradient(circle at 50% 40%, #2A2452 0%, #16173A 64%, #0F1130 100%)' : `radial-gradient(circle at 50% 40%, #fff 0%, ${fyRgba(mc, .12)} 72%, ${fyRgba(mc, .26)} 100%)`,
          boxShadow: `0 0 0 1px ${night ? 'rgba(255,255,255,.12)' : 'rgba(255,255,255,.85)'}, inset 0 12px 26px rgba(0,0,0,${night ? .5 : .06}), inset 0 -2px 8px ${fyRgba(mc, .25)}, 0 12px 28px -12px ${fyRgba(mc, .7)}`, transition: `box-shadow 1.4s ${FY_EASE}, background 1.4s ${FY_EASE}` }}>
        <span aria-hidden style={{ position: 'absolute', inset: '18%', borderRadius: '50%', background: `radial-gradient(closest-side, rgba(255,255,255,.85), ${fyRgba(mc, .4)} 44%, rgba(142,111,208,.14) 72%, transparent)`,
          transform: glowOn ? 'scale(1.15)' : 'scale(1)', transition: `transform 1.2s ${FY_EASE}, background 1.4s ${FY_EASE}`, animation: reduce ? 'none' : 'fyBreathe 10s ease-in-out infinite' }} />
        {mark ? <img src={mark} alt="" style={{ position: 'relative', width: Math.round(cr * 1.3), height: 'auto', filter: 'drop-shadow(0 2px 8px rgba(20,30,90,.4))' }} />
          : typeof VvOrb !== 'undefined' && <VvOrb size={Math.round(cr * 1.5)} state={orbState} warm={.2} />}
      </button>
    </div>
  );
}

/* ---- MINIATYREN — liten ring, aktiv måned uthevet; valgt måned øverst ---- */
function FyMiniWheel({ size = 52, sel, active, onClick, style, stroke }) {
  const reduce = FY_REDUCE();
  const C = size / 2, w = stroke || Math.max(5, size * .14), r = C - w / 2 - 1, SEG = 30, gap = 3;
  const s = sel != null ? sel : active;
  const arc = (i) => { const [x0, y0] = fyPol(C, r, i * SEG + gap), [x1, y1] = fyPol(C, r, (i + 1) * SEG - gap); return `M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}`; };
  const [ax, ay] = fyPol(C, r, active * SEG + SEG / 2);
  return (
    <span onClick={onClick} role={onClick ? 'button' : undefined} className={onClick ? 'vibe-press' : undefined} style={Object.assign({ position: 'relative', width: size, height: size, flex: '0 0 auto', display: 'inline-block', cursor: onClick ? 'pointer' : 'default' }, style)}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={{ display: 'block', transform: `rotate(${-(s + .5) * SEG}deg)`, transition: reduce ? 'none' : `transform .8s ${FY_EASE}` }} aria-hidden>
        {FY_MONTHS.map((m, i) => <path key={m.id} d={arc(i)} fill="none" stroke={m.c} strokeWidth={i === s ? w : w - 2} strokeLinecap="round" opacity={i === s ? 1 : i <= active ? .8 : .42} style={{ transition: `stroke-width .6s ${FY_EASE}, opacity .6s` }} />)}
        <circle cx={ax} cy={ay} r={w * .22} fill="#fff" opacity=".95" />
      </svg>
      <span aria-hidden style={{ position: 'absolute', left: '50%', top: -3, transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '3.5px solid transparent', borderRight: '3.5px solid transparent', borderTop: `5px solid ${FY_GOLD}` }} />
    </span>
  );
}

Object.assign(window, { FyWheel, FyMonthWheel, FyMiniWheel, FyLensGlyph, FyLensIcon, fyPol });
