/* VIBE Final — det vanlige VIBE-merket (offisiell indigo/grønn) i høyoppløst, dybdeskygget utgave.
   Merket tegnes én gang på et lerret i full skjermoppløsning: alfakanalen blir et høydekart, så hver løkke får
   avrundet profil (myk nøkkellys oppe til venstre, spekulær stripe, svak nordlysfarget kant) og en myk skygge under.
   Lever: lander, puster i pustetempo, følger fingeren litt, snurrer én runde ved trykk (apiRef.current.spin()), og
   et lysglimt glir over merket med jevne mellomrom. Samme API som FiMark3D. Reserve: vanlig bilde med skygge. */
const fmhdClamp = (x) => Math.max(0, Math.min(1, x));
const fmhdBack = (x) => { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const fmhdSrc = () => (typeof window !== 'undefined' && window.VIBE_MARK_LIGHT) || 'vibe-final-offline/img-2.png';
const FMHD_FILL = .72;      // merket fyller 72 % av boksen, som 3D-lerretet

function fmhdBlur(src, w, h, r) {   // 3 × separabel boksuskarphet ≈ gauss
  let a = src, b = new Float32Array(w * h);
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < h; y++) { let s = 0; const o = y * w;
      for (let x = -r; x <= r; x++) s += a[o + Math.min(w - 1, Math.max(0, x))];
      for (let x = 0; x < w; x++) { b[o + x] = s / (2 * r + 1); s += a[o + Math.min(w - 1, x + r + 1)] - a[o + Math.max(0, x - r)]; } }
    const t = new Float32Array(w * h);
    for (let x = 0; x < w; x++) { let s = 0;
      for (let y = -r; y <= r; y++) s += b[Math.min(h - 1, Math.max(0, y)) * w + x];
      for (let y = 0; y < h; y++) { t[y * w + x] = s / (2 * r + 1); s += b[Math.min(h - 1, y + r + 1) * w + x] - b[Math.max(0, y - r) * w + x]; } }
    a = t;
  }
  return a;
}

/* bygger det belyste merket (med skygge) på et lerret W×W */
function fmhdBake(img, W, night) {
  const mw = Math.round(W * FMHD_FILL), mh = Math.round(mw * img.naturalHeight / img.naturalWidth);
  const ox = Math.round((W - mw) / 2), oy = Math.round((W - mh) / 2);
  const flat = document.createElement('canvas'); flat.width = W; flat.height = W;
  const fx = flat.getContext('2d'); fx.imageSmoothingQuality = 'high'; fx.drawImage(img, ox, oy, mw, mh);
  const id = fx.getImageData(0, 0, W, W), px = id.data, N = W * W;   // kaster ved tainted lerret → reserve
  const al = new Float32Array(N); for (let i = 0; i < N; i++) al[i] = px[i * 4 + 3] / 255;
  const half = mw * .0142, r = Math.max(1, Math.round(half * .62)), std = r;
  const hgt = fmhdBlur(al, W, W, r), k = 3.4 * std;
  const L = [-.52, -.62, .58], ll = Math.hypot(...L); L[0] /= ll; L[1] /= ll; L[2] /= ll;
  const Hh = [L[0], L[1], L[2] + 1], hl = Math.hypot(...Hh); Hh[0] /= hl; Hh[1] /= hl; Hh[2] /= hl;
  const T1 = [154, 240, 224], T2 = [180, 178, 247];
  const out = fx.createImageData(W, W), o = out.data;
  for (let y = 1; y < W - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x, a = px[i * 4 + 3]; if (!a) continue;
    const dx = (hgt[i + 1] - hgt[i - 1]) * .5 * k, dy = (hgt[i + W] - hgt[i - W]) * .5 * k;
    const nl = Math.hypot(dx, dy, 1), nx = -dx / nl, ny = -dy / nl, nz = 1 / nl;
    const dif = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]);
    const nh = Math.max(0, nx * Hh[0] + ny * Hh[1] + nz * Hh[2]);
    const spec = Math.pow(nh, 70) * .95 + Math.pow(nh, 14) * .16;
    const rim = Math.pow(1 - nz, 2.2) * (night ? .55 : .34), tm = fmhdClamp((nx + ny) * .5 + .5);
    const sh = .5 + .62 * dif;
    for (let c = 0; c < 3; c++) {
      const tint = T1[c] + (T2[c] - T1[c]) * tm;
      o[i * 4 + c] = Math.min(255, px[i * 4 + c] * sh + tint * rim + 255 * spec);
    }
    o[i * 4 + 3] = a;
  }
  const lit = document.createElement('canvas'); lit.width = W; lit.height = W; lit.getContext('2d').putImageData(out, 0, 0);
  /* skygge: myk, farget, litt under — og en tett kontaktskygge */
  const base = document.createElement('canvas'); base.width = W; base.height = W; const bx = base.getContext('2d');
  const shadow = (blur, dy, alpha) => {
    const s = document.createElement('canvas'); s.width = W; s.height = W; const sx = s.getContext('2d');
    sx.filter = `blur(${blur}px)`; sx.drawImage(flat, 0, 0); sx.filter = 'none';
    sx.globalCompositeOperation = 'source-in'; sx.fillStyle = night ? '#05081A' : '#1E2F7A'; sx.fillRect(0, 0, W, W);
    bx.globalAlpha = alpha; bx.drawImage(s, 0, dy); bx.globalAlpha = 1;
  };
  shadow(W * .022, W * .034, night ? .5 : .26); shadow(W * .006, W * .009, night ? .4 : .2);
  bx.drawImage(lit, 0, 0);
  return { base, lit };
}

