/* VIBE Final — «Grunnleggende»: sju animerte steg.
   Intro · 1 Sikkerhet og sted · 2 Sitte- og liggestillinger · 3 Tilstedeværelse i kroppen ·
   4 Finn din naturlige pust · 5 Sansemeditasjon · 6 Verdier · 7 Søvn og dyp hvile · Fullført.
   Bevegelse: lande, oppløse, stige, stilne. Pustetempo-easing. Respekterer reduced motion. */
const FB_EASE = 'cubic-bezier(.42,0,.18,1)';
const fbReduce = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fbMix = (c, p) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
const fbEase = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
function useFbClock(on = true, key) {
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    setT(0);
    if (!on || fbReduce()) return;
    let r, t0 = performance.now();
    const f = (n) => { setT((n - t0) / 1000); r = requestAnimationFrame(f); };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, [on, key]);
  return t;
}
const FB_STEPS = [
  { k: 'safe', c: '#4FB8A0', t: ['Sikkerhet og sted', 'Safety and place'], d: ['Finn et sted der kroppen kan senke skuldrene. Du bestemmer tempoet, og du kan stoppe når som helst.', 'Find a place where your body can drop its shoulders. You set the pace, and you can stop at any time.'] },
  { k: 'pose', c: '#6F9AD8', t: ['Sitte- og liggestillinger', 'Sitting and lying positions'], d: ['Velg en stilling som er stødig og behagelig. Lang rygg, myk kjeve.', 'Choose a position that is steady and comfortable. Long spine, soft jaw.'] },
  { k: 'body', c: '#8E6FD0', t: ['Tilstedeværelse i kroppen', 'Presence in the body'], d: ['Følg lyset gjennom kroppen. Du trenger ikke endre noe, bare legge merke til det som er der.', 'Follow the light through the body. Nothing needs to change, just notice what is there.'] },
  { k: 'breath', c: '#3FA7BE', t: ['Finn din naturlige pust', 'Find your natural breath'], d: ['Ikke styr pusten. Følg den inn, og la den gå ut av seg selv.', 'Don’t steer the breath. Follow it in, and let it leave on its own.'] },
  { k: 'senses', c: '#C477B4', t: ['Sansemeditasjon', 'Sense meditation'], d: ['Kjenn verden gjennom kroppen, én sans om gangen.', 'Feel the world through the body, one sense at a time.'] },
  { k: 'values', c: '#D4849C', t: ['Verdier', 'Values'], d: ['Velg det du vil bære med deg. Kompasset peker dit du vender oppmerksomheten.', 'Choose what you want to carry with you. The compass points where you turn your attention.'] },
  { k: 'rest', c: '#E39A62', t: ['Søvn og dyp hvile', 'Sleep and deep rest'], d: ['Ta med deg det du valgte, og la dagen stilne.', 'Bring what you chose, and let the day grow still.'] },
];
const FB_N = FB_STEPS.length;

/* ---------- felles biter ---------- */
const fbDome = (c, s) => ({ width: s, height: s, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', position: 'relative',
  background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
  boxShadow: `0 10px 20px -8px ${fbMix(c, 70)}, 0 2px 5px rgba(20,28,48,.14), inset 0 1.5px 0 #fff, inset 0 -3px 6px ${fbMix(c, 22)}` });
const fbGlassBtn = (c, on) => ({ cursor: 'pointer', fontFamily: 'var(--font-ui)', borderRadius: 20, transition: `all .5s ${FB_EASE}`,
  background: on ? `radial-gradient(120% 90% at 50% 100%, ${fbMix(c, 22)}, transparent 70%), color-mix(in srgb, var(--surface) 88%, transparent)` : 'color-mix(in srgb, var(--surface) 92%, transparent)',
  border: on ? `1px solid color-mix(in srgb, ${c} 50%, #fff)` : '1px solid rgba(255,255,255,.78)',
  boxShadow: `0 20px 32px -18px ${fbMix(c, on ? 90 : 55)}, 0 8px 16px -10px rgba(16,28,60,.26), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -2px 4px rgba(120,110,170,.1)`,
  transform: on ? 'translateY(-2px)' : 'none' });

/* ---------- 1 · SIKKERHET OG STED — kuppelen bygges av det du har på plass ---------- */
const FB_SAFE = [['Et rolig sted', 'A quiet place', 'house'], ['Mobilen på stille', 'Phone on silent', 'bell-off'], ['Noe mykt under deg', 'Something soft beneath you', 'layers'], ['Du kan stoppe når som helst', 'You can stop anytime', 'hand']];
function FbSafeStage2D({ on, c }) {
  const n = on.filter(Boolean).length, full = n === 4;
  const W = 260, H = 230, cx = 130, gy = 178, R = 94;
  const orbY = gy - 62;
  const pt = (deg) => [cx + R * Math.cos(deg * Math.PI / 180), gy - R * Math.sin(deg * Math.PI / 180)];
  const arcs = [0, 1, 2, 3].map(k => { const [x0, y0] = pt(180 - k * 45), [x1, y1] = pt(180 - (k + 1) * 45); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; });
  const nodes = [0, 1, 2, 3, 4].map(k => pt(180 - k * 45));
  const motes = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <div style={{ position: 'relative', width: W, height: H }}>
      {/* plattformen — glassdisk med dyp skygge i stegfargen */}
      <span aria-hidden style={{ position: 'absolute', left: cx - 118, top: gy - 8, width: 236, height: 44, borderRadius: '50%', background: fbMix(c, 45), filter: 'blur(18px)', opacity: .55 + n * .1, transition: `opacity 1s ${FB_EASE}` }} />
      <span aria-hidden style={{ position: 'absolute', left: cx - 112, top: gy - 22, width: 224, height: 46, borderRadius: '50%',
        background: `radial-gradient(60% 70% at 50% 35%, rgba(255,255,255,.95), rgba(255,255,255,.55) 55%, ${fbMix(c, 30)} 100%)`,
        border: '1px solid rgba(255,255,255,.9)', boxShadow: `0 14px 26px -10px ${fbMix(c, 80)}, inset 0 -6px 12px ${fbMix(c, 30)}, inset 0 2px 0 #fff` }} />
      {[0, 1].map(k => <span key={k} aria-hidden style={{ position: 'absolute', left: cx - (70 + k * 26), top: gy - 12 - k * 3, width: (70 + k * 26) * 2, height: 26 + k * 6, borderRadius: '50%', border: `1.5px solid ${fbMix(c, 40 - k * 14)}`, animation: `fbGround 6s ${FB_EASE} ${k * 1.5}s infinite` }} />)}
      {/* refleksjon av orben i plattformen */}
      <span aria-hidden style={{ position: 'absolute', left: cx - 30, top: gy - 8, width: 60, height: 14, borderRadius: '50%', background: fbMix(c, 60), filter: 'blur(6px)', opacity: .7, animation: `fbRefl 6s ${FB_EASE} infinite`, willChange: 'transform' }} />

      {/* kuppelen — glass som fylles etter hvert som du har det du trenger */}
      <span aria-hidden style={{ position: 'absolute', left: cx - R, top: gy - R, width: R * 2, height: R, borderRadius: `${R}px ${R}px 0 0`, overflow: 'hidden',
        background: `radial-gradient(90% 120% at 50% 100%, ${fbMix(c, full ? 34 : 8 + n * 5)}, transparent 70%), linear-gradient(180deg, rgba(255,255,255,${(.08 + n * .06).toFixed(2)}), rgba(255,255,255,0))`,
        boxShadow: `inset 0 2px 0 rgba(255,255,255,${(.2 + n * .15).toFixed(2)}), inset 10px 0 20px -12px rgba(255,255,255,.8), inset -10px 0 20px -12px rgba(255,255,255,.6)`,
        transition: `all 1.2s ${FB_EASE}` }}>
        {full && <span style={{ position: 'absolute', top: 0, bottom: 0, width: '40%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.55), transparent)', animation: `fbSheen 3.6s ${FB_EASE} .3s infinite` }} />}
        {motes.slice(0, n * 2).map(k => <span key={k} style={{ position: 'absolute', left: (18 + (k * 37) % 64) + '%', bottom: 4, width: 4 + (k % 2) * 2, height: 4 + (k % 2) * 2, borderRadius: '50%', background: '#fff', boxShadow: `0 0 8px ${c}, 0 0 2px #fff`, animation: `fbMote ${4 + (k % 3)}s ${FB_EASE} ${k * .55}s infinite` }} />)}
      </span>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <defs><linearGradient id="fbArc" x1="0" x2="1"><stop offset="0" stopColor="#96E8D2" /><stop offset=".5" stopColor={c} /><stop offset="1" stopColor="#B6D4F4" /></linearGradient></defs>
        <path d={`M${cx - R} ${gy} A${R} ${R} 0 0 1 ${cx + R} ${gy}`} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
        {arcs.map((d, k) => <path key={k} d={d} fill="none" stroke="url(#fbArc)" strokeWidth="6" strokeLinecap="round" style={{ strokeDasharray: 80, strokeDashoffset: on[k] ? 0 : 80, transition: `stroke-dashoffset 1.2s ${FB_EASE}`, filter: `drop-shadow(0 0 7px ${fbMix(c, 80)})` }} />)}
      </svg>
      {nodes.map(([x, y], k) => { const lit = (k > 0 && on[k - 1]) || (k < 4 && on[k]);
        return <span key={k} aria-hidden style={{ position: 'absolute', left: x - 7, top: y - 7, width: 14, height: 14, borderRadius: '50%', background: lit ? '#fff' : 'rgba(255,255,255,.55)', border: `2px solid ${lit ? c : 'rgba(255,255,255,.7)'}`,
          boxShadow: lit ? `0 0 0 4px ${fbMix(c, 18)}, 0 0 14px ${c}` : '0 2px 4px rgba(20,28,48,.12)', transform: lit ? 'scale(1.15)' : 'scale(.85)', transition: `all .8s ${FB_EASE}` }} />; })}

      {/* deg — en glassorb som hviler og puster (CSS, kompositor) */}
      <div style={{ position: 'absolute', inset: 0, animation: `fbBob 6s ${FB_EASE} infinite`, willChange: 'transform', pointerEvents: 'none' }}>
      <span aria-hidden style={{ position: 'absolute', left: cx - 44, top: orbY - 44, width: 88, height: 88, borderRadius: '50%', background: `radial-gradient(circle, ${fbMix(c, full ? 55 : 32)}, transparent 68%)`, transition: `background 1s ${FB_EASE}` }} />
      <span style={{ position: 'absolute', left: cx - 25, top: orbY - 25, width: 50, height: 50, borderRadius: '50%',
        background: `radial-gradient(120% 120% at 30% 22%, #FFFFFF 0%, #F4FBF9 40%, ${fbMix(c, 60)} 100%)`,
        boxShadow: `0 16px 26px -10px ${fbMix(c, 90)}, 0 4px 10px rgba(20,28,48,.16), inset 0 2px 0 #fff, inset 0 -6px 12px ${fbMix(c, 40)}` }}>
        <span style={{ position: 'absolute', left: 11, top: 8, width: 14, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,.95)', filter: 'blur(1px)' }} />
      </span>
      {full && [0, 1].map(k => <span key={k} aria-hidden style={{ position: 'absolute', left: cx - 25, top: orbY - 25, width: 50, height: 50, borderRadius: '50%', border: `1.5px solid ${c}`, animation: `fbPulse 3s ${FB_EASE} ${k * 1.5}s infinite` }} />)}
      </div>
    </div>
  );
}
/* 3D-versjon: ekte glasskuppel (WebGL, raymarching). Fire glassblader står åpne som en lotus rundt deg (orben).
   Hvert valg du krysser av, folder sitt blad opp og inn — plassert som knappene under: øverste rad = bakerste blader.
   Ikonene står ved foten av hvert blad og følger kameraet. Når alle fire er på plass, lukkes kuppelen og lyset fyller den. */
const FBS_W = 300, FBS_H = 230, FBS_FL = 1.5, FBS_TA = .38, FBS_D = 3.5, FBS_OPEN = 1.0, FBS_PR = 1.12;
const FBS_PHI = [Math.PI * 1.25, Math.PI * 1.75, Math.PI * .75, Math.PI * .25];
const FBS_FS = `
precision highp float;
uniform vec2 u_res; uniform vec3 u_ro; uniform vec4 u_cb; uniform vec4 u_sb; uniform vec4 u_k;
uniform float u_full; uniform vec3 u_c; uniform float u_bob; uniform float u_sweep; uniform float u_pulse;
const float R = .86; const float TH = .011; const float PR = 1.12; const float PH = .12; const float RR = .05;
const float SA = .70711; const float SAL = .68835; const float CAL = .72537;
const float FL = ${FBS_FL}; const vec3 TA = vec3(0., ${FBS_TA}, 0.);
float sdPlat(vec3 p){ vec2 q = vec2(length(p.xz) - (PR - RR), abs(p.y + PH * .5) - (PH * .5 - RR)); return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - RR; }
float sdOrb(vec3 p){ return length(p - vec3(0., .4 + u_bob, 0.)) - .24; }
float petal(vec3 p, vec2 u, float cb, float sb, out float edge){
  float lr = dot(p.xz, u), lt = dot(p.xz, vec2(-u.y, u.x));
  vec2 q = vec2(lr - R, p.y);
  q = vec2(q.x * cb - q.y * sb, q.x * sb + q.y * cb);
  lr = q.x + R;
  float sh = abs(length(vec3(lr, q.y, lt)) - R) - TH;
  edge = max(-lr * SAL + abs(lt) * CAL, -q.y);
  return max(sh, edge) - .002;
}
float glassD(vec3 p, out float gi, out float ge){
  float e, d, best; gi = 0.;
  best = petal(p, vec2(-SA, -SA), u_cb.x, u_sb.x, e); ge = e;
  d = petal(p, vec2(SA, -SA), u_cb.y, u_sb.y, e); if (d < best) { best = d; gi = 1.; ge = e; }
  d = petal(p, vec2(-SA, SA), u_cb.z, u_sb.z, e); if (d < best) { best = d; gi = 2.; ge = e; }
  d = petal(p, vec2(SA, SA), u_cb.w, u_sb.w, e); if (d < best) { best = d; gi = 3.; ge = e; }
  return best;
}
float gOnly(vec3 p){ float a, b; return glassD(p, a, b); }
float opq(vec3 p){ return min(sdPlat(p), sdOrb(p)); }
vec3 nG(vec3 p){ const vec2 e = vec2(.0015, -.0015); return normalize(e.xyy * gOnly(p + e.xyy) + e.yyx * gOnly(p + e.yyx) + e.yxy * gOnly(p + e.yxy) + e.xxx * gOnly(p + e.xxx)); }
vec3 nO(vec3 p){ const vec2 e = vec2(.0015, -.0015); return normalize(e.xyy * opq(p + e.xyy) + e.yyx * opq(p + e.yyx) + e.yxy * opq(p + e.yxy) + e.xxx * opq(p + e.xxx)); }
vec3 env(vec3 r){
  vec3 c = mix(vec3(.80, .86, .96), vec3(.97, .98, 1.), smoothstep(-.2, .7, r.y));
  return c + smoothstep(.62, .92, dot(r, normalize(vec3(-.4, .8, .45)))) * .5;
}
void main(){
  vec2 uv = (gl_FragCoord.xy - .5 * u_res) / u_res.y;
  vec3 ro = u_ro; vec3 ww = normalize(TA - ro); vec3 uu = normalize(cross(ww, vec3(0., 1., 0.))); vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + FL * ww);
  vec3 L = normalize(vec3(-.45, .85, .5));
  vec3 acc = vec3(0.); float tr = 1.;
  float km = (clamp(u_k.x, 0., 1.) + clamp(u_k.y, 0., 1.) + clamp(u_k.z, 0., 1.) + clamp(u_k.w, 0., 1.)) * .25;
  vec3 oc = ro - vec3(0., .45, 0.); float b = dot(oc, rd); float h = b * b - dot(oc, oc) + 2.9;
  if (h > 0.) {
    h = sqrt(h); float t = max(-b - h, 0.), tmax = -b + h; float inG = 0., hits = 0.;
    for (int i = 0; i < 110; i++) {
      vec3 p = ro + rd * t;
      float gi, ge; float dg = glassD(p, gi, ge); float dp = opq(p);
      if (dp < .0012) {
        vec3 n = nO(p);
        float dif = clamp(dot(n, L) * .5 + .5, 0., 1.); dif *= dif;
        vec3 hv = normalize(L - rd); float nh = max(dot(n, hv), 0.);
        float fr = pow(1. - clamp(dot(n, -rd), 0., 1.), 3.);
        vec3 col;
        if (sdOrb(p) < sdPlat(p)) {
          vec3 base = mix(vec3(.97, .99, 1.), mix(u_c, vec3(1.), .4), smoothstep(.35, -.9, n.y) * .9);
          col = base * (.62 + .45 * dif);
          col += fr * mix(env(reflect(rd, n)), u_c, .45) * .55;
          col += pow(nh, 90.) * 1.1 + pow(nh, 12.) * .12;
          col += u_c * (.06 + .26 * u_full * u_pulse) * (1. - fr);
        } else {
          float r = length(p.xz); float top = smoothstep(.6, .9, n.y);
          vec3 base = mix(vec3(.84, .86, .95), mix(vec3(.99, .99, 1.), vec3(.90, .92, .98), smoothstep(.15, PR, r)), top);
          float kk = clamp(p.x < 0. ? (p.z < 0. ? u_k.x : u_k.z) : (p.z < 0. ? u_k.y : u_k.w), 0., 1.);
          float dr = abs(r - R);
          float ring = (1. - smoothstep(.008, .022, dr)) * top;
          base = mix(base, mix(vec3(.80, .83, .93), u_c, kk), ring);
          float sh = exp(-r * r * 7.) * top;
          base *= 1. - .16 * sh * (1. - u_full * .6);
          col = base * (.7 + .34 * dif);
          col += u_c * (exp(-dr * 26.) * top * kk * .32 + sh * u_full * .24 + (1. - top) * km * .12);
          col += fr * env(reflect(rd, n)) * .35 + pow(nh, 40.) * .22 * top;
        }
        acc += tr * min(col, vec3(1.)); tr = 0.; break;
      }
      if (inG > .5) {
        if (dg > .0015) inG = 0.;
        t += min(max(-dg, 0.) + .004, max(dp, .0015));
      } else if (dg < .0012 && hits < 4.) {
        vec3 n = nG(p); float cv = abs(dot(n, rd));
        float fr = .04 + .96 * pow(1. - cv, 4.);
        vec3 rf = reflect(rd, n * sign(-dot(n, rd)));
        float kk = clamp(gi < .5 ? u_k.x : gi < 1.5 ? u_k.y : gi < 2.5 ? u_k.z : u_k.w, 0., 1.);
        float vis = mix(.6, 1., kk);
        float eg = exp(ge * 70.);
        float sp = pow(max(dot(rf, L), 0.), 70.) * 1.3;
        vec3 gc = mix(mix(vec3(1.), u_c, .2 + .45 * kk), env(rf), clamp(fr * 1.1, 0., .8)) + u_c * u_full * .1;
        gc = mix(gc, mix(u_c, vec3(1.), .25 - .2 * kk), clamp(eg * (.4 + .4 * kk), 0., 1.));
        float sw = u_full * exp(-pow((p.x * .8 + p.y * .9 - u_sweep) * 5., 2.));
        float ga = clamp((.1 + .85 * fr + .75 * eg) * vis + sw * .22, 0., .92);
        float sa = clamp(sp * vis + sw * .3, 0., 1.);
        gc = mix(gc, vec3(1.), sa); ga = clamp(ga + sa * (1. - ga), 0., .95);
        acc += tr * ga * gc; tr *= 1. - ga;
        inG = 1.; hits += 1.; t += .004;
      } else {
        t += max(min(hits < 4. ? abs(dg) : 1e3, dp) * .92, .001);
      }
      if (t > tmax || tr < .02) break;
    }
  }
  gl_FragColor = vec4(acc, 1. - tr);
}`;
const fbsHex = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const fbsCam = (yaw, el) => [FBS_D * Math.cos(el) * Math.sin(yaw), FBS_TA + FBS_D * Math.sin(el), FBS_D * Math.cos(el) * Math.cos(yaw)];
function fbsProject(P, ro) {
  let w = [-ro[0], FBS_TA - ro[1], -ro[2]]; const wl = Math.hypot(w[0], w[1], w[2]); w = w.map(v => v / wl);
  let u = [-w[2], 0, w[0]]; const ul = Math.hypot(u[0], u[2]); u = u.map(v => v / ul);
  const v = [-u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1]];
  const q = [P[0] - ro[0], P[1] - ro[1], P[2] - ro[2]];
  const x = q[0] * u[0] + q[2] * u[2], y = q[0] * v[0] + q[1] * v[1] + q[2] * v[2], z = q[0] * w[0] + q[1] * w[1] + q[2] * w[2];
  return [FBS_W / 2 + x / z * FBS_FL * FBS_H, FBS_H / 2 - y / z * FBS_FL * FBS_H, z];
}
function FbSafe3D({ on, setOn, c, onFail }) {
  const cvRef = React.useRef(null), bRef = React.useRef([]), shRef = React.useRef(null);
  const onRef = React.useRef(on); onRef.current = on;
  const tilt = React.useRef({ x: 0, y: 0 }), redraw = React.useRef(null);
  const reduce = fbReduce();
  React.useEffect(() => { redraw.current && redraw.current(); }, [on]);
  React.useEffect(() => {
    const cv = cvRef.current; if (!cv) return;
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.FM3_PRESERVE });
    if (!gl) { onFail(); return; }
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn('FbSafe3D', gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FBS_FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { onFail(); return; }
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['u_res', 'u_ro', 'u_cb', 'u_sb', 'u_k', 'u_full', 'u_c', 'u_bob', 'u_sweep', 'u_pulse'].forEach(k => { U[k] = gl.getUniformLocation(pr, k); });
    const k = Math.max(1.5, Math.min(window.devicePixelRatio || 1, 2));
    cv.width = Math.round(FBS_W * k); cv.height = Math.round(FBS_H * k);
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.u_res, cv.width, cv.height);
    const rgb = fbsHex(c); gl.uniform3f(U.u_c, rgb[0], rgb[1], rgb[2]); gl.clearColor(0, 0, 0, 0);
    const S = onRef.current.map(v => ({ x: v ? 1 : 0, v: 0 }));
    let full = onRef.current.every(Boolean) ? 1 : 0;
    const tl = { x: 0, y: 0 }, T0 = performance.now(); let raf = 0, last = 0, busy = true;
    const W2 = 52, Z2 = 2 * .58 * Math.sqrt(52);
    const draw = (now) => {
      const t = (now - T0) / 1000, dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
      busy = false;
      S.forEach((s, i) => { const tg = onRef.current[i] ? 1 : 0;
        if (reduce) { s.x = tg; s.v = 0; return; }
        s.v += ((tg - s.x) * W2 - Z2 * s.v) * dt; s.x += s.v * dt;
        if (Math.abs(s.v) > .002 || Math.abs(tg - s.x) > .002) busy = true; });
      const ft = onRef.current.every(Boolean) ? 1 : 0;
      full = reduce ? ft : full + (ft - full) * (1 - Math.exp(-dt * 2.2)); if (Math.abs(ft - full) > .01) busy = true;
      const T = tilt.current, bb = 1 - Math.exp(-dt * 4); tl.x += (T.x - tl.x) * bb; tl.y += (T.y - tl.y) * bb;
      if (Math.abs(T.x - tl.x) + Math.abs(T.y - tl.y) > .01) busy = true;
      const live = !reduce;
      const ro = fbsCam((live ? .24 * Math.sin(t * .3) : 0) + tl.x * .38, .34 + (live ? .035 * Math.sin(t * .23 + 1) : 0) - tl.y * .08 - .04);
      const bs = S.map(s => (1 - s.x) * FBS_OPEN);
      gl.uniform3f(U.u_ro, ro[0], ro[1], ro[2]);
      gl.uniform4f(U.u_cb, Math.cos(bs[0]), Math.cos(bs[1]), Math.cos(bs[2]), Math.cos(bs[3]));
      gl.uniform4f(U.u_sb, Math.sin(bs[0]), Math.sin(bs[1]), Math.sin(bs[2]), Math.sin(bs[3]));
      gl.uniform4f(U.u_k, S[0].x, S[1].x, S[2].x, S[3].x);
      gl.uniform1f(U.u_full, full); gl.uniform1f(U.u_bob, live ? .022 * Math.sin(t * .9) : 0);
      gl.uniform1f(U.u_sweep, live ? -2.2 + (t * .9) % 5 : -9); gl.uniform1f(U.u_pulse, live ? .5 + .5 * Math.sin(t * 1.1) : .6);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      FBS_PHI.forEach((ph, i) => { const el = bRef.current[i]; if (!el) return;
        const P = fbsProject([Math.cos(ph) * (FBS_PR + .02), -.06, Math.sin(ph) * (FBS_PR + .02)], ro), sc = 3.1 / P[2];
        el.style.transform = `translate3d(${(P[0] - 13).toFixed(1)}px,${(P[1] - 13).toFixed(1)}px,0) scale(${sc.toFixed(3)})`; });
      if (shRef.current) { const P = fbsProject([0, -.12, 0], ro); shRef.current.style.transform = `translate3d(${(P[0] - 120).toFixed(1)}px,${(P[1] + 4).toFixed(1)}px,0)`; }
    };
    const frame = (now) => { raf = requestAnimationFrame(frame); if (now - last < (busy ? 14 : 30)) return; draw(now); };
    if (reduce) { draw(performance.now()); redraw.current = () => draw(performance.now()); }
    else { raf = requestAnimationFrame(frame); redraw.current = () => { busy = true; }; }
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(raf); onFail(); };
    cv.addEventListener('webglcontextlost', lost);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener('webglcontextlost', lost); redraw.current = null;
      const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); };
  }, []);
  const move = (ev) => { const b = ev.currentTarget.getBoundingClientRect(); tilt.current = { x: ((ev.clientX - b.left) / b.width - .5) * 2, y: ((ev.clientY - b.top) / b.height - .5) * 2 }; };
  return (
    <div onPointerMove={move} onPointerLeave={() => { tilt.current = { x: 0, y: 0 }; }} style={{ position: 'relative', width: FBS_W, height: FBS_H, touchAction: 'pan-y' }}>
      <span ref={shRef} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 240, height: 30, borderRadius: '50%', background: `radial-gradient(closest-side, ${fbMix(c, 60)}, transparent)`, filter: 'blur(7px)', opacity: .75, willChange: 'transform' }} />
      <canvas ref={cvRef} aria-hidden style={{ position: 'absolute', inset: 0, width: FBS_W, height: FBS_H, display: 'block' }} />
      {FB_SAFE.map(([no, en, ic], i) => (
        <span key={i} ref={el => { bRef.current[i] = el; }} style={{ position: 'absolute', left: 0, top: 0, width: 26, height: 26, willChange: 'transform' }}>
          <button onClick={() => setOn && setOn(o => o.map((v, j) => j === i ? !v : v))} aria-label={tr(no, en)} aria-pressed={!!on[i]} className="vibe-press"
            style={{ ...fbDome(c, 26), border: on[i] ? '1px solid rgba(255,255,255,.7)' : '1px solid rgba(255,255,255,.9)', padding: 0, cursor: 'pointer', transition: `box-shadow .8s ${FB_EASE}, background .8s ${FB_EASE}`,
              background: on[i] ? `radial-gradient(120% 120% at 32% 24%, color-mix(in srgb, ${c} 55%, #fff) 0%, ${c} 70%)` : 'radial-gradient(120% 120% at 32% 24%, rgba(255,255,255,.95) 0%, rgba(243,240,249,.8) 60%, rgba(226,220,240,.75) 100%)',
              boxShadow: on[i] ? `0 0 0 3px ${fbMix(c, 20)}, 0 0 14px ${fbMix(c, 75)}, 0 6px 12px -5px ${fbMix(c, 85)}, inset 0 1.5px 0 rgba(255,255,255,.7)` : '0 6px 12px -6px rgba(20,28,48,.35), inset 0 1.5px 0 #fff, inset 0 -2px 4px rgba(120,110,170,.14)' }}>
            {on[i] && <span aria-hidden style={{ position: 'absolute', inset: -2, borderRadius: '50%', border: `1.5px solid ${c}`, animation: `fbRingOut .9s ${FB_EASE} both` }} />}
            <span key={on[i] ? 'y' : 'n'} style={{ display: 'grid', animation: on[i] ? `fbPop .6s ${FB_EASE}` : 'none' }}><Icon name={on[i] ? 'check' : ic} size={13} color={on[i] ? '#fff' : 'var(--ink-2)'} /></span>
          </button>
        </span>))}
    </div>
  );
}
function FbSafeStage({ on, setOn, c }) {
  const [gl3d, setGl3d] = React.useState(true);
  return gl3d ? <FbSafe3D on={on} setOn={setOn} c={c} onFail={() => setGl3d(false)} /> : <FbSafeStage2D on={on} c={c} />;
}
function FbSafeCtl({ on, setOn, c, ink }) {
  const [tap, setTap] = React.useState([0, 0, 0, 0]);
  const rm = fbReduce(), POP = 'cubic-bezier(.3,1.45,.55,1)';
  const toggle = (k) => {
    setOn(o => o.map((v, j) => j === k ? !v : v)); setTap(t => t.map((v, j) => j === k ? v + 1 : v));
    if (!on[k] && navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} }
  };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 8 }}>
      {FB_SAFE.map(([no, en, ic], k) => { const o = !!on[k], t = tap[k], fx = o && t > 0 && !rm;
        return <div key={k} style={{ minWidth: 0, display: 'flex', ...fbRise(.3 + k * .05) }}>
          <button onClick={() => toggle(k)} aria-pressed={o} className="vibe-press" style={{ ...fbGlassBtn(c, o), background: 'color-mix(in srgb, var(--surface) 92%, transparent)', transform: 'none', translate: o ? '0 -2px' : '0 0',
            position: 'relative', flex: 1, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px 8px 8px', minWidth: 0,
            transition: `translate .6s ${FB_EASE}, box-shadow .9s ${FB_EASE}, border-color .9s ${FB_EASE}`,
            animation: t && !rm ? `${o ? 'fbTapOn' : 'fbTapOff'} .7s ${FB_EASE}` : 'none' }}>
            {/* lyset flyter ut fra ikonet og fyller knappen */}
            <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', overflow: 'hidden', pointerEvents: 'none' }}>
              <span style={{ position: 'absolute', inset: 0, background: `radial-gradient(140% 170% at 23px 50%, ${fbMix(c, 26)} 0%, ${fbMix(c, 11)} 45%, transparent 82%)`,
                clipPath: o ? 'circle(150% at 23px 50%)' : 'circle(0% at 23px 50%)', transition: `clip-path ${o ? 1 : .5}s ${FB_EASE}` }} />
              {fx && <span key={'w' + t} style={{ position: 'absolute', left: 3, top: '50%', marginTop: -20, width: 40, height: 40, borderRadius: '50%', boxShadow: `0 0 0 1.5px ${fbMix(c, 55)}, 0 0 16px ${fbMix(c, 45)}`, animation: `fbTapWave 1s ${FB_EASE} both` }} />}
            </span>
            <span style={fbDome(c, 30)}>
              <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(120% 120% at 32% 24%, color-mix(in srgb, ${c} 48%, #fff) 0%, ${c} 74%)`,
                boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,.6), inset 0 -3px 5px rgba(10,50,45,.22)', opacity: o ? 1 : 0, transform: o ? 'scale(1)' : 'scale(.4)',
                transition: `transform ${o ? .6 : .35}s ${o ? POP : FB_EASE}, opacity ${o ? .25 : .35}s ${FB_EASE}` }} />
              <span style={{ position: 'relative', display: 'grid', opacity: o ? 0 : 1, transform: o ? 'scale(.5) rotate(-12deg)' : 'none', filter: o ? 'blur(2px)' : 'none', transition: `all .4s ${FB_EASE} ${o ? 0 : .15}s` }}><Icon name={ic} size={14} color={c} /></span>
              <svg aria-hidden viewBox="0 0 24 24" width={22} height={22} style={{ position: 'absolute', left: 7, top: 7, overflow: 'visible' }}>
                <path d="M5.5 12.6l4 4L18.6 7.4" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" pathLength="1"
                  style={{ strokeDasharray: 1, strokeDashoffset: o ? 0 : 1, transition: `stroke-dashoffset ${o ? .5 : .2}s ${FB_EASE} ${o ? .22 : 0}s` }} /></svg>
              {fx && <span key={'r' + t} aria-hidden style={{ position: 'absolute', inset: -2, borderRadius: '50%', border: `1.5px solid ${c}`, animation: `fbRingOut .9s ${FB_EASE} .1s both` }} />}
              {fx && [0, 1, 2, 3, 4, 5].map(j => { const a = (j * 60 + 20) * Math.PI / 180, d = 19 + (j % 2) * 7;
                return <span key={'s' + t + j} aria-hidden style={{ position: 'absolute', left: 13, top: 13, width: 4, height: 4, borderRadius: '50%', background: j % 2 ? '#fff' : c, boxShadow: `0 0 6px ${c}`, pointerEvents: 'none',
                  '--dx': (Math.cos(a) * d).toFixed(1) + 'px', '--dy': (Math.sin(a) * d).toFixed(1) + 'px', animation: `fbSpark .8s ${FB_EASE} ${(.14 + j * .02).toFixed(2)}s both` }} />; })}
            </span>
            <span style={{ position: 'relative', fontSize: 13, fontWeight: 500, color: ink, lineHeight: '20px', textAlign: 'left', minWidth: 0 }}>{tr(no, en)}</span>
          </button>
        </div>; })}
    </div>
  );
}

