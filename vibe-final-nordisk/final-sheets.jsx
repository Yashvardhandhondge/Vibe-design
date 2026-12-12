/* VIBE Final — ark i nytt glassdesign: vilkår for oppsigelse og «Rediger profil».
   Arkene portaleres opp til telefonflaten, så de ligger over fanelinjen. Brukes når FI_POP er satt. */
const FSH_EASE = 'cubic-bezier(.42,0,.18,1)';
const FSH_V = '#8E6FD0';
const fshDome = (s, c = FSH_V) => ({ width: s, height: s, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', position: 'relative',
  background: `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, ${c} 8%, #fff) 52%, color-mix(in srgb, ${c} 24%, #fff) 100%)`,
  boxShadow: `0 8px 16px -8px color-mix(in srgb, ${c} 75%, transparent), 0 2px 5px rgba(20,28,48,.1), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, ${c} 18%, transparent)` });
const fshRise = (d) => ({ animation: `fshRise .7s ${FSH_EASE} ${d}s both` });

function FiPortal({ children }) {
  const ref = React.useRef(null);
  const [host, setHost] = React.useState(undefined);
  React.useLayoutEffect(() => { const el = ref.current; const scr = el && el.closest('[class*="fx-in-"]'); setHost((scr && scr.parentElement) || null); }, []);
  if (host) return ReactDOM.createPortal(children, host);
  return <React.Fragment><span ref={ref} style={{ display: 'none' }} />{host === null && children}</React.Fragment>;
}