/* bildet lastes og merket bakes én gang per oppløsning — splashen kan starte presist uten å vente */
const FMHD_CACHE = {};
let fmhdImg = null;
function fmhdLoad() {
  if (fmhdImg) return fmhdImg;
  fmhdImg = new Promise((res, rej) => { const im = new Image(); im.decoding = 'async'; im.onload = () => res(im); im.onerror = rej; im.src = fmhdSrc(); });
  return fmhdImg;
}
const fmhdRes = (size) => Math.max(640, Math.min(1400, Math.round(size * Math.min(window.devicePixelRatio || 1, 3) * 1.25)));
function fmhdGet(W, night) {
  const key = W + '|' + (night ? 1 : 0);
  if (!FMHD_CACHE[key]) FMHD_CACHE[key] = fmhdLoad().then(im => fmhdBake(im, W, night));
  return FMHD_CACHE[key];
}
/* flat = det vanlige indigo-merket uten lys, profil eller skygge — tegnet rett fra kildebildet i full oppløsning */
function fmhdBakeFlat(img, W) {
  const mw = Math.round(W * FMHD_FILL), mh = Math.round(mw * img.naturalHeight / img.naturalWidth);
  let src = img, sw = img.naturalWidth, sh = img.naturalHeight;
  while (sw / 2 >= mw) { const n = document.createElement('canvas'); n.width = Math.round(sw / 2); n.height = Math.round(sh / 2);
    const x = n.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, n.width, n.height); src = n; sw = n.width; sh = n.height; }
  const c = document.createElement('canvas'); c.width = c.height = W; const cx = c.getContext('2d');
  cx.imageSmoothingEnabled = true; cx.imageSmoothingQuality = 'high'; cx.drawImage(src, Math.round((W - mw) / 2), Math.round((W - mh) / 2), mw, mh);
  return { base: c, lit: c };
}
const fmhdResFlat = (size) => Math.max(1024, Math.min(1960, Math.round(size * Math.min(window.devicePixelRatio || 1, 3) * 2)));
function fmhdGetFlat(W) {
  const key = W + '|flat';
  if (!FMHD_CACHE[key]) FMHD_CACHE[key] = fmhdLoad().then(im => fmhdBakeFlat(im, W));
  return FMHD_CACHE[key];
}
if (typeof window !== 'undefined') setTimeout(() => { fmhdGet(fmhdRes(280), false).catch(() => {}); }, 0);

