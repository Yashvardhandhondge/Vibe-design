/* ============================================================
   VIBE — vibeshop  ·  vibeshop.jsx   (Vibe Future only)
   VIBE merch shop: product grid → detail → handlekurv → utsjekk →
   bekreftelse. Drag-and-drop <image-slot> product photos. A small
   module-level cart store survives the stack-nav screen swaps.
   Reuses window globals from shared.jsx + atmosphere.jsx + future.jsx.
   Identifiers (VS_ / Vibe* / vs*) avoid Babel global collisions.
   ============================================================ */

const VS_ACCENT = 'var(--brand-violet)';
const VS_CATS = ['Alle', 'Klær', 'Utstyr', 'Tilbehør'];
const VS_CAT_EN = { 'Alle': 'All', 'Klær': 'Clothing', 'Utstyr': 'Gear', 'Tilbehør': 'Accessories' };
const VS_VAL_EN = { 'Stål': 'Steel', 'Matt sort': 'Matte black', 'Lavendel': 'Lavender', 'Natur': 'Natural', 'Salvie': 'Sage', 'Sand': 'Sand', 'Mørk grå': 'Dark grey' };
const VS_OPT_EN = { 'Størrelse': 'Size', 'Farge': 'Colour' };
const VS_MERCH = [
  { id: 'hoodie',  name: 'VIBE hettegenser',     name_en: 'VIBE hoodie',            price: 899, cat: 'Klær',     tint: '#E7E3F4',
    blurb: 'Børstet økologisk bomull i støvet lavendel. Laget for rolige morgener og kjølige kvelder.',
    blurb_en: 'Brushed organic cotton in dusty lavender. Made for calm mornings and cool evenings.',
    opt: { label: 'Størrelse', values: ['XS', 'S', 'M', 'L', 'XL'] } },
  { id: 'tee',     name: 'VIBE t-skjorte',       name_en: 'VIBE t-shirt',          price: 449, cat: 'Klær',     tint: '#E6EEF7',
    blurb: 'Lett, mykt jersey med et diskret firkløver-merke ved hjertet.',
    blurb_en: 'Light, soft jersey with a discreet four-leaf mark at the heart.',
    opt: { label: 'Størrelse', values: ['XS', 'S', 'M', 'L', 'XL'] } },
  { id: 'socks',   name: 'VIBE ullsokker',       name_en: 'VIBE wool socks',       price: 149, cat: 'Klær',     tint: '#F2E7EE',
    blurb: 'Lune merinosokker for hvile, yoga og lange morgener.',
    blurb_en: 'Warm merino socks for rest, yoga and long mornings.',
    opt: { label: 'Størrelse', values: ['36–40', '41–45'] } },
  { id: 'bottle',  name: 'VIBE drikkeflaske',    name_en: 'VIBE water bottle',     price: 379, cat: 'Tilbehør', tint: '#E3EEF0',
    blurb: 'Isolert stålflaske, 500 ml. Holder kaldt i 24 timer, varmt i 12.',
    blurb_en: 'Insulated steel bottle, 500 ml. Keeps cold for 24 hours, hot for 12.',
    opt: { label: 'Farge', values: ['Stål', 'Matt sort', 'Lavendel'] } },
  { id: 'tote',    name: 'VIBE tote-bag',        name_en: 'VIBE tote bag',         price: 299, cat: 'Tilbehør', tint: '#EFEADD',
    blurb: 'Romslig lerretsbag i økologisk bomull med firkløver-trykk.',
    blurb_en: 'Roomy organic-cotton canvas bag with a four-leaf print.',
    opt: { label: 'Farge', values: ['Natur', 'Lavendel'] } },
  { id: 'mat',     name: 'VIBE yogamatte',       name_en: 'VIBE yoga mat',         price: 749, cat: 'Utstyr',   tint: '#E5EDE6',
    blurb: 'Naturgummi, 5 mm. Mykt, stødig feste for kropp og pust.',
    blurb_en: 'Natural rubber, 5 mm. Soft, steady grip for body and breath.',
    opt: { label: 'Farge', values: ['Salvie', 'Lavendel', 'Sand'] } },
  { id: 'cushion', name: 'VIBE meditasjonspute', name_en: 'VIBE meditation cushion', price: 599, cat: 'Utstyr',   tint: '#EDE9F2',
    blurb: 'Bokhvete-fylt zafu i naturlin. Sitt stødig — og lenge.',
    blurb_en: 'Buckwheat-filled zafu in natural linen. Sit steady — and long.',
    opt: { label: 'Farge', values: ['Natur', 'Mørk grå'] } },
];
const VS_FIND = (id) => VS_MERCH.find(p => p.id === id);
const vsCat = (c) => tr(c, VS_CAT_EN[c]);
const vsName = (p) => tr(p.name, p.name_en);
const vsBlurb = (p) => tr(p.blurb, p.blurb_en);
const vsVal = (v) => tr(v, VS_VAL_EN[v] || v);
const vsOpt = (l) => tr(l, VS_OPT_EN[l] || l);

