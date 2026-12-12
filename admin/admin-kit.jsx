/* ============================================================
   VIBE Admin — UI kit (tables, forms, badges, buttons, drawer…)
   Reused across every section for a consistent ops tool.
   ============================================================ */

function Btn({ variant = 'secondary', size = 'md', icon, iconRight, children, onClick, style, title }) {
  const lbl = typeof children === 'string' ? t(children) : children;
  const pad = size === 'sm' ? '6px 11px' : size === 'lg' ? '11px 20px' : '8px 15px';
  const fs = size === 'sm' ? 12.5 : 13.5;
  const base = { display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'pointer', fontFamily: 'var(--ad-font)',
    fontWeight: 600, fontSize: fs, lineHeight: 1, padding: pad, borderRadius: 'var(--ad-r-sm)', whiteSpace: 'nowrap',
    border: '1px solid transparent', transition: 'background .15s, border-color .15s, box-shadow .15s', ...style };
  const skins = {
    primary: { background: 'var(--ad-accent)', color: '#fff', boxShadow: '0 1px 2px rgba(80,60,200,.25)' },
    secondary: { background: 'var(--ad-surface)', color: 'var(--ad-ink)', borderColor: 'var(--ad-bd)' },
    ghost: { background: 'transparent', color: 'var(--ad-ink-2)' },
    danger: { background: 'var(--ad-danger-bg)', color: 'var(--ad-danger)', borderColor: 'transparent' },
  };
  return (
    <button className={'ad-btn ad-btn--' + variant} title={title} onClick={onClick} style={{ ...base, ...skins[variant] }}>
      {icon && <Icon name={icon} size={size === 'sm' ? 14 : 15} />}{lbl}
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 14 : 15} />}
    </button>
  );
}

const TONES = {
  publisert: ['var(--ad-ok)', 'var(--ad-ok-bg)'], aktiv: ['var(--ad-ok)', 'var(--ad-ok-bg)'], tilkoblet: ['var(--ad-ok)', 'var(--ad-ok-bg)'],
  utkast: ['var(--ad-warn)', 'var(--ad-warn-bg)'], pilot: ['var(--ad-warn)', 'var(--ad-warn-bg)'], pauset: ['var(--ad-warn)', 'var(--ad-warn-bg)'],
  arkivert: ['var(--ad-muted)', 'var(--ad-muted-bg)'], kommer: ['var(--ad-muted)', 'var(--ad-muted-bg)'],
  invitert: ['var(--ad-info)', 'var(--ad-info-bg)'], premium: ['#7A5AD0', '#EEE9FB'], gratis: ['var(--ad-muted)', 'var(--ad-muted-bg)'],
};
function Badge({ tone, children, dot }) {
  const [c, bg] = TONES[(tone || '').toLowerCase()] || ['var(--ad-ink-2)', 'var(--ad-muted-bg)'];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 11.5,
      letterSpacing: '.01em', color: c, background: bg, padding: '3px 9px', borderRadius: 999, whiteSpace: 'nowrap', textTransform: 'capitalize' }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: c }} />}{typeof children === 'string' ? t(children) : children}
    </span>
  );
}

function Avatar({ name, color, size = 34 }) {
  const initials = (name || '?').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  return (
    <span style={{ width: size, height: size, flex: '0 0 auto', borderRadius: '50%', display: 'grid', placeItems: 'center',
      background: color || 'var(--ad-accent-soft)', color: color ? '#fff' : 'var(--ad-accent)', fontFamily: 'var(--ad-font)',
      fontWeight: 700, fontSize: size * 0.36 }}>{initials}</span>
  );
}