/* ---------- 2 · STILLINGER — én figur av lys som glir mellom stillingene ---------- */
const FB_POSE = {
  sit: [[130, 58], [130, 80], [130, 100], [130, 122], [130, 142], [92, 158], [146, 168], [168, 158], [114, 168], [100, 148], [160, 148]],
  chair: [[116, 50], [116, 72], [116, 94], [117, 116], [120, 138], [164, 138], [166, 186], [160, 141], [162, 186], [146, 132], [144, 136]],
  lie: [[52, 160], [72, 160], [96, 160], [120, 160], [144, 160], [170, 158], [198, 160], [170, 162], [198, 162], [124, 172], [124, 148]],
};
const FB_POSES = [['sit', 'Sitte på gulvet', 'On the floor', 'Hoftene litt høyere enn knærne. Hendene hviler på lårene.', 'Hips slightly above the knees. Hands rest on the thighs.'],
  ['chair', 'På en stol', 'On a chair', 'Føttene flatt i gulvet. Ryggen fri fra stolryggen.', 'Feet flat on the floor. Back free of the backrest.'],
  ['lie', 'Ligge', 'Lying down', 'Armene litt ut fra kroppen, håndflatene opp. Tungt mot underlaget.', 'Arms slightly away from the body, palms up. Heavy into the ground.']];
function FbFigure({ pts, c, glow, head = 12 }) {
  const P = (i) => pts[i];
  const line = (ids) => ids.map((i, k) => (k ? 'L' : 'M') + P(i)[0].toFixed(1) + ' ' + P(i)[1].toFixed(1)).join(' ');
  return (
    <g>
      <defs><linearGradient id="fbBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#96E8D2" /><stop offset=".5" stopColor={c} /><stop offset="1" stopColor="#E6B7E0" /></linearGradient></defs>
      {[line([1, 2, 3, 4]), line([4, 5, 6]), line([4, 7, 8]), line([2, 9]), line([2, 10])].map((d, k) => <path key={k} d={d} fill="none" stroke="url(#fbBody)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 6px 10px ${fbMix(c, 45)})` }} />)}
      <circle cx={P(0)[0]} cy={P(0)[1]} r={head} fill="#fff" stroke={c} strokeWidth="2.5" style={{ filter: `drop-shadow(0 6px 10px ${fbMix(c, 55)})` }} />
      {pts.slice(1).map((p, k) => { const g = glow ? glow(p) : 0; return <circle key={k} cx={p[0]} cy={p[1]} r={3 + g * 5} fill="#fff" stroke={c} strokeWidth="1.5" opacity={.75 + g * .25} style={g > .05 ? { filter: `drop-shadow(0 0 ${6 + g * 10}px ${c})` } : null} />; })}
    </g>
  );
}
function FbPoseStage2D({ pose, c }) {
  const [anim, setAnim] = React.useState({ from: FB_POSE[pose], to: FB_POSE[pose], t: 1 });
  const cur = React.useRef(FB_POSE[pose]);
  React.useEffect(() => {
    const from = cur.current, to = FB_POSE[pose];
    if (fbReduce()) { cur.current = to; setAnim({ from: to, to, t: 1 }); return; }
    let r, t0 = performance.now();
    const f = (n) => { const t = Math.min(1, (n - t0) / 1100); setAnim({ from, to, t }); if (t < 1) r = requestAnimationFrame(f); };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, [pose]);
  const e = fbEase(anim.t);
  const pts = anim.from.map((p, k) => [p[0] + (anim.to[k][0] - p[0]) * e, p[1] + (anim.to[k][1] - p[1]) * e]);
  cur.current = pts;
  const b = pts;
  return (
    <svg viewBox="0 0 260 220" width="260" height="220" style={{ overflow: 'visible' }}>
      <ellipse cx="130" cy={pose === 'lie' ? 172 : 176} rx="110" ry="12" fill={c} opacity=".12" style={{ transition: `cy 1s ${FB_EASE}` }} />
      <g style={{ opacity: pose === 'chair' ? 1 : 0, transition: `opacity .9s ${FB_EASE}` }}>
        <path d="M100 142 H168 M104 142 V190 M164 142 V190 M100 142 V74" fill="none" stroke={c} strokeOpacity=".3" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g style={{ opacity: pose === 'lie' ? 1 : 0, transition: `opacity .9s ${FB_EASE}` }}>
        <rect x="30" y="170" width="200" height="8" rx="4" fill={c} opacity=".22" />
      </g>
      <g style={{ opacity: pose === 'sit' ? 1 : 0, transition: `opacity .9s ${FB_EASE}` }}>
        <ellipse cx="130" cy="164" rx="48" ry="9" fill={c} opacity=".2" />
      </g>
      <g style={{ transformOrigin: '130px 176px', animation: `fbFigBreath 6s ${FB_EASE} infinite` }}><FbFigure pts={b} c={c} /></g>
    </svg>
  );
}
/* 3D-versjon: en myk lysfigur i ekte 3D (WebGL, raymarching) som glir mellom stillingene. Puten, stolen eller matten stiger opp av plattformen,
   kameraet finner beste vinkel for hver stilling, og kroppsdelen teksten handler om lyser. Dra sideveis for å snu figuren. */
const FBP_W = 300, FBP_H = 230, FBP_FL = 1.38, FBP_D = 3.4;
const FBP_J = {
  sit: [[0, .92, -.02], [0, .79, -.04], [0, .64, -.04], [0, .27, -.02], [-.17, .71, -.04], [.17, .71, -.04], [-.25, .45, 0], [.25, .45, 0], [-.24, .26, .15], [.24, .26, .15], [-.1, .24, 0], [.1, .24, 0], [-.36, .1, .22], [.36, .1, .22], [.02, .06, .31], [-.02, .06, .19], [.1, .05, .36], [-.1, .05, .24]],
  chair: [[0, 1.28, -.05], [0, 1.15, -.06], [0, 1, -.06], [0, .6, -.08], [-.17, 1.07, -.06], [.17, 1.07, -.06], [-.23, .82, -.01], [.23, .82, -.01], [-.17, .64, .17], [.17, .64, .17], [-.1, .55, -.06], [.1, .55, -.06], [-.12, .55, .3], [.12, .55, .3], [-.13, .07, .32], [.13, .07, .32], [-.14, .04, .44], [.14, .04, .44]],
  lie: [[-.7, .15, 0], [-.57, .13, 0], [-.42, .17, 0], [-.04, .16, 0], [-.47, .13, -.17], [-.47, .13, .17], [-.25, .09, -.29], [-.25, .09, .29], [-.03, .08, -.37], [-.03, .08, .37], [-.01, .14, -.1], [-.01, .14, .1], [.36, .12, -.13], [.36, .12, .13], [.73, .09, -.17], [.73, .09, .17], [.77, .19, -.2], [.77, .19, .2]],
};
const FBP_DELAY = [0, 0, .02, .1, .04, .04, .07, .07, .1, .1, .1, .1, .14, .14, .18, .18, .2, .2];
const FBP_CAM = { sit: [-.5, .3, .46], chair: [-.95, .26, .56], lie: [-.3, .48, .26] };
const FBP_HL = { sit: [8, 9], chair: [14, 15], lie: [8, 9] };
const FBP_PI = { sit: 0, chair: 1, lie: 2 };
const FBP_FS = `
precision highp float;
uniform vec2 u_res; uniform vec3 u_ro; uniform vec3 u_ta; uniform vec3 u_j[18]; uniform vec3 u_pr; uniform vec3 u_c;
uniform vec3 u_h1; uniform vec3 u_h2; uniform float u_hl;
const float PR = 1.0; const float PH = .12; const float RR = .05; const float FL = 1.38;
float smin(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
float sdCap(vec3 p, vec3 a, vec3 b, float ra, float rb){ vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * h) - mix(ra, rb, h); }
float sdRBox(vec3 p, vec3 b, float r){ vec3 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - r; }
float sdPlat(vec3 p){ vec2 q = vec2(length(p.xz) - (PR - RR), abs(p.y + PH * .5) - (PH * .5 - RR)); return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - RR; }
float body(vec3 p){
  float bd = length(p - u_j[3]) - 1.05; if (bd > .25) return bd;
  float d = sdCap(p, u_j[2], u_j[3], .125, .115);
  d = smin(d, sdCap(p, u_j[4], u_j[5], .055, .055), .06);
  d = smin(d, sdCap(p, u_j[10], u_j[11], .09, .09), .05);
  d = smin(d, sdCap(p, u_j[1], u_j[0], .05, .05), .04);
  d = smin(d, length(p - u_j[0]) - .108, .04);
  d = smin(d, sdCap(p, u_j[4], u_j[6], .05, .043), .03);
  d = smin(d, sdCap(p, u_j[5], u_j[7], .05, .043), .03);
  d = smin(d, sdCap(p, u_j[6], u_j[8], .042, .034), .02);
  d = smin(d, sdCap(p, u_j[7], u_j[9], .042, .034), .02);
  d = smin(d, sdCap(p, u_j[10], u_j[12], .075, .058), .04);
  d = smin(d, sdCap(p, u_j[11], u_j[13], .075, .058), .04);
  d = smin(d, sdCap(p, u_j[12], u_j[14], .055, .04), .02);
  d = smin(d, sdCap(p, u_j[13], u_j[15], .055, .04), .02);
  d = smin(d, sdCap(p, u_j[14], u_j[16], .04, .034), .02);
  d = smin(d, sdCap(p, u_j[15], u_j[17], .04, .034), .02);
  return d;
}
float props(vec3 p, out float id){
  float d = 1e3; id = 0.;
  if (u_pr.x > .005) { vec3 q = p - vec3(0., -.2 * (1. - u_pr.x), -.02); vec2 w = vec2(length(q.xz) - .2, abs(q.y - .075) - .03); d = length(max(w, 0.)) + min(max(w.x, w.y), 0.) - .045; }
  if (u_pr.y > .005) { vec3 q = p - vec3(0., -1. * (1. - u_pr.y), 0.);
    float c = sdRBox(q - vec3(0., .41, -.08), vec3(.24, .03, .22), .02);
    vec3 a = vec3(abs(q.x) - .2, q.y, q.z);
    c = min(c, sdRBox(a - vec3(0., .2, .1), vec3(.022, .2, .022), .012));
    c = min(c, sdRBox(a - vec3(0., .46, -.26), vec3(.022, .46, .022), .012));
    c = min(c, sdRBox(q - vec3(0., .8, -.26), vec3(.22, .11, .018), .016));
    if (c < d) { d = c; id = 1.; } }
  if (u_pr.z > .005) { vec3 q = p - vec3(0., .02 - .07 * (1. - u_pr.z), 0.); float m = sdRBox(q, vec3(.88, .02, .3), .018); if (m < d) { d = m; id = 2.; } }
  return max(d, -p.y - .004);
}
float pOnly(vec3 p){ float i; return props(p, i); }
float map(vec3 p){ return min(sdPlat(p), min(body(p), pOnly(p))); }
vec3 calcN(vec3 p){ const vec2 e = vec2(.0012, -.0012); return normalize(e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) + e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx)); }
float calcAO(vec3 p, vec3 n){ float o = 0., s = 1.; for (int i = 0; i < 4; i++) { float h = .02 + .05 * float(i); o += (h - map(p + n * h)) * s; s *= .7; } return clamp(1. - 2.2 * o, 0., 1.); }
float shadow(vec3 ro, vec3 rd){ float r = 1., t = .02; for (int i = 0; i < 28; i++) { vec3 q = ro + rd * t; float h = min(body(q), pOnly(q)); r = min(r, 9. * h / t); t += clamp(h, .02, .12); if (r < .01 || t > 2.2) break; } return clamp(r, 0., 1.); }
void main(){
  vec2 uv = (gl_FragCoord.xy - .5 * u_res) / u_res.y;
  vec3 ro = u_ro; vec3 ww = normalize(u_ta - ro); vec3 uu = normalize(cross(ww, vec3(0., 1., 0.))); vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + FL * ww);
  vec3 L = normalize(vec3(-.5, .9, .45));
  vec3 oc = ro - vec3(0., .5, 0.); float b = dot(oc, rd); float h = b * b - dot(oc, oc) + 2.1;
  vec4 outc = vec4(0.);
  if (h > 0.) {
    h = sqrt(h); float t = max(-b - h, 0.), tmax = -b + h; float dm = 1e9, tm = t; bool hit = false;
    for (int i = 0; i < 100; i++) { float d = map(ro + rd * t); if (d < dm) { dm = d; tm = t; } if (d < .001) { hit = true; break; } t += d * .9; if (t > tmax) break; }
    float cov = hit ? 1. : 1. - smoothstep(0., tm / (FL * u_res.y) * 1.6, dm);
    if (cov > 0.) {
      vec3 p = ro + rd * tm; vec3 n = calcN(p);
      float dP = sdPlat(p), dB = body(p), pid; float dR = props(p, pid);
      float dif = clamp(dot(n, L), 0., 1.); float sh = dif > .01 ? shadow(p + n * .012, L) : 0.;
      float ao = calcAO(p, n);
      vec3 hv = normalize(L - rd); float nh = max(dot(n, hv), 0.); float fr = pow(1. - clamp(dot(n, -rd), 0., 1.), 3.);
      vec3 sky = mix(vec3(.80, .86, .96), vec3(.97, .98, 1.), n.y * .5 + .5);
      vec3 aur = mix(vec3(.59, .91, .82), vec3(.75, .69, .96), clamp(n.x * .5 + .5, 0., 1.));
      vec3 base; float gloss = .5, rim = .35, isB = 0.;
      if (dB < dP && dB < dR) {
        vec3 tint = mix(vec3(.90, .72, .88), vec3(.59, .91, .82), clamp((p.y - .05) / 1.1, 0., 1.));
        base = mix(vec3(.99, .99, 1.), mix(tint, u_c, .3), .5); gloss = 1.; rim = .75; isB = 1.;
      } else if (dR < dP) {
        base = pid < .5 ? mix(u_c, vec3(1.), .42) : pid < 1.5 ? mix(vec3(.97, .97, 1.), u_c, .16) : mix(u_c, vec3(1.), .62); gloss = .4;
      } else {
        float r = length(p.xz); float top = smoothstep(.6, .9, n.y);
        base = mix(vec3(.85, .87, .95), mix(vec3(.99, .99, 1.), vec3(.91, .93, .98), smoothstep(.1, PR, r)), top); gloss = .3;
      }
      float lit = (.42 + .2 * (n.y * .5 + .5) + .14 * isB) * ao + (.55 - .08 * isB) * dif * sh;
      vec3 col = base * lit * mix(vec3(.9, .92, 1.05), vec3(1.), sh * .7 + .3);
      col += fr * mix(sky, aur, .5) * rim * ao + base * isB * .14 * (1. - dif);
      col += (pow(nh, 60.) * .8 + pow(nh, 10.) * .07) * sh * gloss;
      float g = u_hl * (exp(-dot(p - u_h1, p - u_h1) * 38.) + exp(-dot(p - u_h2, p - u_h2) * 38.));
      col = mix(col, u_c * 1.15 + .12, clamp(g * .75, 0., .8) * isB);
      outc = vec4(min(col, vec3(1.)) * cov, cov);
    }
  }
  gl_FragColor = outc;
}`;
function fbpProject(P, ro, ta) {
  let w = [ta[0] - ro[0], ta[1] - ro[1], ta[2] - ro[2]]; const wl = Math.hypot(w[0], w[1], w[2]); w = w.map(v => v / wl);
  let u = [-w[2], 0, w[0]]; const ul = Math.hypot(u[0], u[2]); u = u.map(v => v / ul);
  const v = [-u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1]];
  const q = [P[0] - ro[0], P[1] - ro[1], P[2] - ro[2]];
  const x = q[0] * u[0] + q[2] * u[2], y = q[0] * v[0] + q[1] * v[1] + q[2] * v[2], z = q[0] * w[0] + q[1] * w[1] + q[2] * w[2];
  return [FBP_W / 2 + x / z * FBP_FL * FBP_H, FBP_H / 2 - y / z * FBP_FL * FBP_H, z];
}
function FbPose3D({ pose, c, onFail }) {
  const cvRef = React.useRef(null), shRef = React.useRef(null);
  const poseRef = React.useRef(pose), redraw = React.useRef(null), chg = React.useRef(null);
  const tilt = React.useRef({ x: 0, y: 0 }), drag = React.useRef(null), yawU = React.useRef(0);
  const [dragged, setDragged] = React.useState(false);
  const reduce = fbReduce();
  React.useEffect(() => { poseRef.current = pose; chg.current && chg.current(); }, [pose]);
  React.useEffect(() => {
    const cv = cvRef.current; if (!cv) return;
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.FM3_PRESERVE });
    if (!gl) { onFail(); return; }
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn('FbPose3D', gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FBP_FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { onFail(); return; }
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['u_res', 'u_ro', 'u_ta', 'u_pr', 'u_c', 'u_h1', 'u_h2', 'u_hl'].forEach(k => { U[k] = gl.getUniformLocation(pr, k); }); U.u_j = gl.getUniformLocation(pr, 'u_j[0]');
    const k = Math.max(1.5, Math.min(window.devicePixelRatio || 1, 2));
    cv.width = Math.round(FBP_W * k); cv.height = Math.round(FBP_H * k);
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.u_res, cv.width, cv.height);
    const rgb = fbsHex(c); gl.uniform3f(U.u_c, rgb[0], rgb[1], rgb[2]); gl.clearColor(0, 0, 0, 0);
    const T0 = performance.now(); const now0 = () => (performance.now() - T0) / 1000;
    let from = FBP_J[poseRef.current].map(p => p.slice()), to = FBP_J[poseRef.current], cur = from.map(p => p.slice()), tc = -9;
    const PS = [0, 1, 2].map(i => ({ x: FBP_PI[poseRef.current] === i ? 1 : 0, v: 0 }));
    const cam = FBP_CAM[poseRef.current].slice(); let hl = 0;
    const jf = new Float32Array(54); const tl = { x: 0, y: 0 };
    let raf = 0, last = 0, busy = true;
    chg.current = () => { from = cur.map(p => p.slice()); to = FBP_J[poseRef.current]; tc = now0(); busy = true; if (reduce) redraw.current && redraw.current(); };
    const draw = (now) => {
      const t = (now - T0) / 1000, dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
      const P = poseRef.current, live = !reduce; busy = false;
      const te = live ? (t - tc) / 1.3 : 9, moving = te < 1.05;
      if (moving) busy = true;
      const br = live ? Math.sin(t * 1.05) : 0;
      for (let j = 0; j < 18; j++) {
        const e = fbEase(Math.max(0, Math.min(1, (te - FBP_DELAY[j]) / .8))), lift = moving ? Math.sin(Math.PI * e) * .09 : 0;
        for (let a = 0; a < 3; a++) cur[j][a] = from[j][a] + (to[j][a] - from[j][a]) * e;
        cur[j][1] += lift + (j <= 2 || j === 4 || j === 5 ? .006 * br : 0);
        jf[j * 3] = cur[j][0]; jf[j * 3 + 1] = cur[j][1]; jf[j * 3 + 2] = cur[j][2];
      }
      PS.forEach((s, i) => { const tg = FBP_PI[P] === i && (!live || t - tc > .42) ? 1 : 0;
        if (!live) { s.x = tg; s.v = 0; return; }
        s.v += ((tg - s.x) * 55 - 2 * .62 * Math.sqrt(55) * s.v) * dt; s.x += s.v * dt;
        if (Math.abs(s.v) > .002 || Math.abs(tg - s.x) > .002) busy = true; });
      const cg = FBP_CAM[P], ca = live ? 1 - Math.exp(-dt * 2.2) : 1;
      for (let a = 0; a < 3; a++) { cam[a] += (cg[a] - cam[a]) * ca; if (Math.abs(cg[a] - cam[a]) > .002) busy = true; }
      hl += ((te > 1 ? 1 : 0) - hl) * (live ? 1 - Math.exp(-dt * 3) : 1);
      const T = tilt.current, bb = 1 - Math.exp(-dt * 4); tl.x += (T.x - tl.x) * bb; tl.y += (T.y - tl.y) * bb;
      if (Math.abs(T.x - tl.x) + Math.abs(T.y - tl.y) > .01 || drag.current) busy = true;
      const yaw = cam[0] + yawU.current + (live ? .12 * Math.sin(t * .3) : 0) + tl.x * .3, el = cam[1] - tl.y * .06, ta = [0, cam[2], 0];
      const ro = [FBP_D * Math.cos(el) * Math.sin(yaw), ta[1] + FBP_D * Math.sin(el), FBP_D * Math.cos(el) * Math.cos(yaw)];
      gl.uniform3f(U.u_ro, ro[0], ro[1], ro[2]); gl.uniform3f(U.u_ta, 0, ta[1], 0);
      gl.uniform3fv(U.u_j, jf); gl.uniform3f(U.u_pr, PS[0].x, PS[1].x, PS[2].x);
      const H = FBP_HL[P]; gl.uniform3f(U.u_h1, cur[H[0]][0], cur[H[0]][1], cur[H[0]][2]); gl.uniform3f(U.u_h2, cur[H[1]][0], cur[H[1]][1], cur[H[1]][2]);
      gl.uniform1f(U.u_hl, hl * (live ? .62 + .38 * Math.sin(t * 2.2) : .8));
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (shRef.current) { const Q = fbpProject([0, -.12, 0], ro, ta); shRef.current.style.transform = `translate3d(${(Q[0] - 110).toFixed(1)}px,${(Q[1] + 2).toFixed(1)}px,0)`; }
    };
    const frame = (now) => { raf = requestAnimationFrame(frame); if (now - last < (busy ? 14 : 30)) return; draw(now); };
    if (reduce) { draw(performance.now()); redraw.current = () => draw(performance.now()); }
    else { raf = requestAnimationFrame(frame); redraw.current = () => { busy = true; }; }
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(raf); onFail(); };
    cv.addEventListener('webglcontextlost', lost);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener('webglcontextlost', lost); redraw.current = null; chg.current = null;
      const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); };
  }, []);
  const down = (ev) => { drag.current = { x: ev.clientX, y0: yawU.current }; try { ev.currentTarget.setPointerCapture(ev.pointerId); } catch (e) {} };
  const move = (ev) => {
    if (drag.current) { const dx = ev.clientX - drag.current.x; yawU.current = Math.max(-1.7, Math.min(1.7, drag.current.y0 - dx * .012)); if (Math.abs(dx) > 8 && !dragged) setDragged(true); redraw.current && redraw.current(); return; }
    if (ev.pointerType !== 'mouse') return;
    const b = ev.currentTarget.getBoundingClientRect(); tilt.current = { x: ((ev.clientX - b.left) / b.width - .5) * 2, y: ((ev.clientY - b.top) / b.height - .5) * 2 };
  };
  const up = () => { drag.current = null; };
  return (
    <div onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={() => { tilt.current = { x: 0, y: 0 }; }}
      style={{ position: 'relative', width: FBP_W, height: FBP_H, touchAction: 'pan-y', cursor: 'grab', userSelect: 'none' }}>
      <span ref={shRef} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 220, height: 28, borderRadius: '50%', background: `radial-gradient(closest-side, ${fbMix(c, 55)}, transparent)`, filter: 'blur(7px)', opacity: .7, willChange: 'transform' }} />
      <canvas ref={cvRef} aria-hidden style={{ position: 'absolute', inset: 0, width: FBP_W, height: FBP_H, display: 'block' }} />
      <div aria-hidden style={{ position: 'absolute', left: 0, right: 0, bottom: -6, display: 'flex', justifyContent: 'center', pointerEvents: 'none', opacity: dragged ? 0 : 1, transition: `opacity .8s ${FB_EASE}` }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 11px', borderRadius: 999, whiteSpace: 'nowrap', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-2)',
          background: 'color-mix(in srgb, var(--surface) 72%, transparent)', border: '1px solid var(--fi-rim)', boxShadow: '0 8px 16px -10px rgba(16,28,60,.35)', animation: `fbRise .8s ${FB_EASE} 1.6s both` }}>
          <Icon name="move-horizontal" size={13} color={c} />{tr('Dra for å snu', 'Drag to turn')}</span>
      </div>
    </div>
  );
}
function FbPoseStage({ pose, c }) {
  const [gl3d, setGl3d] = React.useState(true);
  return gl3d ? <FbPose3D pose={pose} c={c} onFail={() => setGl3d(false)} /> : <FbPoseStage2D pose={pose} c={c} />;
}
function FbPoseCtl({ pose, setPose, c, ink }) {
  const P = FB_POSES.find(p => p[0] === pose), idx = FB_POSES.findIndex(p => p[0] === pose);
  const [tap, setTap] = React.useState(0);
  const rm = fbReduce(), POP = 'cubic-bezier(.3,1.4,.55,1)';
  const pick = (k) => { setTap(t => t + 1); if (k !== pose) { setPose(k); if (navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} } } };
  const icon = (k) => k === 'sit' ? 'flower-2' : k === 'chair' ? 'armchair' : 'bed';
  return (
    <div>
      <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 8 }}>
        {FB_POSES.map(([k], i) => <span key={'pl' + k} aria-hidden style={{ ...fbGlassBtn(c, false), transform: 'none', gridRow: 1, gridColumn: i + 1, position: 'relative', zIndex: 0, ...fbRise(.3 + i * .05) }} />)}
        {/* glassplaten glir til valgt stilling og strekker seg litt underveis */}
        <span aria-hidden style={{ position: 'absolute', zIndex: 1, top: 0, bottom: 0, left: 0, width: 'calc((100% - 16px) / 3)', pointerEvents: 'none',
          transform: `translateX(calc(${idx} * (100% + 8px))) translateY(-2px)`, transition: rm ? 'none' : `transform .75s ${POP}` }}>
          <span key={tap} style={{ position: 'absolute', inset: 0, borderRadius: 20, overflow: 'hidden',
            background: `radial-gradient(120% 90% at 50% 100%, ${fbMix(c, 24)}, transparent 70%), radial-gradient(90% 70% at 50% 22%, ${fbMix(c, 14)}, transparent 70%), color-mix(in srgb, var(--surface) 94%, transparent)`,
            border: `1px solid color-mix(in srgb, ${c} 50%, #fff)`,
            boxShadow: `0 20px 32px -16px ${fbMix(c, 90)}, 0 8px 16px -10px rgba(16,28,60,.26), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -2px 4px rgba(120,110,170,.1)`,
            animation: tap && !rm ? `fbSlide .75s ${FB_EASE}` : fbRise(.4).animation }}>
            {tap > 0 && !rm && <span style={{ position: 'absolute', left: '50%', top: 25, width: 40, height: 40, margin: '-20px 0 0 -20px', borderRadius: '50%', boxShadow: `0 0 0 1.5px ${fbMix(c, 50)}, 0 0 16px ${fbMix(c, 40)}`, animation: `fbTapWave 1s ${FB_EASE} .25s both` }} />}
          </span>
        </span>
        {FB_POSES.map(([k, no, en], i) => { const on = pose === k, fx = on && tap > 0 && !rm;
          return <button key={k} onClick={() => pick(k)} aria-pressed={on} className="vibe-press" style={{ gridRow: 1, gridColumn: i + 1, position: 'relative', zIndex: 2, background: 'transparent', border: 'none', borderRadius: 20, cursor: 'pointer', fontFamily: 'var(--font-ui)',
            padding: '10px 4px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, minWidth: 0, ...fbRise(.3 + i * .05) }}>
            <span style={{ ...fbDome(c, 30), translate: on ? '0 -2px' : '0 0', transition: `translate .6s ${POP}` }}>
              <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(120% 120% at 32% 24%, color-mix(in srgb, ${c} 48%, #fff) 0%, ${c} 74%)`,
                boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,.6), inset 0 -3px 5px rgba(20,30,70,.22)', opacity: on ? 1 : 0, transform: on ? 'scale(1)' : 'scale(.4)',
                transition: `transform ${on ? .6 : .35}s ${on ? POP : FB_EASE} ${on ? .18 : 0}s, opacity ${on ? .25 : .35}s ${FB_EASE} ${on ? .18 : 0}s` }} />
              <span key={on ? 'y' + tap : 'n'} style={{ position: 'relative', display: 'grid', animation: on && !rm ? `fbPop .6s ${FB_EASE} .2s both` : 'none' }}><Icon name={icon(k)} size={14} color={on ? '#fff' : c} /></span>
              {fx && <span key={'r' + tap} aria-hidden style={{ position: 'absolute', inset: -2, borderRadius: '50%', border: `1.5px solid ${c}`, animation: `fbRingOut .9s ${FB_EASE} .3s both` }} />}
              {fx && [0, 1, 2, 3, 4, 5].map(j => { const a = (j * 60 + 20) * Math.PI / 180, d = 19 + (j % 2) * 7;
                return <span key={'s' + tap + j} aria-hidden style={{ position: 'absolute', left: 13, top: 13, width: 4, height: 4, borderRadius: '50%', background: j % 2 ? '#fff' : c, boxShadow: `0 0 6px ${c}`, pointerEvents: 'none',
                  '--dx': (Math.cos(a) * d).toFixed(1) + 'px', '--dy': (Math.sin(a) * d).toFixed(1) + 'px', animation: `fbSpark .8s ${FB_EASE} ${(.32 + j * .02).toFixed(2)}s both` }} />; })}
            </span>
            <span style={{ fontSize: 13, lineHeight: '20px', fontWeight: 500, color: ink, whiteSpace: 'nowrap' }}>{tr(no, en)}</span>
          </button>; })}
      </div>
      <div key={pose} style={{ marginTop: 10, textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', minHeight: 36, textWrap: 'balance', animation: `fbHint .7s ${FB_EASE} .15s both` }}>{tr(P[3], P[4])}</div>
    </div>
  );
}

/* ---------- 3 · KROPPEN — et lysbånd skanner fra hode til føtter ---------- */
const FB_REGIONS = [[52, 'hodet', 'the head'], [74, 'skuldrene', 'the shoulders'], [96, 'brystet', 'the chest'], [120, 'magen', 'the belly'], [144, 'hoftene', 'the hips'], [170, 'bena', 'the legs'], [198, 'føttene', 'the feet']];
function FbBodyStage2D({ c, playing }) {
  const bandRef = React.useRef(null), lineRef = React.useRef(null), dotRefs = React.useRef([]);
  const [reg, setReg] = React.useState(FB_REGIONS[0]);
  const st = React.useRef({ el: 0, last: 0, reg: FB_REGIONS[0][1] });
  React.useEffect(() => {
    if (!playing || fbReduce()) return;
    let r; st.current.last = performance.now();
    const f = (now) => {
      const S = st.current; S.el += (now - S.last) / 1000; S.last = now;
      const T = 14, p = (S.el % T) / T;
      const x = 40 + 170 * (p < .5 ? fbEase(p * 2) : 1 - fbEase((p - .5) * 2));
      if (bandRef.current) bandRef.current.setAttribute('transform', 'translate(' + x.toFixed(1) + ' 0)');
      if (lineRef.current) lineRef.current.setAttribute('transform', 'translate(' + x.toFixed(1) + ' 0)');
      FB_POSE.lie.slice(1).forEach((pt, k) => { const el = dotRefs.current[k]; if (!el) return; const g = Math.exp(-Math.pow((pt[0] - x) / 20, 2)); el.setAttribute('r', (3 + g * 5).toFixed(2)); el.style.opacity = (.75 + g * .25).toFixed(2); });
      const rg = FB_REGIONS.reduce((a, q) => Math.abs(q[0] - x) < Math.abs(a[0] - x) ? q : a, FB_REGIONS[0]);
      if (rg[1] !== S.reg) { S.reg = rg[1]; setReg(rg); }
      r = requestAnimationFrame(f);
    };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, [playing]);
  const P = FB_POSE.lie;
  const line = (ids) => ids.map((i, k) => (k ? 'L' : 'M') + P[i][0] + ' ' + P[i][1]).join(' ');
  return (
    <div style={{ position: 'relative' }}>
      <svg viewBox="0 0 260 220" width="260" height="220" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="fbScan" x1="0" x2="1"><stop offset="0" stopColor={c} stopOpacity="0" /><stop offset=".5" stopColor={c} stopOpacity=".45" /><stop offset="1" stopColor={c} stopOpacity="0" /></linearGradient>
          <linearGradient id="fbBodyS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#96E8D2" /><stop offset=".5" stopColor={c} /><stop offset="1" stopColor="#E6B7E0" /></linearGradient>
        </defs>
        <rect x="30" y="170" width="200" height="8" rx="4" fill={c} opacity=".18" />
        <g ref={bandRef} transform="translate(40 0)"><rect x="-26" y="60" width="52" height="130" rx="26" fill="url(#fbScan)" /></g>
        {[line([1, 2, 3, 4]), line([4, 5, 6]), line([4, 7, 8]), line([2, 9]), line([2, 10])].map((d, k) => <path key={k} d={d} fill="none" stroke="url(#fbBodyS)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />)}
        <circle cx={P[0][0]} cy={P[0][1]} r="12" fill="#fff" stroke={c} strokeWidth="2.5" />
        {P.slice(1).map((p, k) => <circle key={k} ref={el => dotRefs.current[k] = el} cx={p[0]} cy={p[1]} r="3" fill="#fff" stroke={c} strokeWidth="1.5" />)}
        <g ref={lineRef} transform="translate(40 0)"><line x1="0" y1="78" x2="0" y2="186" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".95" /><line x1="0" y1="78" x2="0" y2="186" stroke={c} strokeWidth="8" strokeLinecap="round" opacity=".18" /></g>
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 22, display: 'flex', justifyContent: 'center' }}>
        <span key={reg[1]} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 13px 6px 7px', borderRadius: 'var(--r-pill)', background: 'color-mix(in srgb, var(--surface) 88%, transparent)', border: '1px solid var(--fi-rim)', boxShadow: `0 12px 22px -12px ${fbMix(c, 80)}, inset 0 1px 0 #fff`, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap', animation: `fbFade .7s ${FB_EASE} both` }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: c, boxShadow: `0 0 10px ${c}` }} />{tr('Kjenn etter i ' + reg[1], 'Notice ' + reg[2])}</span>
      </div>
    </div>
  );
}
/* 3D-versjon: figuren ligger på matten, og et mykt lysark glir rolig gjennom kroppen fra hode til føtter.
   Kroppen lyser der arket passerer, og det du alt har kjent etter, gløder svakt videre. Hvert område får ~6 rolige sekunder,
   teksten oppløses og stiger inn i takt med lyset, og runden ender med at hele kroppen lyser. */
