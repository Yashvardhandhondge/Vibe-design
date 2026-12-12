/* VIBE Final — pusteøkt (FiBreathPlayer)
   Rolig og minimal: bildet i bakgrunnen, én form i midten som puster.
   Sirkel-teknikker: en glasskule som løfter seg på innpust, med en skrå bane
   rundt der lyset går foran og bak kula (ekte dybde).
   Boks-pust: en glassplate i perspektiv med tykkelse som løfter seg og vugger
   mykt, lyset følger kanten — én side per fase.
   All bevegelse drives av én rAF-klokke via CSS-variabler (ingen re-render per frame),
   ingen backdrop-filter under 3D-transformene. */
(function () {
  if (typeof document === 'undefined' || document.getElementById('fib-kf')) return;
  const st = document.createElement('style'); st.id = 'fib-kf';
  st.textContent = '@keyframes fibKen{from{transform:scale(1.04)}to{transform:scale(1.12) translate(-1.2%,-1%)}}.fib-ken{animation:fibKen 60s ease-in-out infinite alternate}' +
    '@keyframes fibTick{0%{transform:rotate(0)}35%{transform:rotate(28deg)}65%{transform:rotate(-8deg)}100%{transform:rotate(0)}}.fib-tick{animation:fibTick .7s cubic-bezier(.34,1.3,.5,1) both}' +
    '@keyframes fibCap{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}.fib-cap{animation:fibCap .45s cubic-bezier(.22,1,.36,1) both}' +
    '@keyframes fibRing{0%{transform:scale(1)}40%{transform:scale(1.07)}100%{transform:scale(1)}}.fib-ring{animation:fibRing .7s cubic-bezier(.34,1.3,.5,1) both}' +
    '@keyframes fibRipple{0%{opacity:.75;scale:.86}100%{opacity:0;scale:1.7}}.fib-ripple{opacity:0;animation:fibRipple 3.6s cubic-bezier(.22,1,.36,1) both}' +
    /* landing før økten: tallet oppløses mykt i lys, lyset vokser med hvert tall — ingen tikkende ring, ingen tromme */
    '@keyframes fibLand{0%{opacity:0;transform:translateZ(-60px) scale(.94);filter:blur(10px)}38%{opacity:.92;transform:translateZ(0) scale(1);filter:blur(0)}66%{opacity:.92;transform:translateZ(0) scale(1);filter:blur(0)}100%{opacity:0;transform:translateZ(40px) scale(1.06);filter:blur(12px)}}' +
    '@keyframes fibLandLine{0%{opacity:0;transform:translateY(5px)}30%,74%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-4px)}}' +
    '@keyframes fibDrift{0%,100%{transform:rotateX(6deg) rotateY(-8deg)}50%{transform:rotateX(-5deg) rotateY(8deg)}}' +
    '@media (prefers-reduced-motion: reduce){.fib-ken,.fib-ripple,.fib-tick,.fib-cap,.fib-ring{animation:none}}';
  document.head.appendChild(st);
})();

const FIB_DURS = ['3 min', '5 min', '10 min', 'uendelig'];
const fibEase = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const FIB_TILT = -12 * Math.PI / 180;

/* WebGL-glass: raymarchet kule eller avrundet plate. Fresnel-kant med iriserende
   aurora-farger, indre lys som pulserer med pusten, myk spekulær refleks, aura rundt.
   Platen har lysbane og lysprikk tegnet direkte på forsiden. */
