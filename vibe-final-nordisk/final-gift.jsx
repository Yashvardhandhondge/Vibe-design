/* ============================================================
   VIBE Final — «Gi VIBE i gave» (1/2): gaven, giverflyten, «Mine gaver», deleark og kort.
   Et medlem gir noen 14 dager med VIBE. Ingen betaling, ingenting fornyes, ingen belønning.
   Tilstand: tweaks (window.FGI_TW) + et lite lager for gavene som sendes i økten.
   ============================================================ */
const FGI_E = 'cubic-bezier(.42,0,.18,1)';
const FGI_ARR = 'cubic-bezier(.34,1.3,.5,1)';
const FGI_RM = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FGI_CODE = 'VIBE-7K3M-Q9TX';
const FGI_LINK = 'https://vibe.no/gave/' + FGI_CODE;
const FGI_RIB = 'linear-gradient(135deg, #F6B17A 0%, #E6B7E0 46%, #C0B0F5 100%)';
const FGI_SEED = {
  '3': [],
  '1': [{ id: 's1', date: ['12. november', '12 November'], status: 'open' }, { id: 's2', date: ['2. november', '2 November'], status: 'taken' }],
  '0': [{ id: 's1', date: ['12. november', '12 November'], status: 'open' }, { id: 's2', date: ['2. november', '2 November'], status: 'taken' }, { id: 's3', date: ['14. oktober', '14 October'], status: 'expired' }],
};
const FGI = { ui: null, toast: null, sent: [], over: {}, flip: null, notify: false, pending: false, subs: new Set(), n: 0 };

if (typeof document !== 'undefined' && !document.getElementById('fgi-css')) {
  const st = document.createElement('style'); st.id = 'fgi-css';
  st.textContent = `@keyframes fgiBreath{0%{transform:scale(.97);animation-timing-function:cubic-bezier(.42,0,.18,1)}43%{transform:scale(1.035);animation-timing-function:cubic-bezier(.42,0,.18,1)}100%{transform:scale(.97)}}
@keyframes fgiHalo{0%{transform:scale(.9);opacity:.55;animation-timing-function:cubic-bezier(.42,0,.18,1)}43%{transform:scale(1.12);opacity:1;animation-timing-function:cubic-bezier(.42,0,.18,1)}100%{transform:scale(.9);opacity:.55}}
@keyframes fgiRise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes fgiFade{from{opacity:0}to{opacity:1}}
@keyframes fgiDrop{0%{opacity:0;transform:translateY(-26px) scale(.7)}100%{opacity:1;transform:none}}
@keyframes fgiSheet{from{transform:translateY(104%)}to{transform:none}}
.fgi-breath{animation:fgiBreath 7s infinite}.fgi-halo{animation:fgiHalo 7s infinite}
.fgi-btn{outline:none;-webkit-tap-highlight-color:transparent}
@media (prefers-reduced-motion: reduce){.fgi-breath,.fgi-halo{animation:none}}`;
  document.head.appendChild(st);
}

/* ---------- tilstand ---------- */
function fgiTw() { const t = (typeof window !== 'undefined' && window.FGI_TW) || {}; return { role: t.role || 'giver', left: String(t.left != null ? t.left : '3'), recv: t.recv || 'ny bruker', period: t.period || 'ikke startet', card: t.card || 'vist' }; }
function fgiEmit() { FGI.subs.forEach(f => f()); }
function useFgi() { const [, f] = React.useState(0); React.useEffect(() => { const fn = () => f(n => n + 1); FGI.subs.add(fn); return () => FGI.subs.delete(fn); }, []); return FGI; }
function fgiGifts() { return [...FGI.sent, ...(FGI_SEED[fgiTw().left] || [])].map(g => ({ ...g, status: FGI.over[g.id] || g.status })); }
function fgiLeft() { const gone = FGI.sent.filter(g => (FGI.over[g.id] || g.status) !== 'withdrawn').length; const back = (FGI_SEED[fgiTw().left] || []).filter(g => FGI.over[g.id] === 'withdrawn').length; return Math.max(0, (parseInt(fgiTw().left, 10) || 0) - gone + back); }
function fgiCanGive() { const t = fgiTw(); return t.role === 'giver' && t.period !== 'aktiv'; }
function fgiCanRedeem() { return fgiTw().period !== 'aktiv'; }
function fgiUi(u) { FGI.ui = u ? { ...u, k: ++FGI.n } : null; fgiEmit(); }
function fgiToast(text, dest) { FGI.toast = { text, dest, k: ++FGI.n }; fgiEmit(); }
function fgiAdd() { const g = { id: 'n' + (++FGI.n), date: ['16. november', '16 November'], status: 'open', fresh: true }; FGI.sent = [g, ...FGI.sent]; fgiEmit(); return g; }
function fgiSet(id, status) { FGI.over = { ...FGI.over, [id]: status }; fgiEmit(); }
function fgiOpenGive(el) {
  if (fgiLeft() <= 0) return false;
  let from = null; const host = document.querySelector('[data-fgi-host]');
  if (el && host) { const r = el.getBoundingClientRect(), h = host.getBoundingClientRect(), k = h.width / host.offsetWidth || 1; from = { x: (r.left - h.left) / k, y: (r.top - h.top) / k, w: r.width / k, h: r.height / k }; }
  fgiUi({ kind: 'give', from }); return true;
}
function fgiOpenRecv(step, fromLogin) { fgiUi({ kind: 'recv', step: step || 'web', fromLogin: !!fromLogin }); }
function fgiOpenCode(fromLogin) { fgiUi({ kind: 'code', fromLogin: !!fromLogin }); }
/* mottakeren har tatt imot: giverens siste åpne gave skifter status neste gang giveren ser den */
function fgiAccepted() { const g = fgiGifts().find(x => x.status === 'open'); if (g) { FGI.flip = g.id; FGI.notify = true; } }
function fgiGiverBack() { if (FGI.notify) { FGI.notify = false; fgiToast(tr('Gaven din er tatt imot', 'Your gift has been received'), 'gifts'); } }
const fgiStatus = (s) => ({ open: tr('Ikke tatt imot', 'Not received yet'), taken: tr('Tatt imot', 'Received'), expired: tr('Utløpt', 'Expired'), withdrawn: tr('Trukket tilbake', 'Withdrawn') })[s];
const fgiMsg = () => tr('Jeg vil gi deg 14 dager med VIBE. Ta imot gaven her: ', 'I want to give you 14 days of VIBE. Receive the gift here: ') + FGI_LINK;

