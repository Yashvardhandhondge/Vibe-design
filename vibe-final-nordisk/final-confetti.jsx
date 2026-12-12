/* VIBE Final — «Velkommen inn»: konfetti i ekte 3D (WebGL).
   Hver bit er en tynn folie med egen rotasjon, perspektivprojeksjon og lys per piksel
   (diffus, glans, perlemor-iris på metallbiter, fresnel-kant). Dybdeskarphet uten blur-filter:
   kanten mykes ut etter avstand fra fokus. En gruppe flyr mot skjermen, vokser, treffer glasset
   med et lite sprett og en lysring, blir skarp og glir rolig ned. Alt tegnes i ett kall per bilde. */
const FCF_VS = 'attribute vec2 a_p;attribute vec2 a_uv;attribute vec3 a_c;attribute vec3 a_n;attribute vec2 a_m;attribute vec2 a_k;uniform vec2 u_res;'
  + 'varying vec2 v_uv;varying vec3 v_c;varying vec3 v_n;varying vec2 v_m;varying vec2 v_k;'
  + 'void main(){vec2 c=a_p/u_res*2.-1.;gl_Position=vec4(c.x,-c.y,0.,1.);v_uv=a_uv;v_c=a_c;v_n=a_n;v_m=a_m;v_k=a_k;}';
const FCF_FS = `precision mediump float;
varying vec2 v_uv;varying vec3 v_c;varying vec3 v_n;varying vec2 v_m;varying vec2 v_k;
void main(){
  float A=v_m.x,soft=v_m.y,kind=v_k.x,metal=v_k.y;vec2 q=v_uv;
  if(kind>1.5){
    float e=length(q);
    if(kind<2.5){float r=smoothstep(.74,.9,e)*(1.-smoothstep(.9,1.,e));gl_FragColor=vec4(vec3(1.,.99,.97)*r*A,0.);return;}
    if(kind<3.5){float s=1.-smoothstep(.15,1.,e);s*=s;gl_FragColor=vec4(vec3(.09,.07,.2)*s*A,s*A);return;}
    float g=1.-smoothstep(0.,1.,e);g*=g;gl_FragColor=vec4(mix(vec3(1.,.97,.92),vec3(.82,.76,1.),e)*g*A,0.);return;
  }
  float sd;
  if(kind<.5){vec2 d=abs(q)-vec2(.8);sd=(length(max(d,0.))+min(max(d.x,d.y),0.))-.2;}else sd=length(q)-1.;
  float m=1.-smoothstep(-soft,soft*.45,sd);if(m<.003)discard;
  vec3 V=vec3(0.,0.,-1.);vec3 L=normalize(vec3(-.45,-.66,-.6));
  vec3 n=normalize(v_n);vec3 base=v_c;
  if(dot(n,V)<0.){n=-n;base*=.9;}
  vec3 nb=normalize(n+vec3(q*.24,0.));
  float dif=.62+.42*max(dot(nb,L),0.);
  vec3 H=normalize(L+V);float sp=pow(max(dot(nb,H),0.),mix(16.,56.,metal));
  float fr=pow(1.-max(dot(nb,V),0.),3.);
  vec3 iri=.5+.5*cos(6.2831*(vec3(0.,.33,.67)+dot(nb,V)*1.4+q.x*.18));
  vec3 col=base*dif+mix(vec3(1.),base*1.15+iri*.3,metal)*sp*mix(.5,1.3,metal)+vec3(1.)*fr*.16+vec3(.04,.035,.07);
  col*=.93+.07*(1.-smoothstep(-.3,0.,sd));
  float a=m*A;gl_FragColor=vec4(min(col,vec3(1.))*a,a);
}`;

