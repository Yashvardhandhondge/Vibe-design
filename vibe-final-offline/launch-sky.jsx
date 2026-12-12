/* ============================================================
   VIBE Launch — den dype himmelen (v3, fotorealistisk)
   Fjerneste lag er ekte nordisk fotografi (fjord / nordlys) med
   umerkelig Ken Burns. Over det: prosedyregenererte cumulus-sprites
   (lyssatt topp, skyggelagt base) i tre dybder, sol med korona og
   stråler, sirrus, horisontdis. Natt: fotografert nordlys som lever
   via myke screen-slør, stjerner i fire dybder, stjerneskudd.
   Alt i TiltScene-dybder; fjerne lag er uskarpe og trege.
   ============================================================ */
(function () {
  if (typeof document === 'undefined' || document.getElementById('lhs-kf')) return;
  const st = document.createElement('style'); st.id = 'lhs-kf';
  st.textContent =
    '@keyframes lhShoot{0%,100%{opacity:0;transform:translate(0,0) rotate(var(--a,-28deg)) scaleX(.2)}3%{opacity:0}4%{opacity:1;transform:translate(-40px,22px) rotate(var(--a,-28deg)) scaleX(1)}9%{opacity:0;transform:translate(-260px,140px) rotate(var(--a,-28deg)) scaleX(.6)}10%{opacity:0;transform:translate(-260px,140px) rotate(var(--a,-28deg)) scaleX(.2)}}' +
    '@keyframes lhCirrus{from{transform:translateX(-6%) scaleX(1)}to{transform:translateX(6%) scaleX(1.08)}}' +
    '@keyframes lhCorona{0%,100%{transform:translate(-50%,-50%) rotate(0) scale(1);opacity:.55}50%{transform:translate(-50%,-50%) rotate(180deg) scale(1.05);opacity:.7}}' +
    '@keyframes lhHaze{from{transform:translateX(-3%);opacity:var(--lo,.5)}to{transform:translateX(3%);opacity:var(--hi,.75)}}' +
    '@keyframes lhAur{0%,100%{transform:translateX(-3%) skewX(-4deg) scaleY(1);opacity:var(--lo,.3)}50%{transform:translateX(3%) skewX(3deg) scaleY(1.08);opacity:var(--hi,.55)}}' +
    '@keyframes lhKen{from{transform:scale(1.04) translate(0,0)}to{transform:scale(1.12) translate(-1.5%,-1.2%)}}' +
    '.lh-shoot{opacity:0}.lh-ken{transform:scale(1.04)}' +
    '@media (prefers-reduced-motion: no-preference){.lh-shoot{animation:lhShoot linear infinite}.lh-cirrus{animation:lhCirrus ease-in-out infinite alternate}.lh-corona{animation:lhCorona 90s linear infinite}.lh-haze{animation:lhHaze ease-in-out infinite alternate}.lh-aur{animation:lhAur ease-in-out infinite}.lh-ken{animation:lhKen 70s ease-in-out infinite alternate}}';
  document.head.appendChild(st);
})();
const lhAsset = (f) => (window.VIBE_ASSETS || 'assets/') + f;
/* Flat himmel: samme bilde som 3D-scenen i hvile (perspektiv 900 → scale), men uten preserve-3d.
   3D-konteksten under glasskortene (backdrop-filter) måtte sorteres og tegnes på nytt hver scroll-frame.
   Himmelen ligger under innholdet og får aldri pekerhendelser, så tilten var aldri synlig uansett. */
const LhFlatCtx = React.createContext(true);
function LhTilt({ max, children }) {
  if (!React.useContext(LhFlatCtx)) return <TiltScene max={max}>{children}</TiltScene>;
  return <div style={{ position: 'absolute', inset: 0 }}>{children}</div>;
}
function LhPar({ depth, z = 0, style, children }) {
  if (!React.useContext(LhFlatCtx)) return <Parallax depth={depth} z={z} style={style}>{children}</Parallax>;
  const k = 900 / (900 - z);
  return <div style={{ position: 'absolute', transform: k === 1 ? 'none' : `scale(${k.toFixed(4)})`, ...style }}>{children}</div>;
}
const LH_CU = ['lh-cu-a.png', 'lh-cu-b.png', 'lh-cu-c.png'];

