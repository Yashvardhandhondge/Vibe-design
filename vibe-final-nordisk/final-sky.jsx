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
uniform vec2 u_res;uniform float u_hd;uniform float u_sw;uniform float u_t,u_night,u_ov,u_rain,u_snow,u_warm,u_hz;uniform vec2 u_sun,u_moon;uniform vec3 u_ground;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
const mat2 R2=mat2(1.6,1.2,-1.2,1.6);
float fb5(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=R2*p;a*=.5;}return s/.97;}
float fb3(vec2 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*n2(p);p=R2*p;a*=.5;}return s/.875;}
vec3 grad(float t,vec3 a,vec3 b,vec3 c,vec3 d){vec3 o=mix(a,b,smoothstep(0.,.5,t));o=mix(o,c,smoothstep(.4,.8,t));return mix(o,d,smoothstep(.7,1.,t));}
void main(){
  vec2 v=gl_FragCoord.xy/u_res;float y=1.-v.y;float A=u_res.x/u_res.y;float T=u_t;
  float t=clamp(y/u_hz,0.,1.);float W=max(u_warm,u_sw*.95);float clr=1.-u_ov;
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
    col+=vec3(.92,.95,1.)*st*u_night*clr*(1.-smoothstep(.2,1.,t)*.85)*(1.-u_hd);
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
  col=mix(col,vec3(.97,.96,.91)*(1.-md*md*.14)*(.94+.06*n2(v*vec2(A,1.)*160.)),smoothstep(1.,.86,md)*u_night*clr*(1.-u_hd));
  /* nordlys — klar natt, langt borte. Strålen fra øyet marsjeres gjennom 22 høydelag over et flatt «jordplan»: to gardiner som slynger seg
     i dybden (nær ~8, fjern ~15 enheter), så perspektivet gjør dem lave, sammenpressede og buede mot horisonten. Skarp, lys underkant,
     stråler som følger perspektivet mot forsvinningspunktet, lysstyrken faller oppover (grønt → turkis → lilla → svak rosa),
     og luftperspektiv demper det som er lengst unna. Alt beveger seg i minutter, ikke sekunder. */
  if(u_night*clr>.02){
    float e=u_hz-y;
    if(e>0.){
      vec3 rd=vec3((v.x-.5)*A*1.3+.55,e*1.1,1.);
      float jit=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec3 au=vec3(0.);
      for(int k=0;k<22;k++){
        float fk=(float(k)+jit)/22.;float hh=1.+fk*1.5;float pz=hh/rd.y;
        if(pz>42.)continue;
        float px=rd.x*pz;
        float z1=5.6+2.1*sin(px*.62+T*.016)+.9*sin(px*1.45-T*.024+1.3)+(n2(vec2(px*.8+T*.008,1.))-.5)*1.4;
        float z2=11.+2.8*sin(px*.38-T*.011+2.)+1.1*sin(px*.9+T*.017);
        float ln=exp(-abs(pz-z1)*.6)+exp(-abs(pz-z2)*.5)*.5;
        float qx=rd.x*z1;float r=n2(vec2(qx*2.4+T*.07,fk*.5))*.65+n2(vec2(qx*6.5+T*.16,fk*.9))*.35;
        r=.3+.95*smoothstep(.35,.88,r);
        float pat=smoothstep(.1,.7,n2(vec2(px*.3-T*.02,4.)))*(.75+.25*sin(T*.21+px*.6));
        vec3 c=mix(vec3(.30,.92,.68),vec3(.44,.81,.90),smoothstep(.0,.35,fk));
        c=mix(c,vec3(.60,.50,.92),smoothstep(.3,.75,fk));
        c=mix(c,vec3(.84,.55,.80),smoothstep(.7,1.,fk));
        au+=c*ln*r*pat*exp(-fk*2.2)*exp(-pz*.035);
      }
      au=au/(1.+au*.12);col+=au*(4.2/22.)*u_night*clr*smoothstep(0.,.05,e);
    }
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
    float ci=smoothstep(.55,.85,fb3(vec2(cp.x*.5-T*.004,cp.y*5.)))*smoothstep(u_hz,u_hz-.25,y)*.22*clr*(1.-u_night*.8);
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
  /* skumring/demring: en varm glød stiger langs horisonten mens solen går ned og månen opp */
  col+=(vec3(1.,.58,.42)*exp(-pow((y-u_hz+.05)/.1,2.))*.42+vec3(.92,.55,.78)*exp(-pow((y-u_hz+.2)/.16,2.))*.2)*u_sw*clr;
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


/* Stjerner og måne i full skjermoppløsning (2D-lerret over shaderen): skarpe punkter i tre dybder som driver sakte
   med parallakse, rolig glimt (aldri av/på), noen få klare stjerner med myk glød og svake stråler, et sjeldent stjerneskudd,
   og en detaljert måne (mare, randmørkning, svak fase, pustende halo). Følger natt/overskyet/horisont fra shaderen. */
function fiStarSeed(n, seed) { let x = seed; const r = () => (x = (x * 16807) % 2147483647) / 2147483647; return Array.from({ length: n }, () => [r(), r(), r(), r()]); }
const FI_ST_FAR = fiStarSeed(190, 7), FI_ST_MID = fiStarSeed(60, 31), FI_ST_NEAR = fiStarSeed(5, 113);
function fiBakeMoon(R, dpr) {
  const S = Math.ceil(R * 2 * dpr + 4), c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
  const r = R * dpr, m = S / 2;
  x.save(); x.beginPath(); x.arc(m, m, r, 0, Math.PI * 2); x.clip();
  let g = x.createRadialGradient(m - r * .35, m - r * .4, r * .1, m, m, r * 1.05);
  g.addColorStop(0, '#FBF8EE'); g.addColorStop(.6, '#ECE7D6'); g.addColorStop(1, '#C9C4B4'); x.fillStyle = g; x.fillRect(0, 0, S, S);
  [[-.28, -.18, .34, .2], [.22, -.3, .22, .16], [.1, .2, .3, .14], [-.18, .34, .18, .12], [.38, .14, .14, .1], [-.42, .1, .12, .1]].forEach(([dx, dy, rr, a]) => {
    const q = x.createRadialGradient(m + dx * r, m + dy * r, 0, m + dx * r, m + dy * r, rr * r);
    q.addColorStop(0, `rgba(140,140,150,${a + .06})`); q.addColorStop(.7, `rgba(150,150,160,${a * .6})`); q.addColorStop(1, 'rgba(160,160,170,0)'); x.fillStyle = q; x.fillRect(0, 0, S, S); });
  [[.3, .42, .05], [-.05, -.48, .04], [-.5, -.22, .035], [.5, -.12, .03]].forEach(([dx, dy, rr]) => {
    x.beginPath(); x.arc(m + dx * r, m + dy * r, rr * r, 0, Math.PI * 2); x.fillStyle = 'rgba(120,120,130,.22)'; x.fill();
    x.beginPath(); x.arc(m + dx * r - rr * r * .3, m + dy * r - rr * r * .3, rr * r * .7, 0, Math.PI * 2); x.fillStyle = 'rgba(255,255,250,.18)'; x.fill(); });
  g = x.createRadialGradient(m, m, r * .55, m, m, r); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(60,58,70,.28)'); x.fillStyle = g; x.fillRect(0, 0, S, S);
  /* svak fase: myk skygge fra nede til høyre */
  g = x.createRadialGradient(m + r * 1.25, m + r * .55, r * .9, m + r * 1.25, m + r * .55, r * 1.75); g.addColorStop(0, 'rgba(18,24,52,.62)'); g.addColorStop(1, 'rgba(18,24,52,0)');
  x.fillStyle = g; x.fillRect(0, 0, S, S); x.restore();
  return c;
}
function FiStars({ curRef, hdRef }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const cv = ref.current; if (!cv) return; const x = cv.getContext('2d');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, dpr = 1, moon = null, raf = 0, last = 0; const t0 = window.__fiSkyT0 || (window.__fiSkyT0 = performance.now() - 30000);
    const size = () => { W = cv.clientWidth; H = cv.clientHeight; if (!W) return; dpr = Math.min(window.devicePixelRatio || 1, 3);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); moon = fiBakeMoon(H * .017, dpr); };
    size();
    const ro = window.ResizeObserver ? new ResizeObserver(size) : null; ro && ro.observe(cv);
    hdRef.current = true;
    let shoot = { at: (performance.now() - t0) / 1000 + 9 + Math.random() * 6, x: 0, y: 0, a: 0 };
    const draw = (now) => {
      const c = curRef.current; if (!c || !W) return;
      const t = (now - t0) / 1000, k = c.night * (1 - c.ov) * (1 - c.rain), hz = c.hz || .45;
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
      if (k < .01) return;
      const fade = (yy) => Math.max(0, 1 - Math.max(0, yy / (hz * H) - .2) / .8 * .85) * (yy < hz * H ? 1 : 0);
      const layer = (arr, sp, rMin, rMax, aMin, aMax) => { for (let i = 0; i < arr.length; i++) { const [a, b, p, q] = arr[i];
        const px = ((a * W + t * sp) % (W + 8) + W + 8) % (W + 8) - 4, py = b * hz * H * 1.02;
        const f = fade(py); if (!f) continue;
        const tw = .62 + .38 * Math.sin(t * (.6 + q * 1.8) + p * 40), on = Math.max(0, Math.min(1, (k - a * .7) / .3));
        x.globalAlpha = on * f * (aMin + (aMax - aMin) * q) * tw; x.beginPath(); x.arc(px, py, rMin + (rMax - rMin) * p, 0, Math.PI * 2); x.fill(); } };
      x.fillStyle = '#E6ECFF'; layer(FI_ST_FAR, .35, .3, .6, .22, .52);
      x.fillStyle = '#F4F6FF'; layer(FI_ST_MID, .7, .55, .95, .35, .7);
      for (let i = 0; i < FI_ST_NEAR.length; i++) { const [a, b, p, q] = FI_ST_NEAR[i];
        const px = ((a * W + t * 1.1) % (W + 20) + W + 20) % (W + 20) - 10, py = (.05 + b * .82) * hz * H; const f = fade(py); if (!f) continue;
        const tw = .7 + .3 * Math.sin(t * (.9 + q) + p * 30), al = Math.max(0, Math.min(1, (k - .4 - b * .3) / .3)) * f * tw * .62, rr = .9 + p * .45;
        const g = x.createRadialGradient(px, py, 0, px, py, rr * 5); const tint = q > .6 ? '200,215,255' : q > .3 ? '255,246,232' : '230,225,255';
        g.addColorStop(0, `rgba(${tint},${.32 * al})`); g.addColorStop(1, `rgba(${tint},0)`); x.globalAlpha = 1; x.fillStyle = g; x.fillRect(px - rr * 5, py - rr * 5, rr * 10, rr * 10);
        x.strokeStyle = `rgba(${tint},${.14 * al})`; x.lineWidth = .5; x.beginPath(); x.moveTo(px - rr * 3.5, py); x.lineTo(px + rr * 3.5, py); x.moveTo(px, py - rr * 3.5); x.lineTo(px, py + rr * 3.5); x.stroke();
        x.globalAlpha = al; x.fillStyle = '#fff'; x.beginPath(); x.arc(px, py, rr, 0, Math.PI * 2); x.fill(); }
      /* stjerneskudd */
      if (!reduce && t > shoot.at) { const u = (t - shoot.at) / .95;
        if (!shoot.a) { shoot.a = 1; shoot.x = W * (.15 + Math.random() * .5); shoot.y = hz * H * (.08 + Math.random() * .3); }
        if (u >= 1) { shoot = { at: t + 14 + Math.random() * 10, a: 0 }; }
        else { const e = 1 - Math.pow(1 - u, 2), L = 90, hx = shoot.x + e * 150, hy = shoot.y + e * 52, op = Math.sin(u * Math.PI) * k;
          const g = x.createLinearGradient(hx, hy, hx - L, hy - L * .35); g.addColorStop(0, `rgba(255,255,255,${.9 * op})`); g.addColorStop(1, 'rgba(182,212,244,0)');
          x.globalAlpha = 1; x.strokeStyle = g; x.lineWidth = 1.3; x.lineCap = 'round'; x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx - L, hy - L * .35); x.stroke(); } }
      /* månen */
      x.save();
      if (moon) { const mx = (c.mx || .82) * W, my = (c.my || .155) * H, low = Math.max(0, Math.min(1, (hz * H - my) / (H * .14))), ext = low * low * (3 - 2 * low), R = H * .017, br = .5 + .5 * Math.sin(t * Math.PI * 2 / 7);
        let g = x.createRadialGradient(mx, my, R * .9, mx, my, R * 7); g.addColorStop(0, `rgba(200,214,255,${(.22 + .06 * br) * k * ext})`); g.addColorStop(.4, `rgba(170,190,250,${.07 * k * ext})`); g.addColorStop(1, 'rgba(160,180,240,0)');
        x.globalAlpha = 1; x.fillStyle = g; x.fillRect(mx - R * 7, my - R * 7, R * 14, R * 14);
        /* nær horisonten blir månen svakere og varmere (atmosfæren), og glir mykt bort i disen i stedet for å klippes */
        x.globalAlpha = k * ext; x.drawImage(moon, mx - moon.width / dpr / 2, my - moon.height / dpr / 2, moon.width / dpr, moon.height / dpr);
        if (ext < 1) { x.globalCompositeOperation = 'source-atop'; x.globalAlpha = (1 - ext) * .5 * k; x.fillStyle = '#F2B48A'; x.fillRect(mx - R * 1.2, my - R * 1.2, R * 2.4, R * 2.4); x.globalCompositeOperation = 'source-over'; } }
      x.restore();
      x.globalAlpha = 1;
    };
    const frame = (now) => { raf = requestAnimationFrame(frame); if (now - last < 29) return; last = now; draw(now); };
    if (reduce) { const tick = () => draw(performance.now()); tick(); const iv = setInterval(tick, 500); return () => { clearInterval(iv); hdRef.current = false; ro && ro.disconnect(); }; }
    raf = requestAnimationFrame(frame);
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame); };
    document.addEventListener('visibilitychange', vis);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', vis); ro && ro.disconnect(); hdRef.current = false; };
  }, []);
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', pointerEvents: 'none' }} />;
}