/* ---------- gaven: eske, lokk og sløyfe. open 0 = lukket, 1 = åpen (lokket løftes og løses opp, lyset stiger) ---------- */
function FgiGift({ size = 200, open = 0, breathe, once, lidStay, style }) {
  const S = size; const o = Math.max(0, Math.min(1, open)); const lidO = lidStay ? 1 : 1 - Math.max(0, (o - .4) / .6);
  const mv = FGI_RM ? `opacity .8s ${FGI_E}` : `transform 2.2s ${FGI_E}, opacity 1.8s ${FGI_E}`;
  const band = (extra) => <span style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '17%', marginLeft: '-8.5%', background: FGI_RIB, boxShadow: `inset ${S * .008}px 0 0 #ffffff80`, ...extra }} />;
  const loop = (side) => <span style={{ position: 'absolute', bottom: '78%', [side]: '25%', width: '27%', height: '120%', borderRadius: '62% 62% 55% 55% / 68% 68% 46% 46%', background: FGI_RIB,
    transform: `rotate(${side === 'left' ? -38 : 38}deg)`, transformOrigin: side === 'left' ? '100% 100%' : '0 100%', boxShadow: `inset 0 ${S * .012}px 0 #ffffff99, inset 0 ${-S * .02}px ${S * .03}px #8E6FD040, 0 ${S * .02}px ${S * .04}px ${-S * .015}px #6e58b880` }} />;
  return (
    <div aria-hidden data-fi-keep="" style={{ position: 'relative', width: S, height: S, flex: '0 0 auto', ...style }}>
      <div className={breathe && !once ? 'fgi-breath' : ''} style={{ position: 'absolute', inset: 0, animation: once && !FGI_RM ? 'fgiBreath 7s 1 both' : undefined }}>
        <span style={{ position: 'absolute', left: '50%', top: '44%', width: S * 1.7, height: S * 1.7, margin: `${-S * .85}px 0 0 ${-S * .85}px`, borderRadius: '50%', pointerEvents: 'none',
          background: 'radial-gradient(closest-side, #ffffffeb, #E6B7E073 34%, #C0B0F547 58%, #96E8D200)', opacity: o, transform: FGI_RM ? 'none' : `scale(${.35 + .65 * o})`, transition: mv }} />
        <span style={{ position: 'absolute', left: '15%', right: '15%', bottom: '3%', height: '11%', borderRadius: '50%', background: 'radial-gradient(closest-side, #5a468c57, #5a468c00)' }} />
        <span style={{ position: 'absolute', left: '14%', right: '14%', top: '42%', bottom: '10%', borderRadius: S * .1, overflow: 'hidden', background: 'linear-gradient(160deg, #FFFFFF 0%, #F1ECFB 52%, #D9CFF2 100%)',
          boxShadow: `0 ${S * .1}px ${S * .16}px ${-S * .07}px #8E6FD0b3, inset 0 ${S * .012}px 0 #fff, inset 0 ${-S * .03}px ${S * .05}px #8E6FD038` }}>
          <span style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '38%', background: 'linear-gradient(90deg, #8E6FD000, #6E58B838)' }} />
          <span style={{ position: 'absolute', top: 0, bottom: 0, left: '-30%', width: '52%', background: 'linear-gradient(105deg, #ffffff00 30%, #ffffffc2 50%, #ffffff00 70%)', opacity: .7 }} />
          {band()}
          <span style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '18%', background: 'linear-gradient(to bottom, #5a468c40, #5a468c00)' }} />
          <span style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '70%', background: 'linear-gradient(to bottom, #ffffff, #ffffff00)', opacity: o, transition: mv }} />
        </span>
        {lidStay && <span style={{ position: 'absolute', left: '22%', right: '22%', top: '10%', height: '36%', borderRadius: '45% 45% 12% 12%', pointerEvents: 'none', transformOrigin: '50% 100%',
          background: 'linear-gradient(to top, #ffffffeb 0%, #F6EEFDb3 38%, #E6B7E000 100%)', filter: `blur(${S * .03}px)`, opacity: o, transform: `scaleY(${.25 + .75 * o})`, transition: `transform 1.4s ${FGI_E} .15s, opacity 1s ${FGI_E} .1s` }} />}
        <span style={{ position: 'absolute', left: '9%', right: '9%', top: '27%', height: '18%', opacity: lidO,
          transform: FGI_RM ? 'none' : lidStay ? `translate3d(${o * S * .05}px, ${-o * S * .44}px, 0) rotate(${-o * 13}deg)` : `translateY(${-o * S * .36}px) rotate(${-o * 10}deg)`,
          transition: lidStay && !FGI_RM ? `transform 1.5s cubic-bezier(.3,1.32,.45,1), opacity .6s ${FGI_E}` : mv }}>
          <span className={lidStay && o >= 1 && breathe ? 'fgi-float' : ''} style={{ position: 'absolute', inset: 0 }}>
          <span style={{ position: 'absolute', inset: 0, borderRadius: S * .065, overflow: 'hidden', background: 'linear-gradient(160deg, #FFFFFF 0%, #F4F0FC 55%, #E2D9F5 100%)',
            boxShadow: `0 ${S * .045}px ${S * .07}px ${-S * .03}px #6e58b899, inset 0 ${S * .012}px 0 #fff, inset 0 ${-S * .015}px ${S * .03}px #8E6FD02e` }}>
            <span style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '42%', background: 'linear-gradient(to bottom, #ffffff, #ffffff00)' }} />
            <span style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '34%', background: 'linear-gradient(90deg, #8E6FD000, #6E58B830)' }} />
            {band()}</span>
          {loop('left')}{loop('right')}
          <span style={{ position: 'absolute', left: '50%', bottom: '74%', width: '13%', height: '62%', marginLeft: '-6.5%', borderRadius: S * .03, background: FGI_RIB, boxShadow: `inset 0 ${S * .01}px 0 #ffffffb3, 0 ${S * .015}px ${S * .03}px ${-S * .01}px #6e58b899` }} />
          </span>
        </span>
      </div>
    </div>
  );
}