function FiMarkHD({ size = 280, assemble = true, glow = 1, night = false, flat = false, tiltRef, apiRef, reduce, onFail, style }) {
  const cvRef = React.useRef(null), wrapRef = React.useRef(null);
  const [failed, setFailed] = React.useState(false);
  const G = React.useRef({ glow }); G.current.glow = glow;
  React.useEffect(() => {
    const cv = cvRef.current; if (!cv) return;
    let dead = false, raf = 0;
    const W = flat ? fmhdResFlat(size) : fmhdRes(size);
    cv.width = cv.height = W;
    const ctx = cv.getContext('2d');
    const tmp = document.createElement('canvas'); tmp.width = tmp.height = W; const tx = tmp.getContext('2d');
    const spin = { x: 0, v: 0, to: 0 }, tilt = { x: 0, y: 0 };
    if (apiRef) apiRef.current = { spin: () => { spin.to += Math.PI * 2; } };
    let B = null, T0 = 0, last = 0, nextGlint = flat ? Infinity : assemble ? .95 : 2;
    const glint = (g) => {   // lysglimt: skrå lysstripe som bare treffer merket
      tx.globalCompositeOperation = 'source-over'; tx.clearRect(0, 0, W, W); tx.drawImage(B.lit, 0, 0);
      tx.globalCompositeOperation = 'source-in';
      const c = -W * .4 + g * W * 1.8, gr = tx.createLinearGradient(c - W * .16, c - W * .3, c + W * .16, c + W * .3);
      gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      tx.fillStyle = gr; tx.fillRect(0, 0, W, W);
      ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(tmp, 0, 0); ctx.globalCompositeOperation = 'source-over';
    };
    const paint = (g) => { ctx.clearRect(0, 0, W, W); ctx.drawImage(B.base, 0, 0); if (g != null) glint(g); };
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (window.__fiScrolling) { last = now; return; }
      const t = (now - T0) / 1000, dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
      const kin = assemble ? fmhdBack(fmhdClamp((t - .05) / 1.05)) : 1, op = assemble ? fmhdClamp(t / .5) : 1;
      const tt = (tiltRef && tiltRef.current) || { x: 0, y: 0 }, b = 1 - Math.exp(-dt * 4);
      tilt.x += (tt.x - tilt.x) * b; tilt.y += (tt.y - tilt.y) * b;
      spin.v += ((spin.to - spin.x) * 38 - spin.v * 11) * dt; spin.x += spin.v * dt;
      const br = Math.sin(t * Math.PI * 2 / 7 - Math.PI / 2) * .5 + .5;     // 3 s inn / 4 s ut ≈ ett pust per 7 s
      const sc = (.9 + .1 * kin) * (1 + .018 * br), rot = spin.x * 180 / Math.PI + tilt.x * 4 + Math.sin(t * .42) * 1.6;
      const w = wrapRef.current;
      if (w) { w.style.opacity = op; w.style.transform = `translate3d(${tilt.x * 4}px, ${tilt.y * 3 + Math.sin(t * .9) * 2.4}px, 0) rotate(${rot}deg) scale(${sc})`; }
      let g = null; if (t > nextGlint) { g = (t - nextGlint) / 1.1; if (g >= 1) { nextGlint = t + 23.2; g = null; paint(null); } }
      if (g != null) paint(g);
    };
    (flat ? fmhdGetFlat(W) : fmhdGet(W, night)).then((b) => {
      if (dead) return; B = b;
      paint(null); T0 = performance.now();
      if (reduce) { const w = wrapRef.current; if (w) { w.style.opacity = 1; w.style.transform = 'none'; } return; }
      raf = requestAnimationFrame(frame);
    }).catch(() => { if (!dead) { setFailed(true); onFail && onFail(); } });
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden && B && !reduce) { last = 0; raf = requestAnimationFrame(frame); } };
    document.addEventListener('visibilitychange', vis);
    return () => { dead = true; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', vis); };
  }, [night, flat]);
  const aura = night ? 'radial-gradient(closest-side, rgba(150,232,210,.38), rgba(182,212,244,.22) 50%, transparent)' : 'radial-gradient(closest-side, rgba(255,255,255,.75), rgba(182,212,244,.28) 55%, transparent)';
  return (
    <div aria-hidden style={{ position: 'relative', width: size, height: size, ...style }}>
      <span style={{ position: 'absolute', inset: '14%', borderRadius: '50%', background: aura, opacity: Math.min(1, glow * 1.4), transition: 'opacity 1.2s ease', pointerEvents: 'none' }} />
      <div ref={wrapRef} style={{ position: 'absolute', inset: 0, opacity: reduce || !assemble ? 1 : 0, willChange: 'transform', backfaceVisibility: 'hidden' }}>
        {failed ? <img src={fmhdSrc()} alt="" style={{ position: 'absolute', left: `${(1 - FMHD_FILL) * 50}%`, top: `${(1 - FMHD_FILL) * 50}%`, width: `${FMHD_FILL * 100}%`, height: 'auto', filter: flat ? 'none' : 'drop-shadow(0 8px 12px rgba(30,47,122,.28))' }} />
          : <canvas ref={cvRef} style={{ width: '100%', height: '100%', display: 'block' }} />}
      </div>
    </div>);
}


