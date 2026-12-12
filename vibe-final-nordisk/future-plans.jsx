/* ============================================================
   VIBE Future — Subscription tiers, paywall & content access
   (future-plans.jsx)

   One source of truth for the launch pricing model. Built for the
   FULL tier model (incl. hidden Premium + Founding upgrade), but
   only the launch-active tiers are shown. Premium is structurally
   present but rendered as a calm "kommer januar 2027" row.

   Prices in NOK exactly as specified:
     Gratis            0
     Standard mnd      249 / mnd
     Standard år       2490 / år   (~207 / mnd · spar 498 vs månedlig)
     Founding Standard 1749 / år   (first 1000 · ~30% rabatt)
     Premium mnd       399 / mnd   (skjult til jan 2027)
     Premium år        3490 / år   (~291 / mnd)
     Founding Premium  2490        (first Premium year, for founders)
   ============================================================ */

/* myk bytte mellom Månedlig/Årlig: høyden glir, det nye kortet stiger inn mens det gamle oppløses */
(function () {
  if (typeof document === 'undefined' || document.getElementById('fp-swap-kf')) return;
  const st = document.createElement('style'); st.id = 'fp-swap-kf';
  st.textContent = '@keyframes fpIn{0%{opacity:0;transform:translateY(16px) scale(.97)}60%{opacity:1}100%{opacity:1;transform:none}}@keyframes fpOut{0%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-10px) scale(.975)}}'
    + '@media (prefers-reduced-motion: reduce){.fp-swap-a{animation-duration:.01s!important}}';
  document.head.appendChild(st);
})();
function FpSwap({ k, children }) {
  const inner = React.useRef(null), last = React.useRef({ k, el: children }), tm = React.useRef(null);
  React.useEffect(() => () => clearTimeout(tm.current), []);
  const [h, setH] = React.useState(null), [prev, setPrev] = React.useState(null);
  React.useLayoutEffect(() => {
    if (last.current.k !== k) { const old = last.current; setPrev(old); clearTimeout(tm.current); tm.current = setTimeout(() => setPrev(null), 480); last.current = { k, el: children }; return; }
    last.current = { k, el: children };
  });
  React.useLayoutEffect(() => {
    const el = inner.current; if (!el) return; setH(el.offsetHeight);
    if (!window.ResizeObserver) return; const ro = new ResizeObserver(() => setH(el.offsetHeight)); ro.observe(el); return () => ro.disconnect();
  }, [k]);
  return (
    <div style={{ position: 'relative', height: h == null ? 'auto' : h, transition: 'height .6s cubic-bezier(.42,0,.18,1)' }}>
      <div ref={inner} key={k} className="fp-swap-a" style={{ animation: prev ? 'fpIn .66s cubic-bezier(.3,1.15,.45,1) .08s both' : 'none' }}>{children}</div>
      {prev && <div key={'o' + prev.k} aria-hidden className="fp-swap-a" style={{ position: 'absolute', left: 0, right: 0, top: 0, pointerEvents: 'none', animation: 'fpOut .42s cubic-bezier(.42,0,.18,1) both' }}>{prev.el}</div>}
    </div>);
}
const FU_PRICING = {
  standard: { mnd: 249, aar: 2490, perMonthAnnual: 207, saveAnnual: 498 },
  founding: { aar: 1749, total: 1000, taken: 257 },          // 743 plasser igjen
  premium: { active: false, launch: { no: 'januar 2027', en: 'January 2027' }, mnd: 399, aar: 3490, perMonthAnnual: 291, foundingUpgrade: 2490 },
};
const FU_FOUNDING_LEFT = FU_PRICING.founding.total - FU_PRICING.founding.taken; // 743
const fuNOK = (n) => 'kr ' + n.toLocaleString('no-NO');