function FiSheetShell({ leaving, onScrim, maxH, solid, children }) {
  return (
    <FiPortal>
      <div style={{ position: 'absolute', inset: 0, zIndex: 95, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        <div onClick={onScrim} style={{ position: 'absolute', inset: 0, background: 'rgba(12,16,32,.34)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
          opacity: leaving ? 0 : 1, transition: `opacity .32s ${FSH_EASE}`, animation: `fshFade .4s ${FSH_EASE}` }} />
        <div style={{ position: 'relative', margin: '0 10px 10px', maxHeight: maxH || 'none', display: 'flex', flexDirection: 'column', borderRadius: 34, overflow: 'hidden',
          background: solid ? 'var(--fli-glass, rgba(255,255,255,.82))' : 'color-mix(in srgb, var(--surface) 84%, transparent)', backdropFilter: solid ? 'var(--fli-glass-bf, blur(40px))' : 'blur(28px) saturate(1.5)', WebkitBackdropFilter: solid ? 'var(--fli-glass-bf, blur(40px))' : 'blur(28px) saturate(1.5)',
          border: '1px solid var(--fi-rim)',
          boxShadow: `0 40px 80px -24px color-mix(in srgb, ${FSH_V} 55%, transparent), 0 18px 40px -18px rgba(16,28,60,.42), inset 0 1.5px 0 rgba(255,255,255,.92), inset 0 -2px 6px rgba(120,110,170,.12)`,
          transform: leaving ? 'translateY(112%)' : 'none', transition: `transform .34s ${FSH_EASE}`, animation: 'fshUp .6s cubic-bezier(.3,1.25,.5,1)' }}>
          <span aria-hidden style={{ position: 'absolute', left: '50%', top: -150, width: 380, height: 300, marginLeft: -190, borderRadius: '50%', pointerEvents: 'none',
            background: 'radial-gradient(closest-side, rgba(192,176,245,.6), rgba(182,212,244,.25) 55%, transparent)', animation: `fshGlow 9s ${FSH_EASE} infinite` }} />
          {solid && <span aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(70% 42% at 0% 100%, rgba(150,232,210,.26), transparent 70%), radial-gradient(60% 42% at 100% 62%, rgba(230,183,224,.26), transparent 70%)' }} />}
          <div style={{ position: 'relative', width: 40, height: 5, borderRadius: 3, background: 'rgba(120,120,150,.26)', margin: '12px auto 0', flex: '0 0 auto' }} />
          {children}
        </div>
      </div>
    </FiPortal>
  );
}

const fshPill = { width: '100%', height: 54, border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
  background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', whiteSpace: 'nowrap',
  boxShadow: `0 20px 34px -14px ${FSH_V}, 0 6px 14px -6px rgba(43,42,106,.35), inset 0 1.5px 0 rgba(255,255,255,.5), inset 0 -3px 6px rgba(60,40,120,.18)` };

/* ---------- vilkår: oppsigelse av avtalen ---------- */
function FiTermsSheet({ onClose }) {
  const [leaving, setLeaving] = React.useState(false);
  const close = () => { if (leaving) return; setLeaving(true); setTimeout(onClose, 320); };
  const T = window.SU_TERMS || [];
  return (
    <FiSheetShell leaving={leaving} onScrim={close} maxH="88%">
      <div style={{ position: 'relative', padding: '16px 22px 0', textAlign: 'center', flex: '0 0 auto' }}>
        <span style={{ ...fshDome(54), margin: '0 auto', ...fshRise(.06) }}><Icon name="file-text" size={23} color={FSH_V} /></span>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: FSH_V, marginTop: 12, whiteSpace: 'nowrap', ...fshRise(.1) }}>{tr('Abonnementsvilkår', 'Subscription terms')}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: 'var(--ink)', lineHeight: '38px', marginTop: 5, letterSpacing: '-.01em', whiteSpace: 'nowrap', ...fshRise(.14) }}>{tr('Oppsigelse av avtalen', 'Cancelling the agreement')}</div>
        <p style={{ margin: '8px auto 0', maxWidth: 300, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', textWrap: 'pretty', ...fshRise(.18) }}>
          {tr('VIBE Sirkel er et løpende abonnement fra VIBE HELSE AS (org.nr. 937 442 912). Slik sier du opp:', 'VIBE Sirkel is a recurring subscription from VIBE HELSE AS (org. no. 937 442 912). How to cancel:')}</p>
      </div>
      <div className="vibe-scroll" style={{ position: 'relative', flex: '1 1 auto', minHeight: 0, overflowY: 'auto', padding: '14px 14px 10px',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 16px, #000 calc(100% - 18px), transparent 100%)', maskImage: 'linear-gradient(to bottom, transparent 0, #000 16px, #000 calc(100% - 18px), transparent 100%)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {T.map((x, i) => (
            <div key={x.t[0]} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 14px 12px 12px', borderRadius: 22, ...fshRise(.22 + i * .05),
              background: 'color-mix(in srgb, var(--surface) 64%, transparent)', border: '1px solid var(--fi-rim)',
              boxShadow: '0 12px 24px -18px rgba(90,80,170,.55), inset 0 1px 0 var(--fi-hi), inset 0 -2px 4px rgba(120,110,170,.07)' }}>
              <span style={fshDome(36)}>
                <Icon name={x.ic} size={16} color={FSH_V} />
                <span style={{ position: 'absolute', right: -3, top: -3, minWidth: 16, height: 16, borderRadius: 8, padding: '0 4px', display: 'grid', placeItems: 'center',
                  background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, boxShadow: '0 3px 6px -2px rgba(90,70,170,.6), inset 0 1px 0 rgba(255,255,255,.5)' }}>{i + 1}</span>
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr(x.t[0], x.t[1])}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', marginTop: 3, lineHeight: '20px', textWrap: 'pretty' }}>{tr(x.d[0], x.d[1])}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'relative', padding: '8px 20px 20px', flex: '0 0 auto' }}>
        <button onClick={close} className="vibe-press" style={fshPill}><Icon name="check" size={17} color="var(--on-brand)" />{tr('Forstått', 'Got it')}</button>
      </div>
    </FiSheetShell>
  );
}