/* ---------- felles form ---------- */
const fgiBack = { position: 'absolute', inset: 0, background: 'transparent' };
const fgiCta = { width: '100%', height: 56, border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
  background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', whiteSpace: 'nowrap',
  boxShadow: '0 20px 34px -14px #8E6FD0, 0 6px 14px -6px rgba(43,42,106,.35), inset 0 1.5px 0 rgba(255,255,255,.5), inset 0 -3px 6px rgba(60,40,120,.18)' };
const fgiPuck = (s) => ({ width: s, height: s, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', cursor: 'pointer', padding: 0, border: 'none', color: 'var(--fi-back-ink, var(--ink))',
  background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', boxShadow: '0 10px 18px -8px rgba(142,111,208,.7), 0 2px 5px rgba(16,28,60,.14), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(142,111,208,.2)' });
const fgiGlass = { background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
  boxShadow: '0 22px 38px -22px color-mix(in srgb, var(--brand-violet) 70%, transparent), 0 8px 18px -12px rgba(16,28,60,.28), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' };
const FgiX = ({ s = 16 }) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>;
const fgiRise = (d) => ({ animation: FGI_RM ? `fgiFade .6s ${FGI_E} ${d}s both` : `fgiRise .8s ${FGI_E} ${d}s both` });

/* ---------- kortet på profilen: gaven løftes ut over kanten, lag i dybde som følger fingeren ---------- */
if (typeof document !== 'undefined' && !document.getElementById('fgi-css2')) {
  const st = document.createElement('style'); st.id = 'fgi-css2';
  st.textContent = `@keyframes fgiFloat{0%{transform:translateY(2px) rotate(-2deg);animation-timing-function:cubic-bezier(.42,0,.18,1)}43%{transform:translateY(-6px) rotate(2deg);animation-timing-function:cubic-bezier(.42,0,.18,1)}100%{transform:translateY(2px) rotate(-2deg)}}
@keyframes fgiShade{0%{transform:scale(1);opacity:.75;animation-timing-function:cubic-bezier(.42,0,.18,1)}43%{transform:scale(.78);opacity:.45;animation-timing-function:cubic-bezier(.42,0,.18,1)}100%{transform:scale(1);opacity:.75}}
@keyframes fgiDriftA{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(26px,10px,0) scale(1.12)}}
@keyframes fgiDriftB{0%,100%{transform:translate3d(0,0,0) scale(1.05)}50%{transform:translate3d(-30px,-8px,0) scale(.94)}}
@keyframes fgiDriftC{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(12px,-14px,0)}}
@keyframes fgiSweep{0%,58%{transform:translateX(-160%) skewX(-18deg)}100%{transform:translateX(420%) skewX(-18deg)}}
.fgi-float{animation:fgiFloat 7s infinite}.fgi-shade{animation:fgiShade 7s infinite}
.fgi-da{animation:fgiDriftA 17s ease-in-out infinite}.fgi-db{animation:fgiDriftB 21s ease-in-out infinite}.fgi-dc{animation:fgiDriftC 13s ease-in-out infinite}.fgi-sweep{animation:fgiSweep 7.5s cubic-bezier(.42,0,.18,1) infinite}
@media (prefers-reduced-motion: reduce){.fgi-float,.fgi-shade,.fgi-da,.fgi-db,.fgi-dc,.fgi-sweep{animation:none}}`;
  document.head.appendChild(st);
}
function FgiProfileCard({ style }) {
  useFgi(); const t = fgiTw(); const ic = React.useRef(null); const card = React.useRef(null); const raf = React.useRef(0);
  const [leaving, setLeaving] = React.useState(false);
  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);
  if (t.card !== 'vist' || !fgiCanGive() || fgiLeft() <= 0) return null;
  const close = () => { setLeaving(true); setTimeout(() => window.__ftSetTweak && window.__ftSetTweak('gaveKort', 'lukket'), FGI_RM ? 200 : 560); };
  const lifting = !!(FGI.ui && FGI.ui.kind === 'give');
  /* dybde: lagene forskyves ulikt etter fingeren (ingen 3D-rotasjon, så det hakker ikke) */
  const tilt = (e) => { if (FGI_RM) return; const el = card.current; if (!el) return; const r = el.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2)), y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - .5) * 2));
    cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(() => { el.style.setProperty('--fx', x.toFixed(3)); el.style.setProperty('--fy', y.toFixed(3)); }); };
  const rest = () => { cancelAnimationFrame(raf.current); const el = card.current; if (!el) return; el.style.setProperty('--fx', '0'); el.style.setProperty('--fy', '0'); };
  const par = (kx, ky) => ({ transform: `translate3d(calc(var(--fx, 0) * ${kx}px), calc(var(--fy, 0) * ${ky}px), 0)`, transition: 'transform 1.1s cubic-bezier(.22,1,.36,1)' });
  const blob = (cls, l, tp, w, c) => <span className={cls} style={{ position: 'absolute', left: l, top: tp, width: w, height: w, borderRadius: '50%', background: `radial-gradient(closest-side, ${c}, ${c.slice(0, 7)}00)` }} />;
  return (
    <div style={{ display: 'grid', gridTemplateRows: leaving ? '0fr' : '1fr', opacity: leaving ? 0 : 1, transform: leaving && !FGI_RM ? 'scale(.97)' : 'none', transition: `grid-template-rows .55s ${FGI_E}, opacity .45s ${FGI_E}, transform .55s ${FGI_E}`, ...style }}>
      <div style={{ overflow: leaving ? 'hidden' : 'visible', minHeight: 0, margin: '0 -14px', padding: '44px 14px 26px' }}>
        <div ref={card} onPointerMove={tilt} onPointerLeave={rest} onPointerCancel={rest} data-fi-keep="" style={{ position: 'relative', borderRadius: 28, padding: '60px 16px 16px', textAlign: 'center', ...fgiRise(.05),
          background: 'linear-gradient(125deg, #F1D3F3 0%, #DDD9FB 30%, #CFE7F5 58%, #D2F1E4 80%, #F4EFCB 100%)',
          boxShadow: '0 32px 52px -26px #8E6FD0d9, 0 12px 24px -14px #101c3c4d, 0 2px 6px #101c3c14, inset 0 1.5px 0 #ffffffe6, inset 0 -3px 8px #8E6FD026, inset 0 0 0 1px #ffffff8c' }}>
          {/* bakerste lag: nordlys som driver sakte, lys som følger fingeren, glans som går over */}
          <div aria-hidden data-fi-keep="" style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', overflow: 'hidden', pointerEvents: 'none' }}>
            <div style={{ position: 'absolute', inset: '-20%', ...par(-12, -8) }}>
              {blob('fgi-da', '-6%', '4%', 210, '#E6B7E0b3')}{blob('fgi-db', '52%', '-18%', 230, '#96E8D299')}{blob('fgi-dc', '30%', '48%', 200, '#C0B0F5a6')}
            </div>
            <span style={{ position: 'absolute', left: '50%', top: '30%', width: 240, height: 240, margin: '-120px 0 0 -120px', borderRadius: '50%', background: 'radial-gradient(closest-side, #ffffffb3, #ffffff00)', ...par(70, 40) }} />
            <span className="fgi-sweep" style={{ position: 'absolute', top: '-20%', bottom: '-20%', left: 0, width: '28%', background: 'linear-gradient(100deg, #ffffff00, #ffffff8c 50%, #ffffff00)' }} />
            <span style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', background: 'linear-gradient(to bottom, #ffffff59, #ffffff00 38%)' }} />
          </div>
          <button onClick={close} aria-label={tr('Lukk', 'Close')} className="vibe-press fgi-btn" style={{ position: 'absolute', top: 8, right: 8, width: 44, height: 44, border: 'none', background: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', color: '#3B3C51', zIndex: 2 }}><FgiX s={15} /></button>

          {/* gaven: løftet ut over kanten, flyter i pustetempo */}
          <div style={{ position: 'absolute', left: '50%', top: -46, width: 104, height: 104, marginLeft: -52, pointerEvents: 'none', ...par(9, 6) }}>
            <span aria-hidden className="fgi-shade" data-fi-keep="" style={{ position: 'absolute', left: 18, right: 18, bottom: 2, height: 14, borderRadius: '50%', background: 'radial-gradient(closest-side, #6e58b866, #6e58b800)' }} />
            <span aria-hidden className="fgi-halo" data-fi-keep="" style={{ position: 'absolute', inset: -18, borderRadius: '50%', background: 'radial-gradient(closest-side, #ffffffd9, #E6B7E059 52%, #E6B7E000)' }} />
            <span ref={ic} className="fgi-float" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', opacity: lifting ? 0 : 1, transition: lifting ? `opacity .4s ${FGI_E}` : `opacity 1.2s ${FGI_E} .9s` }}><FgiGift size={104} /></span>
          </div>

          <div style={{ position: 'relative', ...par(3, 2) }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: '#1E2145' }}>{tr('Gi VIBE i gave', 'Give VIBE as a gift')}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: '#3B3C51', marginTop: 6, textWrap: 'balance' }}>{tr('Gi noen du er glad i 14 dager gratis VIBE', 'Give someone you care about 14 days of VIBE for free')}</div>
          </div>
          <button onClick={() => fgiOpenGive(ic.current)} className="vibe-press fgi-btn" data-fi-keep="" style={{ position: 'relative', width: '100%', height: 52, marginTop: 16, border: 'none', cursor: 'pointer', borderRadius: 999, overflow: 'hidden', color: '#1E2145',
            background: 'radial-gradient(120% 140% at 30% 0%, #FFFFFF 0%, #FAF8FE 55%, #EEE9FA 100%)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', whiteSpace: 'nowrap',
            boxShadow: '0 16px 26px -14px #6e58b8a6, 0 4px 10px -6px #101c3c33, inset 0 1.5px 0 #ffffff, inset 0 -3px 6px #8E6FD024' }}>
            <span aria-hidden className="fgi-sweep" style={{ position: 'absolute', top: '-30%', bottom: '-30%', left: 0, width: '22%', background: 'linear-gradient(100deg, #E6B7E000, #E6B7E059 50%, #E6B7E000)', animationDelay: '.6s' }} />
            <span style={{ position: 'relative' }}>{tr('Del VIBE', 'Share VIBE')}</span></button>
        </div>
      </div>
    </div>
  );
}