/* stjerner — fire dybder, svak fargevariasjon (varme/kalde), rolig glimt */
function LhStars({ n, seed, size, blur, lo, hi, tone, glow, tint }) {
  const stars = React.useMemo(() => Array.from({ length: n }, (_, i) => ({
    left: (i * 53 + seed * 17 + 7) % 98, top: (i * 37 + seed * 29 + 5) % 92,
    s: size[0] + ((i * 5 + seed) % (size[1] - size[0] + 1)), dur: 5 + ((i * 7 + seed) % 6), delay: -((i * 3 + seed) % 9),
    c: tint ? ['#FFFFFF', '#FFF4E0', '#DCE8FF', '#FFFFFF', '#FFE9D6'][(i + seed) % 5] : null,
  })), [n, seed]);
  return (
    <React.Fragment>
      {stars.map((s, i) => (
        <span key={i} className="lh-star" style={{ position: 'absolute', left: s.left + '%', top: s.top + '%', width: s.s, height: s.s, borderRadius: '50%',
          background: s.c || tone, boxShadow: glow ? `0 0 ${s.s * 3}px ${glow}` : 'none', filter: blur ? `blur(${blur}px)` : 'none',
          '--lo': lo, '--hi': hi, animationDuration: s.dur + 's', animationDelay: s.delay + 's' }} />
      ))}
    </React.Fragment>
  );
}
/* cumulus-sprite — prosedyregenerert med volum; filter styrer lys/tone per dybde og vær */
function LhCloud({ top, size, op, dur, delay, blur = 0, src = 0, filter = '', flip }) {
  return (
    <img alt="" src={lhAsset(LH_CU[src % LH_CU.length])} className="lh-cloud" draggable={false}
      style={{ position: 'absolute', top, left: 0, width: size, height: 'auto', opacity: op, pointerEvents: 'none', userSelect: 'none',
        filter: `${filter} blur(${blur}px)`.trim(), animationDuration: dur + 's', animationDelay: delay + 's',
        ...(flip ? { scale: '-1 1' } : {}) }} />
  );
}
/* sirrus — tynne, strukne slør høyt oppe */
function LhCirrus({ top, left, w, op, dur, tone = 'rgba(255,255,255,.9)' }) {
  return (
    <div className="lh-cirrus" style={{ position: 'absolute', top, left, width: w, height: 26, opacity: op, animationDuration: dur + 's', pointerEvents: 'none',
      background: `linear-gradient(90deg, transparent, ${tone} 20%, transparent 46%, ${tone} 60%, transparent 100%)`, filter: 'blur(5px)', borderRadius: '50%' }} />
  );
}
/* fotografert fjernlag — umerkelig Ken Burns, aldri kuttet */
function LhPhoto({ file, pos = 'center 30%', filter }) {
  return (
    <div className="lh-ken" style={{ position: 'absolute', inset: 0, backgroundImage: `url("${lhAsset(file)}")`, backgroundSize: 'cover', backgroundPosition: pos,
      transformOrigin: '50% 30%', filter, willChange: 'transform' }} />
  );
}

/* levende nordlys — WebGL-shader: tynne stråler som driver, bølgende underkant, grunnleggende grønn med turkis og rosa/fiolett topp */
const LH_AUR_FS = 'precision mediump float;uniform float u_t;uniform vec2 u_res;' +
  'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}' +
  'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
  'float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}' +
  'void main(){vec2 uv=gl_FragCoord.xy/u_res;float t=u_t;vec3 col=vec3(0.);float tot=0.;' +
  'for(int k=0;k<3;k++){float fk=float(k);float x=uv.x*(1.+fk*.25)+fk*7.3;' +
  'float base=.30+fk*.07+(fbm(vec2(x*1.4+t*.035,fk))-.5)*.34;' +
  'float hgt=.34+(fbm(vec2(x*2.1+t*.02+3.,fk+9.))-.5)*.26;' +
  'float d=(uv.y-base)/hgt;float prof=d<0.?exp(d*20.):exp(-d*2.1)*max(0.,1.-d/1.45);' +
  'float ray=pow(fbm(vec2(x*26.+t*.14+d*.9,fk*3.+t*.03)),2.4)*1.9;' +
  'float ray2=.55+.45*fbm(vec2(x*7.+t*.06,fk+20.));' +
  'float band=smoothstep(.28,.62,fbm(vec2(x*.9+t*.012,fk+40.)));' +
  'float I=prof*ray*ray2*band*(1.5-fk*.3);float hh=clamp(d,0.,1.);' +
  'vec3 c=mix(vec3(.22,1.,.45),vec3(.3,.92,.8),smoothstep(0.,.55,hh));c=mix(c,vec3(.8,.38,.9),smoothstep(.5,1.,hh));' +
  'col+=c*I;tot+=I;}float a=clamp(tot,0.,1.);gl_FragColor=vec4(col*min(1.,a*1.4),a);}';