/* ---------- rediger profil ---------- */
function FshField({ icon, label, value, onChange, type, placeholder, delay }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <label style={{ display: 'block', ...fshRise(delay) }}>
      <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', margin: '0 0 7px 6px' }}>{label}</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '7px 14px 7px 7px', borderRadius: 'var(--r-pill)', transition: `box-shadow .4s ${FSH_EASE}, border-color .4s ${FSH_EASE}`,
        background: 'color-mix(in srgb, var(--surface) 70%, transparent)', border: `1px solid ${focus ? 'color-mix(in srgb, ' + FSH_V + ' 45%, #fff)' : 'rgba(255,255,255,.75)'}`,
        boxShadow: focus ? `0 0 0 4px color-mix(in srgb, ${FSH_V} 14%, transparent), 0 14px 26px -16px ${FSH_V}, inset 0 2px 5px rgba(60,70,120,.07)` : '0 10px 22px -18px rgba(70,90,160,.6), inset 0 2px 5px rgba(60,70,120,.07), inset 0 -1px 0 rgba(255,255,255,.7)' }}>
        <span style={fshDome(36)}><Icon name={icon} size={16} color={FSH_V} /></span>
        <input type={type || 'text'} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)', padding: '8px 0' }} />
      </span>
    </label>
  );
}
function FiEditSheet({ name, setName, email, setEmail, leaving, onSave, onCancel }) {
  const initial = ((name || '').trim()[0] || 'M').toUpperCase();
  return (
    <FiSheetShell leaving={leaving} onScrim={onCancel}>
      <div style={{ position: 'relative', padding: '16px 20px 18px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <span style={{ position: 'relative', width: 64, height: 64, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: '38px', ...fshRise(.06),
            boxShadow: `0 16px 28px -10px ${FSH_V}, inset 0 2px 0 rgba(255,255,255,.55), inset 0 -4px 8px rgba(43,42,106,.25)` }}>
            <span aria-hidden style={{ position: 'absolute', inset: -7, borderRadius: '50%', border: `1.5px solid color-mix(in srgb, ${FSH_V} 28%, transparent)`, animation: `fshRing 8s ${FSH_EASE} infinite` }} />
            <span aria-hidden style={{ position: 'absolute', left: 14, top: 9, width: 20, height: 9, borderRadius: '50%', background: 'rgba(255,255,255,.6)', filter: 'blur(2px)' }} />
            <span style={{ position: 'relative' }}>{initial}</span></span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', letterSpacing: '-.01em', marginTop: 12, whiteSpace: 'nowrap', ...fshRise(.1) }}>{tr('Rediger profil', 'Edit profile')}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
          <FshField icon="user" label={tr('Navn', 'Name')} value={name} onChange={setName} placeholder={tr('Navn', 'Name')} delay={.16} />
          <FshField icon="mail" type="email" label={tr('E-post', 'Email')} value={email} onChange={setEmail} placeholder={tr('navn@epost.no', 'name@email.com')} delay={.22} />
        </div>
        <div style={{ marginTop: 20, ...fshRise(.28) }}>
          <button onClick={onSave} className="vibe-press" style={fshPill}><Icon name="check" size={17} color="var(--on-brand)" />{tr('Lagre', 'Save')}</button>
          <button onClick={onCancel} className="vibe-press" style={{ width: '100%', marginTop: 4, padding: 12, border: 'none', cursor: 'pointer', background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Avbryt', 'Cancel')}</button>
        </div>
      </div>
    </FiSheetShell>
  );
}
/* ---------- abonnementssiden: endre abonnement · fakturaer · pause/avslutt · kvittering · avslutt-ark ---------- */
const fshEn = (d) => d.replace('.', '').replace('jun', 'Jun').replace('mai', 'May').replace('apr', 'Apr').replace('mar', 'Mar');
const fshCard = (on, c = FSH_V) => ({ position: 'relative', display: 'flex', alignItems: 'center', gap: 12, borderRadius: 24, padding: '12px 14px 12px 12px', transition: `all .5s ${FSH_EASE}`,
  background: on ? `radial-gradient(120% 100% at 0% 50%, color-mix(in srgb, ${c} 14%, transparent), transparent 60%), color-mix(in srgb, var(--surface) 80%, transparent)` : 'color-mix(in srgb, var(--surface) 70%, transparent)',
  backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
  border: on ? `1px solid color-mix(in srgb, ${c} 45%, #fff)` : '1px solid rgba(255,255,255,.75)',
  boxShadow: on ? `0 0 0 3px color-mix(in srgb, ${c} 12%, transparent), 0 20px 34px -18px ${c}, 0 8px 16px -10px rgba(16,28,60,.22), inset 0 1.5px 0 rgba(255,255,255,.9)`
    : '0 16px 28px -20px rgba(70,90,160,.55), 0 6px 12px -8px rgba(16,28,60,.14), inset 0 1.5px 0 rgba(255,255,255,.9), inset 0 -2px 4px rgba(120,110,170,.07)' });
const fshChip = (c, bg) => ({ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 11px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', flex: '0 0 auto',
  fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: c, background: bg || `color-mix(in srgb, ${c} 12%, var(--fi-chip))`,
  border: '1px solid var(--fi-rim)', boxShadow: `0 6px 12px -8px ${c}, inset 0 1px 0 var(--fi-hi)` });

function FiPlanRows({ rows, future, founding, onChangePlan }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {rows.map(([t, p, cur], i) => {
        const gold = /Founding/.test(t), c = gold ? '#B8862E' : FSH_V, can = !cur && future;
        const ic = cur ? 'check' : gold ? 'crown' : /Måned|Month/i.test(t) ? 'calendar' : 'calendar-range';
        return (
          <div key={t} onClick={() => { if (can && onChangePlan) onChangePlan(); }} className={can ? 'vibe-press' : ''} style={{ ...fshCard(cur, c), cursor: can ? 'pointer' : 'default', ...fshRise(.05 + i * .05) }}>
            <span style={cur ? { ...fshDome(38, c), background: gold ? 'linear-gradient(140deg,#E9CF96,#B8862E)' : 'var(--grad-brand)' } : fshDome(38, c)}><Icon name={ic} size={16} color={cur ? '#fff' : c} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)', whiteSpace: 'normal', overflow: 'hidden', textOverflow: 'clip' }}>{t}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 2, whiteSpace: 'nowrap' }}>{p}</div>
            </div>
            {cur ? <span style={fshChip(c)}>{tr('Nåværende', 'Current')}</span>
              : can ? <span style={fshChip(FSH_V)}>{tr('Bytt', 'Switch')}<Icon name="arrow-right" size={12} color={FSH_V} /></span> : null}
          </div>
        );
      })}
      {future && (
        <div style={{ ...fshCard(false), background: 'color-mix(in srgb, var(--surface) 46%, transparent)', boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,.7), inset 0 -2px 4px rgba(120,110,170,.06)', ...fshRise(.05 + rows.length * .05) }}>
          <span style={{ ...fshDome(38, '#8A93B8'), opacity: .85 }}><Icon name="lock" size={15} color="#7A84A8" /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)' }}>Premium</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', marginTop: 2, lineHeight: '20px' }}>{founding ? tr('Founding-oppgradering kr 2490 første år', 'Founding upgrade kr 2490 first year') : tr('Fordypninger & programmer', 'Deep-dives & programs')}</div>
          </div>
          <span style={fshChip('#6E7899')}>{tr('Jan 2027', 'Jan 2027')}</span>
        </div>
      )}
    </div>
  );
}

