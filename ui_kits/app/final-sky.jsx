/* ============================================================
   VIBE Final — himmelen (FiSky)
   Én WebGL-flate: atmosfærisk gradient etter tid på døgnet, sol/måne
   med myk bloom og svake stråler, volumetriske skyer i perspektiv som
   driver sakte, sirrus, nordlys i merkefargene om natten, regn og snø
   i tre dybder. Alle parametre glir mykt ved bytte av vær/dag/natt.
   Lav bildefrekvens (20–30 fps), ingen DOM-animasjoner, ingen blur.
   ============================================================ */
const FI_SKY_FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res;uniform float u_t,u_night,u_ov,u_rain,u_snow,u_warm,u_hz;uniform vec2 u_sun,u_moon;uniform vec3 u_ground;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
const mat2 R2=mat2(1.6,1.2,-1.2,1.6);
float fb5(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=R2*p;a*=.5;}return s/.97;}
float fb3(vec2 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*n2(p);p=R2*p;a*=.5;}return s/.875;}
vec3 grad(float t,vec3 a,vec3 b,vec3 c,vec3 d){vec3 o=mix(a,b,smoothstep(0.,.5,t));o=mix(o,c,smoothstep(.4,.8,t));return mix(o,d,smoothstep(.7,1.,t));}
void main(){
  vec2 v=gl_FragCoord.xy/u_res;float y=1.-v.y;float A=u_res.x/u_res.y;float T=u_t;
  float t=clamp(y/u_hz,0.,1.);float W=u_warm;float clr=1.-u_ov;
  /* himmelen — dag */
  vec3 dC=grad(t,mix(vec3(.114,.357,.761),vec3(.231,.333,.690),W),mix(vec3(.306,.576,.886),vec3(.612,.561,.878),W),mix(vec3(.612,.784,.941),vec3(.902,.718,.878),W),mix(vec3(.831,.906,.973),vec3(.969,.761,.604),W));
  vec3 dO=grad(t,vec3(.420,.486,.588),vec3(.557,.616,.702),vec3(.682,.729,.792),vec3(.804,.835,.875));
  vec3 dR=grad(t,vec3(.271,.322,.416),vec3(.400,.455,.549),vec3(.537,.584,.659),vec3(.667,.706,.765));
  vec3 dS=grad(t,vec3(.494,.557,.659),vec3(.635,.686,.765),vec3(.769,.804,.855),vec3(.886,.906,.933));
  vec3 day=mix(mix(mix(dC,dO,u_ov),dR,u_rain),dS,u_snow);
  /* himmelen — natt */
  vec3 nC=grad(t,vec3(.008,.020,.055),vec3(.031,.075,.188),vec3(.078,.125,.282),vec3(.165,.173,.369));
  vec3 nO=grad(t,vec3(.039,.059,.110),vec3(.071,.102,.173),vec3(.106,.141,.220),vec3(.149,.184,.275));
  vec3 nR=grad(t,vec3(.027,.043,.086),vec3(.055,.082,.141),vec3(.082,.114,.188),vec3(.118,.153,.235));
  vec3 nS=grad(t,vec3(.071,.102,.188),vec3(.118,.161,.267),vec3(.173,.220,.345),vec3(.235,.282,.416));
  vec3 night=mix(mix(mix(nC,nO,u_ov),nR,u_rain),nS,u_snow);
  vec3 col=mix(day,night,u_night);
  /* stjerner */
  if(u_night>.01){
    vec2 sp=vec2(v.x*A,y)*110.;vec2 id=floor(sp);vec2 f=fract(sp)-.5;float hs=h1(id);
    vec2 o=vec2(h1(id+3.1),h1(id+7.7))-.5;float sd=length(f-o*.7);
    float st=smoothstep(.13,0.,sd)*step(.93,hs)*(hs-.93)*14.*(.6+.4*sin(T*(1.+hs*3.)+hs*40.));
    sp=vec2(v.x*A,y)*46.;id=floor(sp);f=fract(sp)-.5;hs=h1(id+9.3);o=vec2(h1(id+1.7),h1(id+5.2))-.5;sd=length(f-o*.6);
    st+=(smoothstep(.07,0.,sd)+smoothstep(.22,0.,sd)*.25)*step(.972,hs)*(.75+.25*sin(T*1.3+hs*60.));
    col+=vec3(.92,.95,1.)*st*u_night*clr*(1.-smoothstep(.2,1.,t)*.85);
  }
  /* sol / måne */
  float d=length(vec2((v.x-u_sun.x)*A,y-u_sun.y));
  vec3 sunC=mix(vec3(1.,.9,.76),vec3(1.,.8,.6),W);
  float sv=1.-smoothstep(.6,1.,u_night);
  col=mix(col,sunC,clamp(exp(-d*9.)*.5+exp(-d*3.)*.14,0.,.85)*(.3+.7*clr)*sv);
  col+=vec3(1.,.9,.78)*exp(-d*24.)*.22*(.3+.7*clr)*sv;
  col=mix(col,vec3(1.,.95,.86),smoothstep(.026,.018,d)*clr*sv);
  float dm=length(vec2((v.x-u_moon.x)*A,y-u_moon.y));float md=dm/.017;
  col+=vec3(.66,.74,1.)*(exp(-dm*15.)*.2+exp(-dm*4.)*.07)*u_night*(.35+.65*clr);
  col=mix(col,vec3(.97,.96,.91)*(1.-md*md*.14)*(.94+.06*n2(v*vec2(A,1.)*160.)),smoothstep(1.,.86,md)*u_night*clr);
  /* nordlys — merkefargene, kun klar natt */
  if(u_night*clr>.02){
    float yb=.27+(fb3(vec2(v.x*1.6+T*.016,2.))-.5)*.16;float dd=yb-y;
    float prof=dd<0.?exp(dd*30.):exp(-dd*9.);
    float ray=.5+.9*fb3(vec2(v.x*9.+T*.04+dd*1.5,dd*1.2+T*.015));
    float band=smoothstep(.34,.68,fb3(vec2(v.x*1.1-T*.007,9.)));
    vec3 ac=mix(vec3(.59,.91,.82),vec3(.75,.69,.96),smoothstep(0.,.2,dd));ac=mix(ac,vec3(.90,.72,.88),smoothstep(.16,.38,dd));
    col+=ac*prof*ray*band*.55*u_night*clr;
  }
  /* skyer i perspektiv */
  float ca=0.;
  if(y<u_hz+.06){
    float e=max(u_hz-y,0.)+.28;
    vec2 cp=vec2((v.x-.5)*A/e,1./e)*vec2(2.2,2.6);
    cp.x+=T*.018;
    vec2 w=vec2(fb3(cp*.55+vec2(0.,T*.006)),fb3(cp*.55+vec2(5.2,1.3-T*.005)));
    vec2 q=cp+(w-.5)*1.3;
    float dn=fb5(q);
    vec2 ld=normalize(vec2((u_sun.x-v.x)*A,u_sun.y-y)+1e-4);
    float lit=clamp(.58+(dn-fb5(q+ld*.16))*3.4,0.,1.);
    float cover=.31+.53*u_ov+.1*u_rain;float th=1.-cover;
    ca=smoothstep(th,th+.24,dn)*smoothstep(u_hz+.06,u_hz-.2,y)*mix(.82,.97,u_ov);
    vec3 lD=mix(mix(mix(mix(vec3(1.),vec3(1.,.9,.8),W*.8),vec3(.86,.88,.92),u_ov*.6),vec3(.66,.70,.77),u_rain),vec3(.95,.96,.98),u_snow);
    vec3 sD=mix(mix(mix(mix(vec3(.66,.74,.86),vec3(.76,.64,.82),W),vec3(.52,.58,.67),u_ov),vec3(.33,.38,.46),u_rain),vec3(.70,.75,.82),u_snow);
    vec3 lN=mix(vec3(.26,.31,.46),vec3(.17,.20,.29),u_ov);vec3 sN=mix(vec3(.06,.08,.15),vec3(.07,.09,.14),u_ov);
    vec3 cc=mix(mix(sD,lD,lit),mix(sN,lN,lit),u_night)*(1.-smoothstep(.55,.95,dn)*.16*u_ov);
    /* sirrus — tynne strøk høyt oppe, kun klart vær */
    float ci=smoothstep(.55,.85,fb3(vec2(cp.x*.5-T*.004,cp.y*5.)))*smoothstep(u_hz,u_hz-.25,y)*.22*clr;
    col=mix(col,mix(vec3(1.),vec3(.4,.46,.62),u_night),ci*(1.-ca));
    col=mix(col,cc,ca);
    col+=sunC*exp(-d*7.)*ca*(1.-ca)*.8*clr*sv;
  }
  /* svake solstråler */
  if(sv*clr>.02){
    vec2 dir=normalize(vec2((v.x-u_sun.x)*A,y-u_sun.y)+1e-4);
    float rays=smoothstep(.6,.92,fb3(dir*3.4+vec2(T*.02,-T*.015)));
    col=mix(col,sunC,rays*exp(-d*4.)*.1*sv*clr*(1.-ca*.7));
  }
  /* horisontdis og bakke */
  float hz=exp(-pow((y-u_hz+.04)/.085,2.));
  vec3 hc=mix(mix(vec3(.93,.96,1.),vec3(1.,.88,.84),W),vec3(.20,.24,.40),u_night);
  col=mix(col,mix(hc,u_ground,.35),hz*.32);
  col=mix(col,u_ground,smoothstep(u_hz-.12,u_hz+.16,y));
  /* regn — tre dybder */
  if(u_rain>.01){
    float rn=0.;
    for(int i=0;i<3;i++){float fi=float(i);
      float cols=26.+fi*22.;float R=1.4+fi*.9;float L=.11-fi*.025;float spd=1.6-fi*.4;
      vec2 r=vec2(v.x*cols+y*cols*.12,y*R-T*spd*R);vec2 id=floor(r);vec2 f=fract(r);
      float hc2=h1(vec2(id.x,fi*13.1));float on=step(.38,h1(id+fi*3.7));float s0=h1(id*1.7+fi)*(1.-L);
      float seg=smoothstep(s0,s0+L,f.y)*smoothstep(s0+L+.012,s0+L,f.y);
      float wx=smoothstep(.07+fi*.03,0.,abs(f.x-.5-(hc2-.5)*.5));
      rn+=seg*wx*on*(.42-fi*.11);}
    col+=mix(vec3(.88,.92,1.),vec3(.55,.62,.78),u_night)*rn*u_rain;
  }
  /* snø — myke flak, nærmeste som bokeh */
  if(u_snow>.01){
    float sn=0.;
    for(int i=0;i<3;i++){float fi=float(i);float S=7.+fi*8.;
      vec2 s=vec2(v.x*A,y)*S;s.y-=T*(.09-fi*.022)*S;s.x+=sin(T*.5+s.y*1.3+fi*2.)*.3;
      vec2 id=floor(s);vec2 f=fract(s)-.5;float hs=h1(id+fi*11.);
      vec2 o=(vec2(h1(id+1.3+fi),h1(id+4.1+fi))-.5)*.6;float sd=length(f-o);
      float rad=(i==0?.07:(i==1?.075:.065))*(.8+.4*hs);
      float soft=i==0?.1:.45;
      sn+=smoothstep(rad,rad*soft,sd)*step(.45,hs)*(i==0?.38:(i==1?.62:.5));}
    col=mix(col,mix(vec3(1.),vec3(.8,.86,.96),u_night),clamp(sn,0.,1.)*u_snow);
  }
  col*=1.-.08*(1.-smoothstep(0.,.22,y));
  col+=(h1(gl_FragCoord.xy+fract(T*7.))-.5)*(1.6/255.);
  gl_FragColor=vec4(col,1.);
}`;

const FI_SKY_WARM = { tidligmorgen: .7, formiddag: .18, middag: 0, ettermiddag: .3, tidligkveld: .85, kveld: 1, natt: .5 };
const fiHex = (h) => { const n = parseInt(h.replace('#', ''), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
function fiSkyTarget(mode, weather, slotId) {
  const w = (window.LH_WEATHER || {})[weather] || null;
  const night = mode === 'night';
  const g = !w ? (night ? '#0b1326' : '#BFDCF4') : lhGround(w, night);
  const east = slotId === 'tidligmorgen' || slotId === 'formiddag';
  return { night: night ? 1 : 0, ov: w ? 1 : 0, rain: w === 'rain' ? 1 : 0, snow: w === 'snow' ? 1 : 0,
    warm: FI_SKY_WARM[slotId] != null ? FI_SKY_WARM[slotId] : 0, sx: night ? -.22 : .17, sy: night ? .3 : .155, g: fiHex(g) };
}

function FiSky({ mode = 'day', weather = 'Klar', slotId = 'middag', fadeTop = 190 }) {
  const ref = React.useRef(null);
  const tgt = React.useRef(null);
  const kick = React.useRef(null);
  const ftRef = React.useRef(fadeTop); ftRef.current = fadeTop;     // horisonten glir når fadeTop endres (splash → hjem)
  const [ok, setOk] = React.useState(false);
  tgt.current = fiSkyTarget(mode, weather, slotId);
  React.useEffect(() => { kick.current && kick.current(); }, [mode, weather, slotId, fadeTop]);
  React.useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, powerPreference: 'low-power' });
    if (!gl) return;
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn('FiSky', gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FI_SKY_FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['u_res', 'u_t', 'u_night', 'u_ov', 'u_rain', 'u_snow', 'u_warm', 'u_hz', 'u_sun', 'u_moon', 'u_ground'].forEach((k) => { U[k] = gl.getUniformLocation(pr, k); });
    const T0 = tgt.current;
    const cur = { ...T0, g: T0.g.slice() };
    let cssH = 844;
    const size = () => {
      const w = cv.clientWidth, h = cv.clientHeight; if (!w) return;      // layoutstørrelse — upåvirket av transform (splash løfter himmelen)
      const k = Math.max(.75, Math.min(window.devicePixelRatio || 1, 2) * .5);
      cv.width = Math.round(w * k); cv.height = Math.round(h * k); cssH = h;
      gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.u_res, cv.width, cv.height);
    };
    size();
    const ro = window.ResizeObserver ? new ResizeObserver(() => { size(); draw(last || performance.now(), 0); }) : null; ro && ro.observe(cv);
    const t0 = performance.now() - 30000;
    let raf = 0, last = 0, moving = false;
    const draw = (now, dt) => {
      const T = tgt.current; const a = dt ? Math.min(1, dt * 1.8) : 1; let delta = 0;
      ['night', 'ov', 'rain', 'snow', 'warm', 'sx', 'sy'].forEach((k) => { const d = T[k] - cur[k]; cur[k] += d * a; delta += Math.abs(d); });
      for (let i = 0; i < 3; i++) { const d = T.g[i] - cur.g[i]; cur.g[i] += d * a; delta += Math.abs(d); }
      const hzT = Math.min(.6, (ftRef.current + 150) / (cssH || 844)); if (cur.hz == null) cur.hz = hzT; const dh = hzT - cur.hz; cur.hz += dh * a; delta += Math.abs(dh) * 4;
      moving = delta > .004;
      gl.uniform1f(U.u_t, ((now - t0) / 1000) % 3600);
      gl.uniform1f(U.u_night, cur.night); gl.uniform1f(U.u_ov, cur.ov); gl.uniform1f(U.u_rain, cur.rain); gl.uniform1f(U.u_snow, cur.snow);
      gl.uniform1f(U.u_warm, cur.warm); gl.uniform2f(U.u_sun, cur.sx, cur.sy); gl.uniform2f(U.u_moon, .82, .155); gl.uniform3f(U.u_ground, cur.g[0], cur.g[1], cur.g[2]);
      gl.uniform1f(U.u_hz, cur.hz);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const T = tgt.current; const busy = moving || T.rain || T.snow;
      if (now - last < (busy ? 33 : 50)) return;
      const dt = last ? (now - last) / 1000 : 0; last = now; draw(now, dt);
    };
    if (reduce) { draw(performance.now(), 0); kick.current = () => draw(performance.now(), 0); }
    else { raf = requestAnimationFrame(frame); kick.current = null; }
    setOk(true);
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduce) { last = 0; raf = requestAnimationFrame(frame); } };
    document.addEventListener('visibilitychange', vis);
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(raf); setOk(false); };
    cv.addEventListener('webglcontextlost', lost);
    return () => { cancelAnimationFrame(raf); ro && ro.disconnect(); document.removeEventListener('visibilitychange', vis); cv.removeEventListener('webglcontextlost', lost);
      kick.current = null; const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); };
  }, []);
  const night = mode === 'night';
  const G = 'rgb(' + tgt.current.g.map((x) => Math.round(x * 255)).join(',') + ')';
  const fallback = night ? `linear-gradient(180deg, #02050E, #081330 20%, #142048 34%, ${G} 52%)` : `linear-gradient(180deg, #1D5BC2, #4E93E2 20%, #9CC8F0 34%, ${G} 52%)`;
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', background: fallback, transition: 'background .8s var(--ease-calm)' }}>
      <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', opacity: ok ? 1 : 0, transition: 'opacity .6s var(--ease-calm)' }} />
    </div>
  );
}

Object.assign(window, { FiSky });
