/* VIBE Final — VIBE-merket i ekte 3D (WebGL, raymarching). Kun fire slanke elliptiske lenker (ingen kjerne — midten er en liten knute der endene krysser), etter brukerens referanse.
   Lenkene er flettet: hver går over–under–over ved sine seks kryss, som ekte sammenhengende lenker. Glanset glass/keramikk: myk nøkkellys,
   fresnel-kant i nordlysfarger, AO der løkkene krysser. Montering: løkkene virvler ut fra midten mens merket svinger inn mot deg.
   Lever: puster, svaier, følger fingeren, snurrer én runde ved trykk (apiRef.current.spin()). */
const FM3_FS = `
precision highp float;
uniform vec2 u_res; uniform float u_t; uniform vec2 u_rot; uniform float u_bob;
uniform vec4 u_asm; uniform float u_asmC; uniform vec4 u_tilt;
uniform float u_glow; uniform float u_light; uniform float u_night;
const float O = .358; const vec2 AB = vec2(.627, .2815); const float TUBE = .032; const float RR = .145; const float RT = .044;
const float FR = 1.4;
mat2 r2(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
/* nærmeste punkt på ellipsen (Newton i første kvadrant); t = parameter der */
float sdElT(vec2 p, vec2 ab, out float t){
  p = abs(p);
  t = atan(p.y * ab.x + 1e-5, p.x * ab.y + 1e-5);
  for (int i = 0; i < 3; i++) {
    vec2 cs = vec2(cos(t), sin(t)); vec2 e = ab * cs; vec2 d1 = vec2(-ab.x * cs.y, ab.y * cs.x); vec2 r = e - p;
    float fp = max(dot(d1, d1) - dot(r, e), .05);
    t = clamp(t - dot(r, d1) / fp, 0.0, 1.5707963);
  }
  return length(ab * vec2(cos(t), sin(t)) - p);
}
vec3 obj(vec3 p){ p.y -= u_bob; p.xz = r2(u_rot.x) * p.xz; p.yz = r2(u_rot.y) * p.yz; return p; }
/* én lenke: lang akse peker mot midten. Flettet i dybden: z = -WA·sin(2φ) holder lenkene fri av hverandre ved alle kryss (C4-symmetrisk, målt) */
const float WA = .08;
float petal(vec3 p, vec2 c, float flip, float k, float best){
  float s = mix(.18, 1., k);
  vec3 q = p; q.xy -= c * k;
  float bd = length(q) - (AB.x + TUBE + WA) * s;
  if (bd > best) return bd;
  vec2 u = -normalize(c); vec2 v = vec2(-u.y, u.x);
  vec3 l = vec3(dot(q.xy, u), dot(q.xy, v), q.z);
  l.xy = r2((1. - k) * 2.2) * l.xy;
  l.yz = r2(-flip) * l.yz;
  l /= s;
  float t; float d2 = sdElT(l.xy, AB, t);
  float sf = sign(l.y) * sin(t), cf = sign(l.x) * cos(t);
  float z0 = -WA * 2. * sf * cf;
  return (length(vec2(d2, l.z - z0)) - TUBE) * s * .9;
}
float scene(vec3 p){
  float d = 1e9;
  d = min(d, petal(p, vec2(-O, O), u_tilt.x, u_asm.x, d));
  d = min(d, petal(p, vec2(O, O), u_tilt.y, u_asm.y, d));
  d = min(d, petal(p, vec2(O, -O), u_tilt.z, u_asm.z, d));
  d = min(d, petal(p, vec2(-O, -O), u_tilt.w, u_asm.w, d));
  return d;
}
float map(vec3 p){ return scene(obj(p)); }
vec3 calcN(vec3 p){ const vec2 e = vec2(.0014, -.0014);
  return normalize(e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) + e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx)); }
float calcAO(vec3 p, vec3 n){ float o = 0., sc = 1.;
  for (int i = 0; i < 4; i++) { float h = .02 + .06 * float(i); o += (h - map(p + n * h)) * sc; sc *= .72; }
  return clamp(1. - 2.4 * o, 0., 1.); }
vec3 palOff(float g){
  vec3 c0 = vec3(.361, .729, .804), c1 = vec3(.227, .518, .714), c2 = vec3(.169, .392, .659), c3 = vec3(.169, .216, .608);
  return g < .36 ? mix(c0, c1, g / .36) : g < .6 ? mix(c1, c2, (g - .36) / .24) : mix(c2, c3, (g - .6) / .4); }
vec3 palLight(float g){
  vec3 c0 = vec3(.604, .941, .878), c1 = vec3(.549, .761, .957), c2 = vec3(.706, .698, .969);
  return g < .45 ? mix(c0, c1, g / .45) : mix(c1, c2, (g - .45) / .55); }
void main(){
  vec2 uv = (gl_FragCoord.xy - .5 * u_res) / (.5 * u_res.y);
  vec3 ro = vec3(0., 0., 3.4); vec3 rd = normalize(vec3(uv * (FR / 3.4), -1.));
  float bR = 1.46; float bb = dot(ro, rd); float h = bb * bb - (dot(ro, ro) - bR * bR);
  vec3 col = vec3(0.); float cov = 0., gl = 0.;
  if (h > 0.) {
    h = sqrt(h); float t = -bb - h, tmax = -bb + h;
    float dm = 1e9, tm = t; bool hit = false;
    for (int i = 0; i < 84; i++) {
      float d = map(ro + rd * t);
      if (d < dm) { dm = d; tm = t; }
      gl += exp(-max(d, 0.) * 26.) * min(max(d, .004), .06);
      if (d < .0012) { hit = true; break; }
      t += d * .9; if (t > tmax) break;
    }
    float px = 2. * FR / u_res.y;
    cov = hit ? 1. : 1. - smoothstep(0., px * 1.3, dm);
    if (cov > 0.) {
      vec3 p = ro + rd * tm; vec3 n = calcN(p); vec3 v = -rd; vec3 po = obj(p);
      float g = clamp((po.x - po.y) / 2.5 + .5, 0., 1.);
      vec3 base = mix(palOff(g), palLight(g), u_light);
      vec3 L1 = normalize(vec3(-.55, .78, .62)), L2 = normalize(vec3(.7, -.35, .45));
      float dif = clamp(dot(n, L1) * .5 + .5, 0., 1.); dif *= dif;
      float fil = clamp(dot(n, L2), 0., 1.);
      vec3 hv = normalize(L1 + v); float nh = clamp(dot(n, hv), 0., 1.);
      float spec = pow(nh, 120.) * 1.7 + pow(nh, 18.) * .3;
      float fr = pow(1. - clamp(dot(n, v), 0., 1.), 2.4);
      float ao = calcAO(p, n);
      vec3 aur = mix(vec3(.59, .91, .82), vec3(.75, .69, .96), clamp(n.x * .5 + .5, 0., 1.));
      aur = mix(aur, vec3(.90, .72, .88), clamp(-n.y * .55 + .1, 0., 1.));
      vec3 env = mix(mix(vec3(.88, .93, 1.), vec3(.66, .78, .98), clamp(-n.y * .5 + .5, 0., 1.)), vec3(.30, .32, .58), u_night);
      col = base * (.34 + .8 * dif + .22 * fil) * mix(1., ao, .85);
      col += fr * mix(env, aur, .55) * mix(.7, .9, u_light);
      col += spec * vec3(1.);
      col += base * pow(clamp(dot(v, -L1) * .5 + .5, 0., 1.), 3.) * .14;
      col = min(col, vec3(1.));
    }
  }
  vec3 gcol = mix(vec3(.92, .96, 1.), mix(vec3(.59, .91, .82), vec3(.76, .70, .97), clamp(uv.x * .5 + .5 - uv.y * .2, 0., 1.)), u_light);
  float ga = clamp(gl * 7. * u_glow, 0., 1.) * (1. - cov);
  gl_FragColor = vec4(col * cov + gcol * ga, cov + ga);
}`;
const fm3EaseExpo = (x) => x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
const fm3EaseQuart = (x) => 1 - Math.pow(1 - x, 4);
const fm3EaseBack = (x) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const fm3Clamp = (x) => Math.max(0, Math.min(1, x));