/* a plan record: { tier:'gratis'|'standard', billing:'mnd'|'aar', founding:bool } */
function fuPlanTitle(info) {
  if (info && info.gift) return tr('Gave · til 30. november', 'Gift · until 30 November');
  if (!info || info.tier === 'gratis') return tr('Gratis', 'Free');
  if (info.founding) return tr('Founding Standard', 'Founding Standard');
  return info.billing === 'mnd' ? tr('Standard · Månedlig', 'Standard · Monthly') : tr('Standard · Årlig', 'Standard · Annual');
}
function fuPlanPrice(info) {
  if (info && info.gift) return tr('Gave · til 30. november', 'Gift · until 30 November');
  if (!info || info.tier === 'gratis') return tr('0 kr', '0 kr');
  if (info.founding) return fuNOK(FU_PRICING.founding.aar) + tr(' / år', ' / yr');
  return info.billing === 'mnd' ? fuNOK(FU_PRICING.standard.mnd) + tr(' / mnd', ' / mo') : fuNOK(FU_PRICING.standard.aar) + tr(' / år', ' / yr');
}

/* ---------- Founding Member badge ---------- */
function FoundingBadge({ size = 'md', style }) {
  const sm = size === 'sm';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: sm ? 4 : 5, flex: '0 0 auto',
      fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: sm ? 13 : 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none',
      color: '#7A5A1E', background: 'linear-gradient(135deg,#FBEFD2,#F3D9A4)', border: '1px solid rgba(193,150,72,.5)',
      borderRadius: 'var(--r-pill)', padding: sm ? '3px 8px' : '4px 10px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.7)', ...style }}>
      <Icon name="crown" size={sm ? 11 : 12} color="#B8860B" />{tr('Founding', 'Founding')}</span>
  );
}

/* ---------- scarcity meter for the founding offer ---------- */
function FoundingMeter({ light = true }) {
  const pct = Math.round((FU_PRICING.founding.taken / FU_PRICING.founding.total) * 100);
  const txt = light ? 'rgba(255,255,255,.9)' : 'var(--ink-2)';
  const track = light ? 'rgba(255,255,255,.25)' : 'var(--hairline)';
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: txt, marginBottom: 6 }}>
        <span>{FU_FOUNDING_LEFT} {tr('av', 'of')} {FU_PRICING.founding.total} {tr('plasser igjen', 'spots left')}</span>
        <span>{pct}%</span>
      </div>
      <div style={{ height: 6, borderRadius: 999, background: track, overflow: 'hidden' }}>
        <span style={{ display: 'block', height: '100%', width: pct + '%', borderRadius: 999, background: 'linear-gradient(90deg,#F3D9A4,#E9BE6A)' }} />
      </div>
    </div>
  );
}

/* ============================================================
   PAYWALL / PLAN SELECTOR  (the planvelger)
   ============================================================ */