function LhAuroraCanvas({ opacity = .95 }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false }); if (!gl) return;
    const W = 360, H = 480; cv.width = W; cv.height = H; gl.viewport(0, 0, W, H);
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, LH_AUR_FS)); gl.linkProgram(pr); gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uT = gl.getUniformLocation(pr, 'u_t'), uR = gl.getUniformLocation(pr, 'u_res'); gl.uniform2f(uR, W, H);
    gl.clearColor(0, 0, 0, 0);
    let raf = 0, last = 0; const t0 = performance.now() - 40000;
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (window.__fiScrolling || now - last < 40) return; last = now; // ~25 fps er nok for nordlys
      gl.uniform1f(uT, (now - t0) / 1000); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    frame(performance.now());
    if (reduce) cancelAnimationFrame(raf);
    const vis = () => { if (document.hidden) cancelAnimationFrame(raf); else if (!reduce) { last = 0; raf = requestAnimationFrame(frame); } };
    document.addEventListener('visibilitychange', vis);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', vis); const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); };
  }, []);
  return <canvas ref={ref} aria-hidden style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity, mixBlendMode: 'screen', pointerEvents: 'none' }} />;
}

/* ---------- NATT ---------- */
function LhNightSky({ fadeTop, weather }) {
  const G = lhGround(weather, true);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#030814' }}>
      <LhTilt max={6}>
        {/* dypest: det fotograferte nordlyset over fjorden */}
        <LhPar depth={3} z={-160} style={{ inset: '-16%' }}>
          <LhPhoto file="nordic-aurora.jpg" pos="center 30%" filter="saturate(1.1) brightness(.9) contrast(1.08)" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(1,3,10,.6) 0%, rgba(1,3,10,.2) 30%, transparent 55%)' }} />
        </LhPar>
        {/* nordlyset: levende WebGL-gardiner — skarpe stråler som driver, i to dybder (bak: mykt bloom, foran: skarpt) */}
        <LhPar depth={7} z={-100} style={{ inset: '-12%' }}>
          <div style={{ position: 'absolute', inset: 0, filter: 'blur(16px) brightness(1.2)', opacity: .8 }}><LhAuroraCanvas opacity={1} /></div>
          <LhStars n={90} seed={1} size={[1, 1]} blur={.4} lo={.2} hi={.5} tone="rgba(210,222,255,.85)" />
        </LhPar>
        <LhPar depth={11} z={-60} style={{ inset: '-10%' }}>
          <LhAuroraCanvas opacity={.95} />
        </LhPar>
        {/* mellomlag: fargede stjerner */}
        <LhPar depth={12} z={-50} style={{ inset: '-8%' }}>
          <LhStars n={40} seed={2} size={[1, 2]} lo={.35} hi={.85} tint glow="rgba(200,215,255,.55)" />
        </LhPar>
        {/* nærmest: klare stjerner */}
        <LhPar depth={22} z={0} style={{ inset: 0 }}>
          <LhStars n={12} seed={3} size={[2, 3]} lo={.6} hi={1} tint glow="rgba(255,255,255,.9)" />
        </LhPar>
      </LhTilt>
      <LhWeatherLayer kind={weather} night />
      {/* dis over fjorden */}
      <div className="lh-haze" style={{ position: 'absolute', left: '-10%', right: '-10%', top: fadeTop - 60, height: 130, '--lo': .3, '--hi': .5, animationDuration: '50s', pointerEvents: 'none',
        background: 'radial-gradient(70% 100% at 50% 100%, rgba(90,140,190,.4), transparent 76%)', filter: 'blur(18px)' }} />
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(120% 100% at 50% 20%, transparent 55%, rgba(2,5,18,.5) 100%)' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: fadeTop, bottom: 0, pointerEvents: 'none', background: `linear-gradient(to bottom, transparent, ${G} 150px, ${G})`, transition: 'background .7s var(--ease-calm)' }} />
    </div>
  );
}