/* ---- tiny cart store (module-level so it survives screen swaps) ---- */
const VS_BAG = { items: [], subs: new Set() };
const vsEmit = () => VS_BAG.subs.forEach(f => f());
function vsAdd(p, variant, qty) {
  const key = p.id + (variant ? '|' + variant : '');
  const ex = VS_BAG.items.find(i => i.key === key);
  if (ex) ex.qty += qty;
  else VS_BAG.items.push({ key, id: p.id, name: p.name, price: p.price, variant, qty });
  vsEmit();
}
function vsSetQty(key, q) { const it = VS_BAG.items.find(i => i.key === key); if (it) it.qty = Math.max(1, q); vsEmit(); }
function vsRemove(key) { VS_BAG.items = VS_BAG.items.filter(i => i.key !== key); vsEmit(); }
function vsClear() { VS_BAG.items = []; vsEmit(); }
const vsCount = () => VS_BAG.items.reduce((s, i) => s + i.qty, 0);
const vsSubtotal = () => VS_BAG.items.reduce((s, i) => s + i.price * i.qty, 0);
const vsFrakt = (sub) => (sub === 0 || sub >= 999) ? 0 : 79;
const vsFmt = (n) => 'kr ' + Math.round(n).toLocaleString('nb-NO');
function useVsBag() {
  const [, force] = React.useState(0);
  React.useEffect(() => { const f = () => force(n => n + 1); VS_BAG.subs.add(f); return () => VS_BAG.subs.delete(f); }, []);
  return VS_BAG.items;
}

/* image-slot helper — persistent, shape-able product photo */
function vsSlot(id, extra) {
  return React.createElement('image-slot', Object.assign({
    id: 'vibeshop-' + id, fit: 'cover', shape: 'rounded', radius: '0', placeholder: tr('slipp inn produktbilde', 'drop in a product photo'),
    style: { position: 'absolute', inset: 0, width: '100%', height: '100%', '--is-bg': 'transparent' },
  }, extra || {}));
}

/* ---- bag button with live count badge ---- */
function VsBagBtn({ onClick, dark }) {
  const count = useVsBag() && vsCount();
  return (
    <button onClick={onClick} className="vibe-press" aria-label={tr('handlekurv', 'cart')} style={{ position: 'relative', width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', flex: '0 0 auto',
      background: dark ? 'rgba(255,255,255,.16)' : 'var(--surface)', border: dark ? '1px solid rgba(255,255,255,.25)' : '1px solid var(--hairline)', display: 'grid', placeItems: 'center', boxShadow: dark ? 'none' : 'var(--sh-xs)' }}>
      <Icon name="shopping-bag" size={19} color={dark ? '#fff' : 'var(--ink)'} />
      {count > 0 && <span style={{ position: 'absolute', top: -3, right: -3, minWidth: 18, height: 18, padding: '0 5px', borderRadius: 999,
        background: VS_ACCENT, color: '#fff', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, display: 'grid', placeItems: 'center',
        border: '2px solid var(--cream)' }}>{count}</span>}
    </button>
  );
}