function FiInvoiceList({ list, onOpen }) {
  return (
    <div style={{ ...fshCard(false), display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 2, padding: 6 }}>
      {list.map(([d, a, s], i) => (
        <button key={i} onClick={() => onOpen({ d, a, s })} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', textAlign: 'left', border: 'none', cursor: 'pointer', padding: '9px 10px', borderRadius: 18,
          background: i % 2 ? 'transparent' : 'var(--fi-zebra)', ...fshRise(.05 + i * .04) }}>
          <span style={fshDome(36)}><Icon name="receipt" size={15} color={FSH_V} /></span>
          <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr(d, fshEn(d))}</span>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>{a}</span>
          <span style={fshChip('#2E9C7E')}>{tr(s, 'Paid')}</span>
          <Icon name="chevron-right" size={16} color="var(--ink-3)" />
        </button>
      ))}
    </div>
  );
}

function FiSubActions({ onCancel }) {
  const base = { flex: 1, height: 50, cursor: 'pointer', borderRadius: 'var(--r-pill)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, whiteSpace: 'nowrap',
    fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)' };
  return (
    <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
      <button className="vibe-press" style={{ ...base, color: 'var(--ink)', background: 'color-mix(in srgb, var(--surface) 80%, transparent)', border: '1px solid var(--fi-rim)',
        boxShadow: '0 16px 28px -18px rgba(70,90,160,.6), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px rgba(120,110,170,.1)' }}>
        <Icon name="pause" size={16} color="var(--ink-2)" />{tr('Sett på pause', 'Pause')}</button>
      <button onClick={onCancel} className="vibe-press" style={{ ...base, color: '#C2506A', background: 'linear-gradient(180deg, rgba(255,240,244,.85), rgba(250,226,233,.72))', border: '1px solid rgba(255,255,255,.8)',
        boxShadow: '0 16px 28px -18px rgba(200,80,107,.7), inset 0 1.5px 0 #fff, inset 0 -2px 4px rgba(200,80,107,.1)' }}>
        <Icon name="x-circle" size={16} color="#C2506A" />{tr('Avslutt', 'Cancel')}</button>
    </div>
  );
}