const FBB_REG = [[-.72, 'hodet', 'the head'], [-.48, 'skuldrene', 'the shoulders'], [-.34, 'brystet', 'the chest'], [-.18, 'magen', 'the belly'], [0, 'hoftene', 'the hips'], [.36, 'bena', 'the legs'], [.74, 'føttene', 'the feet']];
const FBB_MOVE = 3.4, FBB_SEG = 8.5, FBB_WHOLE = 10, FBB_LOOP = 7 * FBB_SEG + FBB_WHOLE;
const FBB_PROG = { p: 0 };
function fbbTimeline(u, reduce) {
  if (u < 7 * FBB_SEG) {
    const i = Math.floor(u / FBB_SEG), l = u - i * FBB_SEG;
    const x0 = i ? FBB_REG[i - 1][0] : -1.05, x1 = FBB_REG[i][0];
    const m = reduce ? 1 : .5 - .5 * Math.cos(Math.PI * Math.min(1, l / FBB_MOVE));
    const drift = reduce ? 0 : Math.sin(Math.max(0, l - FBB_MOVE) * .55) * .014 * Math.min(1, Math.max(0, l - FBB_MOVE) / 1.5);
    return { scan: x0 + (x1 - x0) * m + drift, on: reduce ? 1 : Math.min(1, u / 1.6), whole: 0, txt: l < FBB_MOVE * .5 && i > 0 ? i - 1 : i, done: i, fast: l < FBB_MOVE + .2 };
  }
  const l = u - 7 * FBB_SEG, m = reduce ? 1 : fbEase(Math.min(1, l / 2.6));
  return { scan: FBB_REG[6][0] + (1.1 - FBB_REG[6][0]) * m, on: reduce ? 0 : 1 - m, whole: reduce ? 1 : Math.min(1, l / 2.4) * Math.min(1, Math.max(0, FBB_WHOLE - l) / 1.8), txt: 7, done: 7, fast: true };
}
const FBB_FS = `
precision highp float;
uniform vec2 u_res; uniform vec3 u_ro; uniform vec3 u_ta; uniform vec3 u_c;
uniform float u_scan; uniform float u_on; uniform float u_whole; uniform float u_br;
const float PR = 1.0; const float PH = .12; const float RR = .06; const float FL = 1.38;
float smin(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
float sdCap(vec3 p, vec3 a, vec3 b, float ra, float rb){ vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * h) - mix(ra, rb, h); }
float sdEll(vec3 p, vec3 r){ float k0 = length(p / r), k1 = length(p / (r * r)); return k0 * (k0 - 1.) / k1; }
float sdRBox(vec3 p, vec3 b, float r){ vec3 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - r; }
float sdPlat(vec3 p){ vec2 q = vec2(length(p.xz) - (PR - RR), abs(p.y + PH * .5) - (PH * .5 - RR)); return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - RR; }
/* skulpturert figur på ryggen: brystkasse, bryst, mage, bekken, skuldre, hode med kjeve, armer med muskler og hender (håndflatene opp), ben med kne, legg og føtter */
float body(vec3 p){
  float bd = length(p - vec3(0., .12, 0.)) - .98; if (bd > .2) return bd;
  vec3 q = vec3(p.x, p.y, abs(p.z));
  float b = u_br;
  float d = sdEll(p - vec3(-.42, .132 + .004 * b, 0.), vec3(.155, .078 + .006 * b, .152));
  d = smin(d, sdEll(q - vec3(-.455, .18 + .004 * b, .072), vec3(.062, .03, .066)), .05);
  d = smin(d, sdEll(p - vec3(-.225, .122 + .004 * b, 0.), vec3(.13, .066 + .009 * b, .124)), .1);
  d = smin(d, sdEll(p - vec3(-.035, .122, 0.), vec3(.11, .072, .142)), .09);
  d = smin(d, length(q - vec3(-.505, .12, .165)) - .054, .05);
  if (length(p - vec3(-.69, .14, 0.)) - .2 < d + .06) {
    float h = sdEll(p - vec3(-.718, .136, 0.), vec3(.1, .086, .077));
    h = smin(h, sdEll(p - vec3(-.664, .146, 0.), vec3(.058, .062, .054)), .035);
    h = smin(h, sdEll(p - vec3(-.688, .224, 0.), vec3(.013, .014, .009)), .018);
    h = smin(h, sdCap(p, vec3(-.635, .112, 0.), vec3(-.56, .112, 0.), .041, .046), .035);
    d = smin(d, h, .04);
  }
  if (length(q - vec3(-.22, .1, .26)) - .4 < d + .05) {
    float a = sdCap(q, vec3(-.49, .12, .176), vec3(-.29, .1, .252), .043, .035);
    a = smin(a, sdEll(q - vec3(-.395, .124, .214), vec3(.08, .034, .036)), .03);
    a = smin(a, sdCap(q, vec3(-.29, .1, .252), vec3(-.085, .082, .306), .035, .024), .025);
    a = smin(a, sdEll(q - vec3(-.245, .101, .266), vec3(.072, .03, .032)), .03);
    a = smin(a, sdEll(q - vec3(-.035, .075, .325), vec3(.046, .014, .031)), .02);
    a = smin(a, sdEll(q - vec3(.024, .071, .337), vec3(.038, .011, .027)), .015);
    a = smin(a, sdCap(q, vec3(-.05, .08, .348), vec3(-.012, .086, .365), .01, .009), .01);
    d = smin(d, a, .04);
  }
  if (length(q - vec3(.37, .1, .1)) - .52 < d + .06) {
    float l = sdCap(q, vec3(-.01, .115, .078), vec3(.365, .096, .1), .077, .05);
    l = smin(l, sdEll(q - vec3(.13, .117, .09), vec3(.15, .058, .064)), .05);
    l = smin(l, length(q - vec3(.37, .104, .1)) - .044, .03);
    l = smin(l, sdCap(q, vec3(.37, .096, .102), vec3(.7, .074, .118), .044, .027), .03);
    l = smin(l, sdEll(q - vec3(.47, .086, .108), vec3(.11, .047, .044)), .04);
    l = smin(l, length(q - vec3(.712, .062, .12)) - .03, .02);
    l = smin(l, sdEll(q - vec3(.736, .112, .136), vec3(.026, .058, .03)), .02);
    d = smin(d, l, .06);
  }
  return d;
}
float sdMat(vec3 p){ return sdRBox(p - vec3(0., .02, 0.), vec3(.9, .022, .32), .022); }
/* skannerbuen: en tynn lysring som står over kroppen og glir fra hode til føtter */
float sdRing(vec3 p){ vec3 q = p - vec3(u_scan, -.08, 0.); vec2 t = vec2(length(q.yz) - .4, q.x); return max(length(t) - .014, -p.y); }
float map(vec3 p){ return min(sdPlat(p), min(body(p), sdMat(p))); }
vec3 calcN(vec3 p){ const vec2 e = vec2(.0016, -.0016); return normalize(e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) + e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx)); }
float calcAO(vec3 p, vec3 n){ float o = 0., s = 1.; for (int i = 0; i < 5; i++) { float h = .015 + .04 * float(i); o += (h - map(p + n * h)) * s; s *= .72; } return clamp(1. - 2. * o, 0., 1.); }
float shadow(vec3 ro, vec3 rd){ float r = 1., t = .02; for (int i = 0; i < 26; i++) { float h = body(ro + rd * t); if (h < .19) r = min(r, 5. * h / t); t += clamp(h, .02, .1); if (r < .01 || t > 2.) break; } r = clamp(r, 0., 1.); return r * r * (3. - 2. * r); }
void main(){
  vec2 uv = (gl_FragCoord.xy - .5 * u_res) / u_res.y;
  vec3 ro = u_ro; vec3 ww = normalize(u_ta - ro); vec3 uu = normalize(cross(ww, vec3(0., 1., 0.))); vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + FL * ww);
  vec3 L = normalize(vec3(-.45, .9, .5));
  vec3 oc = ro - vec3(0., .2, 0.); float b = dot(oc, rd); float h = b * b - dot(oc, oc) + 1.6;
  vec4 outc = vec4(0.); float tHit = 1e9, dRm = 1e3;
  vec3 glowC = mix(u_c, vec3(1.), .42), lineC = mix(u_c, vec3(1.), .7);
  float ringOn = u_on * (.85 + .15 * u_br);
  if (h > 0.) {
    h = sqrt(h); float t = max(-b - h, 0.), tmax = -b + h; float dm = 1e9, tm = t; bool hit = false; float hitR = 0.;
    for (int i = 0; i < 150; i++) {
      vec3 pp = ro + rd * t;
      float ds = map(pp), dr = u_on > .01 ? sdRing(pp) : 1e3; dRm = min(dRm, dr);
      float d = min(ds, dr);
      if (d < dm) { dm = d; tm = t; hitR = step(dr, ds); }
      if (d < .00035 * t) { hit = true; break; }
      t += d * .92; if (t > tmax) break;
    }
    float cov = hit ? 1. : 1. - smoothstep(0., tm / (FL * u_res.y) * 1.8, dm);
    if (cov > 0. && hitR > .5) { tHit = tm; vec3 pr = ro + rd * tm; float rim = pow(1. - abs(dot(normalize(vec3(0., pr.y + .08, pr.z)), rd)), 1.5); outc = vec4(mix(vec3(1.), lineC, .35 + .4 * rim) * cov, cov) * ringOn; }
    else if (cov > 0.) {
      tHit = tm;
      vec3 p = ro + rd * tm; vec3 n = calcN(p);
      float dP = sdPlat(p), dB = body(p), dM = sdMat(p);
      float isB = step(dB, min(dP, dM)), isM = (1. - isB) * step(dM, dP);
      float nd = dot(n, L), dif = clamp((nd + .35) / 1.35, 0., 1.); dif *= dif;
      float sh = nd > -.3 ? shadow(p + n * .012, L) : 0.;
      float ao = calcAO(p, n);
      vec3 hv = normalize(L - rd); float nh = max(dot(n, hv), 0.); float fr = pow(1. - clamp(dot(n, -rd), 0., 1.), 2.6);
      vec3 sky = mix(vec3(.82, .87, .97), vec3(.97, .98, 1.), n.y * .5 + .5);
      vec3 aur = mix(vec3(.66, .92, .86), vec3(.80, .74, .97), clamp(n.x * .5 + .5, 0., 1.));
      float r = length(p.xz), top = smoothstep(.6, .9, n.y);
      vec3 plat = mix(vec3(.86, .88, .96), mix(vec3(.99, .99, 1.), vec3(.92, .94, .99), smoothstep(.1, PR, r)), top);
      vec3 skin = mix(vec3(.98, .96, .99), vec3(.95, .99, .98), clamp((p.x + .8) / 1.6, 0., 1.));
      vec3 base = isB > .5 ? skin : isM > .5 ? mix(u_c, vec3(1.), .74) : plat;
      float lit = (.48 + .18 * (n.y * .5 + .5)) * ao + .48 * dif * sh;
      vec3 col = base * lit * mix(vec3(.9, .92, 1.05), vec3(1.), sh * .6 + .4);
      col += vec3(1., .82, .9) * pow(clamp(1. - abs(nd), 0., 1.), 3.) * .06 * isB * ao;
      col += fr * mix(sky, aur, .55) * mix(.28, .5, isB) * ao;
      col += (pow(nh, 44.) * .3 + pow(nh, 8.) * .04) * sh * mix(.4, 1., isB);
      float dx = p.x - u_scan;
      float band = exp(-dx * dx * 70.);
      float trail = .26 * (1. - smoothstep(-.06, .06, dx)) * exp(min(dx, 0.) * 1.3);
      float line = exp(-dx * dx * 2600.);
      float gB = clamp((band * .9 + trail) * u_on + u_whole * .62, 0., 1.) * isB;
      vec3 gc = mix(u_c, vec3(1.), .16) * (.8 + .3 * dif) * mix(1., ao, .5) + fr * .16;
      col = mix(col, gc, gB * .86);
      col = mix(col, lineC * (.95 + .1 * dif), clamp(line * ringOn * (isB * .95 + isM * .7 + (1. - isB - isM) * .45 * top), 0., 1.));
      float foot = exp(-(dx * dx + pow(abs(p.z) - .39, 2.)) * 160.) * (1. - isB);
      float gF = (exp(-dx * dx * 26.) * .3 + foot * .7) * u_on * (1. - isB) * (.6 + .4 * top);
      col = mix(col, mix(u_c, vec3(1.), .5) * lit * 1.18, clamp(gF, 0., .8));
      outc = vec4(min(col, vec3(1.)) * cov, cov);
    }
  }
  if (abs(rd.x) > 1e-3 && u_on > .01) {
    float tp = (u_scan - ro.x) / rd.x;
    if (tp > 0. && tp < tHit) {
      vec3 q = ro + rd * tp; float rr = length(vec2(q.y + .08, q.z));
      float inside = (1. - smoothstep(.385, .398, rr)) * smoothstep(0., .02, q.y);
      float a = inside * (.07 + .26 * pow(smoothstep(.06, .4, rr), 3.)) * ringOn;
      outc = vec4(glowC * a, a) + outc * (1. - a);
    }
  }
  float g = (exp(-dRm * 26.) * .34 + exp(-dRm * 110.) * .6) * ringOn;
  outc = vec4(outc.rgb + glowC * g * (1. - outc.a * .4), clamp(outc.a + g, 0., 1.));
  outc.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255. * outc.a;
  gl_FragColor = outc;
}`;
function FbBody3D({ c, playing, onFail }) {
  const cvRef = React.useRef(null), shRef = React.useRef(null);
  const playRef = React.useRef(playing); playRef.current = playing;
  const [txt, setTxt] = React.useState({ i: 0, prev: -1, n: 0 });
  const [done, setDone] = React.useState(0);
  const reduce = fbReduce();
  React.useEffect(() => {
    const cv = cvRef.current; if (!cv) return;
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.FM3_PRESERVE });
    if (!gl) { onFail(); return; }
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn('FbBody3D', gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FBB_FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { onFail(); return; }
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['u_res', 'u_ro', 'u_ta', 'u_c', 'u_scan', 'u_on', 'u_whole', 'u_br'].forEach(k => { U[k] = gl.getUniformLocation(pr, k); });
    const k = Math.max(2, Math.min(window.devicePixelRatio || 1, 2.5));
    cv.width = Math.round(FBP_W * k); cv.height = Math.round(FBP_H * k);
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.u_res, cv.width, cv.height);
    const rgb = fbsHex(c); gl.uniform3f(U.u_c, rgb[0], rgb[1], rgb[2]); gl.clearColor(0, 0, 0, 0);
    const S = { el: 0, txt: 0, done: 0, pa: 1, cx: -.2 };
    const T0 = performance.now(); let raf = 0, last = 0, fast = true;
    const draw = (now) => {
      const t = (now - T0) / 1000, dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
      const live = !reduce, play = playRef.current;
      if (play) S.el += dt;
      const u = S.el % FBB_LOOP, T = fbbTimeline(u, reduce);
      fast = live && play;
      S.pa += ((play ? 1 : .45) - S.pa) * (1 - Math.exp(-dt * 1.6));
      if (T.txt !== S.txt) { const was = S.txt; S.txt = T.txt; setTxt(x => ({ i: T.txt, prev: was, n: x.n + 1 })); }
      if (T.done !== S.done) { S.done = T.done; setDone(T.done); }
      FBB_PROG.p = u / FBB_LOOP;
      const ph = (t % 6) / 6, br = live ? (ph < .4 ? -Math.cos(Math.PI * ph / .4) : Math.cos(Math.PI * (ph - .4) / .6)) : 0;
      S.cx += (Math.max(-.7, Math.min(.7, T.scan)) * .16 - S.cx) * (live ? 1 - Math.exp(-dt * .7) : 1);
      const yaw = -.72 + (live ? .05 * Math.sin(t * .13) : 0), el = .52 + (live ? .015 * Math.sin(t * .09) : 0), ta = [S.cx, .14, .1], D = 2.45;
      const ro = [ta[0] + D * Math.cos(el) * Math.sin(yaw), ta[1] + D * Math.sin(el), ta[2] + D * Math.cos(el) * Math.cos(yaw)];
      gl.uniform3f(U.u_ro, ro[0], ro[1], ro[2]); gl.uniform3f(U.u_ta, ta[0], ta[1], ta[2]);
      gl.uniform1f(U.u_br, br); gl.uniform1f(U.u_scan, T.scan); gl.uniform1f(U.u_on, T.on * S.pa); gl.uniform1f(U.u_whole, T.whole * S.pa);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (shRef.current) { const Q = fbpProject([0, -.12, 0], ro, ta); shRef.current.style.transform = `translate3d(${(Q[0] - 110).toFixed(1)}px,${(Q[1] + 2).toFixed(1)}px,0)`; }
    };
    const frame = (now) => { raf = requestAnimationFrame(frame); if (now - last < (reduce ? 240 : fast ? 14 : 30)) return; draw(now); };
    raf = requestAnimationFrame(frame);
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(raf); onFail(); };
    cv.addEventListener('webglcontextlost', lost);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener('webglcontextlost', lost);
      const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); };
  }, []);
  const label = (i) => i >= 7 ? tr('Kjenn hele kroppen', 'Feel the whole body') : tr('Kjenn etter i ' + FBB_REG[i][1], 'Notice ' + FBB_REG[i][2]);
  const line = (i) => <><span style={{ width: 8, height: 8, borderRadius: '50%', background: c, boxShadow: `0 0 10px ${c}`, flex: '0 0 auto' }} />{label(i)}</>;
  const txtS = { gridArea: '1 / 1', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap' };
  return (
    <div style={{ position: 'relative', width: FBP_W, height: FBP_H }}>
      <span ref={shRef} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 220, height: 28, borderRadius: '50%', background: `radial-gradient(closest-side, ${fbMix(c, 55)}, transparent)`, filter: 'blur(7px)', opacity: .7, willChange: 'transform' }} />
      <canvas ref={cvRef} aria-hidden style={{ position: 'absolute', inset: 0, width: FBP_W, height: FBP_H, display: 'block' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9, pointerEvents: 'none' }}>
        <span aria-live="polite" style={{ display: 'grid', placeItems: 'center', width: 236, height: 34, borderRadius: 'var(--r-pill)', background: 'color-mix(in srgb, var(--surface) 88%, transparent)', border: '1px solid var(--fi-rim)',
          boxShadow: `0 12px 22px -12px ${fbMix(c, 80)}, inset 0 1px 0 #fff`, ...fbRise(.2) }}>
          {txt.prev >= 0 && <span key={'o' + txt.n} aria-hidden style={{ ...txtS, animation: `fbTxtOut 1.2s ${FB_EASE} both` }}>{line(txt.prev)}</span>}
          <span key={'i' + txt.n} style={{ ...txtS, animation: `fbTxtIn 1.8s ${FB_EASE} ${txt.n ? .6 : 0}s both` }}>{line(txt.i)}</span>
        </span>
        <span aria-hidden style={{ display: 'flex', gap: 7, ...fbRise(.3) }}>
          {FBB_REG.map((_, k) => { const cur = k === done, lit = k < done;
            return <span key={k} style={{ width: 5, height: 5, borderRadius: '50%', background: lit || cur ? c : fbMix(c, 22), boxShadow: cur ? `0 0 8px ${c}` : lit ? `0 0 4px ${fbMix(c, 60)}` : 'none',
              transition: `background 1.4s ${FB_EASE}, box-shadow 1.4s ${FB_EASE}`, animation: cur && playing && !reduce ? `fbDotPulse 3.4s ${FB_EASE} infinite` : 'none' }} />; })}
        </span>
      </div>
    </div>
  );
}
function FbBodyStage({ c, playing }) {
  const [gl3d, setGl3d] = React.useState(true);
  return gl3d ? <FbBody3D c={c} playing={playing} onFail={() => setGl3d(false)} /> : <FbBodyStage2D c={c} playing={playing} />;
}
function FbBodyCtl({ playing, setPlaying, c, ink }) {
  const ringRef = React.useRef(null);
  const [tap, setTap] = React.useState(0);
  const rm = fbReduce(), POP = 'cubic-bezier(.3,1.4,.55,1)';
  React.useEffect(() => {
    let r = 0, l = 0;
    const f = (n) => { r = requestAnimationFrame(f); if (n - l < 60) return; l = n; if (ringRef.current) ringRef.current.style.strokeDashoffset = (1 - FBB_PROG.p).toFixed(4); };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, []);
  const toggle = () => { setPlaying(p => !p); setTap(t => t + 1); if (navigator.vibrate) { try { navigator.vibrate(6); } catch (e) {} } };
  const lab = [['Pause skanningen', 'Pause the scan', true], ['Fortsett skanningen', 'Resume the scan', false]];
  return (
    <div style={{ display: 'flex', justifyContent: 'center', ...fbRise(.3) }}>
      <button onClick={toggle} aria-pressed={!playing} className="vibe-press" style={{ ...fbGlassBtn(c, !playing), transform: 'none', translate: playing ? '0 0' : '0 -2px', position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 10, padding: '6px 18px 6px 6px', borderRadius: 'var(--r-pill)',
        transition: `translate .6s ${FB_EASE}, box-shadow .9s ${FB_EASE}, border-color .9s ${FB_EASE}, background .9s ${FB_EASE}`, animation: tap && !rm ? `fbTapOn .7s ${FB_EASE}` : 'none' }}>
        <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', overflow: 'hidden', pointerEvents: 'none' }}>
          {tap > 0 && !rm && <span key={tap} style={{ position: 'absolute', left: 4, top: '50%', marginTop: -20, width: 40, height: 40, borderRadius: '50%', boxShadow: `0 0 0 1.5px ${fbMix(c, 50)}, 0 0 16px ${fbMix(c, 40)}`, animation: `fbTapWave 1.1s ${FB_EASE} both` }} />}
        </span>
        <span style={{ position: 'relative', width: 36, height: 36, display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
          <svg aria-hidden viewBox="0 0 36 36" width="36" height="36" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)', overflow: 'visible' }}>
            <circle cx="18" cy="18" r="16.5" fill="none" stroke={fbMix(c, 18)} strokeWidth="2" />
            <circle ref={ringRef} cx="18" cy="18" r="16.5" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1"
              style={{ filter: `drop-shadow(0 0 3px ${fbMix(c, 70)})`, opacity: playing ? 1 : .5, transition: `opacity .8s ${FB_EASE}` }} />
          </svg>
          <span style={{ ...fbDome(c, 28), animation: !playing && !rm ? `fbGlow 3.4s ${FB_EASE} infinite` : 'none' }}>
            <svg aria-hidden viewBox="0 0 14 14" width={22} height={22} style={{ position: 'absolute', left: 7, top: 7, opacity: playing ? 1 : 0, transform: playing ? 'none' : 'scale(.4) rotate(90deg)', transition: `transform .5s ${playing ? POP : FB_EASE}, opacity .35s ${FB_EASE}` }}>
              <rect x="2.5" y="2" width="3" height="10" rx="1.5" fill={c} /><rect x="8.5" y="2" width="3" height="10" rx="1.5" fill={c} /></svg>
            <svg aria-hidden viewBox="0 0 14 14" width={22} height={22} style={{ position: 'absolute', left: 7.5, top: 7, opacity: playing ? 0 : 1, transform: playing ? 'scale(.4) rotate(-90deg)' : 'none', transition: `transform .5s ${playing ? FB_EASE : POP}, opacity .35s ${FB_EASE}` }}>
              <path d="M4 2.4 L11.6 7 L4 11.6 Z" fill={c} stroke={c} strokeWidth="1.6" strokeLinejoin="round" /></svg>
          </span>
        </span>
        <span style={{ display: 'grid', textAlign: 'left', position: 'relative' }}>
          {lab.map(([no, en, sh]) => { const v = sh === playing;
            return <span key={no} aria-hidden={!v} style={{ gridArea: '1 / 1', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: ink, whiteSpace: 'nowrap', opacity: v ? 1 : 0, filter: v ? 'none' : 'blur(4px)', transform: v ? 'none' : 'translateY(5px)', transition: `all .55s ${FB_EASE} ${v ? .12 : 0}s` }}>{tr(no, en)}</span>; })}
        </span>
      </button>
    </div>
  );
}

/* ---------- 4 · PUSTEN — orben følger tempoet ditt; tre rolige runder ---------- */
const FB_TEMPO = [['nat', 'Naturlig', 'Natural', 4, 6], ['slow', 'Roligere', 'Slower', 5, 7]];
function FbBreathStage2D({ tempo, c }) {
  const T = FB_TEMPO.find(x => x[0] === tempo);
  const ringRefs = React.useRef([]), glowRef = React.useRef(null), orbRef = React.useRef(null), innerRef = React.useRef(null);
  const [ui, setUi] = React.useState({ inhale: true, left: T[3], rounds: 0 });
  React.useEffect(() => {
    setUi({ inhale: true, left: T[3], rounds: 0 });
    if (fbReduce()) return;
    let r, t0 = performance.now(), last = '';
    const inn = T[3], ut = T[4], cyc = inn + ut;
    const f = (now) => {
      const t = (now - t0) / 1000, p = t % cyc, inhale = p < inn;
      const k = inhale ? fbEase(p / inn) : 1 - fbEase((p - inn) / ut);
      const s = .66 + .42 * k;
      if (orbRef.current) orbRef.current.style.transform = 'scale(' + s.toFixed(4) + ')';
      if (innerRef.current) innerRef.current.style.transform = 'scale(' + (1 / s).toFixed(4) + ')';
      if (glowRef.current) glowRef.current.style.transform = 'scale(' + (s * 1.2).toFixed(4) + ')';
      [1.5, 1.28, 1.08].forEach((m, j) => { const el = ringRefs.current[j]; if (el) { el.style.transform = 'scale(' + (s * m).toFixed(4) + ')'; el.style.opacity = (.35 + k * .4).toFixed(3); } });
      const left = Math.ceil(inhale ? inn - p : cyc - p), rounds = Math.floor(t / cyc);
      const key = inhale + '|' + left + '|' + Math.min(rounds, 3);
      if (key !== last) { last = key; setUi({ inhale, left, rounds }); }
      r = requestAnimationFrame(f);
    };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, [tempo]);
  const { inhale, left, rounds } = ui, done = rounds >= 3;
  const wc = { willChange: 'transform' };
  return (
    <div style={{ position: 'relative', width: 260, height: 220, display: 'grid', placeItems: 'center' }}>
      {[1.5, 1.28, 1.08].map((m, j) => <span key={j} ref={el => ringRefs.current[j] = el} aria-hidden style={{ position: 'absolute', width: 150, height: 150, borderRadius: '50%', border: `1.5px solid ${fbMix(c, 30 - j * 6)}`, transform: `scale(${.66 * m})`, ...wc }} />)}
      <span ref={glowRef} aria-hidden style={{ position: 'absolute', width: 150, height: 150, borderRadius: '50%', transform: 'scale(.8)', background: `radial-gradient(circle, ${fbMix(c, 42)}, transparent 66%)`, ...wc }} />
      <span ref={orbRef} style={{ position: 'relative', width: 150, height: 150, borderRadius: '50%', transform: 'scale(.66)', display: 'grid', placeItems: 'center', ...wc,
        background: `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #E8F6F8 45%, ${fbMix(c, 55)} 100%)`,
        boxShadow: `0 30px 50px -18px ${fbMix(c, 85)}, 0 8px 18px rgba(20,28,48,.16), inset 0 2px 0 #fff, inset 0 -10px 20px ${fbMix(c, 35)}` }}>
        <span ref={innerRef} style={{ transform: 'scale(1.5)', textAlign: 'center', fontFamily: 'var(--font-ui)', ...wc }}>
          <span key={done ? 'd' : inhale ? 'i' : 'o'} style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', whiteSpace: 'nowrap', animation: `fbFade .6s ${FB_EASE} both` }}>{done ? tr('Fint', 'Lovely') : inhale ? tr('Pust inn', 'Breathe in') : tr('Pust ut', 'Breathe out')}</span>
          <span style={{ display: 'block', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', marginTop: 3, whiteSpace: 'nowrap' }}>{done ? tr('Dette er din pust', 'This is your breath') : left}</span>
        </span>
      </span>
      <div style={{ position: 'absolute', bottom: -4, display: 'flex', gap: 6 }}>
        {[0, 1, 2].map(j => <span key={j} style={{ width: 26, height: 4, borderRadius: 2, background: rounds > j ? `linear-gradient(90deg, #96E8D2, ${c})` : fbMix(c, 18), boxShadow: rounds > j ? `0 0 10px ${fbMix(c, 70)}` : 'none', transition: `all .8s ${FB_EASE}` }} />)}
      </div>
    </div>
  );
}
/* 3D-versjon: en glasskule svever over plattformen og fylles med lys når du puster inn, og tømmes når du puster ut.
   Små lyspartikler trekkes inn mot kulen på innpust og slippes ut på utpust, og en rolig ring brer seg over plattformen når pusten forlater deg.
   Teksten bytter bare mellom inn og ut, uten nedtelling, og glir inn i takt med kulen. */
const FBR_LIVE = { k: .5, seg: 0 };
const FBR_FS = `
precision highp float;
uniform vec2 u_res; uniform vec3 u_ro; uniform vec3 u_ta; uniform vec3 u_c;
uniform float u_k; uniform float u_R; uniform float u_y; uniform float u_t;
uniform vec4 u_rip; uniform vec4 u_ripa;
const float PR = 1.0; const float PH = .12; const float RR = .06; const float FL = 1.38;
float sdPlat(vec3 p){ vec2 q = vec2(length(p.xz) - (PR - RR), abs(p.y + PH * .5) - (PH * .5 - RR)); return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - RR; }
vec3 platN(vec3 p){ const vec2 e = vec2(.0015, -.0015); return normalize(e.xyy * sdPlat(p + e.xyy) + e.yyx * sdPlat(p + e.yyx) + e.yxy * sdPlat(p + e.yxy) + e.xxx * sdPlat(p + e.xxx)); }
float hash(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1., 0., 0.)), f.x), mix(hash(i + vec3(0., 1., 0.)), hash(i + vec3(1., 1., 0.)), f.x), f.y),
             mix(mix(hash(i + vec3(0., 0., 1.)), hash(i + vec3(1., 0., 1.)), f.x), mix(hash(i + vec3(0., 1., 1.)), hash(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
vec3 env(vec3 r){
  vec3 c = mix(vec3(.80, .86, .96), vec3(.97, .98, 1.), smoothstep(-.1, .7, r.y));
  c = mix(c, vec3(.93, .94, .99), smoothstep(0., -.25, r.y));
  c += smoothstep(.82, .97, dot(r, normalize(vec3(-.5, 1., .3)))) * 1.1;
  c += smoothstep(.9, .99, dot(r, normalize(vec3(.8, .35, .5)))) * .45;
  return c;
}
float sphSoft(vec3 ro, vec3 rd, vec4 s, float k){ vec3 oc = ro - s.xyz; float b = dot(oc, rd); float c = dot(oc, oc) - s.w * s.w; float h = b * b - c;
  float d = sqrt(max(0., s.w * s.w - h)) - s.w; float t = -b - sqrt(max(h, 0.)); return t < 0. ? 1. : smoothstep(0., 1., 2.5 * k * d / t); }
float marchPlat(vec3 ro, vec3 rd, out float dm, out float tm){
  dm = 1e9; tm = 0.;
  vec3 oc = ro - vec3(0., -.06, 0.); float b = dot(oc, rd); float h = b * b - dot(oc, oc) + 1.12;
  if (h < 0.) return -1.;
  h = sqrt(h); float t = max(-b - h, 0.), tmax = -b + h;
  for (int i = 0; i < 64; i++) { float d = sdPlat(ro + rd * t); if (d < dm) { dm = d; tm = t; } if (d < .0004 * t + .0002) return t; t += d; if (t > tmax) break; }
  return -1.;
}
vec3 shadePlat(vec3 p, vec3 rd, vec3 sc){
  vec3 L = normalize(vec3(-.5, 1., .3));
  vec3 n = platN(p); float r = length(p.xz), top = smoothstep(.6, .9, n.y);
  vec3 base = mix(vec3(.86, .88, .96), mix(vec3(.99, .99, 1.), vec3(.92, .94, .99), smoothstep(.1, PR, r)), top);
  float dif = clamp(dot(n, L), 0., 1.);
  float sh = mix(1., sphSoft(p, L, vec4(sc, u_R), 6.), .42);
  vec3 col = base * (.48 + .14 * (n.y * .5 + .5) + .36 * dif * sh) * mix(vec3(.88, .9, 1.03), vec3(1.), sh);
  vec3 cp = sc - L * (sc.y / L.y);
  float cd = length(p.xz - cp.xz) / (u_R * .55);
  col += mix(u_c, vec3(1.), .45) * exp(-cd * cd) * (.14 + .3 * u_k) * top;
  float gd = length(p.xz - sc.xz);
  col += u_c * exp(-gd * gd * 5.) * (.04 + .1 * u_k) * top;
  vec3 rc = mix(u_c, vec3(1.), .4);
  float w;
  w = (gd - u_rip.x) * 20.; col = mix(col, rc, exp(-w * w) * u_ripa.x * top * .65);
  w = (gd - u_rip.y) * 20.; col = mix(col, rc, exp(-w * w) * u_ripa.y * top * .65);
  w = (gd - u_rip.z) * 20.; col = mix(col, rc, exp(-w * w) * u_ripa.z * top * .65);
  w = (gd - u_rip.w) * 20.; col = mix(col, rc, exp(-w * w) * u_ripa.w * top * .65);
  float fr = pow(1. - clamp(dot(n, -rd), 0., 1.), 3.);
  col += fr * env(reflect(rd, n)) * .22;
  return min(col, vec3(1.));
}
void main(){
  vec2 uv = (gl_FragCoord.xy - .5 * u_res) / u_res.y;
  vec3 ro = u_ro; vec3 ww = normalize(u_ta - ro); vec3 uu = normalize(cross(ww, vec3(0., 1., 0.))); vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + FL * ww);
  vec3 sc = vec3(0., u_y, 0.); float R = u_R; float px = 1. / (FL * u_res.y);
  float dm, tm; float tp = marchPlat(ro, rd, dm, tm);
  vec4 back = vec4(0.);
  float covP = tp > 0. ? 1. : (tm > 0. ? 1. - smoothstep(0., tm * px * 1.8, dm) : 0.);
  if (covP > 0.) back = vec4(shadePlat(ro + rd * (tp > 0. ? tp : tm), rd, sc) * covP, covP);
  vec4 outc = back;
  vec3 oc = ro - sc; float b = dot(oc, rd); float h = b * b - dot(oc, oc) + R * R;
  float dperp = sqrt(max(dot(oc, oc) - b * b, 0.));
  float cs = clamp((R - dperp) / (max(-b, .1) * px * 1.5) + .5, 0., 1.);
  if (cs > 0. && -b > 0.) {
    float hs = sqrt(max(h, 0.)); float t0 = -b - hs, t1 = -b + hs;
    vec3 p = ro + rd * t0; vec3 n = normalize(p - sc);
    float cosi = clamp(dot(n, -rd), 0., 1.);
    float F = .05 + .95 * pow(1. - cosi, 4.);
    vec3 refl = env(reflect(rd, n));
    vec3 r1 = refract(rd, n, 1. / 1.22);
    vec3 pe = p + r1 * (-2. * dot(r1, p - sc)); vec3 ne = normalize(pe - sc);
    vec3 r2 = refract(r1, -ne, 1.22); if (dot(r2, r2) < .01) r2 = reflect(r1, -ne);
    float dm2, tm2; float tp2 = marchPlat(pe, r2, dm2, tm2);
    vec4 trans = tp2 > 0. ? vec4(shadePlat(pe + r2 * tp2, r2, sc), 1.) : vec4(0.);
    vec3 em = vec3(0.); float dens = 0.; float ln = t1 - t0;
    for (int i = 0; i < 10; i++) {
      float s = (float(i) + .5) / 10.;
      vec3 q = (ro + rd * (t0 + ln * s) - sc) / R;
      vec3 qn = q * 1.7 + vec3(0., -u_t * .07, u_t * .045);
      float nz = noise(qn) * .62 + noise(qn * 2.1 + 3.1) * .38;
      float d = smoothstep(1., .1, length(q)) * (.3 + .7 * nz);
      vec3 cc = mix(vec3(.62, .93, .86), u_c, smoothstep(-.7, .7, q.y + nz * .5 - .25));
      cc = mix(cc, vec3(.84, .78, .99), smoothstep(.45, .95, nz) * .55);
      em += cc * d; dens += d;
    }
    float kk = .22 + .78 * u_k;
    em *= ln / R * .1 * kk * 1.25; dens *= ln / R * .1 * kk;
    float core = exp(-dperp * dperp / (R * R) * 3.2) * (.18 + .5 * u_k);
    em += mix(u_c, vec3(1.), .6) * core * .55; dens += core * .4;
    float ia = clamp(dens, 0., .82);
    vec4 layer = vec4(em, ia) + trans * (1. - ia);
    layer.rgb *= mix(vec3(1.), mix(u_c, vec3(1.), .72), .45);
    float sp = pow(max(dot(reflect(rd, n), normalize(vec3(-.5, 1., .3))), 0.), 180.) * 1.6;
    float rim = smoothstep(.25, 0., cosi) * .35;
    vec4 sph = vec4(F * refl + (1. - F) * layer.rgb + sp + mix(u_c, vec3(1.), .5) * rim * .5, F + (1. - F) * layer.a + sp + rim * .3);
    sph = clamp(sph, 0., 1.);
    outc = sph * cs + back * (1. - cs);
  }
  outc.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255. * outc.a;
  gl_FragColor = outc;
}`;
const FBR_N = 14;
const FBR_WORD = { in: ['Pust inn', 'Breathe in', 'Kjenn magen heve seg', 'Feel the belly rise'], out: ['Pust ut', 'Breathe out', 'La pusten gå av seg selv', 'Let it leave on its own'], done: ['Fint', 'Lovely', 'Dette er din pust', 'This is your breath'] };
function FbBreath3D({ tempo, c, onFail }) {
  const cvRef = React.useRef(null), shRef = React.useRef(null), txtRef = React.useRef(null), mRef = React.useRef([]), barRef = React.useRef([]);
  const tempoRef = React.useRef(tempo); tempoRef.current = tempo;
  const [ph, setPh] = React.useState({ w: 'in', prev: null, n: 0, rounds: 0 });
  const reduce = fbReduce();
  React.useEffect(() => {
    const cv = cvRef.current; if (!cv) return;
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.FM3_PRESERVE });
    if (!gl) { onFail(); return; }
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn('FbBreath3D', gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FBR_FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { onFail(); return; }
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['u_res', 'u_ro', 'u_ta', 'u_c', 'u_k', 'u_R', 'u_y', 'u_t', 'u_rip', 'u_ripa'].forEach(k => { U[k] = gl.getUniformLocation(pr, k); });
    const kx = Math.max(1.75, Math.min(window.devicePixelRatio || 1, 2));
    cv.width = Math.round(FBP_W * kx); cv.height = Math.round(FBP_H * kx);
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.u_res, cv.width, cv.height);
    const rgb = fbsHex(c); gl.uniform3f(U.u_c, rgb[0], rgb[1], rgb[2]); gl.clearColor(0, 0, 0, 0);
    const S = { seg: 0, f: 0, rounds: 0, doneLeft: 0, w: 'in' };
    const rip = [0, 0, 0, 0], ripT = [-99, -99, -99, -99]; let slot = 0;
    const T0 = performance.now(); let raf = 0, last = 0;
    const word = () => S.doneLeft > 0 ? 'done' : S.seg ? 'out' : 'in';
    const draw = (now) => {
      const t = (now - T0) / 1000, dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
      const TT = FB_TEMPO.find(x => x[0] === tempoRef.current), dur = S.seg ? TT[4] : TT[3];
      S.f += dt / dur;
      if (S.f >= 1) {
        S.f -= 1; S.seg = 1 - S.seg;
        if (S.seg === 1) { slot = (slot + 1) % 4; ripT[slot] = t; }
        else { S.rounds++; if (S.rounds === 3) S.doneLeft = 1; else if (S.doneLeft > 0) S.doneLeft--; }
        const w = word(); if (w !== S.w) { const pw = S.w; S.w = w; setPh(x => ({ w, prev: pw, n: x.n + 1, rounds: S.rounds })); }
      }
      const e = .5 - .5 * Math.cos(Math.PI * S.f), k = reduce ? .55 : S.seg ? 1 - e : e;
      FBR_LIVE.k = k; FBR_LIVE.seg = S.seg;
      const R = .4 + .14 * k, y = .75 + .05 * k + (reduce ? 0 : .012 * Math.sin(t * .5));
      for (let i = 0; i < 4; i++) rip[i] = .22 + (t - ripT[i]) * .19;
      const ra = ripT.map(s => { const a = t - s; return a < 0 || a > 6 ? 0 : Math.min(1, a / .6) * Math.pow(1 - a / 6, 1.6) * .9; });
      const yaw = -.38 + (reduce ? 0 : .07 * Math.sin(t * .11)), el = .3, ta = [0, .38, 0], D = 3.3;
      const ro = [D * Math.cos(el) * Math.sin(yaw), ta[1] + D * Math.sin(el), D * Math.cos(el) * Math.cos(yaw)];
      gl.uniform3f(U.u_ro, ro[0], ro[1], ro[2]); gl.uniform3f(U.u_ta, 0, ta[1], 0);
      gl.uniform1f(U.u_k, k); gl.uniform1f(U.u_R, R); gl.uniform1f(U.u_y, y); gl.uniform1f(U.u_t, t);
      gl.uniform4f(U.u_rip, rip[0], rip[1], rip[2], rip[3]); gl.uniform4f(U.u_ripa, ra[0], ra[1], ra[2], ra[3]);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      const C = fbpProject([0, y, 0], ro, ta);
      if (txtRef.current) txtRef.current.style.transform = `translate3d(${(C[0] - 70).toFixed(1)}px,${(C[1] - 18).toFixed(1)}px,0) scale(${(.94 + .1 * k).toFixed(4)})`;
      if (shRef.current) { const Q = fbpProject([0, -.12, 0], ro, ta); shRef.current.style.transform = `translate3d(${(Q[0] - 110).toFixed(1)}px,${(Q[1] + 2).toFixed(1)}px,0)`; }
      for (let i = 0; i < FBR_N; i++) { const el2 = mRef.current[i]; if (!el2) continue;
        if (reduce) { el2.style.opacity = 0; continue; }
        const fi = Math.max(0, Math.min(1, (S.f - (i % 5) * .07) / .68)), s = .5 - .5 * Math.cos(Math.PI * fi);
        const th = i * 2 * Math.PI / FBR_N + (i % 2) * .2 + (S.seg ? 0 : fi * .9) - (S.seg ? fi * .5 : 0), hy = ((i * 37) % 7 / 6 - .5) * .7;
        const rr = S.seg ? R * 1.04 + s * (1.15 - R) : 1.12 - s * (1.12 - R * 1.04);
        const P = [Math.cos(th) * rr, y + hy * rr * .8 + (S.seg ? s * .22 : 0), Math.sin(th) * rr];
        const Q = fbpProject(P, ro, ta), dz = Q[2] - fbpProject([0, y, 0], ro, ta)[2];
        const behind = dz > 0 && Math.hypot(Q[0] - C[0], Q[1] - C[1]) < R * FBP_FL * FBP_H / C[2] * 1.02;
        const a = Math.sin(Math.PI * fi) * (S.seg ? .65 : .9) * (behind ? .35 : 1);
        el2.style.transform = `translate3d(${(Q[0] - 2.5).toFixed(1)}px,${(Q[1] - 2.5).toFixed(1)}px,0) scale(${(3.1 / Q[2]).toFixed(3)})`; el2.style.opacity = a.toFixed(3);
      }
      for (let j = 0; j < 3; j++) { const el3 = barRef.current[j]; if (!el3) continue;
        const pj = S.rounds > j ? 1 : S.rounds === j ? (S.seg ? .5 + S.f * .5 : S.f * .5) : 0; el3.style.transform = `scaleX(${pj.toFixed(4)})`; }
    };
    const frame = (now) => { raf = requestAnimationFrame(frame); if (now - last < (reduce ? 200 : 14)) return; draw(now); };
    raf = requestAnimationFrame(frame);
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(raf); onFail(); };
    cv.addEventListener('webglcontextlost', lost);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener('webglcontextlost', lost);
      const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); };
  }, []);
  const tS = { gridArea: '1 / 1', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', whiteSpace: 'nowrap', textShadow: '0 0 14px rgba(255,255,255,.95), 0 0 4px rgba(255,255,255,.8)' };
  const word = (w) => tr(FBR_WORD[w][0], FBR_WORD[w][1]), sub = (w) => tr(FBR_WORD[w][2], FBR_WORD[w][3]);
  return (
    <div style={{ position: 'relative', width: FBP_W, height: FBP_H }}>
      <span ref={shRef} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 220, height: 28, borderRadius: '50%', background: `radial-gradient(closest-side, ${fbMix(c, 55)}, transparent)`, filter: 'blur(7px)', opacity: .7, willChange: 'transform' }} />
      <canvas ref={cvRef} aria-hidden style={{ position: 'absolute', inset: 0, width: FBP_W, height: FBP_H, display: 'block' }} />
      {Array.from({ length: FBR_N }, (_, i) => <span key={i} ref={el => { mRef.current[i] = el; }} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 5, height: 5, borderRadius: '50%', opacity: 0, pointerEvents: 'none', willChange: 'transform, opacity',
        background: i % 3 ? '#fff' : `color-mix(in srgb, ${c} 45%, #fff)`, boxShadow: `0 0 6px ${fbMix(c, 80)}, 0 0 2px #fff` }} />)}
      <div ref={txtRef} aria-live="polite" style={{ position: 'absolute', left: 0, top: 0, width: 140, height: 36, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', pointerEvents: 'none', willChange: 'transform' }}>
        {ph.prev && <span key={'o' + ph.n} aria-hidden style={{ ...tS, animation: `fbTxtOut 1.4s ${FB_EASE} both` }}>{word(ph.prev)}</span>}
        <span key={'i' + ph.n} style={{ ...tS, animation: `fbTxtIn 1.9s ${FB_EASE} ${ph.n ? .5 : .2}s both` }}>{word(ph.w)}</span>
      </div>
      <div aria-hidden style={{ position: 'absolute', left: 0, right: 0, bottom: -12, height: 16, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-2)' }}>
        {ph.prev && <span key={'so' + ph.n} style={{ ...tS, textShadow: 'none', animation: `fbTxtOut 1.4s ${FB_EASE} both` }}>{sub(ph.prev)}</span>}
        <span key={'si' + ph.n} style={{ ...tS, textShadow: 'none', animation: `fbTxtIn 1.9s ${FB_EASE} ${ph.n ? .8 : .4}s both` }}>{sub(ph.w)}</span>
      </div>
      <div aria-hidden style={{ position: 'absolute', left: 0, right: 0, bottom: -26, display: 'flex', justifyContent: 'center', gap: 6 }}>
        {[0, 1, 2].map(j => <span key={j} style={{ width: 26, height: 4, borderRadius: 2, overflow: 'hidden', background: fbMix(c, 18), boxShadow: ph.rounds > j ? `0 0 10px ${fbMix(c, 70)}` : 'none', transition: `box-shadow 1.2s ${FB_EASE}` }}>
          <span ref={el => { barRef.current[j] = el; }} style={{ display: 'block', width: '100%', height: '100%', borderRadius: 2, background: `linear-gradient(90deg, #96E8D2, ${c})`, transformOrigin: 'left center', transform: 'scaleX(0)' }} /></span>)}
      </div>
    </div>
  );
}
function FbBreathStage({ tempo, c }) {
  const [gl3d, setGl3d] = React.useState(true);
  return gl3d ? <FbBreath3D tempo={tempo} c={c} onFail={() => setGl3d(false)} /> : <FbBreathStage2D tempo={tempo} c={c} />;
}
function FbBreathCtl({ tempo, setTempo, c, ink }) {
  const idx = FB_TEMPO.findIndex(x => x[0] === tempo);
  const [tap, setTap] = React.useState(0);
  const liveRef = React.useRef([]);
  const rm = fbReduce(), POP = 'cubic-bezier(.3,1.4,.55,1)';
  React.useEffect(() => {
    if (rm) return;
    let r = 0;
    const f = () => { r = requestAnimationFrame(f); liveRef.current.forEach(el => { if (el) el.style.transform = `scale(${(.6 + .4 * FBR_LIVE.k).toFixed(4)})`; }); };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, []);
  const pick = (k) => { setTap(t => t + 1); if (k !== tempo) { setTempo(k); if (navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} } } };
  return (
    <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 8 }}>
      {FB_TEMPO.map(([k], i) => <span key={'pl' + k} aria-hidden style={{ ...fbGlassBtn(c, false), transform: 'none', gridRow: 1, gridColumn: i + 1, position: 'relative', zIndex: 0, ...fbRise(.3 + i * .05) }} />)}
      <span aria-hidden style={{ position: 'absolute', zIndex: 1, top: 0, bottom: 0, left: 0, width: 'calc((100% - 8px) / 2)', pointerEvents: 'none',
        transform: `translateX(calc(${idx} * (100% + 8px))) translateY(-2px)`, transition: rm ? 'none' : `transform .8s ${POP}` }}>
        <span key={tap} style={{ position: 'absolute', inset: 0, borderRadius: 20, overflow: 'hidden',
          background: `radial-gradient(120% 90% at 50% 100%, ${fbMix(c, 22)}, transparent 70%), radial-gradient(70% 90% at 22px 50%, ${fbMix(c, 14)}, transparent 70%), color-mix(in srgb, var(--surface) 94%, transparent)`,
          border: `1px solid color-mix(in srgb, ${c} 50%, #fff)`,
          boxShadow: `0 20px 32px -16px ${fbMix(c, 90)}, 0 8px 16px -10px rgba(16,28,60,.26), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -2px 4px rgba(120,110,170,.1)`,
          animation: tap && !rm ? `fbSlide .8s ${FB_EASE}` : fbRise(.4).animation }}>
          {tap > 0 && !rm && <span style={{ position: 'absolute', left: 3, top: '50%', width: 40, height: 40, marginTop: -20, borderRadius: '50%', boxShadow: `0 0 0 1.5px ${fbMix(c, 50)}, 0 0 16px ${fbMix(c, 40)}`, animation: `fbTapWave 1.1s ${FB_EASE} .3s both` }} />}
        </span>
      </span>
      {FB_TEMPO.map(([k, no, en, a, b], i) => { const on = tempo === k, fx = on && tap > 0 && !rm;
        return <button key={k} onClick={() => pick(k)} aria-pressed={on} className="vibe-press" style={{ gridRow: 1, gridColumn: i + 1, position: 'relative', zIndex: 2, background: 'transparent', border: 'none', borderRadius: 20, cursor: 'pointer', fontFamily: 'var(--font-ui)',
          display: 'flex', alignItems: 'center', gap: 9, padding: '8px 10px 8px 8px', minWidth: 0, ...fbRise(.3 + i * .05) }}>
          <span style={{ ...fbDome(c, 30), translate: on ? '0 -1px' : '0 0', transition: `translate .6s ${POP}` }}>
            <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', opacity: on ? 1 : 0, transform: on ? 'scale(1)' : 'scale(.4)',
              transition: `transform ${on ? .7 : .35}s ${on ? POP : FB_EASE} ${on ? .2 : 0}s, opacity ${on ? .3 : .35}s ${FB_EASE} ${on ? .2 : 0}s` }}>
              <span ref={el => { liveRef.current[i] = on ? el : null; }} style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(120% 120% at 32% 24%, color-mix(in srgb, ${c} 45%, #fff) 0%, ${c} 76%)`,
                boxShadow: `0 0 10px ${fbMix(c, 60)}, inset 0 1.5px 0 rgba(255,255,255,.6), inset 0 -3px 5px rgba(10,40,60,.22)`, transform: 'scale(.8)' }} />
            </span>
            <span key={on ? 'y' + tap : 'n'} style={{ position: 'relative', display: 'grid', animation: on && !rm ? `fbPop .6s ${FB_EASE} .22s both` : 'none' }}><Icon name={k === 'nat' ? 'wind' : 'waves'} size={14} color={on ? '#fff' : c} /></span>
            {fx && <span key={'r' + tap} aria-hidden style={{ position: 'absolute', inset: -2, borderRadius: '50%', border: `1.5px solid ${c}`, animation: `fbRingOut 1s ${FB_EASE} .3s both` }} />}
            {fx && [0, 1, 2, 3, 4, 5].map(j => { const an = (j * 60 + 20) * Math.PI / 180, d = 19 + (j % 2) * 7;
              return <span key={'s' + tap + j} aria-hidden style={{ position: 'absolute', left: 13, top: 13, width: 4, height: 4, borderRadius: '50%', background: j % 2 ? '#fff' : c, boxShadow: `0 0 6px ${c}`, pointerEvents: 'none',
                '--dx': (Math.cos(an) * d).toFixed(1) + 'px', '--dy': (Math.sin(an) * d).toFixed(1) + 'px', animation: `fbSpark .85s ${FB_EASE} ${(.34 + j * .02).toFixed(2)}s both` }} />; })}
          </span>
          <span style={{ textAlign: 'left', minWidth: 0 }}>
            <span style={{ display: 'block', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: ink, whiteSpace: 'nowrap' }}>{tr(no, en)}</span>
            <span style={{ display: 'block', fontSize: 13, lineHeight: '20px', color: on ? 'var(--ink-2)' : 'var(--ink-3)', whiteSpace: 'nowrap', transition: `color .8s ${FB_EASE}` }}>{tr(`${a} s inn · ${b} s ut`, `${a} s in · ${b} s out`)}</span></span>
        </button>; })}
    </div>
  );
}