/* ---- product tile (grid) ---- */
function VsTile({ p, onClick }) {
  return (
    <button onClick={onClick} className="vibe-press" style={{ display: 'flex', flexDirection: 'column', border: 'none', background: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', width: '100%' }}>
      <div style={{ position: 'relative', width: '100%', aspectRatio: '1 / 1', borderRadius: 18, overflow: 'hidden', background: p.tint, boxShadow: 'var(--sh-sm)', border: '1px solid var(--hairline-2)' }}>
        {vsSlot(p.id, { style: { position: 'absolute', inset: 0, width: '100%', height: '100%', '--is-bg': 'transparent', pointerEvents: 'none' } })}
      </div>
      <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)', marginTop: 9 }}>{vsName(p)}</div>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 2 }}>{vsFmt(p.price)}</div>
    </button>
  );
}

/* ===================== SHOP HUB ===================== */
function VibeShop({ onBack, onOpen, onOpenBag }) {
  const [cat, setCat] = React.useState('Alle');
  const list = VS_MERCH.filter(p => cat === 'Alle' || p.cat === cat);
  return (
    <div data-screen-label="vibeshop" style={{ position: 'absolute', inset: 0, background: 'var(--cream)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -120, left: -40, right: -40, height: 300, pointerEvents: 'none',
        background: 'radial-gradient(58% 70% at 26% 6%, rgba(154,161,219,.26), transparent 62%), radial-gradient(56% 64% at 90% 2%, rgba(230,183,224,.22), transparent 62%)' }} />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '54px 22px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <BackBtn onClick={onBack} dark={false} />
          <div style={{ flex: 1, fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: 'var(--ink)' }}>vibeshop</div>
          <VsBagBtn onClick={onOpenBag} />
        </div>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', margin: '12px 0 0', maxWidth: 290 }}>
          {tr('Merch laget for ro — mykt, nordisk og bygget for å vare.', 'Merch made for calm — soft, Nordic and built to last.')}</p>

        {/* category chips */}
        <div className="vibe-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginTop: 18, paddingBottom: 2 }}>
          {VS_CATS.map(c => {
            const on = cat === c;
            return (
              <button key={c} onClick={() => setCat(c)} className="vibe-press" style={{ flex: '0 0 auto', border: on ? '1px solid var(--ink)' : '1px solid var(--hairline)', cursor: 'pointer',
                fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, borderRadius: 'var(--r-pill)', padding: '9px 16px', whiteSpace: 'nowrap',
                background: on ? 'linear-gradient(180deg, color-mix(in srgb, var(--ink) 78%, #8A93C8), var(--ink))' : 'var(--surface)', color: on ? 'var(--cream)' : 'var(--ink-2)',
                boxShadow: on ? '0 10px 22px -8px rgba(20,28,48,.55), 0 2px 6px rgba(20,28,48,.18), inset 0 1px 0 rgba(255,255,255,.22), inset 0 -3px 6px rgba(0,0,0,.35)' : 'var(--sh-xs)' }}>{vsCat(c)}</button>
            );
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 18 }}>
          {list.map(p => <VsTile key={p.id} p={p} onClick={() => onOpen(p)} />)}
        </div>
      </div>
    </div>
  );
}

/* ---- qty stepper ---- */
function VsQty({ qty, onChange, dark }) {
  const c = dark ? '#fff' : 'var(--ink)';
  const bd = dark ? 'rgba(255,255,255,.25)' : 'var(--hairline)';
  const Btn = ({ ic, d }) => (
    <button onClick={() => onChange(qty + d)} className="vibe-press" disabled={qty + d < 1} style={{ width: 34, height: 34, borderRadius: '50%', cursor: qty + d < 1 ? 'default' : 'pointer',
      border: '1px solid ' + bd, background: 'transparent', display: 'grid', placeItems: 'center', opacity: qty + d < 1 ? .4 : 1 }}>
      <Icon name={ic} size={16} color={c} /></button>
  );
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
      <Btn ic="minus" d={-1} />
      <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: c, minWidth: 18, textAlign: 'center' }}>{qty}</span>
      <Btn ic="plus" d={1} />
    </div>
  );
}