/* ---- Page header ---- */
function PageHead({ title, desc, children, back, icon }) {
  const th = sectionTheme(window.__adSection);
  const ic = icon || th.icon;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, marginBottom: 24, flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, minWidth: 0 }}>
        {!back && <span style={{ flex: '0 0 auto', width: 48, height: 48, borderRadius: 15, background: th.grad, display: 'grid', placeItems: 'center', color: '#fff',
          boxShadow: '0 8px 22px ' + th.accent + '44' }}><Icon name={ic} size={23} color="#fff" /></span>}
        <div style={{ minWidth: 0 }}>
          {back ? <button onClick={back} className="ad-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'none', border: 'none',
            cursor: 'pointer', color: 'var(--ad-ink-3)', fontFamily: 'var(--ad-font)', fontSize: 13, fontWeight: 600, padding: 0, marginBottom: 10 }}>
            <Icon name="arrow-left" size={15} />{t('tilbake')}</button>
            : <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: th.accent, marginBottom: 4 }}>{t(th.group)}</div>}
          <h1 style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 25, letterSpacing: '-.02em', color: 'var(--ad-ink)', margin: 0 }}>{t(title)}</h1>
          {desc && <p style={{ fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink-3)', margin: '6px 0 0', maxWidth: 620, lineHeight: 1.55 }}>{t(desc)}</p>}
        </div>
      </div>
      {children && <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', minWidth: 0 }}>{children}</div>}
    </div>
  );
}

/* ---- Card / panel ---- */
function Panel({ title, desc, right, children, pad = true, style }) {
  return (
    <section style={{ background: 'var(--ad-surface)', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r)', boxShadow: 'var(--ad-sh)', overflow: 'hidden', ...style }}>
      {title && <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '15px 18px', borderBottom: '1px solid var(--ad-bd-2)' }}>
        <div><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 14.5, color: 'var(--ad-ink)' }}>{t(title)}</div>
          {desc && <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)', marginTop: 3 }}>{t(desc)}</div>}</div>
        {right}</div>}
      <div style={{ padding: pad ? 18 : 0 }}>{children}</div>
    </section>
  );
}

/* ---- Toolbar (search + filters + actions) ---- */
function Toolbar({ search, onSearch, filters, right, placeholder = 'Søk…' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
      <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: 360 }}>
        <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', display: 'grid' }}><Icon name="search" size={16} color="var(--ad-ink-3)" /></span>
        <input value={search} onChange={e => onSearch(e.target.value)} placeholder={t(placeholder)}
          style={{ width: '100%', boxSizing: 'border-box', padding: '9px 12px 9px 36px', borderRadius: 'var(--ad-r-sm)', border: '1px solid var(--ad-bd)',
            background: 'var(--ad-surface)', fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink)', outline: 'none' }} />
      </div>
      {filters}
      <div style={{ flex: 1 }} />
      {right}
    </div>
  );
}

function FilterSelect({ value, onChange, options, label }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)} className="ad-select"
      style={{ padding: '8px 30px 8px 12px', borderRadius: 'var(--ad-r-sm)', border: '1px solid var(--ad-bd)', background: 'var(--ad-surface)',
        fontFamily: 'var(--ad-font)', fontSize: 13, fontWeight: 500, color: 'var(--ad-ink-2)', cursor: 'pointer', outline: 'none' }}>
      <option value="">{t(label)}</option>
      {options.map(o => <option key={o.value || o} value={o.value || o}>{t(o.label || o)}</option>)}
    </select>
  );
}