/* ---------- DAG ---------- */
function LhDaySky({ fadeTop, weather }) {
  const G = lhGround(weather, false);
  const SX = '72%', SY = '11%';
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#5FA6E6' }}>
      <LhTilt max={6}>
        {/* dypest: fjorden i morgendis — himmelen dypes til klar blå (multiply) */}
        <LhPar depth={3} z={-160} style={{ inset: '-16%' }}>
          <LhPhoto file="nordic-fjord.jpg" pos="center 44%" filter="saturate(1.1) contrast(1.08)" />
          {/* himmelen dypes til klar blå — kun over fjellene; fjellryggen beholder sin egen tone og skarphet */}
          <div style={{ position: 'absolute', inset: 0, mixBlendMode: 'multiply',
            background: 'linear-gradient(180deg, #2C74C8 0%, #4F97DC 18%, #86BDEB 32%, #D6E8F6 42%, #FFFFFF 50%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(20,80,160,.3) 0%, transparent 34%)' }} />
          {/* atmosfærisk perspektiv: tynn dis foran de fjerne fjellene, tettere mot fjorden */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(214,232,246,.18) 52%, rgba(226,238,248,.45) 66%, rgba(236,244,250,.7) 78%)' }} />
        </LhPar>
        {/* sol med korona og høy sirrus */}
        <LhPar depth={4} z={-140} style={{ inset: '-14%' }}>
          <div className="lh-corona" style={{ position: 'absolute', left: SX, top: SY, width: 520, height: 520, borderRadius: '50%', pointerEvents: 'none',
            background: 'conic-gradient(from 0deg, rgba(255,250,236,0) 0deg, rgba(255,250,236,.35) 12deg, rgba(255,250,236,0) 26deg, rgba(255,250,236,.22) 60deg, rgba(255,250,236,0) 80deg, rgba(255,250,236,.3) 130deg, rgba(255,250,236,0) 150deg, rgba(255,250,236,.2) 200deg, rgba(255,250,236,0) 226deg, rgba(255,250,236,.32) 290deg, rgba(255,250,236,0) 320deg)',
            WebkitMaskImage: 'radial-gradient(circle, #000 6%, rgba(0,0,0,.5) 30%, transparent 62%)', maskImage: 'radial-gradient(circle, #000 6%, rgba(0,0,0,.5) 30%, transparent 62%)', filter: 'blur(3px)', mixBlendMode: 'screen' }} />
          <div className="lh-sun" style={{ position: 'absolute', left: SX, top: SY, width: 340, height: 340, borderRadius: '50%',
            background: 'radial-gradient(circle, #FFFEF8 0%, #FFF8E4 5%, rgba(255,240,196,.9) 9%, rgba(255,226,160,.5) 18%, rgba(255,214,150,.22) 34%, rgba(255,210,150,.08) 50%, transparent 64%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(90% 60% at ${SX} ${SY}, rgba(255,236,200,.34), transparent 60%)` }} />
          <LhCirrus top="7%" left="-10%" w="70%" op={.45} dur={120} />
          <LhCirrus top="15%" left="30%" w="80%" op={.35} dur={150} />
        </LhPar>
        {/* fjerne cumulus — små, bleke, uskarpe, trege */}
        <LhPar depth={7} z={-110} style={{ inset: '-12%' }}>
          <LhCloud top="9%" size={150} op={.55} dur={280} delay={-90} blur={1.6} src={2} filter="brightness(1.08) opacity(.9)" />
          <LhCloud top="19%" size={120} op={.5} dur={320} delay={-170} blur={1.8} src={1} filter="brightness(1.1)" flip />
          <LhCloud top="27%" size={170} op={.5} dur={300} delay={-40} blur={2} src={0} filter="brightness(1.08)" />
        </LhPar>
        {/* midt: cumulus */}
        <LhPar depth={11} z={-70} style={{ inset: '-9%' }}>
          <LhCloud top="34%" size={240} op={.9} dur={200} delay={-30} blur={.6} src={1} filter="brightness(1.04)" />
          <LhCloud top="40%" size={220} op={.85} dur={230} delay={-140} blur={.8} src={2} filter="brightness(1.02)" flip />
        </LhPar>
        {/* lysstråler fra solen — svært svake */}
        <LhPar depth={6} z={-100} style={{ inset: '-12%' }}>
          <SunRays x={SX} y={SY} size={620} color="rgba(255,250,236,.3)" op={.18} dur={240} />
        </LhPar>
        {/* nærmest: store cumulus tett på, skarpe */}
        <LhPar depth={26} z={0} style={{ inset: 0 }}>
          <LhCloud top="41%" size={320} op={.97} dur={150} delay={-25} blur={0} src={0} filter="drop-shadow(0 18px 24px rgba(30,70,130,.18))" />
          <LhCloud top="52%" size={280} op={.95} dur={170} delay={-105} blur={0} src={1} filter="drop-shadow(0 16px 22px rgba(30,70,130,.16))" flip />
        </LhPar>
      </LhTilt>
      <LhWeatherLayer kind={weather} />
      {/* horisontdis */}
      <div className="lh-haze" style={{ position: 'absolute', left: '-10%', right: '-10%', top: fadeTop - 70, height: 130, '--lo': .45, '--hi': .7, animationDuration: '50s', pointerEvents: 'none',
        background: 'radial-gradient(70% 100% at 50% 100%, rgba(255,255,255,.7), transparent 76%)', filter: 'blur(16px)' }} />
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(120% 100% at 50% 30%, transparent 50%, rgba(14,50,110,.18) 100%)' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: fadeTop, bottom: 0, pointerEvents: 'none', background: `linear-gradient(to bottom, transparent, ${G} 150px, ${G})`, transition: 'background .7s var(--ease-calm)' }} />
    </div>
  );
}

Object.assign(window, { LhFlatCtx, LhStars, LhCloud, LhCirrus, LhPhoto, LhNightSky, LhDaySky, lhAsset });