/* ===================== PRODUCT DETAIL ===================== */
function VibeProduct({ product, onBack, onOpenBag }) {
  const p = product || VS_MERCH[0];
  const [variant, setVariant] = React.useState(p.opt ? p.opt.values[0] : null);
  const [qty, setQty] = React.useState(1);
  const [added, setAdded] = React.useState(false);
  const add = () => { vsAdd(p, variant, qty); setAdded(true); setTimeout(() => setAdded(false), 1700); };
  return (
    <div data-screen-label="vibeshop – produkt" style={{ position: 'absolute', inset: 0, background: 'var(--cream)', overflow: 'hidden' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 116 }}>
        {/* hero photo */}
        <div style={{ position: 'relative', width: '100%', height: 360, background: p.tint }}>
          {vsSlot(p.id, { style: { position: 'absolute', inset: 0, width: '100%', height: '100%', '--is-bg': 'transparent' } })}
          <div style={{ position: 'absolute', top: 54, left: 22, right: 22, display: 'flex', justifyContent: 'space-between' }}>
            <BackBtn onClick={onBack} dark={false} />
            <VsBagBtn onClick={onOpenBag} />
          </div>
        </div>

        <div style={{ padding: '20px 22px 0' }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: VS_ACCENT }}>{vsCat(p.cat)}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, marginTop: 6 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, color: 'var(--ink)', lineHeight: '38px' }}>{vsName(p)}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', whiteSpace: 'nowrap' }}>{vsFmt(p.price)}</div>
          </div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', margin: '12px 0 0' }}>{vsBlurb(p)}</p>

          {/* variant */}
          {p.opt && <div style={{ marginTop: 22 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)', marginBottom: 10 }}>{vsOpt(p.opt.label)}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {p.opt.values.map(v => {
                const on = variant === v;
                return (
                  <button key={v} onClick={() => setVariant(v)} className="vibe-press" style={{ cursor: 'pointer', border: on ? '1.5px solid var(--ink)' : '1px solid var(--hairline)',
                    background: on ? 'linear-gradient(180deg, color-mix(in srgb, var(--ink) 78%, #8A93C8), var(--ink))' : 'var(--surface)', color: on ? 'var(--cream)' : 'var(--ink-2)', borderRadius: 'var(--r-pill)',
                    padding: '10px 16px', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500 }}>{vsVal(v)}</button>
                );
              })}
            </div>
          </div>}

          {/* qty */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 24 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)' }}>{tr('Antall', 'Quantity')}</div>
            <VsQty qty={qty} onChange={setQty} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 26, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>
            <Icon name="truck" size={16} color="var(--ink-3)" />{tr('Fri frakt over kr 999 · 2–4 dager', 'Free shipping over kr 999 · 2–4 days')}</div>
        </div>
      </div>

      {/* fixed add-to-bag bar */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 28px', background: 'linear-gradient(to top, var(--cream) 72%, transparent)', }}>
        <button onClick={add} className="vibe-press" style={{ width: '100%', height: 54, border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)',
          background: added ? 'var(--positive, #4F9D78)' : 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px',
          boxShadow: 'var(--sh-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, transition: 'background .3s' }}>
          {added
            ? <React.Fragment><Icon name="check" size={19} color="var(--on-brand)" />{tr('Lagt i kurv', 'Added to bag')}</React.Fragment>
            : <React.Fragment>{tr('Legg i kurv · ', 'Add to bag · ')}{vsFmt(p.price * qty)}</React.Fragment>}
        </button>
      </div>
    </div>
  );
}

/* ---- a line in the bag ---- */
function VsBagRow({ it }) {
  const p = VS_FIND(it.id) || {};
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '12px 0' }}>
      <div style={{ position: 'relative', width: 64, height: 64, borderRadius: 14, overflow: 'hidden', flex: '0 0 auto', background: p.tint || 'var(--cream-deep)' }}>
        {vsSlot(it.id, { style: { position: 'absolute', inset: 0, width: '100%', height: '100%', '--is-bg': 'transparent', pointerEvents: 'none' } })}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{tr(it.name, (p || {}).name_en)}</div>
        {it.variant && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 2 }}>{vsVal(it.variant)}</div>}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
          <VsQty qty={it.qty} onChange={(q) => vsSetQty(it.key, q)} />
          <button onClick={() => vsRemove(it.key)} className="vibe-press" aria-label={tr('fjern', 'remove')} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 4, display: 'grid' }}>
            <Icon name="trash-2" size={16} color="var(--ink-3)" /></button>
        </div>
      </div>
      <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)', whiteSpace: 'nowrap' }}>{vsFmt(it.price * it.qty)}</div>
    </div>
  );
}