/* ---------- 5 · SANSENE — fem kronblader rundt et levende midtpunkt ---------- */
const FB_SENSES = [
  ['pust', 'wind', 'Pust', 'Breath', 'Kjenn luften møte neseborene, kjølig inn og varm ut.', 'Feel the air meet your nostrils, cool in and warm out.'],
  ['hor', 'ear', 'Hørsel', 'Hearing', 'Lytt til den fjerneste lyden, og så den nærmeste.', 'Listen for the farthest sound, then the nearest.'],
  ['lukt', 'flower-2', 'Lukt', 'Smell', 'Legg merke til dufter i rommet, uten å lete.', 'Notice scents in the room, without searching.'],
  ['smak', 'droplet', 'Smak', 'Taste', 'Kjenn smaken i munnen akkurat nå. Tungen hviler.', 'Notice the taste in your mouth right now. The tongue rests.'],
  ['syn', 'eye', 'Syn', 'Sight', 'La blikket hvile på ett punkt. Mykt, uten å stirre.', 'Let the gaze rest on one point. Softly, without staring.'],
];
function FbSenseCore({ k, c }) {
  const box = { position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' };
  if (k === 'pust') return <div style={box}><span style={{ width: 54, height: 54, borderRadius: '50%', background: `radial-gradient(circle, #fff, ${fbMix(c, 50)})`, animation: `fbBreath 6s ${FB_EASE} infinite` }} /></div>;
  if (k === 'hor') return <div style={box}>{[0, 1, 2].map(j => <span key={j} style={{ position: 'absolute', width: 40, height: 40, borderRadius: '50%', border: `2px solid ${c}`, animation: `fbWave 2.7s ${FB_EASE} ${j * .9}s infinite` }} />)}<Icon name="ear" size={22} color={c} /></div>;
  if (k === 'lukt') return <div style={box}><svg viewBox="0 0 80 80" width="80" height="80">{[0, 1, 2].map(j => <path key={j} d={`M${28 + j * 12} 66 C${20 + j * 12} 52 ${40 + j * 12} 44 ${30 + j * 12} 26`} fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" style={{ animation: `fbWisp 3.3s ${FB_EASE} ${j * 1.1}s infinite` }} />)}</svg></div>;
  if (k === 'smak') return <div style={box}><span style={{ position: 'absolute', width: 16, height: 16, borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)', background: c, boxShadow: `0 0 12px ${c}`, animation: `fbDrop 3s ${FB_EASE} infinite` }} /><span style={{ position: 'absolute', top: '62%', width: 50, height: 14, borderRadius: '50%', border: `2px solid ${c}`, animation: `fbRipple 3s ${FB_EASE} infinite` }} /></div>;
  return <div style={box}>{typeof LsEye !== 'undefined' ? <LsEye level={4} size={78} glow={false} /> : <Icon name="eye" size={30} color={c} />}</div>;
}
function FbSensesStage2D({ act, setAct, c }) {
  const S = 250, R = 94, cx = S / 2;
  const rot = 0;
  return (
    <div style={{ position: 'relative', width: S, height: S - 20, marginTop: -6 }}>
      <svg viewBox={`0 0 ${S} ${S}`} width={S} height={S} style={{ position: 'absolute', inset: 0, overflow: 'visible', animation: `fbSway 24s ${FB_EASE} infinite` }}>
        <circle cx={cx} cy={cx} r={R} fill="none" stroke={c} strokeOpacity=".2" strokeWidth="1.5" strokeDasharray="2 8" strokeLinecap="round" />
        {FB_SENSES.map((s, i) => { const a = (-90 + i * 72) * Math.PI / 180, x = cx + R * Math.cos(a), y = cx + R * Math.sin(a); return act === i ? <line key={i} x1={cx} y1={cx} x2={x} y2={y} stroke={c} strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" style={{ animation: `fbFade .6s ${FB_EASE} both` }} /> : null; })}
      </svg>
      <span style={{ ...fbDome(c, 104), position: 'absolute', left: cx - 52, top: cx - 52, overflow: 'hidden', boxShadow: `0 26px 40px -14px ${fbMix(c, 85)}, 0 6px 14px rgba(20,28,48,.16), inset 0 2px 0 #fff, inset 0 -8px 14px ${fbMix(c, 26)}` }}>
        <div key={act} style={{ position: 'absolute', inset: 0, animation: `fbCoreIn .8s ${FB_EASE} both` }}><FbSenseCore k={FB_SENSES[act][0]} c={c} /></div>
      </span>
      {FB_SENSES.map((s, i) => {
        const a = (-90 + i * 72 + rot) * Math.PI / 180, x = cx + R * Math.cos(a), y = cx + R * Math.sin(a), on = act === i;
        return (
          <button key={s[0]} onClick={() => setAct(i)} className="vibe-press" aria-label={tr(s[2], s[3])} style={{ ...fbDome(c, 54), position: 'absolute', left: x - 27, top: y - 27, width: 54, height: 54, borderRadius: '50%', border: 'none', cursor: 'pointer', padding: 0, background: on ? `radial-gradient(120% 120% at 32% 24%, #fff 0%, ${fbMix(c, 30)} 100%)` : fbDome(c, 54).background,
            transform: on ? 'scale(1.14)' : 'scale(1)', transition: `transform .6s ${FB_EASE}, background .6s`, boxShadow: on ? `0 16px 26px -10px ${fbMix(c, 95)}, 0 0 0 3px rgba(255,255,255,.7), inset 0 1.5px 0 #fff` : fbDome(c, 54).boxShadow, animation: `fbPetal .8s ${FB_EASE} ${.2 + i * .07}s both` }}>
            <Icon name={s[1]} size={20} color={c} />
          </button>
        );
      })}
    </div>
  );
}
/* 3D-versjon: en glasskule svever over plattformen med den valgte sansen levende inni seg. Fem perler (én per sans) ligger i en rolig bane rundt.
   Trykk på en perle: banen dreier den fram til deg, den løfter seg og lyser, og en lystråd kobler den til kulen. Hver sans får 14 sekunder. */
const FB_SENSE_DWELL = 14000;
const FBQ_RG = .8, FBQ_PY = .27, FBQ_SY = .8, FBQ_R = .44, FBQ_YAW = -.3, FBQ_EL = .3, FBQ_D = 3.15, FBQ_TY = .4;
const FBQ_FS = `
precision highp float;
uniform vec2 u_res; uniform vec3 u_ro; uniform vec3 u_ta; uniform vec3 u_c; uniform float u_t;
uniform vec4 u_p[5]; uniform float u_w[5]; uniform vec3 u_s; uniform float u_R; uniform vec3 u_bA; uniform float u_beam;
const float PR = 1.0; const float PH = .12; const float RR = .06; const float FL = 1.38;
float sdPlat(vec3 p){ vec2 q = vec2(length(p.xz) - (PR - RR), abs(p.y + PH * .5) - (PH * .5 - RR)); return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - RR; }
vec3 platN(vec3 p){ const vec2 e = vec2(.0015, -.0015); return normalize(e.xyy * sdPlat(p + e.xyy) + e.yyx * sdPlat(p + e.yyx) + e.yxy * sdPlat(p + e.yxy) + e.xxx * sdPlat(p + e.xxx)); }
float hash(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1., 0., 0.)), f.x), mix(hash(i + vec3(0., 1., 0.)), hash(i + vec3(1., 1., 0.)), f.x), f.y),
             mix(mix(hash(i + vec3(0., 0., 1.)), hash(i + vec3(1., 0., 1.)), f.x), mix(hash(i + vec3(0., 1., 1.)), hash(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
vec3 env(vec3 r){
  vec3 c = mix(vec3(.80, .86, .96), vec3(.97, .98, 1.), smoothstep(-.1, .7, r.y));
  c = mix(c, vec3(.93, .94, .99), smoothstep(0., -.25, r.y));
  c += smoothstep(.82, .97, dot(r, normalize(vec3(-.5, 1., .3)))) * 1.1;
  c += smoothstep(.9, .99, dot(r, normalize(vec3(.8, .35, .5)))) * .45;
  return c;
}
float sphSoft(vec3 ro, vec3 rd, vec4 s, float k){ vec3 oc = ro - s.xyz; float b = dot(oc, rd); float c = dot(oc, oc) - s.w * s.w; float h = b * b - c;
  float d = sqrt(max(0., s.w * s.w - h)) - s.w; float t = -b - sqrt(max(h, 0.)); return t < 0. ? 1. : smoothstep(0., 1., 2.5 * k * d / t); }
float marchPlat(vec3 ro, vec3 rd, out float dm, out float tm){
  dm = 1e9; tm = 0.;
  vec3 oc = ro - vec3(0., -.06, 0.); float b = dot(oc, rd); float h = b * b - dot(oc, oc) + 1.12;
  if (h < 0.) return -1.;
  h = sqrt(h); float t = max(-b - h, 0.), tmax = -b + h;
  for (int i = 0; i < 64; i++) { float d = sdPlat(ro + rd * t); if (d < dm) { dm = d; tm = t; } if (d < .0004 * t + .0002) return t; t += d; if (t > tmax) break; }
  return -1.;
}
vec3 shadePlat(vec3 p, vec3 rd){
  vec3 L = normalize(vec3(-.5, 1., .3));
  vec3 n = platN(p); float r = length(p.xz), top = smoothstep(.6, .9, n.y);
  vec3 base = mix(vec3(.86, .88, .96), mix(vec3(.99, .99, 1.), vec3(.92, .94, .99), smoothstep(.1, PR, r)), top);
  float dif = clamp(dot(n, L), 0., 1.);
  float sh = sphSoft(p, L, vec4(u_s, u_R), 6.);
  for (int i = 0; i < 5; i++) sh = min(sh, sphSoft(p, L, u_p[i], 7.));
  sh = mix(1., sh, .45);
  vec3 col = base * (.48 + .14 * (n.y * .5 + .5) + .36 * dif * sh) * mix(vec3(.88, .9, 1.03), vec3(1.), sh);
  vec3 cp = u_s - L * (u_s.y / L.y); float cd = length(p.xz - cp.xz) / (u_R * .55);
  col += mix(u_c, vec3(1.), .45) * exp(-cd * cd) * .26 * top;
  float tr = abs(r - ${FBQ_RG.toFixed(2)}); col = mix(col, mix(u_c, vec3(1.), .55), exp(-tr * tr * 3000.) * .3 * top);
  for (int i = 0; i < 5; i++) { vec2 dd = p.xz - u_p[i].xz; col = mix(col, mix(u_c, vec3(1.), .4), exp(-dot(dd, dd) * 34.) * u_w[i] * .4 * top); }
  float fr = pow(1. - clamp(dot(n, -rd), 0., 1.), 3.);
  col += fr * env(reflect(rd, n)) * .22;
  return min(col, vec3(1.));
}
vec4 pearls(vec3 ro, vec3 rd, out float tN){
  tN = 1e9; vec4 res = vec4(0.); float px = 1. / (FL * u_res.y);
  vec3 L = normalize(vec3(-.5, 1., .3));
  for (int i = 0; i < 5; i++) {
    vec4 s = u_p[i]; vec3 oc = ro - s.xyz; float b = dot(oc, rd); if (b > 0.) continue;
    float dperp = sqrt(max(dot(oc, oc) - b * b, 0.));
    float cs = clamp((s.w - dperp) / (-b * px * 1.5) + .5, 0., 1.);
    if (cs <= 0.) continue;
    float t = -b - sqrt(max(b * b - dot(oc, oc) + s.w * s.w, 0.));
    if (t > tN) continue;
    tN = t;
    vec3 p = ro + rd * t; vec3 n = normalize(p - s.xyz); float w = u_w[i];
    float cosi = clamp(dot(n, -rd), 0., 1.); float F = .04 + .96 * pow(1. - cosi, 4.);
    float dif = clamp(dot(n, L) * .5 + .5, 0., 1.);
    vec3 tint = mix(vec3(.985, .975, 1.), mix(u_c, vec3(1.), .62), .3);
    tint = mix(tint, mix(u_c, vec3(1.), .08), w);
    vec3 col = tint * (.62 + .42 * dif);
    col += mix(u_c, vec3(1.), .5) * pow(cosi, 3.) * w * .35;
    col = mix(col, env(reflect(rd, n)), F * .75);
    col += pow(max(dot(reflect(rd, n), L), 0.), 110.) * 1.2;
    res = vec4(min(col, vec3(1.)) * cs, cs);
  }
  return res;
}
vec4 platLayer(vec3 ro, vec3 rd){
  float px = 1. / (FL * u_res.y);
  float dm, tm; float tp = marchPlat(ro, rd, dm, tm);
  float cp = tp > 0. ? 1. : (tm > 0. ? 1. - smoothstep(0., tm * px * 1.8, dm) : 0.);
  return cp > 0. ? vec4(shadePlat(ro + rd * (tp > 0. ? tp : tm), rd) * cp, cp) : vec4(0.);
}
void main(){
  vec2 uv = (gl_FragCoord.xy - .5 * u_res) / u_res.y;
  vec3 ro = u_ro; vec3 ww = normalize(u_ta - ro); vec3 uu = normalize(cross(ww, vec3(0., 1., 0.))); vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + FL * ww);
  float px = 1. / (FL * u_res.y);
  vec4 pl = platLayer(ro, rd);
  float tN; vec4 pe = pearls(ro, rd, tN);
  vec4 opq = pe + pl * (1. - pe.a);
  vec4 outc = opq;
  vec3 sc = u_s; float R = u_R;
  vec3 oc = ro - sc; float b = dot(oc, rd); float h = b * b - dot(oc, oc) + R * R;
  float dperp = sqrt(max(dot(oc, oc) - b * b, 0.));
  float cs = clamp((R - dperp) / (max(-b, .1) * px * 1.5) + .5, 0., 1.);
  if (cs > 0. && -b > 0.) {
    float hs = sqrt(max(h, 0.)); float t0 = -b - hs, t1 = -b + hs;
    vec3 p = ro + rd * t0; vec3 n = normalize(p - sc);
    float cosi = clamp(dot(n, -rd), 0., 1.);
    float F = .05 + .95 * pow(1. - cosi, 4.);
    vec3 refl = env(reflect(rd, n));
    vec3 r1 = refract(rd, n, 1. / 1.2);
    vec3 pex = p + r1 * (-2. * dot(r1, p - sc)); vec3 ne = normalize(pex - sc);
    vec3 r2 = refract(r1, -ne, 1.2); if (dot(r2, r2) < .01) r2 = reflect(r1, -ne);
    float tN2; vec4 pe2 = pearls(pex, r2, tN2); vec4 trans = pe2 + platLayer(pex, r2) * (1. - pe2.a);
    vec3 em = vec3(0.); float dens = 0.; float ln = t1 - t0;
    for (int i = 0; i < 8; i++) {
      float s = (float(i) + .5) / 8.;
      vec3 q = (ro + rd * (t0 + ln * s) - sc) / R;
      vec3 qn = q * 1.6 + vec3(0., -u_t * .05, u_t * .035);
      float nz = noise(qn) * .62 + noise(qn * 2.1 + 3.1) * .38;
      float d = smoothstep(1., .15, length(q)) * (.3 + .7 * nz);
      vec3 cc = mix(vec3(.96, .88, .97), u_c, smoothstep(-.8, .8, q.y + nz * .5 - .2));
      em += cc * d; dens += d;
    }
    float kk = .42 + .08 * sin(u_t * .6);
    em *= ln / R * .1 * kk * 1.2; dens *= ln / R * .1 * kk;
    float ia = clamp(dens, 0., .7);
    vec4 layer = vec4(em, ia) + trans * (1. - ia);
    layer.rgb *= mix(vec3(1.), mix(u_c, vec3(1.), .75), .4);
    float sp = pow(max(dot(reflect(rd, n), normalize(vec3(-.5, 1., .3))), 0.), 180.) * 1.6;
    float rim = smoothstep(.25, 0., cosi) * .35;
    vec4 sph = clamp(vec4(F * refl + (1. - F) * layer.rgb + sp + mix(u_c, vec3(1.), .5) * rim * .5, F + (1. - F) * layer.a + sp + rim * .3), 0., 1.);
    if (tN < t0) outc = pe + (sph * cs + pl * (1. - cs)) * (1. - pe.a);
    else outc = sph * cs + opq * (1. - cs);
  }
  if (u_beam > .01) {
    vec3 a = u_bA, bb = sc + normalize(u_bA - sc) * R * .8, ba = bb - a, oa = ro - a;
    float d = dot(rd, ba), e = dot(ba, ba), f = dot(rd, oa), g = dot(ba, oa);
    float hh = clamp((g - f * d) / max(e - d * d, 1e-4), 0., 1.); float tt = max(-f + hh * d, 0.);
    vec3 dv = ro + rd * tt - (a + ba * hh); float dd = dot(dv, dv);
    float pulse = .65 + .35 * sin((hh * 3. - u_t * .9) * 6.2832);
    float gl = (exp(-dd / .00006) * .85 + exp(-dd / .0012) * .22) * u_beam * pulse * smoothstep(0., .08, hh);
    vec3 bc = mix(u_c, vec3(1.), .45);
    outc = vec4(outc.rgb + bc * gl * (1. - outc.a * .35), clamp(outc.a + gl * .8, 0., 1.));
  }
  outc.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255. * outc.a;
  gl_FragColor = outc;
}`;
function FbSenses3D({ act, setAct, c, onFail }) {
  const cvRef = React.useRef(null), shRef = React.useRef(null), coreRef = React.useRef(null), bRef = React.useRef([]), dwRef = React.useRef(null);
  const actRef = React.useRef(act); actRef.current = act;
  const popRef = React.useRef([0, 0, 0, 0, 0]), actT = React.useRef(performance.now());
  const [hist, setHist] = React.useState({ cur: act, prev: null, n: 0 });
  const [tap, setTap] = React.useState({ i: -1, n: 0 });
  const reduce = fbReduce();
  React.useEffect(() => { actT.current = performance.now(); if (act !== hist.cur) setHist(h => ({ cur: act, prev: h.cur, n: h.n + 1 })); }, [act]);
  React.useEffect(() => {
    const cv = cvRef.current; if (!cv) return;
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.FM3_PRESERVE });
    if (!gl) { onFail(); return; }
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn('FbSenses3D', gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FBQ_FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { onFail(); return; }
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['u_res', 'u_ro', 'u_ta', 'u_c', 'u_t', 'u_s', 'u_R', 'u_bA', 'u_beam'].forEach(k => { U[k] = gl.getUniformLocation(pr, k); });
    U.u_p = gl.getUniformLocation(pr, 'u_p[0]'); U.u_w = gl.getUniformLocation(pr, 'u_w[0]');
    const kx = Math.max(1.75, Math.min(window.devicePixelRatio || 1, 2));
    cv.width = Math.round(FBP_W * kx); cv.height = Math.round(FBP_H * kx);
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.u_res, cv.width, cv.height);
    const rgb = fbsHex(c); gl.uniform3f(U.u_c, rgb[0], rgb[1], rgb[2]); gl.clearColor(0, 0, 0, 0);
    const TAU = Math.PI * 2, front = Math.atan2(Math.cos(FBQ_YAW), Math.sin(FBQ_YAW));
    const S = { base: front - actRef.current * TAU / 5, bv: 0, w: [0, 1, 2, 3, 4].map(i => i === actRef.current ? 1 : 0), wv: [0, 0, 0, 0, 0], pp: [0, 0, 0, 0, 0] };
    const pf = new Float32Array(20), wf = new Float32Array(5);
    const T0 = performance.now(); let raf = 0, last = 0;
    const draw = (now) => {
      const t = (now - T0) / 1000, dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
      const A = actRef.current, live = !reduce;
      let d = (front - A * TAU / 5) - S.base; d = ((d + Math.PI) % TAU + TAU) % TAU - Math.PI;
      if (live) { S.bv += (d * 16 - 2 * .9 * 4 * S.bv) * dt; S.base += S.bv * dt; } else S.base += d;
      for (let i = 0; i < 5; i++) {
        const tg = i === A ? 1 : 0;
        if (live) { S.wv[i] += ((tg - S.w[i]) * 30 - 2 * .72 * Math.sqrt(30) * S.wv[i]) * dt; S.w[i] += S.wv[i] * dt; } else S.w[i] = tg;
        const pv = popRef.current; if (pv[i] > 0) { S.pp[i] = pv[i]; pv[i] = 0; } S.pp[i] *= Math.exp(-dt * 3.2);
      }
      const yaw = FBQ_YAW + (live ? .06 * Math.sin(t * .1) : 0), el = FBQ_EL, ta = [0, FBQ_TY, 0];
      const ro = [FBQ_D * Math.cos(el) * Math.sin(yaw), ta[1] + FBQ_D * Math.sin(el), FBQ_D * Math.cos(el) * Math.cos(yaw)];
      const sy = FBQ_SY + (live ? .015 * Math.sin(t * .5) : 0);
      const P = [];
      for (let i = 0; i < 5; i++) {
        const th = S.base + i * TAU / 5, w = S.w[i], pop = Math.sin(Math.min(1, S.pp[i]) * Math.PI) * S.pp[i];
        const y = FBQ_PY + .08 * w + (live ? .012 * Math.sin(t * .7 + i * 1.3) : 0), r = .125 + .05 * w + .028 * pop;
        P.push([Math.cos(th) * FBQ_RG, y, Math.sin(th) * FBQ_RG, r]);
        pf.set(P[i], i * 4); wf[i] = Math.max(0, Math.min(1.2, w));
      }
      gl.uniform3f(U.u_ro, ro[0], ro[1], ro[2]); gl.uniform3f(U.u_ta, 0, ta[1], 0); gl.uniform1f(U.u_t, t);
      gl.uniform3f(U.u_s, 0, sy, 0); gl.uniform1f(U.u_R, FBQ_R);
      gl.uniform4fv(U.u_p, pf); gl.uniform1fv(U.u_w, wf);
      gl.uniform3f(U.u_bA, P[A][0], P[A][1], P[A][2]); gl.uniform1f(U.u_beam, Math.max(0, Math.min(1, (S.w[A] - .6) / .4)));
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      const C = fbpProject([0, sy, 0], ro, ta), Rs = FBQ_R * FBP_FL * FBP_H / C[2];
      if (coreRef.current) coreRef.current.style.transform = `translate3d(${(C[0] - 52).toFixed(1)}px,${(C[1] - 52).toFixed(1)}px,0) scale(${(Rs * 2 * .8 / 104).toFixed(4)})`;
      for (let i = 0; i < 5; i++) { const el2 = bRef.current[i]; if (!el2) continue;
        const Q = fbpProject(P[i], ro, ta), behind = Q[2] > C[2] && Math.hypot(Q[0] - C[0], Q[1] - C[1]) < Rs + 6;
        el2.style.transform = `translate3d(${(Q[0] - 22).toFixed(1)}px,${(Q[1] - 22).toFixed(1)}px,0) scale(${(3.0 / Q[2]).toFixed(3)})`;
        el2.style.opacity = behind ? '.28' : '1'; el2.style.zIndex = Q[2] < C[2] ? '4' : '1'; el2.style.pointerEvents = behind ? 'none' : 'auto'; }
      if (dwRef.current) dwRef.current.style.strokeDashoffset = (1 - Math.min(1, (performance.now() - actT.current) / FB_SENSE_DWELL)).toFixed(4);
      if (shRef.current) { const Q = fbpProject([0, -.12, 0], ro, ta); shRef.current.style.transform = `translate3d(${(Q[0] - 110).toFixed(1)}px,${(Q[1] + 2).toFixed(1)}px,0)`; }
    };
    const frame = (now) => { raf = requestAnimationFrame(frame); if (now - last < (reduce ? 200 : 14)) return; draw(now); };
    raf = requestAnimationFrame(frame);
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(raf); onFail(); };
    cv.addEventListener('webglcontextlost', lost);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener('webglcontextlost', lost);
      const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); };
  }, []);
  const pick = (i) => { popRef.current[i] = 1; setTap(x => ({ i, n: x.n + 1 })); setAct(i); if (i !== act && navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} } };
  return (
    <div style={{ position: 'relative', width: FBP_W, height: FBP_H }}>
      <span ref={shRef} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 220, height: 28, borderRadius: '50%', background: `radial-gradient(closest-side, ${fbMix(c, 55)}, transparent)`, filter: 'blur(7px)', opacity: .7, willChange: 'transform' }} />
      <canvas ref={cvRef} aria-hidden style={{ position: 'absolute', inset: 0, width: FBP_W, height: FBP_H, display: 'block' }} />
      <div ref={coreRef} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 104, height: 104, zIndex: 2, pointerEvents: 'none', willChange: 'transform', borderRadius: '50%', overflow: 'hidden' }}>
        {hist.prev !== null && <div key={'o' + hist.n} style={{ position: 'absolute', inset: 0, animation: `fbCoreOut 1.2s ${FB_EASE} both` }}><FbSenseCore k={FB_SENSES[hist.prev][0]} c={c} /></div>}
        <div key={'i' + hist.n} style={{ position: 'absolute', inset: 0, animation: `fbCoreIn2 1.8s ${FB_EASE} ${hist.n ? .45 : .3}s both` }}><FbSenseCore k={FB_SENSES[hist.cur][0]} c={c} /></div>
      </div>
      {FB_SENSES.map((s, i) => { const on = act === i, fx = tap.i === i && tap.n > 0 && !reduce;
        return <button key={s[0]} ref={el => { bRef.current[i] = el; }} onClick={() => pick(i)} aria-label={tr(s[2], s[3])} aria-pressed={on}
          style={{ position: 'absolute', left: 0, top: 0, width: 44, height: 44, padding: 0, border: 'none', background: 'transparent', cursor: 'pointer', display: 'grid', placeItems: 'center', willChange: 'transform', borderRadius: '50%', WebkitTapHighlightColor: 'transparent' }}>
          <span key={on ? 'y' : 'n'} style={{ display: 'grid', animation: on && !reduce ? `fbPop .7s ${FB_EASE} .15s both` : 'none' }}><Icon name={s[1]} size={on ? 18 : 16} color={on ? '#fff' : c} /></span>
          {on && <svg aria-hidden viewBox="0 0 44 44" width="44" height="44" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)', overflow: 'visible', animation: `fbFade .9s ${FB_EASE} .5s both` }}>
            <circle cx="22" cy="22" r="20" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.5" />
            <circle ref={dwRef} cx="22" cy="22" r="20" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" style={{ filter: `drop-shadow(0 0 3px ${fbMix(c, 70)})` }} /></svg>}
          {fx && <span key={'r' + tap.n} aria-hidden style={{ position: 'absolute', inset: 6, borderRadius: '50%', border: `1.5px solid ${c}`, animation: `fbRingOut 1s ${FB_EASE} both` }} />}
          {fx && [0, 1, 2, 3, 4, 5].map(j => { const an = (j * 60 + 20) * Math.PI / 180, d = 20 + (j % 2) * 7;
            return <span key={'s' + tap.n + j} aria-hidden style={{ position: 'absolute', left: 20, top: 20, width: 4, height: 4, borderRadius: '50%', background: j % 2 ? '#fff' : c, boxShadow: `0 0 6px ${c}`, pointerEvents: 'none',
              '--dx': (Math.cos(an) * d).toFixed(1) + 'px', '--dy': (Math.sin(an) * d).toFixed(1) + 'px', animation: `fbSpark .85s ${FB_EASE} ${(.06 + j * .02).toFixed(2)}s both` }} />; })}
        </button>; })}
    </div>
  );
}
function FbSensesStage({ act, setAct, c }) {
  const [gl3d, setGl3d] = React.useState(true);
  return gl3d ? <FbSenses3D act={act} setAct={setAct} c={c} onFail={() => setGl3d(false)} /> : <FbSensesStage2D act={act} setAct={setAct} c={c} />;
}
function FbSensesCtl({ act, setAct, c, ink }) {
  const [h, setH] = React.useState({ cur: act, prev: null, n: 0 });
  const [tap, setTap] = React.useState(0);
  const rm = fbReduce(), POP = 'cubic-bezier(.3,1.4,.55,1)';
  React.useEffect(() => { if (act !== h.cur) setH(x => ({ cur: act, prev: x.cur, n: x.n + 1 })); }, [act]);
  const pick = (i) => { setTap(t => t + 1); if (setAct) setAct(i); if (i !== act && navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} } };
  const blk = (i, anim) => { const s = FB_SENSES[i];
    return <div style={{ gridArea: '1 / 1', textAlign: 'center', animation: anim }}>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: c, whiteSpace: 'nowrap' }}>{tr(s[2], s[3])}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: '24px', color: ink, marginTop: 6, textWrap: 'balance' }}>{tr(s[4], s[5])}</div>
    </div>; };
  return (
    <div>
      <div aria-live="polite" style={{ display: 'grid', minHeight: 68, alignItems: 'start' }}>
        {h.prev !== null && <React.Fragment key={'o' + h.n}>{blk(h.prev, `fbTxtOut 1.3s ${FB_EASE} both`)}</React.Fragment>}
        <React.Fragment key={'i' + h.n}>{blk(h.cur, `fbTxtIn 2s ${FB_EASE} ${h.n ? .7 : .2}s both`)}</React.Fragment>
      </div>
      {/* fem sanseknapper — glassplaten glir til valgt sans og fylles sakte mens sansen varer */}
      <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0,1fr))', gap: 6, marginTop: 12 }}>
        {FB_SENSES.map((s, i) => <span key={'pl' + s[0]} aria-hidden style={{ ...fbGlassBtn(c, false), borderRadius: 18, transform: 'none', gridRow: 1, gridColumn: i + 1, position: 'relative', zIndex: 0, ...fbRise(.3 + i * .04) }} />)}
        <span aria-hidden style={{ position: 'absolute', zIndex: 1, top: 0, bottom: 0, left: 0, width: 'calc((100% - 24px) / 5)', pointerEvents: 'none',
          transform: `translateX(calc(${act} * (100% + 6px))) translateY(-2px)`, transition: rm ? 'none' : `transform .85s ${POP}` }}>
          <span key={tap} style={{ position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden',
            background: `radial-gradient(120% 90% at 50% 100%, ${fbMix(c, 22)}, transparent 70%), radial-gradient(90% 70% at 50% 24%, ${fbMix(c, 14)}, transparent 70%), color-mix(in srgb, var(--surface) 94%, transparent)`,
            border: `1px solid color-mix(in srgb, ${c} 50%, #fff)`,
            boxShadow: `0 18px 30px -16px ${fbMix(c, 90)}, 0 8px 16px -10px rgba(16,28,60,.26), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -2px 4px rgba(120,110,170,.1)`,
            animation: tap && !rm ? `fbSlide .85s ${FB_EASE}` : fbRise(.4).animation }}>
            {tap > 0 && !rm && <span style={{ position: 'absolute', left: '50%', top: 23, width: 36, height: 36, margin: '-18px 0 0 -18px', borderRadius: '50%', boxShadow: `0 0 0 1.5px ${fbMix(c, 50)}, 0 0 16px ${fbMix(c, 40)}`, animation: `fbTapWave 1.1s ${FB_EASE} .28s both` }} />}
            {!rm && <span key={'d' + act} style={{ position: 'absolute', left: 10, right: 10, bottom: 5, height: 2.5, borderRadius: 2, background: fbMix(c, 16), overflow: 'hidden' }}>
              <span style={{ display: 'block', height: '100%', borderRadius: 2, background: c, boxShadow: `0 0 6px ${fbMix(c, 70)}`, transformOrigin: 'left center', animation: `fbDwell ${FB_SENSE_DWELL}ms linear both` }} /></span>}
          </span>
        </span>
        {FB_SENSES.map((s, i) => { const on = act === i, fx = on && tap > 0 && !rm;
          return <button key={s[0]} onClick={() => pick(i)} aria-pressed={on} aria-label={tr(s[2], s[3])} className="vibe-press" style={{ gridRow: 1, gridColumn: i + 1, position: 'relative', zIndex: 2, background: 'transparent', border: 'none', borderRadius: 18, cursor: 'pointer', fontFamily: 'var(--font-ui)',
            padding: '8px 2px 11px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, minWidth: 0, ...fbRise(.3 + i * .04) }}>
            <span style={{ ...fbDome(c, 30), translate: on ? '0 -2px' : '0 0', transition: `translate .6s ${POP}` }}>
              <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(120% 120% at 32% 24%, color-mix(in srgb, ${c} 45%, #fff) 0%, ${c} 76%)`,
                boxShadow: `0 0 10px ${fbMix(c, 55)}, inset 0 1.5px 0 rgba(255,255,255,.6), inset 0 -3px 5px rgba(60,20,60,.2)`, opacity: on ? 1 : 0, transform: on ? 'scale(1)' : 'scale(.4)',
                transition: `transform ${on ? .65 : .35}s ${on ? POP : FB_EASE} ${on ? .2 : 0}s, opacity ${on ? .3 : .35}s ${FB_EASE} ${on ? .2 : 0}s` }} />
              <span key={on ? 'y' + tap : 'n'} style={{ position: 'relative', display: 'grid', animation: on && !rm ? `fbPop .6s ${FB_EASE} .22s both` : 'none' }}><Icon name={s[1]} size={14} color={on ? '#fff' : c} /></span>
              {fx && <span key={'r' + tap} aria-hidden style={{ position: 'absolute', inset: -2, borderRadius: '50%', border: `1.5px solid ${c}`, animation: `fbRingOut 1s ${FB_EASE} .3s both` }} />}
              {fx && [0, 1, 2, 3, 4, 5].map(j => { const an = (j * 60 + 20) * Math.PI / 180, d = 18 + (j % 2) * 6;
                return <span key={'s' + tap + j} aria-hidden style={{ position: 'absolute', left: 13, top: 13, width: 4, height: 4, borderRadius: '50%', background: j % 2 ? '#fff' : c, boxShadow: `0 0 6px ${c}`, pointerEvents: 'none',
                  '--dx': (Math.cos(an) * d).toFixed(1) + 'px', '--dy': (Math.sin(an) * d).toFixed(1) + 'px', animation: `fbSpark .85s ${FB_EASE} ${(.34 + j * .02).toFixed(2)}s both` }} />; })}
            </span>
            <span style={{ fontSize: 13, lineHeight: '20px', fontWeight: 500, color: ink, whiteSpace: 'nowrap' }}>{tr(s[2], s[3])}</span>
          </button>; })}
      </div>
    </div>
  );
}