function useFshClose(cb) {
  const [leaving, setLeaving] = React.useState(false);
  const close = (then) => { if (leaving) return; setLeaving(true); setTimeout(() => { cb && cb(); then && then(); }, 320); };
  return [leaving, close];
}
function FiReceiptSheet({ inv, planLabel, onClose }) {
  const [leaving, close] = useFshClose(onClose);
  const rows = [[tr('Abonnement', 'Subscription'), planLabel], [tr('Betalingsmetode', 'Payment method'), 'Vipps'], [tr('Status', 'Status'), tr(inv.s, 'Paid')]];
  return (
    <FiSheetShell leaving={leaving} onScrim={() => close()}>
      <div style={{ position: 'relative', padding: '16px 20px 18px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <span style={{ ...fshDome(58), ...fshRise(.06) }}>
            <span aria-hidden style={{ position: 'absolute', inset: -7, borderRadius: '50%', border: `1.5px solid color-mix(in srgb, ${FSH_V} 28%, transparent)`, animation: `fshRing 8s ${FSH_EASE} infinite` }} />
            <Icon name="receipt" size={24} color={FSH_V} /></span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginTop: 12, whiteSpace: 'nowrap', ...fshRise(.1) }}>{tr('Kvittering', 'Receipt')}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, ...fshRise(.14) }}>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{tr(inv.d, fshEn(inv.d))}</span>
            <span style={fshChip('#2E9C7E')}><Icon name="check" size={11} color="#2E9C7E" />{tr(inv.s, 'Paid')}</span>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, letterSpacing: '-.02em', color: 'var(--ink)', lineHeight: '38px', marginTop: 16, whiteSpace: 'nowrap', ...fshRise(.18) }}>{inv.a}</div>
        </div>
        <div style={{ ...fshCard(false), display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 0, padding: '6px 16px', marginTop: 18, ...fshRise(.22) }}>
          {rows.map(([k, v]) => (
            <div key={k} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '11px 0' }}>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{k}</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, ...fshRise(.28) }}>
          <button onClick={() => close()} className="vibe-press" style={fshPill}><Icon name="download" size={17} color="var(--on-brand)" />{tr('Last ned PDF', 'Download PDF')}</button>
          <button onClick={() => close()} className="vibe-press" style={{ width: '100%', marginTop: 4, padding: 12, border: 'none', cursor: 'pointer', background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Lukk', 'Close')}</button>
        </div>
      </div>
    </FiSheetShell>
  );
}
function FiCancelSheet({ founding, onClose }) {
  const [leaving, close] = useFshClose(onClose);
  return (
    <FiSheetShell leaving={leaving} onScrim={() => close()}>
      <div style={{ position: 'relative', padding: '16px 20px 16px', textAlign: 'center' }}>
        <span style={{ ...fshDome(58), margin: '0 auto', ...fshRise(.06) }}>
          <span aria-hidden style={{ position: 'absolute', inset: -7, borderRadius: '50%', border: `1.5px solid color-mix(in srgb, ${FSH_V} 28%, transparent)`, animation: `fshRing 8s ${FSH_EASE} infinite` }} />
          <Icon name="leaf" size={24} color={FSH_V} /></span>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginTop: 12, whiteSpace: 'nowrap', ...fshRise(.1) }}>{tr('Avslutte abonnementet?', 'Cancel subscription?')}</div>
        {founding && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, margin: '14px 0 0', padding: '11px 13px 11px 11px', borderRadius: 20, textAlign: 'left', ...fshRise(.14),
            background: 'linear-gradient(135deg, rgba(251,239,210,.9), rgba(246,227,188,.8))', border: '1px solid rgba(255,255,255,.8)', boxShadow: '0 12px 24px -16px rgba(193,150,72,.8), inset 0 1px 0 #fff' }}>
            <span style={fshDome(30, '#B8862E')}><Icon name="crown" size={14} color="#B8862E" /></span>
            <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 13, color: '#7A5A1E', lineHeight: '20px' }}>
              {tr('Du er Founding Member. Avslutter du nå, mister du den rabatterte prisen for godt — den kan ikke fås tilbake.', 'You are a Founding Member. If you cancel now, you lose your discounted price for good — it cannot be regained.')}</span>
          </div>
        )}
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', lineHeight: '20px', margin: '12px auto 18px', maxWidth: 300, textWrap: 'pretty', ...fshRise(.18) }}>
          {tr('Du beholder tilgangen ut perioden, til 14. juli 2026, og det skjer ingen nye trekk. Du kan også stoppe avtalen direkte i Vipps under Avtaler. Vil du heller pause i stedet?', 'You keep access through the period, until 14 Jul 2026, and no further charges are made. You can also stop the agreement directly in Vipps under Agreements. Would you rather pause instead?')}</p>
        <div style={fshRise(.24)}>
          <button onClick={() => close()} className="vibe-press" style={fshPill}><Icon name="heart" size={17} color="var(--on-brand)" />{tr('Behold abonnementet', 'Keep subscription')}</button>
          <button onClick={() => close()} className="vibe-press" style={{ width: '100%', marginTop: 4, padding: 12, border: 'none', cursor: 'pointer', background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: '#C2506A' }}>{tr('Avslutt likevel', 'Cancel anyway')}</button>
        </div>
      </div>
    </FiSheetShell>
  );
}