function FuturePaywall({ onBack, onSelect, currentPlan }) {
  const [billing, setBilling] = React.useState('aar');
  const [choice, setChoice] = React.useState((currentPlan && currentPlan.founding) || FU_FOUNDING_LEFT > 0 ? 'founding' : 'standard');
  const [burst, setBurst] = React.useState(0);
  const [terms, setTerms] = React.useState(false);
  const annual = billing === 'aar';
  const foundingOpen = FU_FOUNDING_LEFT > 0;

  const pick = () => {
    setBurst(Date.now());
    const info = choice === 'founding' ? { tier: 'standard', billing: 'aar', founding: true } : { tier: 'standard', billing, founding: false };
    setTimeout(() => onSelect && onSelect(info), 900);
  };

  const Toggle = () => (
    <div style={{ position: 'relative', display: 'flex', width: 280, padding: 4, borderRadius: 'var(--r-pill)',
      background: 'color-mix(in srgb, var(--surface) 55%, transparent)',
      backdropFilter: 'blur(18px) saturate(1.4)', WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
      border: '1px solid var(--hairline)', boxShadow: '0 8px 22px rgba(20,28,48,.12), inset 0 1px 0 rgba(255,255,255,.5)' }}>
      <div aria-hidden="true" style={{ position: 'absolute', top: 4, bottom: 4, left: 4, width: 'calc(50% - 4px)', borderRadius: 'var(--r-pill)',
        background: 'var(--ink)', boxShadow: '0 8px 20px rgba(20,28,48,.3), 0 2px 6px rgba(20,28,48,.18)',
        transform: annual ? 'translateX(100%)' : 'translateX(0)', transition: 'transform .42s cubic-bezier(.45,1.08,.45,1)' }} />
      {[['mnd', tr('Månedlig', 'Monthly')], ['aar', tr('Årlig', 'Annual')]].map(([id, lbl]) => {
        const on = billing === id;
        return (
          <button key={id} onClick={() => { setBilling(id); setChoice(id === 'mnd' ? 'standard' : (foundingOpen ? 'founding' : 'standard')); }} className="vibe-press" style={{ position: 'relative', zIndex: 1, flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            cursor: 'pointer', border: 'none', background: 'transparent', borderRadius: 'var(--r-pill)', padding: '11px 14px',
            fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: on ? 'var(--cream)' : 'var(--ink-2)', transition: 'color .3s var(--ease-calm)' }}>
            {lbl}{id === 'aar' && <span style={{ fontSize: 13, lineHeight: '20px', fontWeight: 500, color: on ? 'var(--gold-toggle)' : '#C99A3A', transition: 'color .3s var(--ease-calm)' }}>{tr('–30%', '–30%')}</span>}</button>
        );
      })}
    </div>
  );

  const Radio = ({ on }) => (
    <span style={{ width: 22, height: 22, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
      border: on ? 'none' : '2px solid var(--hairline)', background: on ? 'var(--grad-brand)' : 'transparent' }}>
      {on && <Icon name="check" size={13} color="var(--on-brand)" />}</span>
  );
  // gold radio for the dark Founding card
  const RadioGold = ({ on }) => (
    <span style={{ width: 22, height: 22, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
      border: on ? 'none' : '2px solid rgba(255,255,255,.4)', background: on ? 'linear-gradient(135deg,#F7E6C2,#E9CF96)' : 'transparent' }}>
      {on && <Icon name="check" size={13} color="#6B4E12" />}</span>
  );

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 128 }}>
        {/* hero */}
        <div style={{ position: 'relative', height: 252 }}>
          <NatureBg scene="aurora" scrim="full" moteTone="rgba(150,232,210,.6)" style={{ height: '100%' }} />
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '46%', pointerEvents: 'none',
            background: 'linear-gradient(to top, var(--cream) 0%, rgba(245,240,234,.7) 18%, transparent 52%)' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '54px 22px 34px' }}>
            <div><BackBtn onClick={onBack} /></div>
            <div style={{ flex: 1, minHeight: 18 }} />
            <div style={{ color: '#fff' }}>
              <FSerif size={30} italic style={{ color: '#fff' }}>{tr('Lås opp hele VIBE', 'Unlock all of VIBE')}</FSerif>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(255,255,255,.85)', marginTop: 7, maxWidth: 290, lineHeight: '20px' }}>
                {(window.VIBE_DIGITAL_ONLY ? tr('Alle kurs, praksiser, fagserier og live-eventer – nytt innhold hver måned.', 'All courses, practices, expert series and live events – new content every month.') : tr('Alle kurs, praksiser, fagserier og fellesskapet – nytt innhold hver måned.', 'All courses, practices, expert series and the community – new content every month.'))}</p>
            </div>
          </div>
        </div>

        <div style={{ padding: '4px 22px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>{Toggle()}</div>

          {/* Plan cards — Sirkel & Founding side by side for comparison */}
          <FpSwap k={annual ? 'a' : 'm'}><div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

            {/* Sirkel (Standard tier) — not shown on annual (Founding is the annual offer); designed like the "Du er medlem" card */}
            {(!annual || !foundingOpen) && (
            <button onClick={() => { setChoice('standard'); }} className="vibe-press" style={{ display: 'block', width: '100%', textAlign: 'left', cursor: 'pointer', padding: 0, border: 'none', background: 'none' }}>
              <div data-vcard="light" data-vsel={String(choice === 'standard')} style={{ position: 'relative', overflow: 'hidden', borderRadius: 22, padding: '18px 18px 16px', color: 'var(--on-brand)',
                background: 'var(--grad-brand)', border: choice === 'standard' ? '2px solid rgba(255,255,255,.65)' : '1px solid rgba(255,255,255,.35)',
                boxShadow: '0 18px 40px rgba(154,161,219,.45), 0 6px 16px rgba(111,105,190,.24), inset 0 1px 0 rgba(255,255,255,.45), inset 0 -10px 24px rgba(74,64,136,.14)' }}>
                <span aria-hidden="true" style={{ position: 'absolute', top: -70, right: -50, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,.4), transparent 68%)', opacity: .85 }} />
                <span aria-hidden="true" className="vibe-breathe" style={{ position: 'absolute', bottom: -60, left: -40, width: 170, height: 170, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,.22), transparent 70%)' }} />
                <span aria-hidden="true" className="vibe-sheen" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '38%', background: 'linear-gradient(105deg, transparent 0%, rgba(255,255,255,.55) 50%, transparent 100%)', pointerEvents: 'none' }} />
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 11 }}>
                  <span data-vmark="" style={{ width: 38, height: 38, borderRadius: 11, background: 'rgba(255,255,255,.2)', border: '1px solid rgba(255,255,255,.4)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
                    <img src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="VIBE" style={{ width: 20, height: 20, objectFit: 'contain', filter: 'brightness(0) invert(1)' }} /></span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: '24px', letterSpacing: '.02em' }}>VIBE Sirkel</span>
                  <span style={{ flex: 1 }} />
                  <span data-vpill="" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500,
                    background: 'rgba(255,255,255,.2)', border: '1px solid rgba(255,255,255,.36)', borderRadius: 'var(--r-pill)', padding: '4px 10px' }}>
                    <Icon name="check" size={13} color="#fff" />{tr('Valgt', 'Selected')}</span>
                </div>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 16 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: 'var(--on-brand)', lineHeight: '38px' }}>{annual ? fuNOK(FU_PRICING.standard.perMonthAnnual) : fuNOK(FU_PRICING.standard.mnd)}</span>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'rgba(255,255,255,.8)' }}>{tr('/ mnd', '/ mo')}</span>
                </div>
                <div style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(255,255,255,.85)', marginTop: 6, lineHeight: '20px' }}>
                  {annual ? tr(`${fuNOK(FU_PRICING.standard.aar)} / år · spar ${fuNOK(FU_PRICING.standard.saveAnnual)}`, `${fuNOK(FU_PRICING.standard.aar)} / yr · save ${fuNOK(FU_PRICING.standard.saveAnnual)}`) : tr('Faktureres månedlig · avslutt når du vil', 'Billed monthly · cancel anytime')}</div>
              </div>
            </button>
            )}

            {/* Founding — annual only */}
            {foundingOpen && annual && (
              <button onClick={() => { setChoice('founding'); }} className="vibe-press" style={{ display: 'block', width: '100%', textAlign: 'left', cursor: 'pointer', padding: 0, border: 'none', background: 'none' }}>
                <div data-vcard="gold" data-vsel={String(choice === 'founding')} style={{ position: 'relative', overflow: 'hidden', borderRadius: 20, padding: '16px 18px',
                  background: 'linear-gradient(135deg,#2A2440 0%,#4A3F73 55%,#6E5FA6 100%)', color: '#fff',
                  border: choice === 'founding' ? '2px solid #F3D9A4' : '1px solid #C99A3A',
                  boxShadow: '0 16px 34px -12px rgba(74,63,115,.7), inset 0 1px 0 rgba(255,255,255,.12)' }}>
                  <span aria-hidden="true" style={{ position: 'absolute', top: -50, right: -30, width: 150, height: 150, borderRadius: '50%', background: 'radial-gradient(circle, rgba(243,217,164,.3), transparent 66%)' }} />
                  <span aria-hidden="true" className="vibe-sheen" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '42%', background: 'linear-gradient(105deg, transparent 0%, rgba(255,243,214,.42) 50%, transparent 100%)', pointerEvents: 'none', zIndex: 1 }} />
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <RadioGold on={choice === 'founding'} />
                    <FoundingBadge />
                    <span style={{ flex: 1 }} />
                    <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: '#F3D9A4', letterSpacing: '.04em' }}>{tr('~30% RABATT', '~30% OFF')}</span>
                  </div>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 13, paddingLeft: 32 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px' }}>{fuNOK(FU_PRICING.founding.aar)}</span>
                    <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.8)' }}>{tr('/ år', '/ yr')}</span>
                    <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.55)', textDecoration: 'line-through', marginLeft: 4 }}>{fuNOK(FU_PRICING.standard.aar)}</span>
                  </div>
                  <div style={{ position: 'relative', marginTop: 14, paddingLeft: 32 }}><FoundingMeter light /></div>
                  <div style={{ position: 'relative', display: 'flex', gap: 7, marginTop: 13, paddingLeft: 32, fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(255,255,255,.9)', lineHeight: '20px' }}>
                    <Icon name="shield-check" size={15} color="#F3D9A4" style={{ flex: '0 0 auto', marginTop: 1, marginLeft: -32 }} />
                    {tr('Behold denne prisen for alltid – inkludert fremtidige Premium-funksjoner – så lenge abonnementet er aktivt.', 'Keep this price forever – including future Premium features – as long as your subscription stays active.')}</div>
                </div>
              </button>
            )}
          </div></FpSwap>

          {/* what standard includes */}
          <div style={{ marginTop: 16 }}>
            <FEyb>{tr('Standard inkluderer', 'Standard includes')}</FEyb>
            <div style={{ background: 'var(--surface)', borderRadius: 18, padding: 6, marginTop: 10, boxShadow: 'var(--sh-sm)' }}>
              {[['layers', tr('Alle mikrokurs & «Her og nå»-praksiser', 'All micro-courses & “here and now” practices')],
                ['wind', tr('Pust, ro, fokus, energi, søvn & bevegelse', 'Breath, calm, focus, energy, sleep & movement')],
                ['heart-pulse', tr('Temaer: stress, hormoner, ernæring, kvinnehelse', 'Themes: stress, hormones, nutrition, women’s health')],
                ['calendar-heart', (window.VIBE_DIGITAL_ONLY ? tr('Digitale live-eventer', 'Digital live events') : tr('Fellesskap + real world events', 'Community + real-world events'))],
                ['sparkles', tr('Nytt innhold hver måned', 'New content every month')]].map(([ic, t], i) => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 12px', borderTop: i ? '1px solid var(--hairline-2)' : 'none' }}>
                  <span style={{ width: 34, height: 34, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, var(--brand-violet) 10%, #fff) 56%, color-mix(in srgb, var(--brand-violet) 26%, #fff) 100%)', boxShadow: '0 6px 14px -4px color-mix(in srgb, var(--brand-violet) 55%, transparent), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, var(--brand-violet) 22%, transparent)' }}><Icon name={ic} size={17} color="var(--brand-violet)" /></span>
                  <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink)' }}>{t}</span>
                  <Icon name="check" size={16} color="var(--positive)" />
                </div>
              ))}
            </div>
          </div>

          {/* Premium — structurally present, coming Jan 2027 */}
          <div style={{ marginTop: 16, position: 'relative', overflow: 'hidden', borderRadius: 20, padding: '16px 18px',
            background: 'var(--surface-soft, var(--surface))', border: '1px dashed var(--hairline)', opacity: .92 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 22, height: 22, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--hairline-2)' }}>
                <Icon name="lock" size={12} color="var(--ink-3)" /></span>
              <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)' }}>Premium</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', background: 'var(--hairline-2)', borderRadius: 'var(--r-pill)', padding: '3.5px 9px' }}>
                {tr('kommer ' + FU_PRICING.premium.launch.no, 'coming ' + FU_PRICING.premium.launch.en)}</span>
            </div>
            <div style={{ paddingLeft: 32, marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', lineHeight: '20px' }}>
              {tr('Fordypninger, programmer, lengre kurs, fagpersonserier og planer. Founding Members får et eksklusivt oppgraderingstilbud.', 'Deep-dives, programs, longer courses, expert series and plans. Founding Members get an exclusive upgrade offer.')}</div>
          </div>
        </div>
      </div>

      {/* sticky CTA */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 24px', background: 'linear-gradient(to top, var(--cream) 64%, transparent)', zIndex: 20 }}>
        <button onClick={pick} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'var(--grad-brand)',
          color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: 16, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
          <Icon name="sparkles" size={18} color="var(--on-brand)" />
          {choice === 'founding' ? tr('Bli Founding Member', 'Become a Founding Member') : tr('Start medlemskap', 'Start membership')}</button>
        <SuTermsLine onOpen={() => setTerms(true)} />
      </div>
      {terms && <SuTermsSheet onClose={() => setTerms(false)} />}
      {burst > 0 && <SirkelConfetti seed={burst} />}
    </div>
  );
}

/* ============================================================
   CONTENT ACCESS — locked states for free users
   levels: 'gratis' | 'standard' | 'premium' | 'bonus' | 'hidden'
   ============================================================ */
function fuVisible(level) { return level !== 'hidden' && !(level === 'premium' && !FU_PRICING.premium.active); }
function fuLocked(level, member) {
  if (level === 'gratis') return false;
  if (level === 'premium') return FU_PRICING.premium.active ? true : false; // premium hidden pre-2027
  return !member; // standard/bonus locked for free users
}

/* small inline "unlock with Standard" banner for discovery screens */
function UnlockBanner({ onUnlock, style }) {
  return (
    <button onClick={onUnlock} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 13, width: '100%', textAlign: 'left', cursor: 'pointer',
      border: '1px solid var(--hairline)', borderRadius: 18, padding: 15, background: 'var(--grad-brand-soft)', boxShadow: 'var(--sh-sm), inset 0 1px 0 rgba(255,255,255,.6)', ...style }}>
      <span style={{ width: 40, height: 40, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'var(--surface)', boxShadow: 'var(--sh-sm)' }}>
        <Icon name="lock-open" size={19} color="var(--brand-violet)" /></span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr('Lås opp med Standard', 'Unlock with Standard')}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', marginTop: 2, lineHeight: '20px' }}>{(window.VIBE_DIGITAL_ONLY ? tr('Alle kurs, fagserier og live-eventer — fra kr 207 / mnd', 'All courses, expert series and live events — from kr 207 / mo') : tr('Alle kurs, fagserier og fellesskapet — fra kr 207 / mnd', 'All courses, expert series and community — from kr 207 / mo'))}</div>
      </div>
      <Icon name="chevron-right" size={18} color="var(--brand-violet)" />
    </button>
  );
}