/* ---------- den faste raden på Medlemskap ---------- */
function FgiMemberRows({ nav, style }) {
  useFgi(); const ic = React.useRef(null);
  if (!fgiCanGive()) return null;
  const row = { display: 'flex', alignItems: 'center', gap: 13, width: '100%', minHeight: 58, padding: '8px 12px 8px 10px', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left' };
  const lbl = { flex: 1, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap' };
  return (
    <div style={{ ...fgiGlass, borderRadius: 22, padding: 4, ...style }}>
      <button onClick={() => { if (!fgiOpenGive(ic.current)) nav('gifts'); }} className="vibe-press fgi-btn" style={row}>
        <span ref={ic} style={{ ...fgiPuck(40), cursor: 'inherit' }}><FgiGift size={28} /></span><span style={lbl}>{tr('Gi VIBE i gave', 'Give VIBE as a gift')}</span><Icon name="chevron-right" size={18} color="var(--ink-3)" /></button>
      <button onClick={() => nav('gifts')} className="vibe-press fgi-btn" style={row}>
        <span style={{ ...fgiPuck(40), cursor: 'inherit' }}><Icon name="list" size={17} color="var(--nk-accent)" /></span><span style={lbl}>{tr('Mine gaver', 'My gifts')}</span><Icon name="chevron-right" size={18} color="var(--ink-3)" /></button>
    </div>
  );
}

/* ---------- «Mine gaver»: bare status og dato ---------- */
function FgiGifts({ onBack }) {
  useFgi(); const list = fgiGifts(); const none = fgiLeft() <= 0;
  React.useEffect(() => { if (!FGI.flip) return; const id = FGI.flip; const t = setTimeout(() => { FGI.flip = null; fgiSet(id, 'taken'); }, 1100); return () => clearTimeout(t); }, []);
  React.useEffect(() => { const t = setTimeout(() => { if (FGI.sent.some(g => g.fresh)) { FGI.sent = FGI.sent.map(g => ({ ...g, fresh: false })); } }, 2200); return () => clearTimeout(t); }, []);
  const act = { height: 44, padding: '0 16px', borderRadius: 22, border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, whiteSpace: 'nowrap' };
  return (
    <div data-screen-label="Mine gaver" style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div aria-hidden data-fi-keep="" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 360, pointerEvents: 'none', background: 'radial-gradient(80% 60% at 12% 0%, #E6B7E059, transparent 70%), radial-gradient(70% 55% at 96% 10%, #96E8D24d, transparent 70%)' }} />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '54px 20px 60px' }}>
        <BackBtn onClick={onBack} />
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', color: 'var(--ink)', marginTop: 20, ...fgiRise(.04) }}>{tr('Mine gaver', 'My gifts')}</div>
        {none && <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', margin: '10px 0 0', textWrap: 'pretty', ...fgiRise(.08) }}>{tr('Du har gitt bort gavene dine. Nye gaver kommer 16. november 2027.', 'You have given away your gifts. New gifts arrive on 16 November 2027.')}</p>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 22 }}>
          {list.length === 0 && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', ...fgiRise(.1) }}>{tr('Ingen gaver ennå.', 'No gifts yet.')}</div>}
          {list.map((g, i) => { const open = g.status === 'open'; return (
            <div key={g.id} style={{ ...fgiGlass, borderRadius: 24, padding: '12px 14px', ...fgiRise(.1 + i * .05) }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
                <span style={{ width: 52, height: 52, flex: '0 0 auto', display: 'grid', placeItems: 'center', opacity: g.status === 'expired' || g.status === 'withdrawn' ? .45 : 1, transition: `opacity .9s ${FGI_E}`,
                  animation: g.fresh && !FGI_RM ? `fgiDrop 1.1s ${FGI_ARR} .5s both` : 'none' }}><FgiGift size={50} open={g.status === 'taken' ? 1 : 0} /></span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr(g.date[0], g.date[1])}</div>
                  <div key={g.status} style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, marginTop: 4, whiteSpace: 'nowrap', color: g.status === 'taken' ? 'var(--nk-accent)' : 'var(--ink-2)', animation: `${FGI_RM ? 'fgiFade' : 'fgiRise'} .9s ${FGI_E} both` }}>{fgiStatus(g.status)}</div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0, transition: `grid-template-rows .6s ${FGI_E}, opacity .45s ${FGI_E}` }}>
                <div style={{ overflow: 'hidden', minHeight: 0 }}>
                  <div style={{ display: 'flex', gap: 8, paddingTop: 12 }}>
                    <button onClick={() => fgiUi({ kind: 'share' })} tabIndex={open ? 0 : -1} className="vibe-press fgi-btn" style={{ ...act, flex: 1, background: 'var(--grad-brand)', color: 'var(--on-brand)', boxShadow: '0 12px 22px -12px #8E6FD0, inset 0 1.5px 0 rgba(255,255,255,.5)' }}>{tr('Del igjen', 'Share again')}</button>
                    <button onClick={() => fgiSet(g.id, 'withdrawn')} tabIndex={open ? 0 : -1} className="vibe-press fgi-btn" style={{ ...act, flex: 1, background: 'color-mix(in srgb, var(--surface) 70%, transparent)', color: 'var(--ink)', boxShadow: 'inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo), 0 8px 16px -12px rgba(16,28,60,.3)' }}>{tr('Trekk tilbake', 'Withdraw')}</button>
                  </div>
                </div>
              </div>
            </div>); })}
        </div>
      </div>
    </div>
  );
}

