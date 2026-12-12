/* VIBE Final — detaljark for abonnementsnivå (Gratis · Sirkel · Founding).
   Frostet glass, dome-puck, aurora-glød i nivåets farge, ingen harde linjer. Brukes av FutureMembership når FI_POP er satt. */
const FT_EASE = 'cubic-bezier(.42,0,.18,1)';
const FT_TONE = {
  free: { c: '#3FA88F', glow: '#96E8D2', ic: 'leaf' },
  sirkel: { c: '#8E6FD0', glow: '#C0B0F5', ic: 'sparkles' },
  founding: { c: '#B8862E', glow: '#F3D9A4', ic: 'crown' },
};
function FiTierSheet({ tier, leaving, onClose, onPlans }) {
  const T = FT_TONE[tier.id] || FT_TONE.sirkel, isF = tier.id === 'founding', isFree = tier.id === 'free';
  const m = String(tier.price).match(/^(.*?)\s*(\/\s*\S+)$/);
  const main = m ? m[1] : tier.price, unit = m ? m[2] : '';
  const domeBg = isF ? 'radial-gradient(120% 120% at 32% 24%, #FFF8E8 0%, #F5E2B8 55%, #E3C27F 100%)' : `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, ${T.c} 8%, #fff) 52%, color-mix(in srgb, ${T.c} 24%, #fff) 100%)`;
  const rise = (d) => ({ animation: `ftRise .7s ${FT_EASE} ${d}s both` });
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(12,16,32,.34)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
        opacity: leaving ? 0 : 1, transition: `opacity .32s ${FT_EASE}`, animation: `ftFade .4s ${FT_EASE}` }} />
      <div style={{ position: 'relative', margin: '0 10px 10px', borderRadius: 34, overflow: 'hidden', padding: '12px 20px 20px',
        background: 'color-mix(in srgb, var(--surface) 84%, transparent)', backdropFilter: 'blur(28px) saturate(1.5)', WebkitBackdropFilter: 'blur(28px) saturate(1.5)',
        border: '1px solid var(--fi-rim)',
        boxShadow: `0 40px 80px -24px color-mix(in srgb, ${T.c} 60%, transparent), 0 18px 40px -18px rgba(16,28,60,.42), inset 0 1.5px 0 rgba(255,255,255,.92), inset 0 -2px 6px rgba(120,110,170,.12)`,
        transform: leaving ? 'translateY(112%)' : 'none', transition: `transform .34s ${FT_EASE}`, animation: `ftUp .6s cubic-bezier(.3,1.25,.5,1)` }}>
        <span aria-hidden style={{ position: 'absolute', left: '50%', top: -150, width: 380, height: 300, marginLeft: -190, borderRadius: '50%', pointerEvents: 'none',
          background: `radial-gradient(closest-side, color-mix(in srgb, ${T.glow} 70%, transparent), transparent)`, animation: `ftGlow 9s ${FT_EASE} infinite` }} />
        <div style={{ position: 'relative', width: 40, height: 5, borderRadius: 3, background: 'rgba(120,120,150,.26)', margin: '0 auto 18px' }} />

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <span style={{ position: 'relative', width: 66, height: 66, borderRadius: '50%', display: 'grid', placeItems: 'center', background: domeBg, ...rise(.08),
            boxShadow: `0 16px 28px -10px color-mix(in srgb, ${T.c} 75%, transparent), 0 3px 8px rgba(20,28,48,.12), inset 0 2px 0 #fff, inset 0 -5px 10px color-mix(in srgb, ${T.c} 22%, transparent)` }}>
            <span aria-hidden style={{ position: 'absolute', inset: -7, borderRadius: '50%', border: `1.5px solid color-mix(in srgb, ${T.c} 30%, transparent)`, animation: `ftRing 8s ${FT_EASE} infinite` }} />
            <Icon name={T.ic} size={28} color={T.c} /></span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, ...rise(.14) }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', letterSpacing: '-.01em', color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tier.label}</span>
            {isF && <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', letterSpacing: '.1em', color: '#8A6D1A', whiteSpace: 'nowrap', padding: '4px 9px', borderRadius: 'var(--r-pill)',
              background: 'linear-gradient(135deg, rgba(251,239,210,.95), rgba(242,221,176,.9))', border: '1px solid rgba(255,255,255,.8)', boxShadow: '0 6px 12px -6px rgba(193,150,72,.6), inset 0 1px 0 #fff' }}>{tr('Begrenset', 'Limited')}</span>}
          </div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 3, whiteSpace: 'nowrap', ...rise(.18) }}>{tier.tag}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 14, ...rise(.22) }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 30, letterSpacing: '-.02em', color: 'var(--ink)', lineHeight: '38px', whiteSpace: 'nowrap' }}>{main}</span>
            {unit && <span style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{unit}</span>}
          </div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 6, whiteSpace: 'nowrap', ...rise(.26) }}>{tier.note}</div>
        </div>

        <div style={{ position: 'relative', marginTop: 18, padding: '6px 14px', borderRadius: 24, background: 'color-mix(in srgb, var(--surface) 66%, transparent)',
          border: '1px solid var(--fi-rim)', boxShadow: `0 14px 28px -20px color-mix(in srgb, ${T.c} 60%, transparent), inset 0 1px 0 var(--fi-hi), inset 0 -2px 5px rgba(120,110,170,.08)` }}>
          {tier.full.map((t, i) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', ...rise(.3 + i * .05) }}>
              <span style={{ width: 28, height: 28, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: domeBg,
                boxShadow: `0 6px 12px -6px color-mix(in srgb, ${T.c} 70%, transparent), inset 0 1.5px 0 #fff, inset 0 -2px 4px color-mix(in srgb, ${T.c} 18%, transparent)` }}>
                <Icon name="check" size={14} color={T.c} /></span>
              <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-ui)', fontSize: 16, color: 'var(--ink)', lineHeight: '24px', textWrap: 'pretty' }}>{t}</span>
            </div>
          ))}
        </div>

        <div style={{ position: 'relative', marginTop: 16, ...rise(.5) }}>
          {isFree
            ? <button onClick={onClose} className="vibe-press" style={{ width: '100%', height: 52, cursor: 'pointer', borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)', whiteSpace: 'nowrap',
                background: 'color-mix(in srgb, var(--surface) 86%, transparent)', border: '1px solid var(--fi-rim)', boxShadow: '0 16px 28px -18px rgba(70,90,160,.6), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px rgba(120,110,170,.1)' }}>{tr('Lukk', 'Close')}</button>
            : <button onClick={onPlans} className="vibe-press" style={{ width: '100%', height: 54, cursor: 'pointer', borderRadius: 'var(--r-pill)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
                fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', whiteSpace: 'nowrap',
                background: isF ? 'linear-gradient(135deg,#2A2440 0%,#4A3F73 55%,#6E5FA6 100%)' : 'var(--grad-brand)', color: isF ? '#fff' : 'var(--on-brand)',
                border: isF ? '1px solid rgba(243,217,164,.75)' : 'none',
                boxShadow: isF ? '0 20px 34px -14px rgba(74,63,115,.75), inset 0 1.5px 0 rgba(255,255,255,.22), inset 0 -3px 6px rgba(0,0,0,.2)' : `0 20px 34px -14px ${T.c}, 0 6px 14px -6px rgba(43,42,106,.35), inset 0 1.5px 0 rgba(255,255,255,.5), inset 0 -3px 6px rgba(60,40,120,.18)` }}>
                <Icon name={isF ? 'crown' : 'sparkles'} size={17} color={isF ? '#F3D9A4' : 'var(--on-brand)'} />{tr('Se abonnementer & priser', 'See subscriptions & pricing')}</button>}
        </div>
      </div>
    </div>
  );
}
(() => {
  const old = document.getElementById('ft-kf'); if (old) old.remove();
  const s = document.createElement('style'); s.id = 'ft-kf';
  s.textContent = '@keyframes ftUp{0%{transform:translateY(100%)}100%{transform:none}}'
    + '@keyframes ftFade{from{opacity:0}to{opacity:1}}'
    + '@keyframes ftRise{0%{opacity:0;transform:translateY(14px)}70%{opacity:1;transform:translateY(-2px)}100%{opacity:1;transform:none}}'
    + '@keyframes ftGlow{0%,100%{opacity:.75;transform:scale(.95)}50%{opacity:1;transform:scale(1.05)}}'
    + '@keyframes ftRing{0%,100%{opacity:.5;transform:scale(.96)}50%{opacity:1;transform:scale(1.06)}}'
    + '@media (prefers-reduced-motion: reduce){[style*="ftUp"],[style*="ftRise"],[style*="ftGlow"],[style*="ftRing"],[style*="ftFade"]{animation:none!important}}';
  document.head.appendChild(s);
})();
/* medlemskortet på profilsiden — samme kort som på Sirkel-siden, kompakt */
function FiMemberCard({ planInfo, onOpen }) {
  const gold = !!(planInfo && planInfo.founding);
  const price = typeof fuPlanPrice === 'function' ? fuPlanPrice(planInfo) : '';
  const lbl = { fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.72)', whiteSpace: 'nowrap' };
  return (
    <button onClick={onOpen} className="vibe-press" style={{ width: '100%', textAlign: 'left', cursor: 'pointer', border: 'none', padding: 0, background: 'none', marginTop: 16, font: 'inherit' }}>
      <div data-vcard={gold ? 'gold' : 'light'} style={{ position: 'relative', overflow: 'hidden', borderRadius: 24, padding: '16px 18px 15px', color: '#fff',
        background: gold ? 'linear-gradient(135deg,#2A2440 0%,#4A3F73 55%,#6E5FA6 100%)' : 'var(--grad-brand)',
        border: gold ? '1px solid rgba(201,154,58,.85)' : '1px solid rgba(255,255,255,.35)',
        boxShadow: '0 24px 44px -18px rgba(74,63,115,.75), 0 10px 20px -12px rgba(16,28,60,.35), inset 0 1.5px 0 rgba(255,255,255,.28), inset 0 -10px 24px rgba(20,16,50,.18)' }}>
        <span aria-hidden style={{ position: 'absolute', top: -70, right: -50, width: 200, height: 200, borderRadius: '50%', background: gold ? 'radial-gradient(circle, rgba(243,217,164,.3), transparent 66%)' : 'radial-gradient(circle, rgba(255,255,255,.4), transparent 68%)' }} />
        <span aria-hidden className="vibe-sheen" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '38%', pointerEvents: 'none', background: 'linear-gradient(105deg, transparent 0%, rgba(255,255,255,.2) 50%, transparent 100%)' }} />
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span data-vmark="" style={{ width: 36, height: 36, borderRadius: 11, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.2)', border: '1px solid rgba(255,255,255,.4)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.4)' }}>
            <img src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="VIBE" style={{ width: 19, height: 19, objectFit: 'contain', filter: 'brightness(0) invert(1)' }} /></span>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: '24px', letterSpacing: '.02em', whiteSpace: 'nowrap' }}>VIBE Sirkel</span>
          <span style={{ flex: 1 }} />
          <span data-vpill="" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flex: '0 0 auto', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, whiteSpace: 'nowrap', background: 'rgba(255,255,255,.2)', border: '1px solid rgba(255,255,255,.36)', borderRadius: 'var(--r-pill)', padding: '4px 9px' }}>
            <Icon name="check" size={12} color="#fff" />{tr('Aktiv', 'Active')}</span>
        </div>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10, marginTop: 14 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', whiteSpace: 'nowrap' }}>{tr('Du er medlem', 'You’re a member')}</span>
          {gold && typeof FoundingBadge !== 'undefined' && <FoundingBadge size="sm" />}
        </div>
        <div data-vdiv="" style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, marginTop: 14, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,.2)' }}>
          <div><div style={lbl}>{tr('Abonnement', 'Subscription')}</div><div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', marginTop: 3, whiteSpace: 'nowrap' }}>{price}</div></div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', color: gold ? '#F3D9A4' : '#fff', whiteSpace: 'nowrap' }}>{tr('Se medlemskap', 'See membership')}<Icon name="chevron-right" size={15} color={gold ? '#F3D9A4' : '#fff'} /></span>
        </div>
      </div>
    </button>
  );
}
Object.assign(window, { FiTierSheet, FiMemberCard });