/* Orbens merke (Vibe Final): samme bakte, dybdeskyggede logo som splashen — tegnet skarpt i skjermoppløsning
   (trinnvis nedskalering, ingen uskarphet), på en liten perlehvit linse så de offisielle fargene aldri kolliderer med orbens glass. */
(function () {
  if (typeof document === 'undefined' || document.getElementById('fiom-kf')) return;
  const st = document.createElement('style'); st.id = 'fiom-kf';
  st.textContent = '@keyframes fiomIdle{0%,100%{transform:scale(1)}50%{transform:scale(1.035)}}@keyframes fiomHint{0%,100%{transform:scale(1)}45%{transform:scale(1.12)}}'
    + '@media (prefers-reduced-motion: reduce){.fiom-a{animation:none!important}}';
  document.head.appendChild(st);
})();
function fmhdDown(src, w) {   // halver til nær målet, så siste steg er ≤2× — skarpt uten aliasing
  let c = src;
  while (c.width / 2 >= w * 1.0001 && c.width / 2 >= w) {
    const n = document.createElement('canvas'); n.width = n.height = Math.round(c.width / 2);
    const x = n.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, n.width, n.height); c = n;
  }
  return c;
}
function FiOrbMark({ size = 32, open, hint, idle, lens = true }) {
  const ref = React.useRef(null);
  const box = Math.round(size / FMHD_FILL);
  React.useEffect(() => {
    let dead = false; const cv = ref.current; if (!cv) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3), px = Math.round(box * dpr);
    cv.width = cv.height = px;
    fmhdGet(fmhdRes(280), false).then((B) => {
      if (dead) return;
      const d = fmhdDown(B.lit, px), x = cv.getContext('2d');
      x.clearRect(0, 0, px, px); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(d, 0, 0, px, px);
    }).catch(() => {});
    return () => { dead = true; };
  }, [box]);
  const anim = hint ? 'fiomHint .8s cubic-bezier(.42,0,.18,1) 2' : idle ? 'fiomIdle 8.5s cubic-bezier(.42,0,.18,1) 1.4s infinite' : 'none';
  return (
    <span aria-hidden style={{ position: 'relative', display: 'block', width: size, height: size }}>
      {lens && <span style={{ position: 'absolute', left: '50%', top: '50%', width: size * 1.22, height: size * 1.22, margin: `${-size * .61}px 0 0 ${-size * .61}px`, borderRadius: '50%',
        background: 'radial-gradient(closest-side, rgba(255,255,255,.95) 0%, rgba(255,255,255,.82) 52%, rgba(255,255,255,.35) 80%, rgba(255,255,255,0) 100%)',
        opacity: open ? 0 : 1, transition: 'opacity .5s cubic-bezier(.42,0,.18,1)' }} />}
      <span className="fiom-a" style={{ position: 'absolute', inset: 0, animation: open ? 'none' : anim, opacity: open ? .14 : 1, transition: 'opacity .55s cubic-bezier(.42,0,.18,1)' }}>
        <canvas ref={ref} style={{ position: 'absolute', left: (size - box) / 2, top: (size - box) / 2, width: box, height: box, display: 'block' }} />
      </span>
    </span>);
}
Object.assign(window, { FiMarkHD, FiOrbMark });