/* ---------- telefonens eget deleark (tegnes av systemet, ikke i VIBEs formspråk) ---------- */
function FgiShare({ onDone }) {
  const [leaving, setLeaving] = React.useState(false);
  const night = typeof document !== 'undefined' && !!document.querySelector('.stage[data-vibe-mode="night"]');
  const C = night ? { bg: '#1c1c1e', card: '#2c2c2e', ink: '#ffffff', sub: '#98989f', line: '#3a3a3c' } : { bg: '#f2f2f7', card: '#ffffff', ink: '#000000', sub: '#6c6c70', line: '#e5e5ea' };
  const done = (shared) => { if (leaving) return; setLeaving(true); setTimeout(() => onDone(shared), FGI_RM ? 150 : 340); };
  const F = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", system-ui, sans-serif';
  const apps = [
    [tr('Meldinger', 'Messages'), '#34C759', <path key="p" d="M12 4.5c-4.4 0-8 2.9-8 6.5 0 2 1.1 3.800 2.900 5l-.7 3 3.200-1.800c.800.200 1.700.300 2.600.300 4.400 0 8-2.900 8-6.500s-3.600-6.500-8-6.500z" fill="#fff" />],
    [tr('E-post', 'Mail'), '#1E88F5', <g key="p" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><rect x="3.5" y="6" width="17" height="12" rx="2.4" /><path d="m4.5 8 7.5 5.5L19.500 8" /></g>],
    [tr('Notater', 'Notes'), '#FFCC00', <g key="p" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"><path d="M6 8h12M6 12h12M6 16h7" /></g>],
    [tr('Mer', 'More'), '#8E8E93', <g key="p" fill="#fff"><circle cx="6" cy="12" r="1.700" /><circle cx="12" cy="12" r="1.700" /><circle cx="18" cy="12" r="1.700" /></g>],
  ];
  return (
    <div data-fi-keep="" data-screen-label="Deleark" style={{ position: 'absolute', inset: 0, zIndex: 39, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', fontFamily: F, borderRadius: 'inherit', overflow: 'hidden' }}>
      <div onClick={() => done(false)} data-fi-keep="" style={{ position: 'absolute', inset: 0, background: '#00000059', opacity: leaving ? 0 : 1, transition: 'opacity .3s ease', animation: 'fgiFade .3s ease' }} />
      <div data-fi-keep="" style={{ position: 'relative', background: C.bg, borderRadius: '14px 14px 0 0', padding: '14px 16px 34px', transform: leaving ? 'translateY(104%)' : 'none', transition: 'transform .34s cubic-bezier(.32,.72,0,1)', animation: FGI_RM ? 'fgiFade .3s ease' : 'fgiSheet .42s cubic-bezier(.32,.72,0,1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <span data-fi-keep="" style={{ width: 40, height: 40, borderRadius: 9, background: '#ffffff', display: 'grid', placeItems: 'center', flex: '0 0 auto', boxShadow: '0 0 0 .5px #00000026' }}><img src={window.VIBE_MARK} alt="" style={{ width: 28, height: 28, objectFit: 'contain' }} /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 16, lineHeight: '24px', fontWeight: 500, color: C.ink, whiteSpace: 'nowrap' }}>VIBE</div>
            <div style={{ fontSize: 13, lineHeight: '20px', color: C.sub, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>vibe.no</div>
          </div>
          <button onClick={() => done(false)} aria-label={tr('Lukk', 'Close')} className="fgi-btn" data-fi-keep="" style={{ width: 30, height: 30, borderRadius: '50%', border: 'none', cursor: 'pointer', background: C.line, color: C.sub, display: 'grid', placeItems: 'center', padding: 0 }}><FgiX s={13} /></button>
        </div>
        <div data-fi-keep="" style={{ marginTop: 12, padding: '11px 13px', borderRadius: 12, background: C.card, fontSize: 16, lineHeight: '24px', color: C.ink, overflowWrap: 'anywhere' }}>{fgiMsg()}</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 6, marginTop: 16 }}>
          {apps.map(([l, c, g]) => (
            <button key={l} onClick={() => done(true)} className="fgi-btn" style={{ border: 'none', background: 'none', padding: 0, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, minWidth: 0 }}>
              <span data-fi-keep="" style={{ width: 60, height: 60, borderRadius: 14, background: c, display: 'grid', placeItems: 'center' }}><svg viewBox="0 0 24 24" width="34" height="34" aria-hidden>{g}</svg></span>
              <span style={{ fontSize: 13, lineHeight: '20px', color: C.ink, whiteSpace: 'nowrap' }}>{l}</span>
            </button>))}
        </div>
        <button onClick={() => done(true)} className="fgi-btn" data-fi-keep="" style={{ width: '100%', height: 52, marginTop: 18, padding: '0 16px', borderRadius: 12, border: 'none', cursor: 'pointer', background: C.card, color: C.ink, display: 'flex', alignItems: 'center', fontFamily: F, fontSize: 16, lineHeight: '24px' }}>
          <span style={{ flex: 1, textAlign: 'left' }}>{tr('Kopier', 'Copy')}</span>
          <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinejoin="round" aria-hidden><rect x="8" y="8" width="11.500" height="12.500" rx="2.400" /><path d="M15.500 5.500V5a2 2 0 0 0-2-2H6.500a2 2 0 0 0-2 2v9.500a2 2 0 0 0 2 2H7" /></svg>
        </button>
      </div>
    </div>
  );
}

/* ---------- stille bekreftelse: gaven daler ned og lander, pillen åpner seg rundt den ---------- */
function FgiToast({ t, nav }) {
  const [st, setSt] = React.useState(0);   /* 0 skjult · 1 gaven daler · 2 pillen åpen · 3 lukker seg */
  React.useEffect(() => {
    const a = setTimeout(() => setSt(1), 60), b = setTimeout(() => setSt(2), FGI_RM ? 120 : 950), c = setTimeout(() => setSt(3), 6200);
    const d = setTimeout(() => { if (FGI.toast && FGI.toast.k === t.k) { FGI.toast = null; fgiEmit(); } }, FGI_RM ? 6800 : 7600);
    return () => [a, b, c, d].forEach(clearTimeout);
  }, []);
  const open = st === 2;
  const SOFT = 'cubic-bezier(.22,1,.36,1)';
  const clip = FGI_RM || open ? 'inset(0px 0px 0px 0px round 32px)' : 'inset(0px calc(100% - 64px) 0px 0px round 32px)';
  return (
    <div role="status" style={{ position: 'absolute', left: 14, right: 14, top: 58, zIndex: 39, pointerEvents: 'none',
      filter: 'drop-shadow(0 18px 22px rgba(110,90,200,.34)) drop-shadow(0 6px 10px rgba(16,28,60,.16))' }}>
      <button onClick={() => { if (!open) return; setSt(3); FGI.toast = null; fgiEmit(); if (t.dest) nav(t.dest); }} className="vibe-press fgi-btn" style={{ pointerEvents: open ? 'auto' : 'none', width: '100%', minHeight: 64, display: 'flex', alignItems: 'center', gap: 12, padding: '10px 18px 10px 64px', border: 'none', cursor: 'pointer', textAlign: 'left', borderRadius: 32,
        background: 'linear-gradient(var(--surface), var(--surface)), var(--fli-solid, #F4F5FB)', boxShadow: 'inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)',
        clipPath: clip, WebkitClipPath: clip, opacity: st === 0 || (st === 3 && FGI_RM) ? 0 : st === 3 ? 0 : 1,
        transition: st === 3 ? `clip-path .8s ${SOFT}, -webkit-clip-path .8s ${SOFT}, opacity .6s ${FGI_E} .55s` : `clip-path 1s ${SOFT}, -webkit-clip-path 1s ${SOFT}, opacity .45s ${FGI_E} ${FGI_RM ? 0 : .55}s` }}>
        <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 16, fontWeight: 500, lineHeight: '24px', color: 'var(--ink)', textWrap: 'pretty', opacity: open ? 1 : 0, transform: open || FGI_RM ? 'none' : 'translateX(-8px)',
          transition: open ? `opacity .7s ${FGI_E} .35s, transform .9s ${SOFT} .3s` : `opacity .3s ${FGI_E}, transform .4s ${FGI_E}` }}>{t.text}</span>
      </button>
      {/* gaven ligger utenfor pillen, så den ikke klippes mens den daler */}
      <span aria-hidden style={{ position: 'absolute', left: 6, top: '50%', width: 52, height: 52, marginTop: -26, display: 'grid', placeItems: 'center',
        opacity: st === 0 || st === 3 ? 0 : 1, transform: FGI_RM ? 'none' : st === 0 ? 'translate3d(0, -110px, 0) scale(.55) rotate(-8deg)' : st === 3 ? 'translate3d(0, -10px, 0) scale(.86)' : 'none',
        transition: st === 3 ? `opacity .5s ${FGI_E} .45s, transform .9s ${FGI_E} .3s` : `transform 1.2s ${FGI_ARR}, opacity .5s ${FGI_E}` }}>
        <span className={open ? 'fgi-float' : ''} style={{ display: 'grid', placeItems: 'center' }}><FgiGift size={48} /></span>
      </span>
    </div>
  );
}

/* ============================================================
   Å gi: gaven tar form · gaven hviler · gaven sendes
   ============================================================ */
function FgiGive({ from, name, getApp, onDone, onSent }) {
  const root = React.useRef(null);
  const [box, setBox] = React.useState(null);
  const [ph, setPh] = React.useState(0);   /* 0 på kortet · 1 tar form · 2 hviler · 3 lukker seg · 4 løfter seg · 5 deleark · 6 ut */
  const tm = React.useRef([]); const later = (f, ms) => { tm.current.push(setTimeout(f, ms)); };
  const app = (on) => { const el = getApp && getApp(); if (!el) return; if (on) { el.style.transition = `transform 1.4s ${FGI_E}, opacity 1.1s ${FGI_E}`; el.style.transformOrigin = '50% 40%'; el.style.transform = FGI_RM ? 'none' : 'scale(.94)'; el.style.opacity = '.25'; }
    else { el.style.transition = `transform 1.5s cubic-bezier(.22,1,.36,1), opacity 1.2s ${FGI_E}`; el.style.transform = 'none'; el.style.opacity = '1'; setTimeout(() => { ['transition', 'transform', 'opacity', 'transformOrigin'].forEach(k => { el.style[k] = ''; }); }, 1550); } };
  React.useLayoutEffect(() => { const el = root.current; setBox({ w: el.offsetWidth, h: el.offsetHeight }); }, []);
  React.useEffect(() => { if (!box) return; const r = requestAnimationFrame(() => requestAnimationFrame(() => { setPh(p => (p === 0 ? 1 : p)); app(true); })); later(() => { setPh(p => (p === 0 ? 1 : p)); app(true); }, 160); later(() => setPh(p => (p === 1 ? 2 : p)), FGI_RM ? 500 : 1700);
    return () => { cancelAnimationFrame(r); tm.current.forEach(clearTimeout); }; }, [!!box]);
  React.useEffect(() => () => app(false), []);
  const cancel = () => { if (ph >= 3) return; setPh(0); app(false); later(() => onDone(false), FGI_RM ? 350 : 1000); };
  const send = () => { if (ph !== 2) return; setPh(3); later(() => setPh(4), FGI_RM ? 300 : 1100); later(() => { fgiAdd(); setPh(5); }, FGI_RM ? 700 : 2500); };
  const shared = () => { setPh(6); app(false); later(() => onSent && onSent(), FGI_RM ? 200 : 450); later(() => onDone(true), FGI_RM ? 500 : 1700); };
  const S = 230; const w = box ? box.w : 390, h = box ? box.h : 800;
  const f = from || { x: w / 2 - 22, y: h * .62, w: 44, h: 44 };
  const cx = w / 2 - S / 2, cy = h * .34 - S / 2;
  const tf = ph === 0 ? `translate3d(${f.x + f.w / 2 - S / 2}px, ${f.y + f.h / 2 - S / 2}px, 0) scale(${(f.w * .68) / S})` : ph >= 4 ? `translate3d(${cx}px, ${-S * 1.25}px, 0) scale(.5)` : `translate3d(${cx}px, ${cy}px, 0) scale(1)`;
  const shown = ph >= 1 && ph <= 5; const text = ph === 2;
  return (
    <div ref={root} data-screen-label="Gaveskjerm" style={{ position: 'absolute', inset: 0, zIndex: 38, overflow: 'hidden', borderRadius: 'inherit', pointerEvents: ph === 6 ? 'none' : 'auto' }}>
      <div data-fi-keep="" style={{ ...fgiBack, opacity: shown ? 1 : 0, transform: ph === 6 && !FGI_RM ? 'scale(1.04)' : 'none', transition: `opacity ${ph === 0 ? .8 : ph === 6 ? 1.4 : 1.2}s ${FGI_E}, transform 1.6s cubic-bezier(.22,1,.36,1)` }} />
      <span aria-hidden className="fgi-halo" data-fi-keep="" style={{ position: 'absolute', left: '50%', top: h * .34, width: 420, height: 420, margin: '-210px 0 0 -210px', borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(closest-side, #ffffffc7, #C0B0F54d 50%, #C0B0F500)', opacity: ph === 2 || ph === 3 ? 1 : 0, transition: `opacity 1.4s ${FGI_E}` }} />
      {box && <div style={{ position: 'absolute', left: 0, top: 0, width: S, height: S, transform: FGI_RM ? `translate3d(${cx}px, ${cy}px, 0)` : tf, opacity: FGI_RM ? (ph >= 1 && ph < 4 ? 1 : 0) : (ph >= 4 ? 0 : 1),
        transition: FGI_RM ? `opacity .6s ${FGI_E}` : ph >= 4 ? `transform 1.5s cubic-bezier(.5,0,.3,1), opacity 1.1s ${FGI_E} .35s` : `transform ${ph === 0 ? 1 : 1.5}s ${FGI_E}`, willChange: 'transform' }}>
        <FgiGift size={S} open={ph === 2 ? .34 : 0} breathe={ph === 2} /></div>}
      <button onClick={cancel} aria-label={tr('Lukk', 'Close')} className="vibe-press fgi-btn" style={{ ...fgiPuck(42), position: 'absolute', top: 54, left: 20, opacity: text ? 1 : 0, pointerEvents: text ? 'auto' : 'none', transition: `opacity .6s ${FGI_E}` }}><FgiX /></button>
      <div style={{ position: 'absolute', left: 26, right: 26, top: h * .34 + 150, textAlign: 'center', opacity: text ? 1 : 0, transform: text || FGI_RM ? 'none' : 'translateY(10px)', transition: `opacity ${text ? 1 : .5}s ${FGI_E} ${text ? .25 : 0}s, transform 1s ${FGI_E} ${text ? .25 : 0}s`, pointerEvents: 'none' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', color: 'var(--ink)', textWrap: 'balance' }}>{tr('14 dager med VIBE', '14 days of VIBE')}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', marginTop: 10 }}>{tr('Fra ', 'From ')}{name}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', marginTop: 8 }}>{tr('Uten betaling. Ingenting fornyes.', 'No payment. Nothing renews.')}</div>
      </div>
      <div style={{ position: 'absolute', left: 22, right: 22, bottom: 46, opacity: text ? 1 : 0, transform: text || FGI_RM ? 'none' : 'translateY(10px)', transition: `opacity ${text ? 1 : .5}s ${FGI_E} ${text ? .4 : 0}s, transform 1s ${FGI_E} ${text ? .4 : 0}s`, pointerEvents: text ? 'auto' : 'none' }}>
        <button onClick={send} className="vibe-press fgi-btn" style={fgiCta}>{tr('Send gaven', 'Send the gift')}</button>
      </div>
      {ph === 5 && <FgiShare onDone={shared} />}
    </div>
  );
}

Object.assign(window, { fgiEmit, FGI, FGI_E, FGI_ARR, FGI_RM, FGI_CODE, fgiBack, fgiCta, fgiPuck, fgiGlass, FgiGift, FgiProfileCard, FgiMemberRows, FgiGifts, FgiShare, FgiToast, FgiGive, FgiX, useFgi, fgiTw, fgiUi, fgiToast, fgiOpenGive, fgiOpenRecv, fgiOpenCode, fgiAccepted, fgiGiverBack, fgiCanGive, fgiCanRedeem, fgiLeft, fgiGifts, fgiRise });