/* ===================== BAG (handlekurv) ===================== */
function VibeBag({ onBack, onCheckout }) {
  const items = useVsBag();
  const sub = vsSubtotal();
  const frakt = vsFrakt(sub);
  const empty = items.length === 0;
  return (
    <div data-screen-label="vibeshop – handlekurv" style={{ position: 'absolute', inset: 0, background: 'var(--cream)', overflow: 'hidden' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '54px 22px', paddingBottom: empty ? 40 : 150 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <BackBtn onClick={onBack} dark={false} />
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: 'var(--ink)' }}>{tr('Handlekurv', 'Cart')}</div>
        </div>

        {empty ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginTop: 90, color: 'var(--ink-3)' }}>
            <span style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--surface)', display: 'grid', placeItems: 'center', boxShadow: 'var(--sh-sm)' }}>
              <Icon name="shopping-bag" size={28} color="var(--ink-3)" /></span>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)', marginTop: 18 }}>{tr('Kurven er tom', 'Your cart is empty')}</div>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', margin: '8px 0 18px', maxWidth: 230 }}>{tr('Finn noe mykt og varig i vibeshop.', 'Find something soft and lasting in vibeshop.')}</p>
            <button onClick={onBack} className="vibe-press" style={{ border: 'none', cursor: 'pointer', background: 'var(--ink)', color: 'var(--cream)',
              borderRadius: 'var(--r-pill)', padding: '12px 22px', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px' }}>{tr('Til vibeshop', 'To vibeshop')}</button>
          </div>
        ) : (
          <React.Fragment>
            <div style={{ background: 'var(--surface)', borderRadius: 20, padding: '4px 16px', marginTop: 18, boxShadow: 'var(--sh-sm)' }}>
              {items.map((it, i) => (
                <div key={it.key} style={{ borderTop: i ? '1px solid var(--hairline-2)' : 'none' }}><VsBagRow it={it} /></div>
              ))}
            </div>
            <div style={{ background: 'var(--surface)', borderRadius: 20, padding: 18, marginTop: 14, boxShadow: 'var(--sh-sm)', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>{tr('Delsum', 'Subtotal')}</span><span style={{ color: 'var(--ink)' }}>{vsFmt(sub)}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 9 }}><span>{tr('Frakt', 'Shipping')}</span><span style={{ color: 'var(--ink)' }}>{frakt === 0 ? tr('Gratis', 'Free') : vsFmt(frakt)}</span></div>
              {frakt > 0 && <div style={{ fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 6 }}>{tr('Kr ' + (999 - sub).toLocaleString('nb-NO') + ' unna fri frakt.', 'Kr ' + (999 - sub).toLocaleString('en-US') + ' away from free shipping.')}</div>}
              <div style={{ height: 1, background: 'var(--hairline-2)', margin: '14px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: 500, color: 'var(--ink)' }}>{tr('Totalt', 'Total')}</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)' }}>{vsFmt(sub + frakt)}</span></div>
            </div>
          </React.Fragment>
        )}
      </div>

      {!empty && (
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 28px', background: 'linear-gradient(to top, var(--cream) 72%, transparent)' }}>
          <button onClick={onCheckout} className="vibe-press" style={{ width: '100%', height: 54, border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)',
            background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow)' }}>
            {tr('Til utsjekk · ', 'To checkout · ')}{vsFmt(sub + frakt)}</button>
        </div>
      )}
    </div>
  );
}