/* ---------- 6 · VERDIER — et indre kompass; nålen lander på verdien du vender deg mot ---------- */
const FB_VALUES = [
  ['Indre liv', 'Inner life', 'sparkles', '#8E6FD0', 'Stillhet og refleksjon gir klarhet i hvem du er.', 'Stillness and reflection bring clarity about who you are.'],
  ['Omsorg', 'Care', 'heart', '#D97FA6', 'Møt deg selv med den samme varmen du gir andre.', 'Meet yourself with the same warmth you give others.'],
  ['Nærvær', 'Presence', 'eye', '#4FB8A0', 'Vær her, i dette øyeblikket, med det som er.', 'Be here, in this moment, with what is.'],
  ['Glede', 'Joy', 'sun', '#F0A05E', 'Gi plass til lek og det som gjør deg lett.', 'Make room for play and what makes you light.'],
];
function FbValuesStage2D({ act, vals, c }) {
  const W = 260, H = 220, cx = 130, cy = 110, RN = 86, RA = 56, DR = 68;
  const rot = React.useRef(act * 90);
  const d = ((act * 90 - rot.current) % 360 + 540) % 360 - 180; rot.current += d;
  const V = FB_VALUES[act], all = vals.length === FB_VALUES.length;
  const pt = (a, r) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
  const arc = (a) => { const [x0, y0] = pt(a - 36, RA), [x1, y1] = pt(a + 36, RA); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${RA} ${RA} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
  const L = (RA * 72 * Math.PI / 180).toFixed(1);
  return (
    <div style={{ position: 'relative', width: W, height: H }}>
      <span aria-hidden style={{ position: 'absolute', left: cx - 110, top: cy - 110, width: 220, height: 220, borderRadius: '50%', background: `radial-gradient(circle, ${fbMix(V[3], 20 + vals.length * 7)}, transparent 64%)`, transition: `background 1.4s ${FB_EASE}`, animation: `fbGlow 8s ${FB_EASE} infinite` }} />
      {all && [0, 1].map(k => <span key={k} aria-hidden style={{ position: 'absolute', left: cx - DR, top: cy - DR, width: DR * 2, height: DR * 2, borderRadius: '50%', border: `1.5px solid ${fbMix(c, 70)}`, animation: `fbPulse 4s ${FB_EASE} ${k * 2}s infinite` }} />)}
      {/* skiven — frostet glass */}
      <span aria-hidden style={{ position: 'absolute', left: cx - DR, top: cy - DR, width: DR * 2, height: DR * 2, borderRadius: '50%',
        background: 'radial-gradient(120% 120% at 32% 24%, rgba(255,255,255,.96) 0%, rgba(246,242,250,.86) 55%, rgba(226,220,240,.8) 100%)',
        boxShadow: `0 26px 44px -16px ${fbMix(c, 80)}, 0 6px 14px rgba(20,28,48,.14), inset 0 2px 0 #fff, inset 0 -8px 16px ${fbMix(c, 22)}` }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <circle cx={cx} cy={cy} r={RA} fill="none" stroke={c} strokeOpacity=".16" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
        {Array.from({ length: 24 }, (_, k) => { const [x0, y0] = pt(k * 15, DR - 5), [x1, y1] = pt(k * 15, DR - (k % 6 ? 8 : 11)); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={c} strokeOpacity={k % 6 ? .18 : .34} strokeWidth="1.2" strokeLinecap="round" />; })}
        {FB_VALUES.map((v, i) => { const on = vals.includes(i);
          return <path key={i} d={arc(i * 90)} fill="none" stroke={v[3]} strokeWidth="5" strokeLinecap="round" style={{ strokeDasharray: L, strokeDashoffset: on ? 0 : L, transition: `stroke-dashoffset 1.2s ${FB_EASE}`, filter: `drop-shadow(0 0 6px ${fbMix(v[3], 80)})` }} />; })}
      </svg>
      {/* lys som lander i midten når en verdi velges */}
      {vals.map(i => { const [x, y] = pt(i * 90, RN); return <span key={'m' + i} aria-hidden style={{ position: 'absolute', left: cx - 5, top: cy - 5, width: 10, height: 10, borderRadius: '50%', background: '#fff', boxShadow: `0 0 12px ${FB_VALUES[i][3]}, 0 0 3px #fff`, '--dx': (x - cx).toFixed(1) + 'px', '--dy': (y - cy).toFixed(1) + 'px', animation: `fbToCore 1.2s ${FB_EASE} both`, pointerEvents: 'none' }} />; })}
      {/* nålen — glir til verdien og lander med et lite overslag */}
      <div style={{ position: 'absolute', left: cx - 10, top: cy - 60, width: 20, height: 120, transformOrigin: '50% 50%', transform: `rotate(${rot.current}deg)`, transition: fbReduce() ? 'none' : 'transform 1.6s cubic-bezier(.34,1.3,.5,1)', willChange: 'transform' }}>
        <div style={{ position: 'absolute', inset: 0, transformOrigin: '50% 50%', animation: `fbNeedle 7s ${FB_EASE} infinite` }}>
          <svg viewBox="0 0 20 120" width="20" height="120" style={{ overflow: 'visible', filter: `drop-shadow(0 4px 6px ${fbMix(V[3], 55)})` }}>
            <path d="M10 12 L14.5 58 L10 62 L5.5 58 Z" style={{ fill: V[3], transition: `fill 1.2s ${FB_EASE}` }} />
            <path d="M10 12 L14.5 58 L10 60 Z" fill="#fff" opacity=".35" />
            <path d="M10 62 L13 64 L10 92 L7 64 Z" fill="#fff" opacity=".9" stroke={c} strokeOpacity=".2" strokeWidth=".8" />
            <circle cx="10" cy="12" r="3.2" fill="#fff" style={{ filter: `drop-shadow(0 0 5px ${V[3]})` }} />
          </svg>
        </div>
      </div>
      <span style={{ ...fbDome(V[3], 22), position: 'absolute', left: cx - 11, top: cy - 11, transition: `box-shadow 1.2s ${FB_EASE}` }} />
      {/* verdiene rundt skiven */}
      {FB_VALUES.map((v, i) => { const [x, y] = pt(i * 90, RN), on = vals.includes(i), here = act === i;
        return <span key={i} style={{ ...fbDome(v[3], 38), position: 'absolute', left: x - 19, top: y - 19, transform: here ? 'scale(1.14)' : 'scale(1)', transition: `transform .8s ${FB_EASE}, background .8s, box-shadow .8s`,
          background: on ? `radial-gradient(120% 120% at 32% 24%, #fff 0%, ${fbMix(v[3], 32)} 100%)` : fbDome(v[3], 38).background,
          boxShadow: on ? `0 14px 24px -10px ${fbMix(v[3], 95)}, 0 0 0 3px rgba(255,255,255,.7), inset 0 1.5px 0 #fff` : fbDome(v[3], 38).boxShadow, animation: `fbPetal .8s ${FB_EASE} ${.2 + i * .08}s both` }}>
          {on && <span key={'r' + i} aria-hidden style={{ position: 'absolute', inset: -2, borderRadius: '50%', border: `1.5px solid ${v[3]}`, animation: `fbRingOut .9s ${FB_EASE} both` }} />}
          <Icon name={v[2]} size={16} color={v[3]} /></span>; })}
    </div>
  );
}
/* 3D-versjon: et ekte kompass på plattformen. Skiven har streker og en indre ring, nålen er et facettert prisme som svinger fritt og lander
   med et lite overslag på verdien du velger. Fire perler (én per verdi) ligger ved kompassets fire retninger: valgt perle løfter seg og lyser,
   buen på skiven fylles i verdiens farge, og et lys glir inn til midten. Når alle fire er valgt, lyser hele ringen. */
const FBV_PR = .84, FBV_YAW = -.12, FBV_EL = .66, FBV_D = 2.95, FBV_TY = .05;
const FBV_FS = `
precision highp float;
uniform vec2 u_res; uniform vec3 u_ro; uniform vec3 u_ta; uniform vec3 u_c; uniform float u_t;
uniform float u_th; uniform vec3 u_nc; uniform vec4 u_arc; uniform vec4 u_p[4]; uniform vec3 u_pc[4]; uniform vec4 u_pw; uniform float u_all; uniform float u_fl;
const float PR = 1.0; const float PH = .12; const float RR = .06; const float DR = .64; const float DH = .075; const float NY = .14; const float FL = 1.38;
float sdPlat(vec3 p){ vec2 q = vec2(length(p.xz) - (PR - RR), abs(p.y + PH * .5) - (PH * .5 - RR)); return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - RR; }
float sdDial(vec3 p){ vec2 q = vec2(length(p.xz) - (DR - .035), abs(p.y - DH * .5) - (DH * .5 - .035)); return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .035; }
float ndot(vec2 a, vec2 b){ return a.x * b.x - a.y * b.y; }
float sdRh(vec2 p, vec2 b){ p = abs(p); float h = clamp(ndot(b - 2. * p, b) / dot(b, b), -1., 1.); float d = length(p - .5 * b * vec2(1. - h, 1. + h)); return d * sign(p.x * b.y + p.y * b.x - b.x * b.y); }
vec3 nl(vec3 p){ vec2 d = vec2(sin(u_th), -cos(u_th)); return vec3(dot(p.xz, d), p.y - NY, dot(p.xz, vec2(-d.y, d.x))); }
float sdNeedle(vec3 p){
  vec3 q = nl(p);
  float d2 = q.x > 0. ? sdRh(q.xz, vec2(.5, .052)) : sdRh(q.xz, vec2(.3, .052));
  return max(d2, abs(q.y) + abs(q.z) * .42 - .017) * .82 - .002;
}
float sdPivot(vec3 p){ float a = length(p - vec3(0., NY + .006, 0.)) - .042; vec3 q = p - vec3(0., DH, 0.); float b = length(vec2(length(q.xz), max(q.y - .0, max(-q.y, q.y - (NY - DH))))) - .013; return min(a, b); }
float sdNP(vec3 p){ return min(sdNeedle(p), sdPivot(p)); }
float map(vec3 p){ return min(min(sdPlat(p), sdDial(p)), sdNP(p)); }
vec3 calcN(vec3 p){ const vec2 e = vec2(.0012, -.0012); return normalize(e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) + e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx)); }
float sphSoft(vec3 ro, vec3 rd, vec4 s, float k){ vec3 oc = ro - s.xyz; float b = dot(oc, rd); float c = dot(oc, oc) - s.w * s.w; float h = b * b - c;
  float d = sqrt(max(0., s.w * s.w - h)) - s.w; float t = -b - sqrt(max(h, 0.)); return t < 0. ? 1. : smoothstep(0., 1., 2.5 * k * d / t); }
float shNP(vec3 ro, vec3 rd){ float r = 1., t = .015; for (int i = 0; i < 20; i++) { float h = sdNP(ro + rd * t); r = min(r, 7. * h / t); t += clamp(h, .01, .06); if (r < .01 || t > .9) break; } return clamp(r, 0., 1.); }
vec3 env(vec3 r){
  vec3 c = mix(vec3(.80, .86, .96), vec3(.97, .98, 1.), smoothstep(-.1, .7, r.y));
  c = mix(c, vec3(.93, .94, .99), smoothstep(0., -.25, r.y));
  c += smoothstep(.82, .97, dot(r, normalize(vec3(-.5, 1., .3)))) * 1.1;
  return c;
}
float angD(float a, float b){ float d = a - b; return abs(mod(d + 3.14159, 6.28318) - 3.14159); }
void main(){
  vec2 uv = (gl_FragCoord.xy - .5 * u_res) / u_res.y;
  vec3 ro = u_ro; vec3 ww = normalize(u_ta - ro); vec3 uu = normalize(cross(ww, vec3(0., 1., 0.))); vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + FL * ww);
  float px = 1. / (FL * u_res.y);
  vec3 L = normalize(vec3(-.45, 1., .35));
  vec4 sc = vec4(0.); float tS = 1e9;
  vec3 oc = ro - vec3(0., .02, 0.); float bb = dot(oc, rd); float hh = bb * bb - dot(oc, oc) + 1.15;
  if (hh > 0.) {
    hh = sqrt(hh); float t = max(-bb - hh, 0.), tmax = -bb + hh; float dm = 1e9, tm = t; bool hit = false;
    for (int i = 0; i < 110; i++) { float d = map(ro + rd * t); if (d < dm) { dm = d; tm = t; } if (d < .0003 * t + .0002) { hit = true; break; } t += d * .9; if (t > tmax) break; }
    float cov = hit ? 1. : 1. - smoothstep(0., tm * px * 1.8, dm);
    if (cov > 0.) {
      tS = tm; vec3 p = ro + rd * tm; vec3 n = calcN(p);
      float dP = sdPlat(p), dD = sdDial(p), dN = sdNeedle(p), dV = sdPivot(p);
      float r = length(p.xz), top = smoothstep(.6, .9, n.y), a = atan(p.x, -p.z);
      float dif = clamp(dot(n, L), 0., 1.);
      float sh = 1.;
      for (int i = 0; i < 4; i++) sh = min(sh, sphSoft(p, L, u_p[i], 7.));
      float isNP = step(min(dN, dV), min(dP, dD));
      if (isNP < .5 && dif > .01) sh = min(sh, shNP(p + n * .004, L));
      sh = mix(1., sh, .55);
      vec3 hv = normalize(L - rd); float nh = max(dot(n, hv), 0.); float fr = pow(1. - clamp(dot(n, -rd), 0., 1.), 3.);
      vec3 col;
      if (isNP > .5) {
        vec3 q = nl(p);
        vec3 base = dV < dN ? vec3(.97, .97, 1.) : q.x > 0. ? mix(u_nc, vec3(1.), .12 + .3 * smoothstep(.0, -.02, q.z * sign(q.z) - .0) * step(0., q.z)) : vec3(.96, .96, 1.);
        base = dV < dN ? base : q.x > 0. ? mix(u_nc, mix(u_nc, vec3(1.), .5), step(0., q.z)) : mix(vec3(.97, .97, 1.), vec3(.86, .87, .95), step(q.z, 0.));
        col = base * (.5 + .55 * dif * sh) + pow(nh, 70.) * .9 * sh + fr * env(reflect(rd, n)) * .3;
        col += u_nc * (dV < dN ? u_fl * .6 : .06);
      } else if (dD < dP) {
        vec3 base = mix(vec3(.86, .86, .95), mix(vec3(.995, .99, 1.), vec3(.95, .95, .99), smoothstep(.0, DR, r)), top);
        float f = fract(a / 6.28318 * 24. + .5) - .5, mj = step(abs(fract(a / 6.28318 * 4. + .5) - .5), .02);
        float tick = (1. - smoothstep(.035, .06, abs(f) * 6.28318 / 24. * r * 6.)) * step(DR - (mj > .5 ? .13 : .1), r) * step(r, DR - .05) * top;
        base = mix(base, mix(u_c, vec3(.6, .6, .75), .3), tick * (mj > .5 ? .5 : .28));
        float dots = (1. - smoothstep(.006, .011, length(vec2((fract(a / 6.28318 * 48. + .5) - .5) * 6.28318 / 48. * .36, r - .36)))) * top;
        base = mix(base, mix(u_c, vec3(1.), .4), dots * .45);
        vec3 glow = vec3(0.); float ag = 0.;
        for (int i = 0; i < 4; i++) {
          float ai = float(i) * 1.5708; float da = angD(a, ai);
          float k = i == 0 ? u_arc.x : i == 1 ? u_arc.y : i == 2 ? u_arc.z : u_arc.w;
          float arc = (1. - smoothstep(.012, .02, abs(r - .5))) * (1. - smoothstep(.6 * k - .03, .6 * k, da)) * top * step(.01, k);
          vec3 pc = i == 0 ? u_pc[0] : i == 1 ? u_pc[1] : i == 2 ? u_pc[2] : u_pc[3];
          glow += pc * arc + pc * exp(-pow((r - .5) * 30., 2.)) * (1. - smoothstep(.6 * k - .1, .6 * k + .05, da)) * top * k * .18;
          ag = max(ag, arc);
          float mk = (1. - smoothstep(.012, .02, length(vec2(da * r, r - .565)))) * top;
          base = mix(base, mix(pc, vec3(1.), .25), mk * (.5 + .5 * k));
        }
        float allR = u_all * (1. - smoothstep(.01, .02, abs(r - .5))) * top * (.7 + .3 * sin(u_t * 1.4));
        col = base * (.52 + .14 * (n.y * .5 + .5) + .38 * dif * sh) * mix(vec3(.88, .9, 1.04), vec3(1.), sh);
        col = mix(col, glow / max(ag, .001), ag * .9) + glow * (1. - ag) * .9;
        col = mix(col, mix(u_c, vec3(1.), .55), allR * (1. - ag) * .6);
        col += u_nc * exp(-r * r * 60.) * u_fl * .4 * top;
        col += fr * env(reflect(rd, n)) * .22 + pow(nh, 40.) * .14 * sh * top;
      } else {
        vec3 base = mix(vec3(.86, .88, .96), mix(vec3(.99, .99, 1.), vec3(.92, .94, .99), smoothstep(.1, PR, r)), top);
        col = base * (.5 + .14 * (n.y * .5 + .5) + .36 * dif * sh) * mix(vec3(.88, .9, 1.03), vec3(1.), sh);
        for (int i = 0; i < 4; i++) { vec2 dd = p.xz - u_p[i].xz; float w = i == 0 ? u_pw.x : i == 1 ? u_pw.y : i == 2 ? u_pw.z : u_pw.w; vec3 pc = i == 0 ? u_pc[0] : i == 1 ? u_pc[1] : i == 2 ? u_pc[2] : u_pc[3];
          col = mix(col, mix(pc, vec3(1.), .35), exp(-dot(dd, dd) * 40.) * w * .45 * top); }
        col += fr * env(reflect(rd, n)) * .22;
      }
      sc = vec4(min(col, vec3(1.)) * cov, cov);
    }
  }
  vec4 pe = vec4(0.); float tP = 1e9;
  for (int i = 0; i < 4; i++) {
    vec4 s = u_p[i]; vec3 o2 = ro - s.xyz; float b = dot(o2, rd); if (b > 0.) continue;
    float dperp = sqrt(max(dot(o2, o2) - b * b, 0.));
    float cs = clamp((s.w - dperp) / (-b * px * 1.5) + .5, 0., 1.); if (cs <= 0.) continue;
    float t = -b - sqrt(max(b * b - dot(o2, o2) + s.w * s.w, 0.)); if (t > tP) continue; tP = t;
    vec3 p = ro + rd * t; vec3 n = normalize(p - s.xyz);
    float w = i == 0 ? u_pw.x : i == 1 ? u_pw.y : i == 2 ? u_pw.z : u_pw.w; vec3 pc = i == 0 ? u_pc[0] : i == 1 ? u_pc[1] : i == 2 ? u_pc[2] : u_pc[3];
    float cosi = clamp(dot(n, -rd), 0., 1.); float F = .04 + .96 * pow(1. - cosi, 4.);
    float dif = clamp(dot(n, L) * .5 + .5, 0., 1.);
    vec3 tint = mix(mix(vec3(.985, .975, 1.), mix(pc, vec3(1.), .7), .5), mix(pc, vec3(1.), .1), w);
    vec3 col = tint * (.62 + .42 * dif) + mix(pc, vec3(1.), .5) * pow(cosi, 3.) * w * .3;
    col = mix(col, env(reflect(rd, n)), F * .75) + pow(max(dot(reflect(rd, n), L), 0.), 110.) * 1.2;
    pe = vec4(min(col, vec3(1.)) * cs, cs);
  }
  vec4 outc = tP < tS ? pe + sc * (1. - pe.a) : sc + pe * (1. - sc.a);
  outc.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255. * outc.a;
  gl_FragColor = outc;
}`;
function FbValues3D({ act, vals, c, setAct, setVals, onFail }) {
  const cvRef = React.useRef(null), shRef = React.useRef(null), bRef = React.useRef([]), mRef = React.useRef([]);
  const actRef = React.useRef(act); actRef.current = act;
  const valsRef = React.useRef(vals); valsRef.current = vals;
  const motes = React.useRef([]), prevVals = React.useRef(vals), fl = React.useRef(0);
  const [tap, setTap] = React.useState({ i: -1, n: 0 });
  const reduce = fbReduce();
  React.useEffect(() => { const add = vals.filter(v => !prevVals.current.includes(v)); add.forEach(v => motes.current.push({ i: v, t0: performance.now() })); prevVals.current = vals; }, [vals]);
  React.useEffect(() => {
    const cv = cvRef.current; if (!cv) return;
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.FM3_PRESERVE });
    if (!gl) { onFail(); return; }
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn('FbValues3D', gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FBV_FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { onFail(); return; }
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['u_res', 'u_ro', 'u_ta', 'u_c', 'u_t', 'u_th', 'u_nc', 'u_arc', 'u_pw', 'u_all', 'u_fl'].forEach(k => { U[k] = gl.getUniformLocation(pr, k); });
    U.u_p = gl.getUniformLocation(pr, 'u_p[0]'); U.u_pc = gl.getUniformLocation(pr, 'u_pc[0]');
    const kx = Math.max(1.75, Math.min(window.devicePixelRatio || 1, 2));
    cv.width = Math.round(FBP_W * kx); cv.height = Math.round(FBP_H * kx);
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.u_res, cv.width, cv.height);
    const rgb = fbsHex(c); gl.uniform3f(U.u_c, rgb[0], rgb[1], rgb[2]); gl.clearColor(0, 0, 0, 0);
    const PC = FB_VALUES.map(v => fbsHex(v[3])); gl.uniform3fv(U.u_pc, new Float32Array(PC.flat()));
    const S = { th: actRef.current * Math.PI / 2, tv: 0, nc: PC[actRef.current].slice(), w: [0, 1, 2, 3].map(i => valsRef.current.includes(i) ? 1 : 0), wv: [0, 0, 0, 0], arc: [0, 1, 2, 3].map(i => valsRef.current.includes(i) ? 1 : 0), all: valsRef.current.length === 4 ? 1 : 0 };
    const pf = new Float32Array(16);
    const T0 = performance.now(); let raf = 0, last = 0;
    const draw = (now) => {
      const t = (now - T0) / 1000, dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
      const A = actRef.current, V = valsRef.current, live = !reduce;
      let tg = A * Math.PI / 2, d = tg - S.th; d = ((d + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; tg = S.th + d;
      if (live) { S.tv += ((tg - S.th) * 24 - 2 * .42 * Math.sqrt(24) * S.tv) * dt; S.th += S.tv * dt; } else S.th = tg;
      const ca = live ? 1 - Math.exp(-dt * 2.2) : 1; for (let k = 0; k < 3; k++) S.nc[k] += (PC[A][k] - S.nc[k]) * ca;
      for (let i = 0; i < 4; i++) { const on = V.includes(i) ? 1 : 0;
        if (live) { S.wv[i] += ((on - S.w[i]) * 30 - 2 * .7 * Math.sqrt(30) * S.wv[i]) * dt; S.w[i] += S.wv[i] * dt; } else S.w[i] = on;
        S.arc[i] += (on - S.arc[i]) * (live ? 1 - Math.exp(-dt * (on ? 1.5 : 3)) : 1); }
      S.all += ((V.length === 4 ? 1 : 0) - S.all) * (live ? 1 - Math.exp(-dt * 1.5) : 1);
      fl.current *= Math.exp(-dt * 2.2);
      const yaw = FBV_YAW + (live ? .06 * Math.sin(t * .1) : 0), el = FBV_EL, ta = [0, FBV_TY, 0];
      const ro = [FBV_D * Math.cos(el) * Math.sin(yaw), ta[1] + FBV_D * Math.sin(el), FBV_D * Math.cos(el) * Math.cos(yaw)];
      const P = [0, 1, 2, 3].map(i => { const a = i * Math.PI / 2, w = Math.max(0, S.w[i]); return [Math.sin(a) * FBV_PR, .13 + .06 * w + (live ? .01 * Math.sin(t * .7 + i * 1.6) : 0), -Math.cos(a) * FBV_PR, .1 + .03 * w]; });
      P.forEach((p, i) => pf.set(p, i * 4));
      gl.uniform3f(U.u_ro, ro[0], ro[1], ro[2]); gl.uniform3f(U.u_ta, 0, ta[1], 0); gl.uniform1f(U.u_t, t);
      gl.uniform1f(U.u_th, S.th + (live ? .02 * Math.sin(t * .8) + .01 * Math.sin(t * 1.9) : 0)); gl.uniform3f(U.u_nc, S.nc[0], S.nc[1], S.nc[2]);
      gl.uniform4f(U.u_arc, S.arc[0], S.arc[1], S.arc[2], S.arc[3]); gl.uniform4fv(U.u_p, pf);
      gl.uniform4f(U.u_pw, Math.min(1, Math.max(0, S.w[0])), Math.min(1, Math.max(0, S.w[1])), Math.min(1, Math.max(0, S.w[2])), Math.min(1, Math.max(0, S.w[3])));
      gl.uniform1f(U.u_all, S.all); gl.uniform1f(U.u_fl, fl.current);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      for (let i = 0; i < 4; i++) { const el2 = bRef.current[i]; if (!el2) continue;
        const Q = fbpProject(P[i], ro, ta); el2.style.transform = `translate3d(${(Q[0] - 22).toFixed(1)}px,${(Q[1] - 22).toFixed(1)}px,0) scale(${(2.9 / Q[2]).toFixed(3)})`; }
      motes.current = motes.current.filter(m => (now - m.t0) < 1300);
      for (let j = 0; j < 4; j++) { const el3 = mRef.current[j], m = motes.current[j]; if (!el3) continue;
        if (!m || reduce) { el3.style.opacity = 0; continue; }
        const u = Math.min(1, (now - m.t0) / 1150), e = .5 - .5 * Math.cos(Math.PI * u), a = m.i * Math.PI / 2;
        const rr = FBV_PR * (1 - e), Q = fbpProject([Math.sin(a + e * .6) * rr, .16 + Math.sin(Math.PI * e) * .12, -Math.cos(a + e * .6) * rr], ro, ta);
        el3.style.transform = `translate3d(${(Q[0] - 4).toFixed(1)}px,${(Q[1] - 4).toFixed(1)}px,0)`; el3.style.opacity = (Math.sin(Math.PI * Math.min(1, u * 1.1))).toFixed(3);
        el3.style.background = '#fff'; el3.style.boxShadow = `0 0 10px 2px ${FB_VALUES[m.i][3]}, 0 0 3px #fff`;
        if (u > .96 && !m.hit) { m.hit = true; fl.current = 1; } }
      if (shRef.current) { const Q = fbpProject([0, -.12, 0], ro, ta); shRef.current.style.transform = `translate3d(${(Q[0] - 110).toFixed(1)}px,${(Q[1] + 2).toFixed(1)}px,0)`; }
    };
    const frame = (now) => { raf = requestAnimationFrame(frame); if (now - last < (reduce ? 200 : 14)) return; draw(now); };
    raf = requestAnimationFrame(frame);
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(raf); onFail(); };
    cv.addEventListener('webglcontextlost', lost);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener('webglcontextlost', lost);
      const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); };
  }, []);
  const pick = (i) => { setTap(x => ({ i, n: x.n + 1 })); fbValPick(i, vals, setAct, setVals); };
  return (
    <div style={{ position: 'relative', width: FBP_W, height: FBP_H }}>
      <span ref={shRef} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 220, height: 28, borderRadius: '50%', background: `radial-gradient(closest-side, ${fbMix(c, 55)}, transparent)`, filter: 'blur(7px)', opacity: .7, willChange: 'transform' }} />
      <canvas ref={cvRef} aria-hidden style={{ position: 'absolute', inset: 0, width: FBP_W, height: FBP_H, display: 'block' }} />
      {[0, 1, 2, 3].map(j => <span key={'m' + j} ref={el => { mRef.current[j] = el; }} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 8, height: 8, borderRadius: '50%', opacity: 0, pointerEvents: 'none', willChange: 'transform, opacity', zIndex: 5 }} />)}
      {FB_VALUES.map((v, i) => { const on = vals.includes(i), fx = tap.i === i && tap.n > 0 && !reduce;
        return <button key={i} ref={el => { bRef.current[i] = el; }} onClick={() => setAct && pick(i)} aria-label={tr(v[0], v[1])} aria-pressed={on}
          style={{ position: 'absolute', left: 0, top: 0, width: 44, height: 44, padding: 0, border: 'none', background: 'transparent', cursor: 'pointer', display: 'grid', placeItems: 'center', willChange: 'transform', borderRadius: '50%', zIndex: 4, WebkitTapHighlightColor: 'transparent' }}>
          <span key={on ? 'y' : 'n'} style={{ display: 'grid', animation: on && !reduce ? `fbPop .7s ${FB_EASE} .12s both` : 'none' }}><Icon name={v[2]} size={on ? 17 : 15} color={on ? '#fff' : v[3]} /></span>
          {fx && on && <span key={'r' + tap.n} aria-hidden style={{ position: 'absolute', inset: 6, borderRadius: '50%', border: `1.5px solid ${v[3]}`, animation: `fbRingOut 1s ${FB_EASE} both` }} />}
        </button>; })}
    </div>
  );
}
const fbValPick = (i, vals, setAct, setVals) => {
  const on = vals.includes(i);
  setVals(v => v.includes(i) ? v.filter(x => x !== i) : [...v, i]);
  if (!on) setAct(i); else { const rest = vals.filter(x => x !== i); if (rest.length) setAct(rest[rest.length - 1]); }
  if (!on && navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} }
};
function FbValuesStage({ act, vals, c, setAct, setVals }) {
  const [gl3d, setGl3d] = React.useState(true);
  return gl3d ? <FbValues3D act={act} vals={vals} c={c} setAct={setAct} setVals={setVals} onFail={() => setGl3d(false)} /> : <FbValuesStage2D act={act} vals={vals} c={c} />;
}
function FbValuesCtl({ act, setAct, vals, setVals, ink }) {
  const [tap, setTap] = React.useState([0, 0, 0, 0]);
  const [h, setH] = React.useState({ cur: act, prev: null, n: 0 });
  React.useEffect(() => { if (act !== h.cur) setH(x => ({ cur: act, prev: x.cur, n: x.n + 1 })); }, [act]);
  const rm = fbReduce(), POP = 'cubic-bezier(.3,1.45,.55,1)';
  const pick = (k) => { setTap(t => t.map((v, j) => j === k ? v + 1 : v)); fbValPick(k, vals, setAct, setVals); };
  const desc = (i) => tr(FB_VALUES[i][4], FB_VALUES[i][5]);
  const dS = { gridArea: '1 / 1', textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', textWrap: 'balance' };
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 8 }}>
        {FB_VALUES.map((v, k) => { const c = v[3], o = vals.includes(k), t = tap[k], fx = o && t > 0 && !rm;
          return <div key={k} style={{ minWidth: 0, display: 'flex', ...fbRise(.3 + k * .05) }}>
            <button onClick={() => pick(k)} aria-pressed={o} className="vibe-press" style={{ ...fbGlassBtn(c, o), background: 'color-mix(in srgb, var(--surface) 92%, transparent)', transform: 'none', translate: o ? '0 -2px' : '0 0',
              position: 'relative', flex: 1, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px 8px 8px', minWidth: 0,
              transition: `translate .6s ${FB_EASE}, box-shadow .9s ${FB_EASE}, border-color .9s ${FB_EASE}`, animation: t && !rm ? `${o ? 'fbTapOn' : 'fbTapOff'} .7s ${FB_EASE}` : 'none' }}>
              <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', overflow: 'hidden', pointerEvents: 'none' }}>
                <span style={{ position: 'absolute', inset: 0, background: `radial-gradient(140% 170% at 23px 50%, ${fbMix(c, 26)} 0%, ${fbMix(c, 11)} 45%, transparent 82%)`,
                  clipPath: o ? 'circle(150% at 23px 50%)' : 'circle(0% at 23px 50%)', transition: `clip-path ${o ? 1.1 : .5}s ${FB_EASE}` }} />
                {fx && <span key={'w' + t} style={{ position: 'absolute', left: 3, top: '50%', marginTop: -20, width: 40, height: 40, borderRadius: '50%', boxShadow: `0 0 0 1.5px ${fbMix(c, 55)}, 0 0 16px ${fbMix(c, 45)}`, animation: `fbTapWave 1.1s ${FB_EASE} both` }} />}
              </span>
              <span style={fbDome(c, 30)}>
                <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(120% 120% at 32% 24%, color-mix(in srgb, ${c} 48%, #fff) 0%, ${c} 74%)`,
                  boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,.6), inset 0 -3px 5px rgba(40,20,50,.2)', opacity: o ? 1 : 0, transform: o ? 'scale(1)' : 'scale(.4)',
                  transition: `transform ${o ? .6 : .35}s ${o ? POP : FB_EASE}, opacity ${o ? .25 : .35}s ${FB_EASE}` }} />
                <span style={{ position: 'relative', display: 'grid', opacity: o ? 0 : 1, transform: o ? 'scale(.5) rotate(-12deg)' : 'none', filter: o ? 'blur(2px)' : 'none', transition: `all .4s ${FB_EASE} ${o ? 0 : .15}s` }}><Icon name={v[2]} size={14} color={c} /></span>
                <svg aria-hidden viewBox="0 0 24 24" width={22} height={22} style={{ position: 'absolute', left: 7, top: 7, overflow: 'visible' }}>
                  <path d="M5.5 12.6l4 4L18.6 7.4" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" pathLength="1"
                    style={{ strokeDasharray: 1, strokeDashoffset: o ? 0 : 1, transition: `stroke-dashoffset ${o ? .5 : .2}s ${FB_EASE} ${o ? .22 : 0}s` }} /></svg>
                {fx && <span key={'r' + t} aria-hidden style={{ position: 'absolute', inset: -2, borderRadius: '50%', border: `1.5px solid ${c}`, animation: `fbRingOut .9s ${FB_EASE} .1s both` }} />}
                {fx && [0, 1, 2, 3, 4, 5].map(j => { const a = (j * 60 + 20) * Math.PI / 180, d = 19 + (j % 2) * 7;
                  return <span key={'s' + t + j} aria-hidden style={{ position: 'absolute', left: 13, top: 13, width: 4, height: 4, borderRadius: '50%', background: j % 2 ? '#fff' : c, boxShadow: `0 0 6px ${c}`, pointerEvents: 'none',
                    '--dx': (Math.cos(a) * d).toFixed(1) + 'px', '--dy': (Math.sin(a) * d).toFixed(1) + 'px', animation: `fbSpark .8s ${FB_EASE} ${(.14 + j * .02).toFixed(2)}s both` }} />; })}
              </span>
              <span style={{ position: 'relative', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: ink, whiteSpace: 'nowrap' }}>{tr(v[0], v[1])}</span>
            </button>
          </div>; })}
      </div>
      <div aria-live="polite" style={{ marginTop: 10, display: 'grid', minHeight: 36, alignItems: 'start' }}>
        {h.prev !== null && <span key={'o' + h.n} aria-hidden style={{ ...dS, animation: `fbTxtOut 1.3s ${FB_EASE} both` }}>{desc(h.prev)}</span>}
        <span key={'i' + h.n} style={{ ...dS, animation: `fbTxtIn 2s ${FB_EASE} ${h.n ? .8 : .2}s both` }}>{desc(h.cur)}</span>
      </div>
    </div>
  );
}

