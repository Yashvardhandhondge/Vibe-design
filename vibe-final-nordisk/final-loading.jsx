/* Lasting i Vibe Final — to uavhengige mønstre, testes via tweaks:
   FiLoader   – fullskjerm logo-lasting (Tegnes · Pust · Bane). Den ekte logoen tegnes i lys, puster eller får lys i bane.
   FiSkeleton – rolig skeleton for skjermer (Lysbølge · Pust · Aurora). Layout: home · grid · list.
   Begge kaller onReveal når innholdet under skal lande, og onDone når de har oppløst seg. */
const FL_EASE = 'cubic-bezier(.42,0,.18,1)';

(function flStyles() {
  if (document.getElementById('fl-styles')) return;
  const s = document.createElement('style'); s.id = 'fl-styles';
  s.textContent = `
@property --flr{syntax:'<angle>';inherits:false;initial-value:400deg}
@property --fls{syntax:'<angle>';inherits:false;initial-value:0deg}
@keyframes flReveal{0%{--flr:0deg;opacity:1;transform:scale(.97)}44%{--flr:400deg;opacity:1;transform:scale(1)}80%{--flr:400deg;opacity:1;transform:scale(1)}96%,100%{--flr:400deg;opacity:0;transform:scale(.97)}}
@keyframes flHeadSweep{0%{--flr:0deg}44%,100%{--flr:400deg}}
@keyframes flHeadFade{0%{opacity:0}5%,36%{opacity:1}46%,100%{opacity:0}}
@keyframes flGloss{0%{opacity:0}44%{opacity:.5}100%{opacity:0}}
@keyframes flSpin{to{--fls:360deg}}
@keyframes flHalo{0%,100%{opacity:.45;transform:scale(.9)}50%{opacity:.9;transform:scale(1.08)}}
@keyframes flBreath{0%{transform:scale(.9)}44%{transform:scale(1.06)}100%{transform:scale(.9)}}
@keyframes flBreathHalo{0%{opacity:.3;transform:scale(.8)}44%{opacity:.95;transform:scale(1.18)}100%{opacity:.3;transform:scale(.8)}}
@keyframes flRipple{0%,44%{opacity:0;transform:scale(1)}52%{opacity:.5}100%{opacity:0;transform:scale(1.9)}}
@keyframes flWordIn{0%{opacity:0}6%,36%{opacity:1}46%,100%{opacity:0}}
@keyframes flWordOut{0%,46%{opacity:0}54%,90%{opacity:1}98%,100%{opacity:0}}
@keyframes flThread{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes flDrift{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(var(--dx),var(--dy)) scale(1.12)}}
@keyframes flRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.fl-reveal{animation:flReveal 5s ${FL_EASE} infinite}
.fl-head-sweep{animation:flHeadSweep 5s ${FL_EASE} infinite}
.fl-head-fade{opacity:0;animation:flHeadFade 5s ${FL_EASE} infinite}
.fl-gloss{opacity:0;animation:flGloss 8s ${FL_EASE} infinite}
.fl-spin{animation:flSpin 3.4s linear infinite}
.fl-halo{animation:flHalo 5.6s ${FL_EASE} infinite}
.fl-breath{animation:flBreath 8s ${FL_EASE} infinite}
.fl-breath-halo{animation:flBreathHalo 8s ${FL_EASE} infinite}
.fl-ripple{animation:flRipple 8s ${FL_EASE} infinite}
.fl-word-in{animation:flWordIn 8s ${FL_EASE} infinite}
.fl-word-out{animation:flWordOut 8s ${FL_EASE} infinite}
.fl-thread{animation:flThread 3s ${FL_EASE} both}
.fl-drift{animation:flDrift 16s ${FL_EASE} infinite}
.fl-rise{animation:flRise .9s ${FL_EASE} both}
@media (prefers-reduced-motion:reduce){.fl-anim{animation:none!important}}`;
  document.head.appendChild(s);
})();