/* ===================== CHECKOUT (utsjekk) ===================== */
function VibeCheckout({ onBack, onDone }) {
  const items = useVsBag();
  const sub = vsSubtotal();
  const frakt = vsFrakt(sub);
  const total = sub + frakt;
  const [pay, setPay] = React.useState('vipps');
  const [done, setDone] = React.useState(false);
  const order = React.useMemo(() => 'VB-' + Math.floor(100000 + Math.random() * 900000), []);
  const pays = [['vipps', 'Vipps', 'smartphone'], ['kort', tr('Kort', 'Card'), 'credit-card'], ['klarna', tr('Klarna — del opp', 'Klarna — split it'), 'wallet']];

  if (done) {
    return (
      <div data-screen-label="vibeshop – bekreftelse" style={{ position: 'absolute', inset: 0, background: 'var(--cream)', display: 'grid', placeItems: 'center', padding: 30, textAlign: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -120, left: -40, right: -40, height: 320, pointerEvents: 'none',
          background: 'radial-gradient(60% 70% at 50% 0%, rgba(154,161,219,.3), transparent 64%)' }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="vibe-breathe" style={{ width: 84, height: 84, borderRadius: '50%', display: 'grid', placeItems: 'center',
            background: 'var(--grad-brand)', boxShadow: 'var(--sh-glow)' }}>
            <Icon name="check" size={38} color="var(--on-brand)" /></div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: 'var(--ink)', marginTop: 24 }}>{tr('Takk, Malin', 'Thank you, Malin')}</div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, color: 'var(--ink-2)', margin: '10px 0 0', maxWidth: 270, lineHeight: '24px' }}>
            {tr('Bestillingen din er bekreftet. Du får en kvittering på e-post.', 'Your order is confirmed. You’ll get a receipt by email.')}</p>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 16, letterSpacing: '.04em' }}>{tr('Ordrenr. ', 'Order no. ')}{order}</div>
          <button onClick={() => { vsClear(); onDone && onDone(); }} className="vibe-press" style={{ marginTop: 28, border: 'none', cursor: 'pointer',
            background: 'var(--ink)', color: 'var(--cream)', borderRadius: 'var(--r-pill)', padding: '14px 26px', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px' }}>
            {tr('Tilbake til vibeshop', 'Back to vibeshop')}</button>
        </div>
      </div>
    );
  }

  const card = { background: 'var(--surface)', borderRadius: 20, padding: 18, marginTop: 14, boxShadow: 'var(--sh-sm)' };
  const head = { fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'var(--ink-3)' };
  const fieldRow = { display: 'flex', alignItems: 'center', gap: 11, background: 'var(--cream)', border: '1px solid var(--hairline)', borderRadius: 14, padding: '12px 14px', marginTop: 10 };
  const input = { flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink)' };
  return (
    <div data-screen-label="vibeshop – utsjekk" style={{ position: 'absolute', inset: 0, background: 'var(--cream)', overflow: 'hidden' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '54px 22px', paddingBottom: 150 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <BackBtn onClick={onBack} dark={false} />
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: 'var(--ink)' }}>{tr('Til utsjekk', 'Checkout')}</div>
        </div>

        <div style={card}>
          <div style={head}>{tr('Levering', 'Delivery')}</div>
          <div style={fieldRow}><Icon name="user" size={17} color="var(--ink-3)" /><input style={input} defaultValue="Malin Berg" /></div>
          <div style={fieldRow}><Icon name="map-pin" size={17} color="var(--ink-3)" /><input style={input} defaultValue="Storgata 1, 0155 Oslo" /></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 12, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)' }}>
            <Icon name="truck" size={15} color="var(--ink-3)" />{tr('Hjemlevering · 2–4 virkedager', 'Home delivery · 2–4 business days')}</div>
        </div>

        <div style={card}>
          <div style={head}>{tr('Betaling', 'Payment')}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
            {pays.map(([id, label, ic]) => {
              const on = pay === id;
              return (
                <button key={id} onClick={() => setPay(id)} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
                  border: on ? '1.5px solid ' + 'var(--brand-violet)' : '1px solid var(--hairline)', background: on ? 'var(--c-guide-bg)' : 'var(--cream)', borderRadius: 14, padding: '13px 14px' }}>
                  <Icon name={ic} size={18} color={on ? VS_ACCENT : 'var(--ink-2)'} />
                  <span style={{ flex: 1, textAlign: 'left', fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)' }}>{label}</span>
                  <span style={{ width: 18, height: 18, borderRadius: '50%', border: on ? '5px solid ' + 'var(--brand-violet)' : '2px solid var(--hairline)', boxSizing: 'border-box' }} />
                </button>
              );
            })}
          </div>
        </div>

        <div style={card}>
          <div style={head}>{tr('Oppsummering', 'Summary')}</div>
          <div style={{ marginTop: 12, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-2)' }}>
            {items.map(it => (
              <div key={it.key} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', paddingRight: 10 }}>{it.qty}× {tr(it.name, (VS_FIND(it.id) || {}).name_en)}{it.variant ? ' · ' + vsVal(it.variant) : ''}</span>
                <span style={{ color: 'var(--ink)', whiteSpace: 'nowrap' }}>{vsFmt(it.price * it.qty)}</span></div>
            ))}
            <div style={{ height: 1, background: 'var(--hairline-2)', margin: '10px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>{tr('Frakt', 'Shipping')}</span><span style={{ color: 'var(--ink)' }}>{frakt === 0 ? tr('Gratis', 'Free') : vsFmt(frakt)}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 10 }}>
              <span style={{ fontWeight: 500, color: 'var(--ink)' }}>{tr('Totalt', 'Total')}</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', color: 'var(--ink)' }}>{vsFmt(total)}</span></div>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 28px', background: 'linear-gradient(to top, var(--cream) 72%, transparent)' }}>
        <button onClick={() => setDone(true)} className="vibe-press" style={{ width: '100%', height: 54, border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)',
          background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow)' }}>
          {pay === 'vipps' ? tr('Betal med Vipps · ', 'Pay with Vipps · ') : tr('Betal · ', 'Pay · ')}{vsFmt(total)}</button>
      </div>
    </div>
  );
}

Object.assign(window, { VS_MERCH, VS_FIND, VS_CATS, vsAdd, vsCount, vsSubtotal, useVsBag,
  VibeShop, VibeProduct, VibeBag, VibeCheckout, VsTile, VsBagBtn });