/* lyse medlemskort (merkegradient): VIBE-merket på perlepuck i egne farger, «AKTIV» som mørk pille — lesbart både dag og natt */
if (typeof document !== 'undefined' && !document.getElementById('fti-vcard')) {
  const st = document.createElement('style'); st.id = 'fti-vcard';
  st.textContent = '.stage [data-vcard="light"] [data-vmark]{background:radial-gradient(120% 120% at 32% 22%,#4A47A0 0%,#33317A 55%,#24235C 100%)!important;border:none!important;box-shadow:0 10px 18px -8px rgba(43,42,106,.75),0 0 0 3px rgba(255,255,255,.28),inset 0 1.5px 0 rgba(255,255,255,.3),inset 0 -2px 5px rgba(10,8,40,.35)!important}'
    + '.stage [data-vcard="light"] [data-vmark] img{filter:brightness(0) invert(1) drop-shadow(0 0 4px rgba(192,176,245,.85))!important;width:24px!important;height:24px!important}'
    + '.stage [data-vcard="light"] [data-vpill]{background:linear-gradient(180deg,#3A3880,#2B2A6A)!important;border:none!important;color:#FFFFFF!important;box-shadow:0 8px 16px -8px rgba(43,42,106,.8),inset 0 1px 0 rgba(255,255,255,.28)!important;text-shadow:none!important}'
    + '.stage [data-vcard="light"] [data-vpill] svg{stroke:#9FE8D4!important}';
  document.head.appendChild(st);
}