const FIB_FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res;uniform float u_t,u_b,u_box;uniform vec3 u_acc;uniform vec2 u_rot,u_dot;
float B,LIFT;mat3 R;
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
float sdRB(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float sdRR(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float HB(){return .56+.07*B;}
float RS(){return .63+.1*B;}
float map(vec3 p){p.y-=LIFT;if(u_box>.5){vec3 q=R*p;float h=HB();return sdRB(q,vec3(h,h,.12),.16);}return length(p)-RS();}
vec3 nrm(vec3 p){vec2 e=vec2(.0012,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float z0=i.z*17.,z1=z0+17.;
  return mix(mix(mix(h2(i.xy+z0),h2(i.xy+vec2(1.,0.)+z0),f.x),mix(h2(i.xy+vec2(0.,1.)+z0),h2(i.xy+vec2(1.,1.)+z0),f.x),f.y),
             mix(mix(h2(i.xy+z1),h2(i.xy+vec2(1.,0.)+z1),f.x),mix(h2(i.xy+vec2(0.,1.)+z1),h2(i.xy+vec2(1.,1.)+z1),f.x),f.y),f.z);}
float fbm3(vec3 p){return .55*n3(p)+.3*n3(p*2.1+3.1)+.15*n3(p*4.3+7.7);}
vec3 film(float d,float ct){vec3 ph=12.566*1.33*d*ct/vec3(650.,530.,460.);return .5-.5*cos(ph);}
/* VIBE-merket: fire løkker langs diagonalene + kjerne. Åpner seg på innpust, samles på utpust. */
float sdEl(vec2 p,vec2 ab){float k0=length(p/ab);float k1=length(p/(ab*ab));return k0*(k0-1.)/max(k1,1e-4);}
float pet(vec2 p,vec2 u,float o,vec2 ab){vec2 r=p-u*o;return abs(sdEl(vec2(dot(r,u),u.x*r.y-u.y*r.x),ab));}
float logo(vec2 p){
  float tw=(1.-B)*.38;float cs=cos(tw),sn=sin(tw);p=mat2(cs,-sn,sn,cs)*p;
  float o=mix(.27,.5,B);vec2 ab=vec2(.54,.25)*mix(.78,1.,B);
  float d=abs(length(p)-mix(.08,.12,B));
  d=min(d,pet(p,vec2(.7071,.7071),o,ab));d=min(d,pet(p,vec2(-.7071,.7071),o,ab));
  d=min(d,pet(p,vec2(.7071,-.7071),o,ab));d=min(d,pet(p,vec2(-.7071,-.7071),o,ab));
  return d;
}
vec3 env(vec3 r){
  float up=r.y*.5+.5;
  vec3 c=mix(vec3(.14,.17,.26),vec3(.62,.68,.8),pow(up,1.3));
  c+=u_acc*.22*smoothstep(-.2,.6,r.y)*(1.-abs(r.x)*.7);
  vec3 k=normalize(vec3(-.55,.62,.56));vec3 ax=normalize(cross(k,vec3(0.,1.,0.)));vec3 ay=cross(ax,k);
  float kx=dot(r,ax),ky=dot(r,ay),kz=dot(r,k);
  float IN=smoothstep(.2,2.8,u_t);
  vec2 lq=vec2(kx,ky)/(.31*mix(.55,1.,IN));float rr=dot(lq,lq);
  c+=vec3(1.,.99,.97)*exp(-rr*1.3)*step(0.,kz)*(.1+.08*B)*IN;
  c+=vec3(.62,.72,.92)*pow(max(dot(r,normalize(vec3(.6,-.45,.66))),0.),10.)*.5;
  return c;
}
void bubble(vec2 uv){
  vec3 ro=vec3(0.,0.,3.4),rd=normalize(vec3(uv*.8,-1.));
  float r=RS();vec3 c=vec3(0.,LIFT,0.);
  vec3 oc=ro-c;float b=dot(oc,rd);float q=dot(oc,oc)-b*b;float h=r*r-q;
  float pw=2.8/u_res.y;float dc=sqrt(max(q,0.));
  float cov=1.-smoothstep(r-pw,r+pw*.6,dc);
  vec3 col=mix(u_acc,vec3(1.),.4)*exp(-max(dc-r,0.)*9.)*(.012+.035*B)*(1.-cov);float a=0.;
  if(cov>0.){
    float sh=sqrt(max(h,0.));
    vec3 p1=ro+rd*(-b-sh),p2=ro+rd*(-b+sh);
    vec3 n1=normalize(p1-c),n2=normalize(c-p2);
    float c1=clamp(dot(-rd,n1),0.,1.),c2=clamp(dot(-rd,n2),0.,1.);
    float F1=.04+.96*pow(1.-c1,5.),F2=.04+.96*pow(1.-c2,5.);
    float T=u_t*.05;
    vec3 sp=n1*1.5+vec3(0.,T,0.);float wv=fbm3(sp*1.3+vec3(T,0.,-T));
    float d1=mix(180.,1150.,clamp(.38-.42*n1.y+.6*(fbm3(sp+wv*1.4)-.5),0.,1.));
    vec3 sq=n2*1.5+vec3(0.,T,0.);
    float d2=mix(180.,1150.,clamp(.38+.42*n2.y+.6*(fbm3(sq+4.2)-.5),0.,1.));
    float ct1=sqrt(1.-(1.-c1*c1)/1.77),ct2=sqrt(1.-(1.-c2*c2)/1.77);
    vec3 f1=film(d1,ct1),f2=film(d2,ct2);
    vec3 front=env(reflect(rd,n1))*mix(vec3(F1),f1*(F1*2.6+.2),.9);
    vec3 back=env(reflect(rd,n2))*mix(vec3(F2),f2*(F2*2.6+.2),.9)*.55;
    col+=(front+back)*(.92+.16*B);
    col+=vec3(.9,.94,1.)*pow(1.-c1,9.)*.3;
    a=clamp(max(max(col.r,col.g),col.b)*.28,0.,.5);
    col*=cov;a*=cov;
  }
  col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  gl_FragColor=vec4(col,a);
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*u_res)/u_res.y;
  B=u_b;LIFT=.04*B;R=rx(u_rot.x)*ry(u_rot.y);
  if(u_box<.5){bubble(uv);return;}
  vec3 ro=vec3(0.,0.,3.4),rd=normalize(vec3(uv*.8,-1.));
  float t=2.,md=9.;bool hit=false;
  for(int i=0;i<64;i++){vec3 p=ro+rd*t;float d=map(p);md=min(md,d);if(d<.0008){hit=true;break;}t+=d*.92;if(t>5.)break;}
  vec3 acc=u_acc;vec3 lit=mix(acc,vec3(1.),.35);
  /* aura — ren additiv glød rundt formen, pulserer med pusten */
  vec3 col=lit*exp(-max(md,0.)*7.)*(.02+.08*B);float a=0.;
  if(hit){
    vec3 p=ro+rd*t;vec3 n=nrm(p);vec3 v=-rd;float nv=max(dot(n,v),0.);
    float F=pow(1.-nv,2.6);
    vec3 L=normalize(vec3(-.55,.75,.6));vec3 H=normalize(L+v);float nh=max(dot(n,H),0.);
    float spec=pow(nh,120.)*.95+pow(nh,18.)*.08;spec*=smoothstep(.0,.35,nv);
    float th;
    if(u_box<.5){vec3 oc=ro-vec3(0.,LIFT,0.);float bb=dot(oc,rd);float d2=dot(oc,oc)-bb*bb;float r=RS();th=sqrt(max(r*r-d2,0.))/r;}
    else th=.45+.55*nv;
    /* indre lys som sakte vandrer rundt og vokser på innpust */
    vec3 lp=normalize(vec3(cos(u_t*.22)*.7,.35+.2*sin(u_t*.17),.8));
    float band=pow(max(dot(n,lp),0.),6.)*.05;
    vec3 iri=.5+.5*cos(6.2831*(F*.85+vec3(0.,.33,.67))+u_t*.12);
    iri=mix(iri,vec3(.92,.92,1.),.72);
    vec3 glow=lit*th*th*(u_box>.5?(.05+.2*B):(.08+.28*B));
    col+=glow+lit*band+iri*F*(.38+.22*B)+vec3(1.,.98,.96)*spec;
    a=clamp((u_box>.5?.05:.08)+.18*th*B+F*.62+spec*.7,0.,1.);
    if(u_box>.5){
      vec3 q=R*(p-vec3(0.,LIFT,0.));float h=HB();
      if(q.z>.08){
        float tr=h-.16;float sd=sdRR(q.xy,vec2(tr),.1);
        float pw2=2.8/u_res.y;float line=(1.-smoothstep(pw2*.6,pw2*2.2,abs(sd)))*.32+exp(-abs(sd)*70.)*.06;
        vec2 dp=u_dot*tr;float dd=length(q.xy-dp);
        float dot1=1.-smoothstep(.034-pw2,.034+pw2,dd);float dg=exp(-dd*16.)*(.5+.3*B);
        col+=vec3(1.)*line*(.6+.4*B)+vec3(1.)*dot1+lit*dg;
        a=clamp(a+line*.4+dot1+dg*.4,0.,1.);
      }
    }
  }
  if(!hit){float pw=2.8/u_res.y;float e=1.-smoothstep(0.,pw*1.8,md);col+=vec3(.9,.92,1.)*e*.5;a=e*.5;}
  col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  gl_FragColor=vec4(col,a);
}`;
const fibRGB = (h) => { const n = parseInt(h.replace('#', ''), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

function FiBreathForm({ phases, accent, playing, box, onPhase, elapsedRef }) {
  const wrap = React.useRef(null), dot = React.useRef(null), num = React.useRef(null), cv = React.useRef(null);
  const [gl, setGl] = React.useState(true);
  const [ripple, setRipple] = React.useState(0);
  const total = phases.reduce((a, p) => a + p[1], 0);
  const segs = React.useMemo(() => {
    let acc = 0, last = 0;
    return phases.map(([label, sec]) => {
      const inn = label.indexOf('inn') >= 0;
      const b1 = inn ? 1 : label.indexOf('ut') >= 0 ? 0 : last;
      const s = { sec, start: acc, end: acc + sec, b0: last, b1, inn }; acc += sec; last = b1; return s;
    });
  }, [phases]);
  const playRef = React.useRef(playing); playRef.current = playing;
  React.useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* --- WebGL --- */
    let G = null, U = {};
    const c = cv.current;
    if (c) {
      const g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
      if (g) {
        const sh = (type, src) => { const o = g.createShader(type); g.shaderSource(o, src); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.warn('FiBreath', g.getShaderInfoLog(o)); return o; };
        const pr = g.createProgram();
        g.attachShader(pr, sh(g.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
        g.attachShader(pr, sh(g.FRAGMENT_SHADER, FIB_FS)); g.linkProgram(pr);
        if (g.getProgramParameter(pr, g.LINK_STATUS)) {
          g.useProgram(pr);
          const buf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
          const loc = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
          ['u_res', 'u_t', 'u_b', 'u_box', 'u_acc', 'u_rot', 'u_dot'].forEach(k => { U[k] = g.getUniformLocation(pr, k); });
          const k = Math.min(2, window.devicePixelRatio || 1); const css = c.getBoundingClientRect().width || 340;
          c.width = c.height = Math.round(css * Math.max(1, k)); g.viewport(0, 0, c.width, c.height);
          g.uniform2f(U.u_res, c.width, c.height); g.uniform1f(U.u_box, box ? 1 : 0);
          const rgb = fibRGB(accent); g.uniform3f(U.u_acc, rgb[0], rgb[1], rgb[2]);
          g.clearColor(0, 0, 0, 0); G = g;
        }
      }
    }
    if (!G) setGl(false);
    let acc = 0, prev = performance.now(), raf = 0, lastK = -1, lastN = -1, t0 = prev;
    const apply = (now) => {
      const e = acc % total; let k = segs.findIndex(s => e < s.end); if (k < 0) k = segs.length - 1;
      const sg = segs[k], f = sg.sec ? (e - sg.start) / sg.sec : 0;
      const b = sg.b0 + (sg.b1 - sg.b0) * fibEase(f);
      const t = (now - t0) / 1000;
      const el = wrap.current; if (el) el.style.setProperty('--b', b.toFixed(4));
      const n = Math.max(1, Math.ceil(sg.sec - (e - sg.start)));
      if (n !== lastN && num.current) { lastN = n; num.current.textContent = n; }
      let dx = 0, dy = 0;
      if (box) { const side = k % 4; [dx, dy] = side === 0 ? [-1 + 2 * f, 1] : side === 1 ? [1, 1 - 2 * f] : side === 2 ? [1 - 2 * f, -1] : [-1, -1 + 2 * f]; }
      else if (dot.current) {
        const th = (e / total) * Math.PI * 2 + Math.PI / 2, s = .92 + .08 * b;
        const x = 146 * Math.cos(th) * s, y = 38 * Math.sin(th) * s;
        const X = x * Math.cos(FIB_TILT) - y * Math.sin(FIB_TILT), Y = x * Math.sin(FIB_TILT) + y * Math.cos(FIB_TILT);
        const front = (Math.sin(th) + 1) / 2;
        dot.current.style.transform = 'translate(' + X.toFixed(2) + 'px, ' + Y.toFixed(2) + 'px) scale(' + (.6 + .4 * front).toFixed(3) + ')';
        dot.current.style.opacity = (.35 + .65 * front).toFixed(3);
        dot.current.style.zIndex = Math.sin(th) > 0 ? 4 : 1;
      }
      if (G) {
        G.uniform1f(U.u_t, t % 3600); G.uniform1f(U.u_b, b);
        G.uniform2f(U.u_rot, box ? .38 + Math.sin(t * .2) * .03 : 0, box ? Math.sin(t * .14) * .09 : 0);
        G.uniform2f(U.u_dot, dx, dy);
        G.clear(G.COLOR_BUFFER_BIT); G.drawArrays(G.TRIANGLE_STRIP, 0, 4);
      }
      return k;
    };
    if (reduce) { apply(prev); onPhase && onPhase(0); return; }
    let lastDraw = 0;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(.1, (now - prev) / 1000); prev = now;
      if (playRef.current) { acc += dt; if (elapsedRef) elapsedRef.current += dt; }
      else if (now - lastDraw < 66) return;
      lastDraw = now;
      const k = apply(now);
      if (k !== lastK) { lastK = k; onPhase && onPhase(k); }
    };
    raf = requestAnimationFrame(loop);
    const vis = () => { prev = performance.now(); };
    document.addEventListener('visibilitychange', vis);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', vis); if (G) { const x = G.getExtension('WEBGL_lose_context'); x && x.loseContext(); } };
  }, [segs, total, box, accent]);

  const cell = { gridArea: '1 / 1' };
  const halo = <div style={{ ...cell, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(closest-side, ' + accent + '52, ' + accent + '00)',
    opacity: 'calc(.12 + .22 * var(--b, 0))', transform: 'scale(calc(.9 + .12 * var(--b, 0)))', willChange: 'transform, opacity' }} />;
  const shadow = <div style={{ ...cell, width: 170, height: 30, borderRadius: '50%', transform: 'translateY(' + (box ? 128 : 132) + 'px) scale(calc(1.04 - .14 * var(--b, 0)))', opacity: 'calc(.55 - .2 * var(--b, 0))',
    background: 'radial-gradient(closest-side, rgba(4,8,20,.55), rgba(4,8,20,0))' }} />;
  const ring = (front) => <div style={{ ...cell, width: 292, height: 76, borderRadius: '50%', zIndex: front ? 3 : 1, pointerEvents: 'none',
    boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,' + (front ? .5 : .24) + ')', clipPath: front ? 'inset(50% -2px -2px -2px)' : 'inset(-2px -2px 50% -2px)',
    transform: 'rotate(-12deg) scale(calc(.92 + .08 * var(--b, 0)))' }} />;
  return (
    <div ref={wrap} style={{ position: 'relative', width: 340, height: 340, display: 'grid', placeItems: 'center', '--b': 0 }}>
      {halo}{shadow}
      <canvas ref={cv} aria-hidden style={{ ...cell, width: 340, height: 340, zIndex: 2, display: gl ? 'block' : 'none', pointerEvents: 'none' }} />
      {!gl && <div style={{ ...cell, zIndex: 2, width: 190, height: 190, borderRadius: box ? 44 : '50%', transform: 'scale(calc(.8 + .2 * var(--b, 0)))',
        background: 'radial-gradient(34% 26% at 34% 24%, rgba(255,255,255,.8), transparent 72%), radial-gradient(100% 100% at 40% 30%, rgba(255,255,255,.3), rgba(255,255,255,.08))' }} />}
    </div>
  );
}

function FiBreathPlayer({ tech, onClose, onFinish }) {
  const t = (tech && tech.phases) ? tech : BRTH_FIND(tech && tech.id);
  const accent = BRTH_STATE[t.state].accent;
  const together = tech && tech.together;
  const [playing, setPlaying] = React.useState(true);
  const [phase, setPhase] = React.useState(0);
  /* nedtelling før økten: 4 = stille innpust av skjermen, 3-2-1, 0 = ringen slipper og pusteformen tar over, -1 = ferdig */
  const reduceM = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [count, setCount] = React.useState(4);
  const LAND = { 4: 700, 3: 2400, 2: 2400, 1: 2400, 0: 1500 };      // ett rolig utpust per tall
  React.useEffect(() => {
    if (count < 0) return;
    const tm = setTimeout(() => { setCount(c => c - 1); if (count === 1) { try { navigator.vibrate && navigator.vibrate(6); } catch (e) {} } }, reduceM && count > 0 ? 900 : LAND[count]);
    return () => clearTimeout(tm);
  }, [count]);
  const ready = count <= 0;
  const skipCount = () => { if (count > 0) setCount(0); };
  const [di, setDi] = React.useState(() => Math.max(0, FIB_DURS.indexOf(t.dur)));
  const [dl, setDl] = React.useState(false);
  const [fav, setFav] = React.useState(() => vibeFavHas('breath-' + t.id));
  React.useEffect(() => { const h = () => setFav(vibeFavHas('breath-' + t.id)); window.addEventListener('vibefav', h); return () => window.removeEventListener('vibefav', h); }, [t.id]);
  const dur = FIB_DURS[di]; const mins = parseInt(dur, 10) || 0;
  const elapsed = React.useRef(0); const arc = React.useRef(null); const shown = React.useRef(0);
  const [bump, setBump] = React.useState(0);
  const cycleDur = () => { setDi(i => (i + 1) % FIB_DURS.length); setBump(b => b + 1); try { navigator.vibrate && navigator.vibrate(6); } catch (e) {} };
  React.useEffect(() => {
    let raf = 0, prev = performance.now(); const C = 2 * Math.PI * 43;
    const loop = (now) => {
      const dt = Math.min(.1, (now - prev) / 1000); prev = now;
      const target = mins ? Math.min(1, elapsed.current / (mins * 60)) : 0;
      shown.current += (target - shown.current) * Math.min(1, dt * 3.2);
      if (arc.current) arc.current.setAttribute('stroke-dashoffset', (C * (1 - shown.current)).toFixed(2));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf);
  }, [mins]);
  const onPhase = React.useCallback((k) => { setPhase(k); try { navigator.vibrate && navigator.vibrate(10); } catch (e) {} }, []);
  const lbl = t.phases[phase % t.phases.length][0];
  const lblTx = tr(lbl.charAt(0).toUpperCase() + lbl.slice(1), { 'pust inn': 'Breathe in', 'pust ut': 'Breathe out', 'hold': 'Hold' }[lbl] || lbl);
  const B = window.fisBtn, CAP = window.fisCap;
  const finish = () => onFinish && onFinish(shareSession('breath', t), mins || Math.max(1, Math.round(elapsed.current / 60)), together);
  return (
    <div data-screen-label="Pust – økt" style={{ position: 'absolute', inset: 0, background: '#090d20', color: '#fff', overflow: 'hidden' }}>
      <div className="fib-ken" style={{ position: 'absolute', inset: 0, backgroundImage: `url("${photoURL(t.scene)}")`, backgroundSize: 'cover', backgroundPosition: 'center',
        animationPlayState: playing ? 'running' : 'paused', filter: playing ? 'none' : 'saturate(.8) brightness(.9)', transition: 'filter 1.2s cubic-bezier(.42,0,.18,1)', willChange: 'transform' }} />
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(8,12,24,.4) 0%, rgba(8,12,24,.22) 26%, rgba(8,12,24,.28) 52%, rgba(8,12,24,.62) 74%, rgba(9,13,32,.94) 100%)' }} />

      <button onClick={onClose} className="vibe-press fis-fade" aria-label={tr('Tilbake', 'Back')} style={{ ...B(false), position: 'absolute', top: 50, left: 22, width: 42, height: 42, zIndex: 10 }}>
        <Icon name="chevron-left" size={20} color="#fff" /></button>
      <div className="fis-fade" style={{ position: 'absolute', top: 50, right: 22, display: 'flex', gap: 10, zIndex: 10 }}>
        <FavHeart id={'breath-' + t.id} dark size={42} meta={{ title: t.name, scene: t.scene || 'fjord', dur: '', cat: 'Pust', instr: 'Pusteøvelse', role: '' }}
          style={{ ...B(false), width: 42, height: 42, ...(fav ? { boxShadow: '0 0 0 1px rgba(232,99,126,.4), 0 12px 26px -10px rgba(232,99,126,.75), inset 0 1px 0 rgba(255,255,255,.32), inset 0 -1px 2px rgba(0,0,0,.14)' } : {}) }} />
        <button onClick={() => setDl(v => !v)} className="vibe-press" aria-label={dl ? tr('Lastet ned', 'Downloaded') : tr('Last ned', 'Download')} style={{ ...B(dl, accent), width: 42, height: 42 }}>
          <Icon name={dl ? 'check' : 'download'} size={18} color="#fff" /></button>
      </div>
      {together && typeof TogetherMarker !== 'undefined' && <div style={{ position: 'absolute', top: 104, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 10, pointerEvents: 'none' }}><TogetherMarker partner={together} /></div>}

      <div style={{ position: 'absolute', left: 0, right: 0, top: 110, bottom: 268, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, pointerEvents: 'none' }}>
        <div style={{ opacity: ready ? 1 : 0, transform: ready ? 'scale(1)' : 'scale(.84)', filter: ready ? 'blur(0)' : 'blur(10px)', transition: 'opacity 1.6s cubic-bezier(.42,0,.18,1) .2s, transform 2s cubic-bezier(.22,1,.36,1) .1s, filter 1.6s cubic-bezier(.42,0,.18,1) .2s' }}>
          <FiBreathForm phases={t.phases} accent={accent} playing={playing && ready} box={t.id === 'box'} onPhase={onPhase} elapsedRef={elapsed} /></div>
        <div key={ready ? phase : 'pre'} className="fis-fade" style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: '#fff', textShadow: '0 2px 16px rgba(6,10,22,.4)', whiteSpace: 'nowrap', marginTop: 4 }}><span style={{ display: 'inline-block', opacity: ready ? 1 : 0, transform: ready ? 'none' : 'translateY(6px)', transition: 'opacity .9s cubic-bezier(.22,1,.36,1) .25s, transform 1s cubic-bezier(.22,1,.36,1) .25s' }}>{lblTx}</span></div>
      </div>

      {/* LANDING — 3 · 2 · 1 i pustetakt: lyset vokser rolig for hvert tall, tallet oppløses i lys, og pusteformen stiger ut av lyset. Trykk for å starte med en gang. */}
      {count >= 0 && <div onClick={skipCount} aria-live="polite" style={{ position: 'absolute', left: 0, right: 0, top: 110, bottom: 268, zIndex: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: count > 0 ? 'pointer' : 'default', pointerEvents: count > 0 ? 'auto' : 'none',
        opacity: count === 0 ? 0 : 1, transition: 'opacity 1.4s cubic-bezier(.42,0,.18,1)' }}>
        <div style={{ position: 'relative', width: 220, height: 220, display: 'grid', placeItems: 'center', perspective: '700px' }}>
          <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(closest-side, rgba(255,255,255,.22), color-mix(in srgb, ${accent} 22%, transparent) 55%, transparent 78%)`,
            transform: `scale(${({ 4: .62, 3: .72, 2: .86, 1: 1, 0: 1.5 })[count]})`, transition: 'transform 2.4s cubic-bezier(.42,0,.18,1)' }} />
          <span aria-hidden style={{ position: 'absolute', inset: 46, borderRadius: '50%', boxShadow: '0 0 0 1px rgba(255,255,255,.16), inset 0 0 30px rgba(255,255,255,.08)',
            transform: `scale(${({ 4: .9, 3: .94, 2: 1, 1: 1.06, 0: 1.4 })[count]})`, opacity: count === 0 ? 0 : 1, transition: 'transform 2.4s cubic-bezier(.42,0,.18,1), opacity 1.2s ease' }} />
          <div style={{ position: 'relative', transformStyle: 'preserve-3d', animation: reduceM ? 'none' : 'fibDrift 9s ease-in-out infinite' }}>
            {count >= 1 && count <= 3 && <div key={count} style={{ fontFamily: 'var(--font-display)', fontWeight: 200, fontSize: 84, lineHeight: 1, color: '#fff', fontVariantNumeric: 'tabular-nums',
              textShadow: '0 1px 0 rgba(230,224,255,.45), 0 2px 0 rgba(210,200,250,.22), 0 14px 34px rgba(6,10,22,.35)',
              animation: reduceM ? 'fibCap .6s ease both' : 'fibLand 2.4s cubic-bezier(.42,0,.18,1) both' }}>{count}</div>}
          </div>
        </div>
        <div style={{ position: 'relative', height: 24, marginTop: 18, width: '100%' }}>
          {count >= 1 && count <= 3 && <div key={'l' + count} style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 17, color: 'rgba(255,255,255,.86)', textShadow: '0 2px 14px rgba(6,10,22,.4)', whiteSpace: 'nowrap',
            animation: reduceM ? 'fibCap .6s ease both' : 'fibLandLine 2.4s cubic-bezier(.42,0,.18,1) both' }}>{tr(...({ 3: ['Finn en god stilling', 'Find a comfortable position'], 2: ['Slipp skuldrene', 'Let your shoulders drop'], 1: ['Pust rolig ut', 'Breathe out slowly'] })[count])}</div>}
        </div>
      </div>}

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '0 28px 48px', textAlign: 'center', zIndex: 5 }}>
        <div className="fis-rise" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: 1.05, whiteSpace: 'nowrap', animationDelay: '.1s' }}>{tr(t.name, t.name_en)}</div>
        <div className="fis-rise" style={{ fontFamily: 'var(--font-ui)', fontSize: 14, color: 'rgba(255,255,255,.72)', marginTop: 8, textWrap: 'pretty', animationDelay: '.18s' }}>{tr(t.line, t.line_en)}</div>
        <div className="fis-rise" style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 32, marginTop: 30, animationDelay: '.28s' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 64 }}>
            <button onClick={cycleDur} className="vibe-press" aria-label={tr('Varighet', 'Duration')} style={B(false, accent)}>
              <span key={bump} className={bump ? 'fib-tick' : ''} style={{ display: 'grid', transformOrigin: '50% 56%' }}><Icon name="timer" size={19} color="#fff" /></span></button>
            <span key={'c' + di} className={bump ? 'fib-cap' : ''} style={CAP(false)}>{mins ? mins + ' min' : '∞'}</span>
          </div>
          <div style={{ position: 'relative', width: 74, height: 74, marginTop: -12, display: 'grid', placeItems: 'center' }}>
            <div key={'r' + bump} className={bump ? 'fib-ring' : ''} style={{ position: 'absolute', inset: -10, pointerEvents: 'none' }}>
            <svg aria-hidden width="94" height="94" viewBox="0 0 94 94" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)', opacity: mins ? 1 : 0, transition: 'opacity .6s cubic-bezier(.42,0,.18,1)' }}>
              <circle cx="47" cy="47" r="43" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="2" />
              <circle ref={arc} cx="47" cy="47" r="43" fill="none" stroke="rgba(255,255,255,.92)" strokeWidth="2.2" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 4px rgba(255,255,255,.55))' }} strokeDasharray={(2 * Math.PI * 43).toFixed(2)} strokeDashoffset={(2 * Math.PI * 43).toFixed(2)} />
            </svg></div>
            <button onClick={() => setPlaying(p => !p)} className="vibe-press" aria-label={playing ? tr('Pause', 'Pause') : tr('Spill', 'Play')}
              style={{ position: 'relative', width: 74, height: 74, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', padding: 0,
                background: 'radial-gradient(120% 120% at 32% 22%, #FFFFFF 0%, #F6F3FB 50%, #E4DEF2 100%)',
                boxShadow: `0 20px 40px -14px ${accent}, 0 10px 22px -12px rgba(6,10,22,.55), inset 0 1.5px 0 #fff, inset 0 -4px 8px rgba(120,100,180,.18)` }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#2B2A6A" aria-hidden style={{ marginLeft: playing ? 0 : 2 }}>{playing
                ? <g><rect x="6.5" y="5.5" width="3.6" height="13" rx="1.8" /><rect x="13.9" y="5.5" width="3.6" height="13" rx="1.8" /></g>
                : <path d="M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.4 0-1.8l-10-6.4C8.9 4.3 8 4.8 8 5.6z" />}</svg>
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 64 }}>
            <button onClick={finish} className="vibe-press" aria-label={tr('Fullfør økt', 'Finish session')} style={B(false, accent)}>
              <Icon name="check" size={19} color="#fff" /></button>
            <span style={CAP(false)}>{tr('Fullfør', 'Finish')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FiBreathPlayer, FiBreathForm });