/* full-tile lock overlay (drop over a card; calls onUnlock) */
function AccessLock({ label, onUnlock }) {
  return (
    <div onClick={(e) => { e.stopPropagation(); onUnlock && onUnlock(); }} style={{ position: 'absolute', inset: 0, zIndex: 4, cursor: 'pointer',
      display: 'grid', placeItems: 'center', borderRadius: 'inherit',
      background: 'rgba(18,16,40,.34)', backdropFilter: 'blur(3px) saturate(1.1)', WebkitBackdropFilter: 'blur(3px) saturate(1.1)' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '8px 14px', borderRadius: 'var(--r-pill)',
        background: 'rgba(255,255,255,.82)', border: '1px solid rgba(255,255,255,.92)', boxShadow: '0 8px 20px rgba(20,18,46,.28)',
        fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', color: 'var(--brand-violet)' }}>
        <Icon name="lock" size={14} color="var(--brand-violet)" />{label || tr('Lås opp med Standard', 'Unlock with Standard')}</span>
    </div>
  );
}

Object.assign(window, {
  FU_PRICING, FU_FOUNDING_LEFT, fuNOK, fuPlanTitle, fuPlanPrice, fuVisible, fuLocked,
  FoundingBadge, FoundingMeter, FuturePaywall, UnlockBanner, AccessLock,
});