/* ---- Table ---- */
function Table({ columns, rows, onRow, empty = 'Ingen rader.' }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--ad-font)' }}>
        <thead>
          <tr>{columns.map((c, i) => (
            <th key={i} style={{ textAlign: c.align || 'left', padding: '11px 14px', fontSize: 11, fontWeight: 700, letterSpacing: '.06em',
              textTransform: 'uppercase', color: 'var(--ad-ink-3)', borderBottom: '1px solid var(--ad-bd)', whiteSpace: 'nowrap', width: c.w }}>{t(c.label)}</th>
          ))}</tr>
        </thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={columns.length} style={{ padding: '34px 14px', textAlign: 'center', color: 'var(--ad-ink-3)', fontSize: 13.5 }}>{t(empty)}</td></tr>}
          {rows.map((r, ri) => (
            <tr key={r.id || ri} onClick={onRow ? () => onRow(r) : undefined} className={onRow ? 'ad-row' : ''}
              style={{ cursor: onRow ? 'pointer' : 'default', borderBottom: ri < rows.length - 1 ? '1px solid var(--ad-bd-2)' : 'none' }}>
              {columns.map((c, ci) => (
                <td key={ci} style={{ padding: '12px 14px', fontSize: 13.5, color: 'var(--ad-ink)', textAlign: c.align || 'left', verticalAlign: 'middle' }}>
                  {c.render ? c.render(r) : r[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---- Tabs ---- */
function Tabs({ tabs, active, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--ad-bd)', marginBottom: 22, overflowX: 'auto' }}>
      {tabs.map(tb => {
        const on = tb.id === active;
        return (
          <button key={tb.id} onClick={() => onChange(tb.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative',
            padding: '10px 14px 13px', fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 13.5, whiteSpace: 'nowrap',
            color: on ? 'var(--ad-ink)' : 'var(--ad-ink-3)' }}>
            {t(tb.label)}{tb.count != null && <span style={{ marginLeft: 7, fontSize: 11.5, color: on ? 'var(--ad-accent)' : 'var(--ad-ink-3)', background: on ? 'var(--ad-accent-soft)' : 'var(--ad-muted-bg)', padding: '1px 7px', borderRadius: 999 }}>{tb.count}</span>}
            {on && <span style={{ position: 'absolute', left: 8, right: 8, bottom: -1, height: 2, borderRadius: 2, background: 'var(--ad-accent)' }} />}
          </button>
        );
      })}
    </div>
  );
}

/* ---- Form primitives ---- */
function Field({ label, hint, children, full }) {
  return (
    <label style={{ display: 'block', gridColumn: full ? '1 / -1' : 'auto' }}>
      <span style={{ display: 'block', fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 12.5, color: 'var(--ad-ink-2)', marginBottom: 7 }}>{t(label)}</span>
      {children}
      {hint && <span style={{ display: 'block', fontFamily: 'var(--ad-font)', fontSize: 11.5, color: 'var(--ad-ink-3)', marginTop: 6 }}>{t(hint)}</span>}
    </label>
  );
}
const adInput = { width: '100%', boxSizing: 'border-box', padding: '9px 12px', borderRadius: 'var(--ad-r-sm)', border: '1px solid var(--ad-bd)',
  background: 'var(--ad-surface)', fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink)', outline: 'none' };
function TextInput({ value, onChange, placeholder, type = 'text' }) {
  return <input type={type} value={value} onChange={e => onChange && onChange(e.target.value)} placeholder={placeholder} style={adInput} />;
}
function Textarea({ value, onChange, placeholder, rows = 3 }) {
  return <textarea value={value} onChange={e => onChange && onChange(e.target.value)} placeholder={placeholder} rows={rows} style={{ ...adInput, resize: 'vertical', lineHeight: 1.5 }} />;
}
function SelectInput({ value, onChange, options }) {
  return (
    <select value={value} onChange={e => onChange && onChange(e.target.value)} className="ad-select" style={{ ...adInput, cursor: 'pointer', paddingRight: 30 }}>
      {options.map(o => <option key={o.value != null ? o.value : o} value={o.value != null ? o.value : o}>{t(o.label || o)}</option>)}
    </select>
  );
}
function Toggle({ on, onChange, label }) {
  return (
    <button onClick={() => onChange && onChange(!on)} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
      <span style={{ width: 38, height: 22, borderRadius: 999, background: on ? 'var(--ad-accent)' : 'var(--ad-bd)', position: 'relative', transition: 'background .2s', flex: '0 0 auto' }}>
        <span style={{ position: 'absolute', top: 2, left: on ? 18 : 2, width: 18, height: 18, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,.2)', transition: 'left .2s' }} /></span>
      {label && <span style={{ fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-2)' }}>{t(label)}</span>}
    </button>
  );
}

/* ---- Slide-over drawer for create/edit ---- */
function Drawer({ open, onClose, title, children, footer, width = 520 }) {
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', justifyContent: 'flex-end' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(18,22,34,.32)', backdropFilter: 'blur(1px)' }} />
      <div className="ad-drawer" style={{ position: 'relative', width: '100%', maxWidth: width, height: '100%', background: 'var(--ad-bg)', boxShadow: '-12px 0 40px rgba(16,24,40,.18)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--ad-bd)', background: 'var(--ad-surface)' }}>
          <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 16, color: 'var(--ad-ink)' }}>{t(title)}</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'grid', color: 'var(--ad-ink-3)' }}><Icon name="x" size={20} /></button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>{children}</div>
        {footer && <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, padding: '14px 20px', borderTop: '1px solid var(--ad-bd)', background: 'var(--ad-surface)' }}>{footer}</div>}
      </div>
    </div>
  );
}

/* form grid helper */
function FormGrid({ children, cols = 2 }) {
  return <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols},1fr)`, gap: 18 }}>{children}</div>;
}

/* KPI card */
function KPI({ label, val, delta, up }) {
  return (
    <div className="ad-lift" style={{ background: 'var(--ad-surface)', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r)', padding: '16px 18px', boxShadow: 'var(--ad-sh)' }}>
      <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)', fontWeight: 500 }}>{t(label)}</div>
      <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 25, color: 'var(--ad-ink)', letterSpacing: '-.02em', margin: '8px 0 6px' }}>{val}</div>
      {delta && <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--ad-font)', fontSize: 12, fontWeight: 600, color: up ? 'var(--ad-ok)' : 'var(--ad-danger)' }}>
        <Icon name={up ? 'trending-up' : 'trending-down'} size={14} />{t(delta)}</div>}
    </div>
  );
}

/* simple svg bar chart */
function MiniBars({ data, color = 'var(--ad-accent)', h = 120 }) {
  const max = Math.max(...data.map(d => d.v));
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: h, padding: '0 2px' }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, justifyContent: 'flex-end', height: '100%' }}>
          <div style={{ width: '100%', maxWidth: 38, height: `${(d.v / max) * 100}%`, minHeight: 4, background: color, borderRadius: '6px 6px 0 0', opacity: .85 }} />
          <span style={{ fontFamily: 'var(--ad-font)', fontSize: 11, color: 'var(--ad-ink-3)' }}>{d.k}</span>
        </div>
      ))}
    </div>
  );
}

/* placeholder stub for not-fully-built areas */
function StubNote({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '13px 15px', borderRadius: 'var(--ad-r-sm)', background: 'var(--ad-accent-soft)',
      border: '1px solid var(--ad-accent-bd)', fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-2)', lineHeight: 1.5, marginBottom: 20 }}>
      <Icon name="info" size={16} color="var(--ad-accent)" style={{ marginTop: 1, flex: '0 0 auto' }} />
      <span>{typeof children === 'string' ? t(children) : children}</span>
    </div>
  );
}

/* access-level badge (Gratis/Standard/Premium/Bonus/Skjult) */
function AccessBadge({ level }) {
  const m = accessMeta(level || 'gratis');
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 11.5,
      color: m.c, background: m.bg, padding: '3px 9px', borderRadius: 999, whiteSpace: 'nowrap' }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: m.c }} />{t(m.label)}</span>
  );
}

Object.assign(window, { Btn, Badge, Avatar, PageHead, Panel, Toolbar, FilterSelect, Table, Tabs, Field, TextInput, Textarea, SelectInput, Toggle, Drawer, FormGrid, KPI, MiniBars, StubNote, adInput, Toaster, AccessBadge });

/* ---- global toast (for actions without a dedicated screen) ---- */
let _adToastCb = null;
window.adToast = (msg, icon) => { if (_adToastCb) _adToastCb(msg, icon || 'check-circle-2'); };
function Toaster() {
  const [items, setItems] = aUseState([]);
  aUseEffect(() => {
    _adToastCb = (msg, icon) => {
      const id = Date.now() + Math.random();
      setItems(s => [...s, { id, msg, icon }]);
      setTimeout(() => setItems(s => s.filter(x => x.id !== id)), 2600);
    };
    return () => { _adToastCb = null; };
  }, []);
  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 300, display: 'flex', flexDirection: 'column', gap: 10, pointerEvents: 'none' }}>
      {items.map(tt => (
        <div key={tt.id} className="ad-toast" style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--ad-ink)', color: '#fff',
          padding: '11px 16px 11px 14px', borderRadius: 10, boxShadow: '0 10px 34px rgba(16,24,40,.3)', fontFamily: 'var(--ad-font)', fontSize: 13.5, fontWeight: 500, maxWidth: 380 }}>
          <Icon name={tt.icon} size={17} color="#7FE0C4" />{t(tt.msg)}
        </div>
      ))}
    </div>
  );
}