function FiMark3D({ size = 280, assemble = true, glow = 1, light = 1, night = false, tiltRef, apiRef, reduce, onFail, style }) {
  const cvRef = React.useRef(null);
  const P = React.useRef({}); P.current = { glow, light, night: night ? 1 : 0 };
  const redraw = React.useRef(null);
  React.useEffect(() => { redraw.current && redraw.current(); }, [glow, light, night]);
  React.useEffect(() => {
    const cv = cvRef.current; if (!cv) return;
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.FM3_PRESERVE });
    if (!gl) { onFail && onFail(); return; }
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn('FiMark3D', gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FM3_FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { onFail && onFail(); return; }
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['u_res', 'u_t', 'u_rot', 'u_bob', 'u_asm', 'u_asmC', 'u_tilt', 'u_glow', 'u_light', 'u_night'].forEach(k => { U[k] = gl.getUniformLocation(pr, k); });
    const k = Math.min(window.devicePixelRatio || 1, 2) * .85;
    cv.width = cv.height = Math.round(size * k);
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.u_res, cv.width, cv.height);
    gl.clearColor(0, 0, 0, 0);
    const cur = { ...P.current }, tilt = { x: 0, y: 0 }, spin = { x: 0, v: 0, to: 0 };
    if (apiRef) apiRef.current = { spin: () => { spin.to += Math.PI * 2; } };
    const T0 = performance.now(); let raf = 0, last = 0;
    const draw = (now) => {
      const t = (now - T0) / 1000; const dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
      const a = 1 - Math.exp(-dt * 2.6);
      ['glow', 'light', 'night'].forEach(key => { cur[key] += (P.current[key] - cur[key]) * (reduce ? 1 : a); });
      const live = !reduce;
      const ks = [0, 1, 2, 3].map(i => assemble && live ? fm3EaseExpo(fm3Clamp((t - .3 - i * .1) / 1.6)) : 1);
      const kc = assemble && live ? fm3EaseBack(fm3Clamp((t - 1.0) / 1.0)) : 1;
      const yawA = assemble && live ? -(1 - fm3EaseQuart(fm3Clamp(t / 2.9))) * 4.4 : 0;
      const tt = (tiltRef && tiltRef.current) || { x: 0, y: 0 }; const b = 1 - Math.exp(-dt * 4);
      tilt.x += (tt.x - tilt.x) * b; tilt.y += (tt.y - tilt.y) * b;
      spin.v += ((spin.to - spin.x) * 38 - spin.v * 11) * dt; spin.x += spin.v * dt;
      const idleY = live ? .24 * Math.sin(t * .42) : 0, idleP = live ? .12 * Math.sin(t * .31 + 1.2) : 0;
      gl.uniform1f(U.u_t, t);
      gl.uniform2f(U.u_rot, yawA + idleY + tilt.x * .4 + spin.x, idleP + tilt.y * .3);
      gl.uniform1f(U.u_bob, live ? .028 * Math.sin(t * .9) : 0);
      gl.uniform4f(U.u_asm, ks[0], ks[1], ks[2], ks[3]); gl.uniform1f(U.u_asmC, Math.max(.0, kc));
      const tl = ks.map((kk) => (1 - kk) * 3.14159);      // lenkene vendes inn på plass under monteringen
      gl.uniform4f(U.u_tilt, tl[0], tl[1], tl[2], tl[3]);
      gl.uniform1f(U.u_glow, cur.glow); gl.uniform1f(U.u_light, cur.light); gl.uniform1f(U.u_night, cur.night);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const frame = (now) => { raf = requestAnimationFrame(frame); if (window.__fiScrolling || now - last < 15) return; draw(now); };
    if (reduce) { draw(performance.now()); redraw.current = () => draw(performance.now()); }
    else raf = requestAnimationFrame(frame);
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduce) { last = 0; raf = requestAnimationFrame(frame); } };
    document.addEventListener('visibilitychange', vis);
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(raf); onFail && onFail(); };
    cv.addEventListener('webglcontextlost', lost);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', vis); cv.removeEventListener('webglcontextlost', lost); redraw.current = null;
      const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); };
  }, []);
  return <canvas ref={cvRef} aria-hidden style={{ width: size, height: size, display: 'block', ...style }} />;
}

Object.assign(window, { FiMark3D });