function FiSky({ mode = 'day', weather = 'Klar', slotId = 'middag', fadeTop = 190 }) {
  const ref = React.useRef(null);
  const tgt = React.useRef(null);
  const kick = React.useRef(null);
  const curRef = React.useRef(null), hdRef = React.useRef(false), tw = React.useRef(null);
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
    const U = {}; ['u_res', 'u_t', 'u_night', 'u_ov', 'u_rain', 'u_snow', 'u_warm', 'u_hz', 'u_sun', 'u_moon', 'u_ground', 'u_hd', 'u_sw'].forEach((k) => { U[k] = gl.getUniformLocation(pr, k); });
    const T0 = tgt.current;
    const cur = { ...T0, g: T0.g.slice() };
    let cssH = 844;
    const size = () => {
      const w = cv.clientWidth, h = cv.clientHeight; if (!w) return;      // layoutstørrelse — upåvirket av transform (splash løfter himmelen)
      const k = Math.max(.9, Math.min(window.devicePixelRatio || 1, 2) * .7);
      cv.width = Math.round(w * k); cv.height = Math.round(h * k); cssH = h;
      gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.u_res, cv.width, cv.height);
    };
    size();
    const ro = window.ResizeObserver ? new ResizeObserver(() => { size(); draw(last || performance.now(), 0); }) : null; ro && ro.observe(cv);
    /* felles klokke for alle himler: splashens og hjemmens himmel tegner nøyaktig samme nordlys, skyer og stjerner, så kryssfaden ikke synes */
    const t0 = window.__fiSkyT0 || (window.__fiSkyT0 = performance.now() - 30000);
    let raf = 0, last = 0, moving = false;
    const draw = (now, dt) => {
      const T = tgt.current; const a = dt ? Math.min(1, dt * 1.8) : 1; let delta = 0;
      ['ov', 'rain', 'snow', 'warm'].forEach((k) => { const d = T[k] - cur[k]; cur[k] += d * a; delta += Math.abs(d); });
      /* natt: tidsstyrt overgang (2,6 s) — solen synker i en bue og blir borte bak horisonten, månen stiger, skumringsglød midtveis */
      if (!tw.current || tw.current.to !== T.night) tw.current = { from: cur.night, to: T.night, t0: now };
      { const p = reduce ? 1 : Math.min(1, (now - tw.current.t0) / 2600), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        cur.night = dt === 0 && p === 0 && cur.night === T.night ? T.night : tw.current.from + (tw.current.to - tw.current.from) * e; if (p < 1) delta += .1; }
      { const n = cur.night, hzz = cur.hz == null ? .45 : cur.hz;
        cur.sx = .17 - .2 * n; cur.sy = .155 + (hzz + .14 - .155) * Math.pow(n, 1.25);
        cur.mx = .97 - .15 * n; cur.my = hzz + .12 - (hzz + .12 - .155) * (1 - Math.pow(1 - n, 2));
        cur.sw = Math.pow(Math.sin(Math.PI * n), 1.4) * (tw.current.from !== tw.current.to ? 1 : 0); }
      for (let i = 0; i < 3; i++) { const d = T.g[i] - cur.g[i]; cur.g[i] += d * a; delta += Math.abs(d); }
      const hzT = Math.min(.6, (ftRef.current + 150) / (cssH || 844)); if (cur.hz == null) cur.hz = hzT; const dh = hzT - cur.hz; cur.hz += dh * a; delta += Math.abs(dh) * 4;
      moving = delta > .004;
      gl.uniform1f(U.u_t, ((now - t0) / 1000) % 3600);
      gl.uniform1f(U.u_night, cur.night); gl.uniform1f(U.u_ov, cur.ov); gl.uniform1f(U.u_rain, cur.rain); gl.uniform1f(U.u_snow, cur.snow);
      gl.uniform1f(U.u_warm, cur.warm); gl.uniform2f(U.u_sun, cur.sx, cur.sy); gl.uniform2f(U.u_moon, cur.mx, cur.my); gl.uniform1f(U.u_sw, cur.sw || 0); gl.uniform3f(U.u_ground, cur.g[0], cur.g[1], cur.g[2]);
      gl.uniform1f(U.u_hz, cur.hz); gl.uniform1f(U.u_hd, hdRef.current ? 1 : 0); curRef.current = cur;
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const T = tgt.current; const busy = moving || T.rain || T.snow;
      if (now - last < (busy || cur.night > .5 ? 33 : 50) - 4) return;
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
      {ok && <FiStars curRef={curRef} hdRef={hdRef} />}
    </div>
  );
}

Object.assign(window, { FiSky });