/* ---------- 7 · SØVN OG DYP HVILE — verdiene samles rundt månen ---------- */
const FB_STARS = Array.from({ length: 26 }, (_, i) => ({ x: (i * 53 + 17) % 100, y: (i * 37 + 11) % 62, s: 1 + (i * 7) % 3, d: (i * .37) % 4 }));
function FbRestStage2D({ vals, night, c }) {
  const pos = [[-96, -54], [92, -44], [-84, 50], [96, 58], [0, -96], [0, 94]];
  return (
    <div style={{ position: 'relative', width: 260, height: 220, display: 'grid', placeItems: 'center' }}>
      <span aria-hidden style={{ position: 'absolute', width: 220, height: 220, borderRadius: '50%', background: `radial-gradient(circle, ${night ? 'rgba(246,238,220,.28)' : fbMix(c, 30)}, transparent 66%)`, transition: `background 1.6s ${FB_EASE}`, animation: `fbGlow 8s ${FB_EASE} infinite` }} />
      <span style={{ position: 'relative', width: 104, height: 104, borderRadius: '50%', transition: `all 1.8s ${FB_EASE}`, transform: night ? 'translateY(-6px)' : 'none',
        background: night ? 'radial-gradient(120% 120% at 32% 24%, #FFFBF0 0%, #F4EAD2 60%, #E4D4B0 100%)' : `radial-gradient(120% 120% at 32% 24%, #FFF6EA 0%, #FBD9B4 50%, ${c} 100%)`,
        boxShadow: night ? '0 0 50px 8px rgba(246,238,220,.35), inset -26px -10px 0 0 rgba(42,36,68,.92)' : `0 26px 44px -14px ${fbMix(c, 85)}, inset 0 2px 0 #fff, inset 0 -8px 16px ${fbMix(c, 40)}` }} />
      {vals.map((v, j) => { const [dx, dy] = pos[j % pos.length]; const V = FB_VALUES[v];
        return <span key={v} style={{ position: 'absolute', left: '50%', top: '50%', transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))` }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 11px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500,
            color: night ? '#fff' : 'var(--ink)', background: night ? 'rgba(255,255,255,.14)' : 'color-mix(in srgb, var(--surface) 86%, transparent)', border: `1px solid ${night ? 'rgba(255,255,255,.3)' : 'rgba(255,255,255,.85)'}`,
            boxShadow: `0 12px 22px -12px ${fbMix(c, 90)}, inset 0 1px 0 rgba(255,255,255,.7)`, transition: `all 1.4s ${FB_EASE}`, animation: `fbLand .9s ${FB_EASE} both, fbFloat ${6 + j}s ${FB_EASE} 1s infinite` }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: night ? '#F6EAD2' : c, boxShadow: `0 0 8px ${night ? '#F6EAD2' : c}` }} />{tr(V[0], V[1])}</span></span>; })}
    </div>
  );
}
/* 3D-versjon: en varm sol svever over plattformen, og verdiene du valgte er små perler i bane rundt den.
   «La dagen stilne»: over noen rolige sekunder kjølner solen og blir en måne med ekte skyggeside, plattformen mørkner,
   og perlene samles i en lav ring rundt månen og lyser som små lys. Korte linjer bytter rolig hvert 10. sekund. */
const FBN_WHISPER = [['Kjenn tyngden i kroppen', 'Feel the weight of the body'], ['La pusten bli langsom', 'Let the breath grow slow'], ['Du trenger ikke gjøre noe mer', 'There is nothing more to do']];
const FBN_FS = `
precision highp float;
uniform vec2 u_res; uniform vec3 u_ro; uniform vec3 u_ta; uniform vec3 u_c; uniform float u_t; uniform float u_n;
uniform vec4 u_s; uniform vec4 u_p[4]; uniform vec3 u_pc[4];
const float PR = 1.0; const float PH = .12; const float RR = .06; const float FL = 1.38;
float sdPlat(vec3 p){ vec2 q = vec2(length(p.xz) - (PR - RR), abs(p.y + PH * .5) - (PH * .5 - RR)); return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - RR; }
vec3 platN(vec3 p){ const vec2 e = vec2(.0015, -.0015); return normalize(e.xyy * sdPlat(p + e.xyy) + e.yyx * sdPlat(p + e.yyx) + e.yxy * sdPlat(p + e.yxy) + e.xxx * sdPlat(p + e.xxx)); }
float hash(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1., 0., 0.)), f.x), mix(hash(i + vec3(0., 1., 0.)), hash(i + vec3(1., 1., 0.)), f.x), f.y),
             mix(mix(hash(i + vec3(0., 0., 1.)), hash(i + vec3(1., 0., 1.)), f.x), mix(hash(i + vec3(0., 1., 1.)), hash(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
vec3 env(vec3 r){
  vec3 d = mix(vec3(.80, .86, .96), vec3(.97, .98, 1.), smoothstep(-.1, .7, r.y)) + smoothstep(.82, .97, dot(r, normalize(vec3(-.5, 1., .3)))) * 1.1;
  vec3 n = mix(vec3(.16, .15, .28), vec3(.30, .28, .46), smoothstep(-.1, .7, r.y));
  return mix(d, n, u_n);
}
void main(){
  vec2 uv = (gl_FragCoord.xy - .5 * u_res) / u_res.y;
  vec3 ro = u_ro; vec3 ww = normalize(u_ta - ro); vec3 uu = normalize(cross(ww, vec3(0., 1., 0.))); vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + FL * ww);
  float px = 1. / (FL * u_res.y);
  vec3 sunC = mix(vec3(1., .80, .58), vec3(.93, .93, 1.), u_n);
  vec4 outc = vec4(0.);
  /* plattform */
  vec3 oc = ro - vec3(0., -.06, 0.); float b = dot(oc, rd); float h = b * b - dot(oc, oc) + 1.12;
  if (h > 0.) {
    h = sqrt(h); float t = max(-b - h, 0.), tmax = -b + h; float dm = 1e9, tm = 0.; bool hit = false;
    for (int i = 0; i < 64; i++) { float d = sdPlat(ro + rd * t); if (d < dm) { dm = d; tm = t; } if (d < .0004 * t + .0002) { hit = true; break; } t += d; if (t > tmax) break; }
    float cp = hit ? 1. : (tm > 0. ? 1. - smoothstep(0., tm * px * 1.8, dm) : 0.);
    if (cp > 0.) {
      vec3 p = ro + rd * tm; float r = length(p.xz); vec3 n = (p.y > -.004 && r < PR - RR - .01) ? vec3(0., 1., 0.) : platN(p); float top = smoothstep(.6, .9, n.y);
      vec3 bd = mix(vec3(.86, .88, .96), mix(vec3(.99, .99, 1.), vec3(.92, .94, .99), smoothstep(.1, PR, r)), top);
      vec3 bn = mix(vec3(.17, .16, .29), mix(vec3(.30, .28, .45), vec3(.22, .21, .36), smoothstep(.1, PR, r)), top);
      vec3 L = normalize(vec3(-.5, 1., .3));
      float dif = clamp(dot(n, L), 0., 1.);
      vec3 col = mix(bd * (.55 + .14 * (n.y * .5 + .5) + .32 * dif), bn * (.9 + .25 * dif), u_n);
      vec3 Ls = u_s.xyz - p; float ls = length(Ls); Ls /= ls;
      float pool = exp(-dot(p.xz - u_s.xz, p.xz - u_s.xz) * 2.6) * top;
      col += sunC * pool * mix(.22, .36, u_n) * clamp(dot(n, Ls), 0., 1.);
      for (int i = 0; i < 4; i++) { if (u_p[i].w < .01) continue; vec2 dd = p.xz - u_p[i].xz; float g = exp(-dot(dd, dd) * mix(30., 18., u_n)) * top;
        col = mix(col, mix(u_pc[i], vec3(1.), .4), g * mix(.3, .5, u_n)); }
      float fr = pow(1. - clamp(dot(n, -rd), 0., 1.), 3.);
      col += fr * env(reflect(rd, n)) * mix(.22, .3, u_n);
      outc = vec4(min(col, vec3(1.)) * cp, cp);
    }
  }
  /* sol / måne */
  vec3 so = ro - u_s.xyz; float sb = dot(so, rd); float sdp = sqrt(max(dot(so, so) - sb * sb, 0.)); float R = u_s.w;
  float tS = 1e9;
  if (-sb > 0.) {
    float cs = clamp((R - sdp) / (-sb * px * 1.5) + .5, 0., 1.);
    float gr = max(sdp - R, 0.) / R;
    float cor = (exp(-gr * mix(3.2, 4.5, u_n)) * mix(.5, .38, u_n) + exp(-gr * 14.) * .3) * (1. - cs);
    vec3 corC = mix(mix(u_c, vec3(1., .9, .75), .45), vec3(.85, .86, 1.), u_n);
    outc = vec4(outc.rgb + corC * cor * (1. - outc.a * .5), clamp(outc.a + cor * .85, 0., 1.));
    if (cs > 0.) {
      tS = -sb - sqrt(max(R * R - sdp * sdp, 0.));
      vec3 p = ro + rd * tS; vec3 n = normalize(p - u_s.xyz);
      float mu = clamp(dot(n, -rd), 0., 1.);
      float pl = noise(n * 3. + vec3(0., u_t * .06, u_t * .04)) * .6 + noise(n * 7. - vec3(u_t * .05)) * .4;
      vec3 sun = mix(mix(u_c, vec3(.98, .62, .42), .3), vec3(1., .97, .92), pow(mu, 1.3)) * (.95 + .1 * pl);
      vec3 Lm = normalize(vec3(-.8, .35, .5));
      float lamb = dot(n, Lm), lit = smoothstep(-.06, .22, lamb);
      float cr = noise(n * 4.5) * .6 + noise(n * 10.) * .4;
      vec3 alb = vec3(.98, .95, .87) * (.88 + .12 * smoothstep(.3, .7, cr)) - vec3(.07, .07, .05) * smoothstep(.6, .74, cr);
      vec3 moon = alb * (.06 + 1. * lit * (.62 + .38 * clamp(lamb, 0., 1.))) + vec3(.20, .20, .36) * (1. - lit) * .55;
      moon += vec3(.9, .9, 1.) * pow(1. - mu, 3.) * lit * .15;
      vec3 col = mix(sun, moon, smoothstep(.15, .85, u_n));
      outc = vec4(min(col, vec3(1.)) * cs, cs) + outc * (1. - cs);
    }
  }
  /* perler */
  for (int i = 0; i < 4; i++) {
    vec4 s = u_p[i]; if (s.w < .01) continue;
    vec3 o2 = ro - s.xyz; float b2 = dot(o2, rd); if (b2 > 0.) continue;
    float dperp = sqrt(max(dot(o2, o2) - b2 * b2, 0.));
    float t = -b2 - sqrt(max(s.w * s.w - dperp * dperp, 0.));
    float vis = t < tS ? 1. : 0.;
    float cs = clamp((s.w - dperp) / (-b2 * px * 1.5) + .5, 0., 1.) * vis;
    float gr = max(dperp - s.w, 0.) / s.w;
    float halo = exp(-gr * 2.2) * .5 * u_n * (1. - cs) * mix(.3, 1., vis);
    vec3 pc = u_pc[i];
    outc = vec4(outc.rgb + mix(pc, vec3(1., .96, .88), .45) * halo, clamp(outc.a + halo * .7, 0., 1.));
    if (cs > 0.) {
      vec3 p = ro + rd * t; vec3 n = normalize(p - s.xyz);
      float mu = clamp(dot(n, -rd), 0., 1.); float F = .04 + .96 * pow(1. - mu, 4.);
      vec3 L = normalize(vec3(-.5, 1., .3)); float dif = clamp(dot(n, L) * .5 + .5, 0., 1.);
      vec3 day = mix(mix(pc, vec3(1.), .28) * (.62 + .42 * dif), env(reflect(rd, n)), F * .7) + pow(max(dot(reflect(rd, n), L), 0.), 110.) * 1.1;
      vec3 night = mix(mix(pc, vec3(1., .97, .9), .55), vec3(1.), pow(mu, 3.) * .6) * (.85 + .15 * sin(u_t * 1.3 + float(i) * 1.7));
      outc = vec4(min(mix(day, night, u_n), vec3(1.)) * cs, cs) + outc * (1. - cs);
    }
  }
  vec2 fc = gl_FragCoord.xy; float dz = fract(sin(dot(fc, vec2(12.9898, 78.233))) * 43758.5453) + fract(sin(dot(fc, vec2(39.3468, 11.135))) * 24634.6345) - 1.;
  outc.rgb += dz * 1.5 / 255. * outc.a;
  gl_FragColor = outc;
}`;
function FbRest3D({ vals, night, c, onFail }) {
  const cvRef = React.useRef(null), shRef = React.useRef(null), lRef = React.useRef([]);
  const nightRef = React.useRef(night); nightRef.current = night;
  const valsRef = React.useRef(vals); valsRef.current = vals;
  const [wh, setWh] = React.useState({ i: 0, n: 0 });
  const reduce = fbReduce();
  React.useEffect(() => {
    if (!night || reduce) return;
    setWh(w => ({ i: 0, n: w.n + 1 }));
    const id = setInterval(() => setWh(w => ({ i: (w.i + 1) % FBN_WHISPER.length, n: w.n + 1 })), 10000);
    return () => clearInterval(id);
  }, [night]);
  React.useEffect(() => {
    const cv = cvRef.current; if (!cv) return;
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.FM3_PRESERVE });
    if (!gl) { onFail(); return; }
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn('FbRest3D', gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FBN_FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { onFail(); return; }
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['u_res', 'u_ro', 'u_ta', 'u_c', 'u_t', 'u_n', 'u_s'].forEach(k => { U[k] = gl.getUniformLocation(pr, k); });
    U.u_p = gl.getUniformLocation(pr, 'u_p[0]'); U.u_pc = gl.getUniformLocation(pr, 'u_pc[0]');
    const kx = Math.max(1.75, Math.min(window.devicePixelRatio || 1, 2));
    cv.width = Math.round(FBP_W * kx); cv.height = Math.round(FBP_H * kx);
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.u_res, cv.width, cv.height);
    const rgb = fbsHex(c); gl.uniform3f(U.u_c, rgb[0], rgb[1], rgb[2]); gl.clearColor(0, 0, 0, 0);
    gl.uniform3fv(U.u_pc, new Float32Array(FB_VALUES.map(v => fbsHex(v[3])).flat()));
    const S = { n: nightRef.current ? 1 : 0, rot: 0, sz: [0, 1, 2, 3].map(i => valsRef.current.includes(i) ? 1 : 0), slot: [0, 1, 2, 3].map(i => Math.max(0, valsRef.current.indexOf(i))) };
    const pf = new Float32Array(16), TAU = Math.PI * 2;
    const T0 = performance.now(); let raf = 0, last = 0;
    const draw = (now) => {
      const t = (now - T0) / 1000, dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
      const live = !reduce, V = valsRef.current, K = Math.max(1, V.length);
      const tg = nightRef.current ? 1 : 0;
      S.n = live ? (tg > S.n ? Math.min(1, S.n + dt / 3.4) : Math.max(0, S.n - dt / 2.4)) : tg;
      const ne = .5 - .5 * Math.cos(Math.PI * S.n);
      S.rot += dt * (live ? .09 - .05 * ne : 0);
      const sy = .76 + .03 * ne + (live ? .014 * Math.sin(t * .45) : 0), sR = .36 - .02 * ne;
      const P = [];
      for (let i = 0; i < 4; i++) {
        const j = V.indexOf(i), on = j >= 0;
        S.sz[i] += ((on ? 1 : 0) - S.sz[i]) * (live ? 1 - Math.exp(-dt * 2.4) : 1);
        if (on) S.slot[i] += (j - S.slot[i]) * (live ? 1 - Math.exp(-dt * 2) : 1);
        const st = Math.max(0, Math.min(1, ne * 1.25 - i * .08)), e = .5 - .5 * Math.cos(Math.PI * st);
        const a = S.rot + S.slot[i] * TAU / K + i * .02;
        const r = .8 - .1 * e, y = .26 + (sy - .12 - .26) * e + Math.sin(a) * .16 * e + (live ? .012 * Math.sin(t * .8 + i * 1.7) : 0);
        const rad = (.095 - .03 * e) * Math.max(0, S.sz[i]);
        P.push([Math.cos(a) * r, y, Math.sin(a) * r, rad]);
        pf.set(P[i], i * 4);
      }
      const yaw = -.3 + (live ? .05 * Math.sin(t * .09) : 0), el = .3, ta = [0, .38, 0], D = 3.3;
      const ro = [D * Math.cos(el) * Math.sin(yaw), ta[1] + D * Math.sin(el), D * Math.cos(el) * Math.cos(yaw)];
      gl.uniform3f(U.u_ro, ro[0], ro[1], ro[2]); gl.uniform3f(U.u_ta, 0, ta[1], 0); gl.uniform1f(U.u_t, t); gl.uniform1f(U.u_n, ne);
      gl.uniform4f(U.u_s, 0, sy, 0, sR); gl.uniform4fv(U.u_p, pf);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      const C = fbpProject([0, sy, 0], ro, ta), Rs = sR * FBP_FL * FBP_H / C[2];
      for (let i = 0; i < 4; i++) { const el2 = lRef.current[i]; if (!el2) continue;
        const Q = fbpProject([P[i][0], P[i][1] + P[i][3] + .02, P[i][2]], ro, ta), behind = Q[2] > C[2] && Math.hypot(Q[0] - C[0], Q[1] - C[1]) < Rs + 14;
        el2.style.transform = `translate3d(${Q[0].toFixed(1)}px,${(Q[1] - 6).toFixed(1)}px,0) translate(-50%,-100%) scale(${(.82 + .18 * (2.6 / Q[2])).toFixed(3)})`;
        const dfade = Math.max(.22, Math.min(1, .55 + (C[2] - Q[2]) * 2.2));
        el2.style.opacity = (Math.max(0, Math.min(1, S.sz[i])) * (behind ? .15 : dfade) * (1 - .25 * ne)).toFixed(3); el2.style.zIndex = Q[2] < C[2] ? '3' : '1'; }
      if (shRef.current) { const Q = fbpProject([0, -.12, 0], ro, ta); shRef.current.style.transform = `translate3d(${(Q[0] - 110).toFixed(1)}px,${(Q[1] + 2).toFixed(1)}px,0)`; shRef.current.style.opacity = (.7 - .45 * ne).toFixed(3); }
    };
    const frame = (now) => { raf = requestAnimationFrame(frame); if (now - last < (reduce ? 200 : 14)) return; draw(now); };
    raf = requestAnimationFrame(frame);
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(raf); onFail(); };
    cv.addEventListener('webglcontextlost', lost);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener('webglcontextlost', lost);
      const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); };
  }, []);
  const wS = { gridArea: '1 / 1', whiteSpace: 'nowrap', textAlign: 'center' };
  return (
    <div style={{ position: 'relative', width: FBP_W, height: FBP_H }}>
      <span ref={shRef} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 220, height: 28, borderRadius: '50%', background: `radial-gradient(closest-side, ${fbMix(c, 55)}, transparent)`, filter: 'blur(7px)', opacity: .7, willChange: 'transform, opacity' }} />
      <canvas ref={cvRef} aria-hidden style={{ position: 'absolute', inset: 0, width: FBP_W, height: FBP_H, display: 'block' }} />
      {FB_VALUES.map((V, i) => <span key={i} ref={el => { lRef.current[i] = el; }} aria-hidden={!vals.includes(i)} style={{ position: 'absolute', left: 0, top: 0, opacity: 0, pointerEvents: 'none', willChange: 'transform, opacity', transformOrigin: '50% 100%' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 9px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500,
          color: night ? 'rgba(255,255,255,.92)' : 'var(--ink)', background: night ? 'rgba(255,255,255,.1)' : 'color-mix(in srgb, var(--surface) 84%, transparent)', border: `1px solid ${night ? 'rgba(255,255,255,.22)' : 'rgba(255,255,255,.85)'}`,
          boxShadow: night ? `0 8px 18px -10px rgba(0,0,0,.6), 0 0 14px -4px ${fbMix(V[3], 60)}` : `0 10px 18px -10px ${fbMix(V[3], 85)}, inset 0 1px 0 rgba(255,255,255,.7)`, transition: `all 2s ${FB_EASE}` }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: night ? '#F6EAD2' : V[3], boxShadow: `0 0 6px ${night ? '#F6EAD2' : V[3]}`, transition: `all 2s ${FB_EASE}` }} />{tr(V[0], V[1])}</span>
      </span>)}
      <div aria-live="polite" style={{ position: 'absolute', left: 0, right: 0, bottom: -12, height: 18, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: '24px', color: 'rgba(255,255,255,.82)', pointerEvents: 'none',
        opacity: night ? 1 : 0, transition: `opacity 1.6s ${FB_EASE} ${night ? 2.2 : 0}s` }}>
        <span key={wh.n} style={{ ...wS, animation: `fbTxtIn 2.4s ${FB_EASE} both` }}>{tr(FBN_WHISPER[wh.i][0], FBN_WHISPER[wh.i][1])}</span>
      </div>
    </div>
  );
}
function FbRestStage({ vals, night, c }) {
  const [gl3d, setGl3d] = React.useState(true);
  return gl3d ? <FbRest3D vals={vals} night={night} c={c} onFail={() => setGl3d(false)} /> : <FbRestStage2D vals={vals} night={night} c={c} />;
}
function FbRestCtl({ night, setNight, c, ink }) {
  const [tap, setTap] = React.useState(0);
  const rm = fbReduce(), POP = 'cubic-bezier(.3,1.4,.55,1)';
  const toggle = () => { setNight(n => !n); setTap(t => t + 1); if (navigator.vibrate) { try { navigator.vibrate(6); } catch (e) {} } };
  const dc = night ? '#F6EAD2' : c;
  const ns = night ? { background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.28)', boxShadow: '0 16px 30px -14px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.28)' } : {};
  const lab = [['La dagen stilne', 'Let the day grow still', false], ['Tilbake til dagen', 'Back to the day', true]];
  return (
    <div style={{ ...fbRise(.3) }}>
      <button onClick={toggle} aria-pressed={night} className="vibe-press" style={{ ...fbGlassBtn(c, false), transform: 'none', ...ns, position: 'relative', overflow: 'hidden', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '7px 12px', borderRadius: 'var(--r-pill)',
        transition: `background 1.8s ${FB_EASE}, border-color 1.8s ${FB_EASE}, box-shadow 1.8s ${FB_EASE}`, animation: tap && !rm ? `fbTapOn .8s ${FB_EASE}` : 'none' }}>
        {tap > 0 && !rm && <span key={'sw' + tap} aria-hidden style={{ position: 'absolute', top: 0, bottom: 0, width: '45%', pointerEvents: 'none', background: `linear-gradient(100deg, transparent, ${night ? 'rgba(246,234,210,.3)' : fbMix(c, 32)}, transparent)`, animation: `fbSweep 1.8s ${FB_EASE} both` }} />}
        <span style={{ ...fbDome(dc, 30), transition: `box-shadow 1.6s ${FB_EASE}`, animation: night && !rm ? `fbGlow 4s ${FB_EASE} 1.6s infinite` : 'none' }}>
          <span aria-hidden style={{ position: 'absolute', display: 'grid', opacity: night ? 0 : 1, transform: night ? 'scale(.4) rotate(-80deg)' : 'none', transition: `transform .7s ${night ? FB_EASE : POP}, opacity .45s ${FB_EASE}` }}><Icon name="moon" size={14} color={c} /></span>
          <span aria-hidden style={{ position: 'absolute', display: 'grid', opacity: night ? 1 : 0, transform: night ? 'none' : 'scale(.4) rotate(80deg)', transition: `transform .7s ${night ? POP : FB_EASE}, opacity .45s ${FB_EASE}` }}><Icon name="sun" size={14} color="var(--nk-accent)" /></span>
          {tap > 0 && !rm && <span key={'r' + tap} aria-hidden style={{ position: 'absolute', inset: -2, borderRadius: '50%', border: `1.5px solid ${dc}`, animation: `fbRingOut 1s ${FB_EASE} .15s both` }} />}
          {tap > 0 && !rm && [0, 1, 2, 3, 4, 5].map(j => { const an = (j * 60 + 20) * Math.PI / 180, d = 19 + (j % 2) * 7;
            return <span key={'s' + tap + j} aria-hidden style={{ position: 'absolute', left: 13, top: 13, width: 4, height: 4, borderRadius: '50%', background: j % 2 ? '#fff' : dc, boxShadow: `0 0 6px ${dc}`, pointerEvents: 'none',
              '--dx': (Math.cos(an) * d).toFixed(1) + 'px', '--dy': (Math.sin(an) * d).toFixed(1) + 'px', animation: `fbSpark .9s ${FB_EASE} ${(.2 + j * .02).toFixed(2)}s both` }} />; })}
        </span>
        <span style={{ display: 'grid', position: 'relative' }}>
          {lab.map(([no, en, n]) => { const v = n === night;
            return <span key={no} aria-hidden={!v} style={{ gridArea: '1 / 1', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: ink, whiteSpace: 'nowrap', textAlign: 'center', opacity: v ? 1 : 0, filter: v ? 'none' : 'blur(4px)', transform: v ? 'none' : 'translateY(5px)', transition: `opacity .7s ${FB_EASE} ${v ? .2 : 0}s, filter .7s ${FB_EASE} ${v ? .2 : 0}s, transform .7s ${FB_EASE} ${v ? .2 : 0}s, color 1.4s` }}>{tr(no, en)}</span>; })}
        </span>
      </button>
    </div>
  );
}

/* ---------- INTRO og FULLFØRT — 3D-merket svever, sju glassperler glir i en skrå bane rundt ---------- */
const fbOut5 = (x) => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 5);
function FbOrbit({ size = 280, lit = FB_N }) {
  const W = size, H = Math.round(size * .86), cx = W / 2, cy = H / 2;
  const RX = W * .45, RY = W * .15, M = Math.round(W * .54), PR = 15;
  const pRef = React.useRef([]), api = React.useRef(null), tilt = React.useRef({ x: 0, y: 0 });
  const [gl3d, setGl3d] = React.useState(typeof FiMarkHD !== 'undefined');
  const reduce = fbReduce();
  React.useEffect(() => {
    let r = 0; const t0 = performance.now();
    const place = (t) => FB_STEPS.forEach((s, i) => {
      const el = pRef.current[i]; if (!el) return;
      const e = reduce ? 1 : fbOut5((t - .55 - i * .08) / 1.9);
      const a = -Math.PI / 2 + i * 2 * Math.PI / FB_N + (reduce ? 0 : t * .13) - (1 - e) * 1.8;
      const d = Math.sin(a) * .5 + .5;
      const sc = (.7 + .36 * d) * (.35 + .65 * e);
      el.style.transform = `translate3d(${(Math.cos(a) * RX * e).toFixed(2)}px,${(Math.sin(a) * RY * e).toFixed(2)}px,0) scale(${sc.toFixed(3)})`;
      el.style.opacity = (Math.min(1, e * 1.4) * (.6 + .4 * d)).toFixed(3);
      const zi = d > .47 ? '4' : '1'; if (el.style.zIndex !== zi) el.style.zIndex = zi;
    });
    if (reduce) { place(9); return; }
    const f = (n) => { place((n - t0) / 1000); r = requestAnimationFrame(f); };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, []);
  const move = (ev) => { const b = ev.currentTarget.getBoundingClientRect(); tilt.current = { x: ((ev.clientX - b.left) / b.width - .5) * 2, y: ((ev.clientY - b.top) / b.height - .5) * 2 }; };
  return (
    <div onPointerMove={move} onPointerLeave={() => { tilt.current = { x: 0, y: 0 }; }} style={{ position: 'relative', width: W, height: H, touchAction: 'pan-y' }}>
      {/* lys bak merket — puster rolig */}
      <span aria-hidden style={{ position: 'absolute', left: cx - M * .95, top: cy - M * .95, width: M * 1.9, height: M * 1.9, borderRadius: '50%', zIndex: 0, pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(192,176,245,.55) 0%, rgba(182,212,244,.32) 34%, rgba(150,232,210,.14) 54%, transparent 70%)', animation: `fbGlow 8s ${FB_EASE} infinite`, willChange: 'transform, opacity' }} />
      {/* banen — bakre halvdel bak merket, fremre foran */}
      {[0, 1].map(k => <svg key={k} aria-hidden viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: 'absolute', inset: 0, overflow: 'visible', zIndex: k ? 3 : 1, pointerEvents: 'none' }}>
        <defs><linearGradient id={'fbOrb' + k} x1="0" x2="1"><stop offset="0" stopColor="#96E8D2" /><stop offset=".5" stopColor="#C0B0F5" /><stop offset="1" stopColor="#B6D4F4" /></linearGradient></defs>
        <path pathLength="1" d={`M${cx - RX} ${cy} A${RX} ${RY} 0 0 ${k ? 0 : 1} ${cx + RX} ${cy}`} fill="none" stroke={`url(#fbOrb${k})`} strokeWidth={k ? 1.6 : 1.2} strokeOpacity={k ? .75 : .4} strokeLinecap="round"
          style={{ strokeDasharray: 1, strokeDashoffset: 1, animation: `fbDraw 2.2s ${FB_EASE} ${.35 + k * .2}s both` }} />
      </svg>)}
      {/* skygge under merket */}
      <span aria-hidden style={{ position: 'absolute', left: cx - M * .34, top: cy + M * .5, width: M * .68, height: 16, borderRadius: '50%', zIndex: 1, background: 'radial-gradient(closest-side, rgba(74,62,150,.32), transparent)', filter: 'blur(4px)', animation: `fbRefl 7s ${FB_EASE} infinite` }} />
      {/* merket — ekte 3D, følger fingeren, snurrer ved trykk */}
      <div onClick={() => api.current && api.current.spin()} style={{ position: 'absolute', left: cx - M / 2, top: cy - M / 2, width: M, height: M, zIndex: 2, cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
        {gl3d ? <FiMarkHD size={M} glow={.35} tiltRef={tilt} apiRef={api} reduce={reduce} onFail={() => setGl3d(false)} />
          : <span style={{ ...fbDome('#8E6FD0', 104), animation: `fbLand 1.1s ${FB_EASE} .1s both`, boxShadow: '0 30px 50px -18px rgba(142,111,208,.85), 0 8px 18px rgba(20,28,48,.16), inset 0 2px 0 #fff, inset 0 -8px 16px rgba(142,111,208,.26)' }}>
              {typeof LoMark !== 'undefined' ? <LoMark flap={0} morph={1} glow={.9} size={62} /> : <Icon name="sparkles" size={30} color="var(--nk-accent)" />}</span>}
      </div>
      {/* sju glassperler — én per steg */}
      {FB_STEPS.map((s, i) => { const on = i < lit;
        return <span key={s.k} ref={el => { pRef.current[i] = el; }} aria-hidden style={{ position: 'absolute', left: cx - PR, top: cy - PR, width: PR * 2, height: PR * 2, opacity: 0, willChange: 'transform, opacity', pointerEvents: 'none' }}>
          <span style={{ position: 'absolute', inset: 0, borderRadius: '50%',
            background: `radial-gradient(circle at 50% 60%, ${fbMix(s.c, 26)} 0%, transparent 60%), radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, ${s.c} 8%, #fff) 42%, color-mix(in srgb, ${s.c} 36%, #EEF0FA) 100%)`,
            boxShadow: `0 12px 18px -8px ${fbMix(s.c, 75)}, 0 2px 4px rgba(20,28,48,.12), inset 0 -4px 7px ${fbMix(s.c, 42)}, inset 0 1.5px 1px #fff` }} />
          {on && <span style={{ position: 'absolute', left: '50%', top: '50%', width: 11, height: 11, margin: -5.5, borderRadius: '50%', background: `radial-gradient(circle, #fff 0%, ${s.c} 75%)`,
            boxShadow: `0 0 10px 2px ${s.c}, 0 0 24px ${fbMix(s.c, 70)}`, animation: `fbCoreLit 1.2s ${FB_EASE} ${(1.8 + i * .16).toFixed(2)}s both` }} />}
          <span style={{ position: 'absolute', left: 6, top: 4, width: 11, height: 7, borderRadius: '50%', background: 'linear-gradient(180deg, rgba(255,255,255,.95), rgba(255,255,255,0))', transform: 'rotate(-24deg)' }} />
        </span>; })}
    </div>
  );
}

const fbRise = (d) => ({ animation: `fbRise .6s ${FB_EASE} ${(d * .45).toFixed(2)}s both` });

function FiBasicsFlow({ onClose }) {
  const [step, setStep] = React.useState(-1);   // -1 intro · 0–6 steg · 7 fullført
  const [leaving, setLeaving] = React.useState(false);
  const [safe, setSafe] = React.useState([false, false, false, false]);
  const [pose, setPose] = React.useState('sit');
  const [playing, setPlaying] = React.useState(true);
  const [tempo, setTempo] = React.useState('nat');
  const [sense, setSense] = React.useState(0);
  const [vals, setVals] = React.useState([]);
  const [valAct, setValAct] = React.useState(0);
  const [night, setNight] = React.useState(false);
  const [out, setOut] = React.useState(false);
  const autoRef = React.useRef(0);
  React.useEffect(() => {
    if (step !== 4 || fbReduce()) return;
    const id = setTimeout(() => setSense(s => (s + 1) % 5), FB_SENSE_DWELL);
    return () => clearTimeout(id);
  }, [step, sense]);
  const goTo = (n) => { if (leaving) return; setLeaving(true); setTimeout(() => { setStep(n); setLeaving(false); }, fbReduce() ? 0 : 260); };
  const close = () => { setOut(true); setTimeout(() => onClose && onClose(), 480); };
  const S = step >= 0 && step < FB_N ? FB_STEPS[step] : null;
  const c = S ? S.c : '#8E6FD0';
  const dark = !!S && S.k === 'rest' && night;
  const ink = dark ? '#fff' : 'var(--ink)';
  const ink2 = dark ? 'rgba(255,255,255,.8)' : 'var(--ink-2)';
  const blobC = S ? [S.c, FB_STEPS[(step + 1) % FB_N].c, FB_STEPS[(step + FB_N - 1) % FB_N].c] : ['#C0B0F5', '#96E8D2', '#F6B17A'];
  const puck = { width: 40, height: 40, borderRadius: '50%', border: dark ? '1px solid rgba(255,255,255,.3)' : '1px solid rgba(255,255,255,.85)', cursor: 'pointer', display: 'grid', placeItems: 'center', flex: '0 0 auto',
    background: dark ? 'rgba(255,255,255,.12)' : 'linear-gradient(180deg, rgba(255,255,255,.8), rgba(243,240,249,.62))', boxShadow: '0 12px 24px -10px rgba(16,28,60,.4), inset 0 1.5px 0 rgba(255,255,255,.9)', transition: `all 1s ${FB_EASE}` };
  const primary = step === -1 ? tr('Start', 'Begin') : step === FB_N ? tr('Ferdig', 'Done') : step === FB_N - 1 ? tr('Fullfør', 'Finish') : tr('Neste', 'Next');
  const next = () => step === FB_N ? close() : goTo(step + 1);
  const back = () => step <= -1 ? close() : goTo(step - 1);
  const stage = !S ? null : S.k === 'safe' ? <FbSafeStage on={safe} setOn={setSafe} c={c} /> : S.k === 'pose' ? <FbPoseStage pose={pose} c={c} /> : S.k === 'body' ? <FbBodyStage c={c} playing={playing} />
    : S.k === 'breath' ? <FbBreathStage tempo={tempo} c={c} /> : S.k === 'senses' ? <FbSensesStage act={sense} setAct={setSense} c={c} /> : S.k === 'values' ? <FbValuesStage act={valAct} vals={vals} c={c} setAct={setValAct} setVals={setVals} /> : <FbRestStage vals={vals} night={night} c={c} />;
  const ctl = !S ? null : S.k === 'safe' ? <FbSafeCtl on={safe} setOn={setSafe} c={c} ink={ink} /> : S.k === 'pose' ? <FbPoseCtl pose={pose} setPose={setPose} c={c} ink={ink} /> : S.k === 'body' ? <FbBodyCtl playing={playing} setPlaying={setPlaying} c={c} ink={ink} />
    : S.k === 'breath' ? <FbBreathCtl tempo={tempo} setTempo={setTempo} c={c} ink={ink} /> : S.k === 'senses' ? <FbSensesCtl act={sense} setAct={setSense} c={c} ink={ink} /> : S.k === 'values' ? <FbValuesCtl act={valAct} setAct={setValAct} vals={vals} setVals={setVals} ink={ink} /> : <FbRestCtl night={night} setNight={setNight} c={c} ink={ink} />;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 50, overflow: 'hidden', background: 'var(--cream)', fontFamily: 'var(--font-ui)', animation: `${out ? 'fbSink' : 'fbEnter'} .6s ${FB_EASE} both` }}>
      {/* levende bakgrunn — tre lysfelt som skifter farge med steget */}
      {blobC.map((bc, j) => <span key={j} aria-hidden style={{ position: 'absolute', width: 420, height: 420, borderRadius: '50%', left: ['-30%', '40%', '-10%'][j], top: ['-18%', '8%', '52%'][j], background: `radial-gradient(circle, ${bc} 0%, ${fbMix(bc, 40)} 35%, transparent 70%)`, opacity: .34, transition: `background 1.6s ${FB_EASE}`, animation: `fbDrift${j} ${18 + j * 5}s ${FB_EASE} infinite`, willChange: 'transform' }} />)}
      <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #1C1838 0%, #2A2444 55%, #3D2F55 100%)', opacity: dark ? 1 : 0, transition: `opacity 1.8s ${FB_EASE}` }}>
        {FB_STARS.map((s, i) => <span key={i} style={{ position: 'absolute', left: s.x + '%', top: s.y + '%', width: s.s, height: s.s, borderRadius: '50%', background: '#fff', boxShadow: '0 0 6px #fff', animation: `fbTwinkle 4s ease-in-out ${s.d}s infinite` }} />)}
      </div>

      {/* topp: tilbake · fremdrift som lys · lukk */}
      <div style={{ position: 'absolute', top: 54, left: 18, right: 18, zIndex: 5, display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={back} aria-label={tr('Tilbake', 'Back')} className="vibe-press" style={puck}><Icon name="chevron-left" size={19} color={ink} /></button>
        <div style={{ flex: 1, display: 'flex', gap: 5 }}>
          {FB_STEPS.map((s, i) => <span key={s.k} style={{ flex: 1, height: 4, borderRadius: 2, overflow: 'hidden', background: dark ? 'rgba(255,255,255,.16)' : 'rgba(142,111,208,.14)' }}>
            <span style={{ display: 'block', height: '100%', width: i <= step ? '100%' : '0%', borderRadius: 2, background: `linear-gradient(90deg, ${s.c}, ${FB_STEPS[(i + 1) % FB_N].c})`, boxShadow: `0 0 8px ${s.c}`, transition: `width 1s ${FB_EASE} ${i === step ? .3 : 0}s` }} /></span>)}
        </div>
        <button onClick={close} aria-label={tr('Lukk', 'Close')} className="vibe-press" style={puck}><Icon name="x" size={17} color={ink} /></button>
      </div>

      <div key={step} style={{ position: 'absolute', inset: '104px 20px 104px', display: 'flex', flexDirection: 'column', animation: leaving ? `fbOut .26s ${FB_EASE} both` : `fbIn .6s ${FB_EASE} both`, willChange: 'opacity, transform' }}>
        {step === -1 && <>
          <div style={{ flex: 1, minHeight: 0, display: 'grid', placeItems: 'center' }}><FbOrbit lit={0} /></div>
          <div style={{ textAlign: 'center', paddingBottom: 18 }}>
            <div style={{ fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', whiteSpace: 'nowrap', ...fbRise(.25) }}>{tr('Sju steg · ca. 14 min', 'Seven steps · approx. 14 min')}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', color: 'var(--ink)', marginTop: 8, whiteSpace: 'nowrap', ...fbRise(.32) }}>{tr('Grunnleggende økter', 'Basic sessions')}</div>
            <p style={{ margin: '10px auto 0', maxWidth: 290, fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', textWrap: 'pretty', ...fbRise(.4) }}>{tr('Alt du trenger for å lande i praksisen: et trygt sted, en god stilling, kroppen, pusten, sansene, verdiene og hvilen.', 'Everything you need to land in the practice: a safe place, a good posture, the body, the breath, the senses, your values and rest.')}</p>
          </div>
        </>}
        {S && <>
          <div style={{ flex: 1, minHeight: 0, display: 'grid', placeItems: 'center' }}><div style={{ animation: `fbStage .8s ${FB_EASE} both` }}>{stage}</div></div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: dark ? 'rgba(255,255,255,.7)' : c, whiteSpace: 'nowrap', transition: 'color 1.4s', ...fbRise(.12) }}>{tr(`Steg ${step + 1} av ${FB_N}`, `Step ${step + 1} of ${FB_N}`)}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', color: ink, marginTop: 6, letterSpacing: '-.01em', textWrap: 'balance', transition: 'color 1.4s', ...fbRise(.18) }}>{tr(S.t[0], S.t[1])}</div>
            {S.k !== 'senses' && <p key={dark ? 'pn' : 'pd'} style={{ margin: '8px auto 0', maxWidth: 310, fontSize: 13, lineHeight: '20px', color: ink2, textWrap: 'pretty', transition: 'color 1.4s', ...fbRise(.24), ...(S.k === 'rest' ? { animation: `fbTxtIn 2.2s ${FB_EASE} ${dark ? 1.4 : .5}s both` } : {}) }}>{dark ? tr('Slipp det som var. Kroppen vet hvordan den skal hvile.', 'Let go of what was. The body knows how to rest.') : tr(S.d[0], S.d[1])}</p>}
          </div>
          <div style={{ marginTop: 14 }}>{ctl}</div>
        </>}
        {step === FB_N && <>
          <div style={{ flex: 1, minHeight: 0, display: 'grid', placeItems: 'center' }}><FbOrbit lit={FB_N} /></div>
          <div style={{ textAlign: 'center', paddingBottom: 18 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', color: 'var(--ink)', whiteSpace: 'nowrap', ...fbRise(.3) }}>{tr('Grunnlaget er lagt', 'The foundation is laid')}</div>
            <p style={{ margin: '10px auto 0', maxWidth: 280, fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', textWrap: 'pretty', ...fbRise(.4) }}>{tr('Du kan komme tilbake hit når du vil. Hvert steg ligger klart.', 'You can come back here whenever you like. Every step is ready.')}</p>
          </div>
        </>}
      </div>
      <div style={{ position: 'absolute', left: 20, right: 20, bottom: 34, zIndex: 5 }}>
        <button onClick={next} className="vibe-press" style={{ width: '100%', height: 54, border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
          background: 'var(--grad-brand)', color: '#fff', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, whiteSpace: 'nowrap',
          boxShadow: `0 20px 34px -14px ${fbMix(c, 95)}, 0 6px 14px -6px rgba(43,42,106,.35), inset 0 1.5px 0 rgba(255,255,255,.5), inset 0 -3px 6px rgba(60,40,120,.18)`, transition: `box-shadow 1.2s ${FB_EASE}` }}>
          {primary}<Icon name={step === FB_N ? 'check' : 'arrow-right'} size={17} color="#fff" /></button>
      </div>
    </div>
  );
}
(() => {
  const old = document.getElementById('fb-kf'); if (old) old.remove();
  const s = document.createElement('style'); s.id = 'fb-kf';
  s.textContent = [
    '@keyframes fbEnter{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}',
    '@keyframes fbSink{from{opacity:1}to{opacity:0;transform:translateY(40px)}}',
    '@keyframes fbIn{0%{opacity:0;transform:translateY(22px) scale(.985)}100%{opacity:1;transform:none}}',
    '@keyframes fbOut{0%{opacity:1;transform:none}100%{opacity:0;transform:scale(.97)}}',
    '@keyframes fbRise{0%{opacity:0;transform:translateY(16px)}70%{opacity:1;transform:translateY(-2px)}100%{opacity:1;transform:none}}',
    '@keyframes fbStage{0%{opacity:0;transform:scale(.86)}65%{opacity:1;transform:scale(1.02)}100%{opacity:1;transform:none}}',
    '@keyframes fbLand{0%{opacity:0;transform:translateY(-18px) scale(.6)}70%{opacity:1;transform:translateY(2px) scale(1.05)}100%{opacity:1;transform:none}}',
    '@keyframes fbPetal{0%{opacity:0;transform:scale(.3)}70%{opacity:1;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}',
    '@keyframes fbPop{0%{transform:scale(.6)}45%{transform:scale(1.3) rotate(-8deg)}100%{transform:scale(1)}}',
    '@keyframes fbRingOut{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(1.8)}}',
    '@keyframes fbPulse{0%{opacity:.7;transform:scale(.9)}100%{opacity:0;transform:scale(1.9)}}',
    '@keyframes fbGround{0%,100%{opacity:.6;transform:scale(.96)}50%{opacity:1;transform:scale(1.04)}}',
    '@keyframes fbFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
    '@keyframes fbCoreIn{0%{opacity:0;transform:scale(.6)}100%{opacity:1;transform:none}}',
    '@keyframes fbBreath{0%,100%{transform:scale(.7);opacity:.7}45%{transform:scale(1.25);opacity:1}}',
    '@keyframes fbWave{0%{transform:scale(.6);opacity:.9}100%{transform:scale(2.4);opacity:0}}',
    '@keyframes fbWisp{0%{opacity:0;transform:translateY(12px)}35%{opacity:1}100%{opacity:0;transform:translateY(-14px)}}',
    '@keyframes fbDrop{0%{opacity:0;transform:translateY(-30px) rotate(-45deg)}20%{opacity:1}55%{opacity:1;transform:translateY(8px) rotate(-45deg)}65%,100%{opacity:0;transform:translateY(10px) rotate(-45deg)}}',
    '@keyframes fbRipple{0%,55%{opacity:0;transform:scale(.3)}62%{opacity:1}100%{opacity:0;transform:scale(1.6)}}',
    '@keyframes fbMote{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(-70px)}}', '@keyframes fbSheen{0%{left:-45%}60%,100%{left:110%}}', '@keyframes fbBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}', '@keyframes fbRefl{0%,100%{transform:scale(1)}50%{transform:scale(.86)}}', '@keyframes fbFigBreath{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.015)}}', '@keyframes fbSway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}', '@keyframes fbGlow{0%,100%{opacity:.75;transform:scale(.95)}50%{opacity:1;transform:scale(1.06)}}',
    '@keyframes fbDraw{to{stroke-dashoffset:0}}', '@keyframes fbCoreLit{0%{opacity:0;transform:scale(.3)}60%{opacity:1;transform:scale(1.25)}100%{opacity:1;transform:scale(1)}}',
    '@keyframes fbTapOn{0%{scale:1}22%{scale:.955}60%{scale:1.018}100%{scale:1}}', '@keyframes fbTapOff{0%{scale:1}30%{scale:.97}100%{scale:1}}', '@keyframes fbTapWave{0%{opacity:.9;transform:scale(.5)}100%{opacity:0;transform:scale(7)}}', '@keyframes fbSpark{0%{opacity:0;transform:translate(0,0) scale(.3)}25%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1)}}',
    '@keyframes fbSlide{0%{scale:1 1}35%{scale:1.09 .93}70%{scale:.985 1.02}100%{scale:1 1}}', '@keyframes fbHint{0%{opacity:0;filter:blur(6px);transform:translateY(6px)}100%{opacity:1;filter:none;transform:none}}',
    '@keyframes fbTxtIn{0%{opacity:0;filter:blur(6px);transform:translateY(6px)}100%{opacity:1;filter:none;transform:none}}', '@keyframes fbTxtOut{0%{opacity:1;filter:none;transform:none}100%{opacity:0;filter:blur(6px);transform:translateY(-6px)}}', '@keyframes fbDotPulse{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.55);opacity:1}}',
    '@keyframes fbCoreIn2{0%{opacity:0;filter:blur(8px);transform:scale(.7)}100%{opacity:1;filter:none;transform:none}}', '@keyframes fbCoreOut{0%{opacity:1;filter:none;transform:none}100%{opacity:0;filter:blur(8px);transform:scale(1.15)}}',
    '@keyframes fbDwell{from{transform:scaleX(0)}to{transform:scaleX(1)}}',
    '@keyframes fbSweep{0%{left:-50%}100%{left:110%}}',
    '@keyframes fbFloat{0%,100%{translate:0 0}50%{translate:0 -5px}}',
    '@keyframes fbNeedle{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}',
    '@keyframes fbToCore{0%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1)}20%{opacity:1}100%{opacity:0;transform:translate(0,0) scale(.4)}}',
    '@keyframes fbSpin{from{transform:rotate(0)}to{transform:rotate(360deg)}}',
    '@keyframes fbTwinkle{0%,100%{opacity:.25}50%{opacity:1}}',
    '@keyframes fbDrift0{0%,100%{transform:translate(0,0)}50%{transform:translate(40px,30px)}}',
    '@keyframes fbDrift1{0%,100%{transform:translate(0,0)}50%{transform:translate(-50px,40px)}}',
    '@keyframes fbDrift2{0%,100%{transform:translate(0,0)}50%{transform:translate(30px,-40px)}}',
    '@media (prefers-reduced-motion: reduce){[style*="fbRise"],[style*="fbIn"],[style*="fbStage"],[style*="fbLand"],[style*="fbPetal"],[style*="fbPop"],[style*="fbPulse"],[style*="fbGround"],[style*="fbBreath"],[style*="fbWave"],[style*="fbWisp"],[style*="fbDrop"],[style*="fbRipple"],[style*="fbGlow"],[style*="fbFloat"],[style*="fbSpin"],[style*="fbTwinkle"],[style*="fbDrift"],[style*="fbCoreIn"],[style*="fbMote"],[style*="fbSheen"],[style*="fbBob"],[style*="fbRefl"],[style*="fbFigBreath"],[style*="fbSway"],[style*="fbNeedle"],[style*="fbToCore"]{animation:none!important}}',
  ].join('');
  document.head.appendChild(s);
})();
Object.assign(window, { FiBasicsFlow, FbSafeStage, FbPoseStage, FbPoseCtl, FbBodyStage, FbBodyCtl, FbBreathStage, FbBreathCtl, FbSensesStage, FbSensesCtl, FbValuesStage, FbValuesCtl, FbRestStage, FbRestCtl });