(() => {
  const old = document.getElementById('fsh-kf'); if (old) old.remove();
  const s = document.createElement('style'); s.id = 'fsh-kf';
  s.textContent = '@keyframes fshUp{0%{transform:translateY(100%)}100%{transform:none}}'
    + '@keyframes fshFade{from{opacity:0}to{opacity:1}}'
    + '@keyframes fshRise{0%{opacity:0;transform:translateY(14px)}70%{opacity:1;transform:translateY(-2px)}100%{opacity:1;transform:none}}'
    + '@keyframes fshGlow{0%,100%{opacity:.75;transform:scale(.95)}50%{opacity:1;transform:scale(1.05)}}'
    + '@keyframes fshRing{0%,100%{opacity:.5;transform:scale(.96)}50%{opacity:1;transform:scale(1.06)}}'
    + '@media (prefers-reduced-motion: reduce){[style*="fshUp"],[style*="fshRise"],[style*="fshGlow"],[style*="fshRing"],[style*="fshFade"]{animation:none!important}}';
  document.head.appendChild(s);
})();

/* «Velg ditt brukernavn» i glassdesign — ligger over fanelinjen (portal), live sjekk som lys og form */
function FiUsernameSheet({ val, setVal, state, msg, save, leaving, onCancel }) {
  const ok = state === 'free', bad = state === 'taken' || state === 'invalid';
  const c = ok ? '#4FA07E' : bad ? '#C2506A' : FSH_V;
  const v = (val || '').trim().toLowerCase();
  const rules = [
    [v.length >= 3 && v.length <= 20, tr('3–20 tegn', '3–20 chars')],
    [!!v && /^[a-z0-9_.]+$/.test(v), tr('a–z, 0–9, _ og .', 'a–z, 0–9, _ and .')],
    [ok || state === 'same', tr('Unikt', 'Unique')]];
  return (
    <FiSheetShell leaving={leaving} onScrim={onCancel}>
      <div style={{ position: 'relative', padding: '18px 20px 20px' }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', whiteSpace: 'nowrap', ...fshRise(.05) }}>{tr('VIBE-brukernavn', 'VIBE username')}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginTop: 6, whiteSpace: 'nowrap', ...fshRise(.09) }}>{tr('Velg ditt brukernavn', 'Choose your username')}</div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 18, height: 60, padding: '0 14px 0 8px', borderRadius: 22, cursor: 'text', ...fshRise(.13),
          background: 'color-mix(in srgb, var(--surface) 72%, transparent)', border: '1px solid ' + (ok || bad ? `color-mix(in srgb, ${c} 55%, transparent)` : 'var(--fi-rim)'),
          boxShadow: `0 0 0 ${ok || bad ? 4 : 0}px color-mix(in srgb, ${c} 14%, transparent), 0 14px 26px -18px ${c}, inset 0 2px 5px rgba(20,28,60,.08), inset 0 1px 0 var(--fi-hi)`, transition: `border-color .3s ${FSH_EASE}, box-shadow .4s ${FSH_EASE}` }}>
          <span style={fshDome(42, c)}><span style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: c, transition: 'color .3s' }}>@</span></span>
          <input value={val} autoFocus onChange={e => setVal(e.target.value.replace(/\s/g, '').toLowerCase().slice(0, 20))} placeholder={tr('brukernavn', 'username')} aria-label={tr('Brukernavn', 'Username')}
            style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)' }} />
          {(ok || bad) && <span key={state} style={{ display: 'grid', animation: `fshRise .45s ${FSH_EASE}` }}><Icon name={ok ? 'check-circle-2' : 'alert-circle'} size={20} color={c} /></span>}
        </label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 10, minHeight: 18, ...fshRise(.17) }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', flex: '0 0 auto', background: c, boxShadow: `0 0 8px ${c}`, transition: 'background .3s' }} />
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: ok || bad ? c : 'var(--ink-2)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{msg}</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12, ...fshRise(.2) }}>
          {rules.map(([on, t]) => <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px 5px 7px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap',
            fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: on ? '#3E8F6E' : 'var(--ink-3)', transition: `all .35s ${FSH_EASE}`,
            background: on ? 'color-mix(in srgb, #4FA07E 14%, transparent)' : 'color-mix(in srgb, var(--surface) 60%, transparent)', border: '1px solid ' + (on ? 'color-mix(in srgb, #4FA07E 35%, transparent)' : 'var(--fi-rim)') }}>
            <Icon name={on ? 'check' : 'circle'} size={11} color={on ? '#4FA07E' : 'var(--ink-3)'} />{t}</span>)}
        </div>
        <button onClick={save} disabled={!ok} className="vibe-press" style={{ ...fshPill, marginTop: 20, ...fshRise(.24), transition: `all .4s ${FSH_EASE}`,
          ...(ok ? {} : { background: 'color-mix(in srgb, var(--surface) 70%, transparent)', color: 'var(--ink-3)', cursor: 'default', boxShadow: 'inset 0 1px 0 var(--fi-hi), inset 0 0 0 1px var(--fi-rim)' }) }}>
          {tr('Lagre brukernavn', 'Save username')}</button>
        <button onClick={onCancel} className="vibe-press" style={{ display: 'block', width: '100%', marginTop: 4, padding: 12, border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Avbryt', 'Cancel')}</button>
      </div>
    </FiSheetShell>
  );
}
Object.assign(window, { FiUsernameSheet, FiPortal, FiSheetShell, FiTermsSheet, FiEditSheet, FiPlanRows, FiInvoiceList, FiSubActions, FiReceiptSheet, FiCancelSheet });