function fiConfettiFire(host) {
  if (!host) return;
  const W = host.clientWidth || 360, H = host.clientHeight || 780;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  cv.style.cssText = `position:absolute;left:0;top:${host.scrollTop || 0}px;width:${W}px;height:${H}px;pointer-events:none;z-index:60;transition:opacity .7s cubic-bezier(.42,0,.18,1)`;
  host.appendChild(cv);
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
  if (!gl) { cv.remove(); return; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn('confetti', gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, FCF_VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FCF_FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); return; }
  gl.useProgram(pr);
  const MAXQ = 300, STR = 14;
  const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); const data = new Float32Array(MAXQ * 4 * STR); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
  const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
  const idx = new Uint16Array(MAXQ * 6); for (let i = 0; i < MAXQ; i++) { const v = i * 4; idx.set([v, v + 1, v + 2, v, v + 2, v + 3], i * 6); }
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  let off = 0;
  [['a_p', 2], ['a_uv', 2], ['a_c', 3], ['a_n', 3], ['a_m', 2], ['a_k', 2]].forEach(([nm, sz]) => { const l = gl.getAttribLocation(pr, nm); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, sz, gl.FLOAT, false, STR * 4, off * 4); off += sz; });
  gl.uniform2f(gl.getUniformLocation(pr, 'u_res'), W, H);
  gl.viewport(0, 0, cv.width, cv.height);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);

  /* opphav: «Velkommen inn»-pillen hvis den finnes */
  let ox = W / 2, oy = H * .62;
  const hr = host.getBoundingClientRect();
  const btn = [...host.querySelectorAll('button, [role=button], span')].find(e => /Velkommen inn|Welcome in/.test(e.textContent || '') && e.children.length < 4);
  if (btn) { const r = btn.getBoundingClientRect(); ox = r.left - hr.left + r.width / 2; oy = r.top - hr.top + r.height / 2; }

  const F = 700, CX = W / 2, CY = H / 2, ZG = F * .34;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const PAL = [[[.98, .96, 1], 1], [[.94, .83, .6], 1], [[.77, .7, .97], 0], [[.6, .91, .83], 0], [[.91, .73, .89], 0], [[.72, .84, .97], 0], [[.97, .7, .5], 0], [[.86, .79, .99], 1], [[.95, .89, .75], 1]];
  const P = [];
  const add = (group, wave) => {
    const z = group === 'far' ? F * rnd(1.7, 2.6) : group === 'mid' ? F * rnd(.88, 1.18) : F * rnd(.86, 1.0);
    const k = z / F, ang = rnd(-Math.PI * .88, -Math.PI * .12), s = rnd(780, 1420) * (group === 'near' ? .7 : 1);
    const [c, m] = PAL[Math.floor(Math.random() * PAL.length)];
    const round = Math.random() < .26, strip = !round && Math.random() < .22;
    const nk = group === 'near' ? .7 : 1;
    const hw = (round ? rnd(4, 6) : strip ? rnd(2.2, 3) : rnd(4, 6.5)) * nk, hh = round ? hw : (strip ? rnd(10, 14) : rnd(6, 9.5)) * nk;
    P.push({ g: group, near: group === 'near', k, z, x: (ox - CX) * k + rnd(-10, 10), y: (oy - CY) * k + rnd(-6, 6),
      vx: Math.cos(ang) * s * k * .85, vy: Math.sin(ang) * s * k, vz: group === 'near' ? -rnd(560, 860) : rnd(-90, 90),
      rx: rnd(0, 6.28), ry: rnd(0, 6.28), rz: rnd(0, 6.28), wx: rnd(5, 12) * (Math.random() < .5 ? -1 : 1), wy: rnd(4, 10) * (Math.random() < .5 ? -1 : 1), wz: rnd(-2.5, 2.5),
      hw, hh, round, c, m, fl: rnd(3, 6), ph: rnd(0, 6.28), born: wave ? rnd(.32, .46) : rnd(0, .12), stuck: false, dead: false, hold: rnd(.45, 1.1) });
  };
  for (let i = 0; i < 44; i++) add('far', i % 3 === 0);
  for (let i = 0; i < 104; i++) add('mid', i % 3 === 0);
  for (let i = 0; i < 26; i++) add('near', i % 4 === 0);
  const rings = [];

  let vi = 0;
  const vert = (x, y, u, v, c, n, a, soft, kind, metal) => { const o = vi * STR; data[o] = x; data[o + 1] = y; data[o + 2] = u; data[o + 3] = v; data[o + 4] = c[0]; data[o + 5] = c[1]; data[o + 6] = c[2]; data[o + 7] = n[0]; data[o + 8] = n[1]; data[o + 9] = n[2]; data[o + 10] = a; data[o + 11] = soft; data[o + 12] = kind; data[o + 13] = metal; vi++; };
  const NZ = [0, 0, -1], WHITE = [1, 1, 1];
  const quadScreen = (x, y, r, kind, a) => { if (vi / 4 >= MAXQ) return; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, v]) => vert(x + u * r, y + v * r, u, v, WHITE, NZ, a, 0, kind, 0)); };
  const piece = (p, a, soft, scale) => {
    if (vi / 4 >= MAXQ) return;
    const cx = Math.cos(p.rx), sx = Math.sin(p.rx), cy = Math.cos(p.ry), sy = Math.sin(p.ry), cz = Math.cos(p.rz), sz = Math.sin(p.rz);
    /* R = Rz·Ry·Rx */
    const r00 = cz * cy, r01 = cz * sy * sx - sz * cx, r02 = cz * sy * cx + sz * sx;
    const r10 = sz * cy, r11 = sz * sy * sx + cz * cx, r12 = sz * sy * cx - cz * sx;
    const r20 = -sy, r21 = cy * sx, r22 = cy * cx;
    const n = [-r02, -r12, -r22];
    const ext = 1 + soft * .6, hw = p.hw * scale * ext, hh = p.hh * scale * ext;
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, v]) => {
      const lx = u * hw, ly = v * hh;
      const wx = p.x + r00 * lx + r01 * ly, wy = p.y + r10 * lx + r11 * ly, wz = Math.max(40, p.z + r20 * lx + r21 * ly);
      vert(CX + wx * F / wz, CY + wy * F / wz, u * ext, v * ext, p.c, n, a, soft, p.round ? 1 : 0, p.m);
    });
  };

  let t0 = null, last = 0, raf = 0, done = false;
  const frame = (now) => {
    if (t0 === null) { t0 = last = now; }
    const t = (now - t0) / 1000, dt = Math.min(.04, (now - last) / 1000); last = now;
    const endFade = t > 4.6 ? Math.max(0, 1 - (t - 4.6) / 1.2) : 1;
    vi = 0;
    const glow = t < 1.3 ? Math.sin(Math.min(1, t / 1.3) * Math.PI) : 0;
    if (glow > .01) quadScreen(ox, oy, W * .9, 4, .3 * glow);

    let live = 0;
    for (const p of P) {
      if (p.dead || t < p.born) { if (!p.dead) live++; continue; }
      const age = t - p.born;
      if (!p.stuck) {
        const cyy = Math.cos(p.ry), face = Math.abs(cyy * Math.cos(p.rx));
        const drag = 1.5 + 3.2 * face;
        p.vx += (-p.vx * drag + Math.sin(age * p.fl + p.ph) * 520 * face * p.k) * dt;
        p.vy += (900 * p.k - p.vy * drag * .9) * dt;
        if (!p.near) p.vz -= p.vz * .9 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        const spin = .4 + .6 * Math.min(1, Math.hypot(p.vx, p.vy) / (700 * p.k));
        p.rx += p.wx * dt * spin; p.ry += p.wy * dt * spin; p.rz += p.wz * dt;
        if (p.near && p.z <= ZG) {
          p.stuck = true; p.st = age; p.z = ZG;
          p.sx = CX + p.x * F / ZG; p.sy = CY + p.y * F / ZG; p.sv = 0;
          p.rx0 = p.rx; p.ry0 = p.ry; p.rxT = Math.round(p.rx / Math.PI) * Math.PI + rnd(-.18, .18); p.ryT = Math.round(p.ry / Math.PI) * Math.PI + rnd(-.18, .18);
          rings.push({ x: p.sx, y: p.sy, t: t, r: Math.max(p.hw, p.hh) * 3 });
        }
      } else {
        const tau = age - p.st, e = 1 - Math.pow(1 - Math.min(1, tau / .24), 3);
        p.rx = p.rx0 + (p.rxT - p.rx0) * e; p.ry = p.ry0 + (p.ryT - p.ry0) * e;
        if (tau > p.hold) { p.sv = Math.min(78, p.sv + 60 * dt); p.sy += p.sv * dt; p.sx += Math.sin(tau * 2.2 + p.ph) * 7 * dt; }
        p.x = (p.sx - CX) * ZG / F; p.y = (p.sy - CY) * ZG / F;
      }
      const sxp = CX + p.x * F / p.z, syp = CY + p.y * F / p.z;
      if (syp > H + 80 || sxp < -120 || sxp > W + 120 || p.z < 40) { p.dead = true; continue; }
      live++;
    }
    P.sort((a, b) => b.z - a.z);
    for (const p of P) {
      if (p.dead || t < p.born) continue;
      const age = t - p.born, scrPx = Math.max(p.hw, p.hh) * F / p.z;
      let a = Math.min(1, age / .12) * (p.g === 'far' ? .72 : 1) * endFade, soft, scale = 1;
      if (p.stuck) {
        const tau = age - p.st;
        soft = Math.max(1.4 / scrPx, .6 * Math.max(0, 1 - tau / .22));
        scale = 1 + .26 * Math.sin(Math.min(1, tau / .34) * Math.PI) * (tau < .34 ? 1 : 0);
        if (tau > 2.3) a *= Math.max(0, 1 - (tau - 2.3) / .8);
        if (a <= 0) { p.dead = true; continue; }
        quadScreen(p.sx + 2.5, p.sy + 6, Math.max(p.hw, p.hh) * F / ZG * 1.35, 3, .2 * a);
      } else {
        soft = Math.max(1.4 / scrPx, Math.min(.85, Math.abs(F / p.z - 1) * .3));
      }
      piece(p, a, soft, scale);
    }
    for (const r of rings) { const u = (t - r.t) / .7; if (u < 0 || u > 1) continue; quadScreen(r.x, r.y, r.r * (.5 + 1.6 * (1 - Math.pow(1 - u, 3))), 2, .34 * (1 - u) * endFade); }

    gl.clear(gl.COLOR_BUFFER_BIT);
    if (vi) { gl.bufferSubData(gl.ARRAY_BUFFER, 0, data.subarray(0, vi * STR)); gl.drawElements(gl.TRIANGLES, (vi / 4) * 6, gl.UNSIGNED_SHORT, 0); }

    if (!done && ((t > 1 && live === 0) || t > 5.9)) {
      done = true; cv.style.opacity = '0';
      setTimeout(() => { cancelAnimationFrame(raf); const x = gl.getExtension('WEBGL_lose_context'); x && x.loseContext(); cv.remove(); }, 750);
    }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
}

function FiConfetti3D({ seed }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !ref.current) return;
    fiConfettiFire(ref.current.parentElement);
  }, [seed]);
  return <span ref={ref} aria-hidden="true" style={{ display: 'none' }} />;
}

Object.assign(window, { FiConfetti3D, fiConfettiFire });