/* ---- merket: den ekte VIBE-logoen (dag: blå, natt: lavendel). Alle effekter klippes til logoens form med mask-image. ---- */
function FlMark({ variant = 'Tegnes', night, size = 104 }) {
  const src = night ? (window.VIBE_MARK || 'assets/vibe-mark.png') : (window.VIBE_MARK_LIGHT || 'assets/vibe-logo.png');
  const url = `url("${src}")`;
  const fill = { position: 'absolute', inset: 0, backgroundImage: url, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' };
  /* lys klippet til logoen: logo ∩ gradient */
  const lit = (grad, bg) => ({ position: 'absolute', inset: 0, background: bg,
    WebkitMaskImage: url + ', ' + grad, maskImage: url + ', ' + grad, WebkitMaskSize: 'contain, 100% 100%', maskSize: 'contain, 100% 100%',
    WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center', WebkitMaskComposite: 'source-in', maskComposite: 'intersect' });
  const only = (grad) => ({ WebkitMaskImage: grad, maskImage: grad, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' });
  const glow = night ? 'drop-shadow(0 0 12px rgba(192,176,245,.5))' : 'drop-shadow(0 8px 16px rgba(46,90,170,.2))';
  const shine = night ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.9)';
  const reveal = 'conic-gradient(from -45deg, #000 calc(var(--flr) - 40deg), transparent var(--flr))';
  return (
    <div aria-hidden style={{ position: 'relative', width: size, height: size, filter: glow }}>
      {variant === 'Tegnes' && <>
        {/* logoen tegnes i lys med klokka fra øvre venstre spiss, hviler, oppløses og tegnes igjen */}
        <div className="fl-anim fl-reveal" style={Object.assign({}, fill, only(reveal))} />
        <div className="fl-anim fl-head-fade" style={{ position: 'absolute', inset: 0 }}>
          <div className="fl-anim fl-head-sweep" style={lit('conic-gradient(from -45deg, transparent calc(var(--flr) - 70deg), #000 calc(var(--flr) - 34deg), transparent calc(var(--flr) - 4deg))', shine)} />
        </div>
      </>}
      {variant === 'Pust' && <>
        <div style={fill} />
        <div className="fl-anim fl-gloss" style={lit('linear-gradient(#000,#000)', shine)} />
      </>}
      {variant === 'Bane' && <>
        {/* dempet logo; en lysbue går i bane rundt og tenner linjene den passerer */}
        <div style={Object.assign({}, fill, { opacity: night ? .32 : .26 })} />
        <div className="fl-anim fl-spin" style={Object.assign({}, fill, only('conic-gradient(from var(--fls), transparent 0deg 190deg, #000 320deg, #000 340deg, transparent 360deg)'))} />
        <div className="fl-anim fl-spin" style={lit('conic-gradient(from var(--fls), transparent 0deg 300deg, #000 336deg, transparent 352deg)', shine)} />
      </>}
    </div>
  );
}

const FL_BLOBS = [['#96E8D2', '-22%', '-8%', 78, '34px', '40px'], ['#C0B0F5', '38%', '58%', 86, '-40px', '-34px'], ['#B6D4F4', '46%', '-14%', 64, '-30px', '30px'], ['#E6B7E0', '-26%', '62%', 70, '40px', '-24px']];

function FiLoader({ variant = 'Tegnes', mode = 'day', duration = 3.5, onReveal, onDone }) {
  const night = mode === 'night';
  const [out, setOut] = React.useState(false);
  /* ut: merket flyr inn i orben på hjemmen (senter 104 px fra toppen, 32 px merke), bakgrunnen tones bort under */
  const rootRef = React.useRef(null), markRef = React.useRef(null), [fly, setFly] = React.useState(null);
  React.useEffect(() => {
    const t1 = setTimeout(() => {
      const r = rootRef.current && rootRef.current.getBoundingClientRect(), m = markRef.current && markRef.current.getBoundingClientRect();
      if (r && m && r.width) { const k = r.width / rootRef.current.offsetWidth || 1;
        setFly({ x: (r.left + r.width / 2 - (m.left + m.width / 2)) / k, y: (r.top + 104 * k - (m.top + m.height / 2)) / k }); }
      setOut(true); onReveal && onReveal(); }, duration * 1000);
    const t2 = setTimeout(() => onDone && onDone(), duration * 1000 + 1300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  const ink = night ? 'rgba(255,255,255,.88)' : '#2B2A6A', ink3 = night ? 'rgba(255,255,255,.6)' : 'rgba(43,42,106,.62)';
  const haloBg = night ? 'radial-gradient(circle, rgba(182,212,244,.32), rgba(192,176,245,.14) 45%, transparent 70%)' : 'radial-gradient(circle, rgba(182,212,244,.55), rgba(150,232,210,.2) 45%, transparent 70%)';
  return (
    <div ref={rootRef} role="status" aria-label={tr('Laster VIBE', 'Loading VIBE')} style={{ position: 'absolute', inset: 0, zIndex: 90, overflow: 'hidden', pointerEvents: out ? 'none' : 'auto' }}>
      <div style={{ position: 'absolute', inset: 0, background: night ? 'linear-gradient(180deg,#0E1230 0%,#191540 100%)' : 'linear-gradient(180deg,#F3F5FB 0%,#F1EEFA 100%)', opacity: out ? 0 : 1, transition: `opacity .85s ${FL_EASE} .2s` }}>
      {FL_BLOBS.map(([c, l, t, s, dx, dy], i) => <div key={i} className="fl-anim fl-drift" style={{ position: 'absolute', left: l, top: t, width: s + '%', aspectRatio: '1', borderRadius: '50%',
        background: `radial-gradient(circle, ${c} 0%, transparent 66%)`, opacity: night ? .22 : .55, '--dx': dx, '--dy': dy, animationDelay: -i * 4 + 's' }} />)}
      </div>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div ref={markRef} style={{ position: 'relative', width: 104, height: 104, display: 'grid', placeItems: 'center',
          transform: out && fly ? `translate3d(${fly.x}px,${fly.y}px,0) scale(.31)` : 'none', opacity: out ? 0 : 1,
          transition: out ? `transform 1.05s cubic-bezier(.65,0,.25,1), opacity .4s ${FL_EASE} .75s` : 'none', willChange: 'transform' }}><div className="fl-rise" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
          <div className={'fl-anim ' + (variant === 'Pust' ? 'fl-breath-halo' : 'fl-halo')} style={{ position: 'absolute', inset: -46, borderRadius: '50%', background: haloBg }} />
          {variant === 'Pust' && <div className="fl-anim fl-ripple" style={{ position: 'absolute', inset: 4, borderRadius: '50%', opacity: 0,
            boxShadow: night ? '0 0 0 1px rgba(182,212,244,.5), 0 0 18px rgba(182,212,244,.3)' : '0 0 0 1px rgba(47,109,176,.28), 0 0 18px rgba(182,212,244,.6)' }} />}
          <div className={variant === 'Pust' ? 'fl-anim fl-breath' : undefined} style={{ position: 'relative' }}><FlMark variant={variant} night={night} /></div>
        </div></div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: out ? 0 : 1, transform: out ? 'translateY(10px)' : 'none', transition: `opacity .4s ${FL_EASE}, transform .6s ${FL_EASE}` }}>
        <div className="fl-rise" style={{ marginTop: 28, fontFamily: 'var(--font-mark)', fontWeight: 400, fontSize: 13, letterSpacing: '.5em', paddingLeft: '.5em', color: ink, whiteSpace: 'nowrap', animationDelay: '.35s' }}>VIBE</div>
        {variant === 'Pust'
          ? <div className="fl-rise" style={{ position: 'relative', marginTop: 16, height: 16, width: 160, animationDelay: '.6s' }}>
              {[['fl-word-in', 1, tr('pust inn', 'breathe in')], ['fl-word-out', 0, tr('pust ut', 'breathe out')]].map(([c, o, w]) => (
                <span key={c} className={'fl-anim ' + c} style={{ position: 'absolute', inset: 0, textAlign: 'center', opacity: o, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', letterSpacing: '.16em', color: ink3, whiteSpace: 'nowrap' }}>{w}</span>))}
            </div>
          : <div className="fl-rise" style={{ marginTop: 18, width: 56, height: 2, borderRadius: 1, overflow: 'hidden', background: night ? 'rgba(255,255,255,.12)' : 'rgba(43,42,106,.1)', animationDelay: '.6s' }}>
              <div className="fl-anim fl-thread" style={{ height: '100%', background: 'linear-gradient(90deg,#96E8D2,#B6D4F4,#C0B0F5)', boxShadow: '0 0 8px rgba(192,176,245,.8)', transformOrigin: 'left', animationDuration: duration + 's' }} />
            </div>}
        </div>
      </div>
    </div>
  );
}

/* ---- skeleton ----
   Én lyskilde for hele skjermen, kjørt på GPU (kun transform/opacity): hvert felt har et lysbånd i skjermbredde,
   forskjøvet med feltets målte x-posisjon, og en liten forsinkelse etter y-posisjon — så lyset glir som én skrå bølge.
   Feltene lander forskjøvet ovenfra og ned, og oppløses i samme rekkefølge når innholdet kommer. */
const FL_SINE = 'cubic-bezier(.45,.05,.55,.95)';
(function flSkStyles() {
  if (document.getElementById('fl-sk-styles')) return;
  const s = document.createElement('style'); s.id = 'fl-sk-styles';
  s.textContent = `
@keyframes flBand{0%{transform:translate3d(-100%,0,0)}64%,100%{transform:translate3d(170%,0,0)}}
@keyframes flGlow{0%,100%{opacity:0}50%{opacity:1}}
@keyframes flBoneIn{from{opacity:0;transform:translate3d(0,6px,0) scale(.985)}to{opacity:1;transform:none}}
@keyframes flBoneOut{from{opacity:1;transform:none}to{opacity:0;transform:translate3d(0,-3px,0) scale(.99)}}
.fl-band{animation:flBand 3s ${FL_SINE} infinite both;will-change:transform;backface-visibility:hidden}
.fl-glow{animation:flGlow 3.4s ${FL_SINE} infinite both;will-change:opacity}
.fl-bone-in{animation:flBoneIn .8s ${FL_EASE} both}
.fl-bone-out{animation:flBoneOut .5s ${FL_EASE} both}
@media (prefers-reduced-motion:reduce){.fl-band,.fl-glow{animation:none!important;opacity:0}.fl-bone-in,.fl-bone-out{animation:none!important}}`;
  document.head.appendChild(s);
})();

function FlBone({ w = '100%', h = 14, r = 10, i = 0, v, night, out, style }) {
  const base = v === 'Pust' ? (night ? 'rgba(255,255,255,.05)' : 'rgba(255,255,255,.38)') : (night ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.44)');
  const edge = night ? 'inset 0 0 0 1px rgba(255,255,255,.05)' : 'inset 0 0 0 1px rgba(255,255,255,.55), 0 10px 26px -20px rgba(60,70,140,.28)';
  const a = night ? .18 : .6, hl = night ? 'rgba(255,255,255,.13)' : 'rgba(255,255,255,.92)';
  const band = v === 'Aurora'
    ? { width: '80%', background: `linear-gradient(90deg, transparent, rgba(150,232,210,${a}) 28%, rgba(182,212,244,${a}) 50%, rgba(192,176,245,${a}) 70%, rgba(230,183,224,${a * .8}) 82%, transparent)`, animationDuration: '4s' }
    : { width: '58%', background: `linear-gradient(90deg, transparent, ${hl} 50%, transparent)` };
  return (
    <div data-bone="" className={out ? 'fl-bone-out' : 'fl-bone-in'} style={Object.assign({ position: 'relative', overflow: 'hidden', width: w, height: h, borderRadius: r, flex: '0 0 auto',
      background: base, boxShadow: edge, isolation: 'isolate', animationDelay: (out ? i * .022 : i * .04) + 's' }, style)}>
      {v === 'Pust'
        ? <span aria-hidden className="fl-glow" style={{ position: 'absolute', inset: 0, background: night ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.5)', animationDelay: 'calc(var(--yn, 0) * 1.2s)' }} />
        : <span aria-hidden style={{ position: 'absolute', top: 0, bottom: 0, left: 'calc(var(--ox, 0px) * -1)', width: 'var(--W, 390px)' }}>
            <span className="fl-band" style={Object.assign({ position: 'absolute', top: 0, bottom: 0, left: 0, animationDelay: 'calc(var(--yn, 0) * .75s)' }, band)} />
          </span>}
    </div>
  );
}

function FiSkeleton({ kind = 'list', variant = 'Lysbølge', mode = 'day', duration = 1.4, onReveal, onDone }) {
  const night = mode === 'night';
  const [out, setOut] = React.useState(false);
  const rootRef = React.useRef(null);
  React.useLayoutEffect(() => {
    const root = rootRef.current; if (!root) return;
    const measure = () => {
      const H = root.clientHeight || 1; root.style.setProperty('--W', root.clientWidth + 'px');
      root.querySelectorAll('[data-bone]').forEach(el => {
        let x = 0, y = 0, n = el;
        while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
        el.style.setProperty('--ox', x + 'px'); el.style.setProperty('--yn', (y / H).toFixed(3));
      });
    };
    measure();
    const ro = window.ResizeObserver ? new ResizeObserver(measure) : null; ro && ro.observe(root);
    return () => ro && ro.disconnect();
  }, []);
  React.useEffect(() => {
    const t1 = setTimeout(() => { setOut(true); onReveal && onReveal(); }, duration * 1000);
    const t2 = setTimeout(() => onDone && onDone(), duration * 1000 + 900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  let k = 0;
  const B = (p) => <FlBone key={k} i={k++} v={variant} night={night} out={out} {...p} />;
  const row = { display: 'flex', gap: 14, alignItems: 'center' };
  const listRow = () => <div key={'r' + k} style={row}>{B({ w: 54, h: 54, r: 18 })}<div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 9 }}>{B({ w: '58%', h: 12, r: 6 })}{B({ w: '34%', h: 9, r: 5 })}</div></div>;
  let body;
  if (kind === 'home') body = <>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>{B({ w: 104, h: 10, r: 5 })}{B({ w: 212, h: 26, r: 13 })}</div>
    <div style={{ display: 'grid', placeItems: 'center', padding: '4px 0' }}>{B({ w: 168, h: 168, r: 84 })}</div>
    {B({ w: 132, h: 12, r: 6 })}
    <div style={{ display: 'flex', gap: 12 }}>{B({ w: 152, h: 188, r: 26 })}{B({ w: 152, h: 188, r: 26 })}{B({ w: 152, h: 188, r: 26 })}</div>
    {B({ w: 116, h: 12, r: 6 })}
    {listRow()}{listRow()}
  </>;
  else if (kind === 'grid') body = <>
    {B({ w: 132, h: 26, r: 13 })}
    {B({ h: 46, r: 23 })}
    <div style={{ display: 'flex', gap: 8 }}>{[62, 54, 74, 58, 68].map(w => B({ w, h: 30, r: 15 }))}</div>
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 12 }}>{[0, 1, 2, 3, 4, 5].map(() => B({ h: 156, r: 24 }))}</div>
  </>;
  else body = <>
    <div style={row}>{B({ w: 40, h: 40, r: 20 })}</div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>{B({ w: 178, h: 26, r: 13 })}{B({ w: 232, h: 10, r: 5 })}</div>
    {B({ h: 192, r: 28 })}
    {listRow()}{listRow()}{listRow()}{listRow()}
  </>;
  return (
    <div ref={rootRef} aria-busy="true" aria-label={tr('Laster', 'Loading')} className="fl-sk-root" style={{ position: 'absolute', inset: 0, zIndex: 2, overflow: 'hidden', padding: '70px 22px 0',
      boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20,
      opacity: out ? 0 : 1, transition: `opacity .5s ${FL_EASE} .35s`, pointerEvents: out ? 'none' : 'auto' }}>
      {body}
    </div>
  );
}

Object.assign(window, { FiLoader, FiSkeleton, FlMark, FlBone });
