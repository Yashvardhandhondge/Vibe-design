/* ============================================================
   VIBE Admin — Avspillinger
   Statistikk og rangering per instruktør, video og lyd hver for seg.
   Rangeringen viser rekkevidde. Den påvirker aldri utbetalingene.
   ============================================================ */
window.PL_STATE = window.PL_STATE || { period: '2026-10', from: '2026-10-01', to: '2026-10-14', scope: 'all', metric: 'p', role: 'eier', detail: null, sort: 'p', dir: -1 };
function usePl() { const [, tick] = aUseState(0); const P = window.PL_STATE; return [P, (fn) => { fn(P); tick(x => x + 1); }]; }

/* lenkene mellom Avspillinger og Utbetalinger */
window.plOpenStats = (id, month) => { const P = window.PL_STATE; P.period = month; P.scope = 'set'; P.detail = id; window.SET_STATE.open = null; if (window.adNav) window.adNav('plays'); };
function plOpenStatement(id, month) { const S = window.SET_STATE; S.month = month; S.open = { month, id }; S.openFrom = 'plays'; if (window.adNav) window.adNav('payouts'); }

const plFmtVal = (k, v) => k === 'h' || k === 'c' ? HRS(v) : INT(v);
const plLink = { border: 'none', background: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--ad-font)', fontWeight: 600, color: 'var(--ad-accent)' };
const plCard = { background: 'var(--ad-surface)', border: '1px solid var(--ad-bd)', borderRadius: 'var(--ad-r)', boxShadow: 'var(--ad-sh)', minWidth: 0 };
const plNum = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' };

/* ---------- små byggesteiner ---------- */
const PL_TAG = { out: ['var(--ad-ink-2)', 'var(--ad-muted-bg)'], in: ['#1F7468', 'var(--ad-ok-bg)'], prelim: ['#8A5E1F', 'var(--ad-warn-bg)'], ny: ['var(--ad-accent)', 'var(--ad-accent-soft)'] };
function PlTag({ tone, children, dot, small }) {
  const [c, bg] = PL_TAG[tone];
  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: small ? 10.5 : 11.5, color: c, background: bg, padding: small ? '2px 7px' : '3px 9px', borderRadius: 999, whiteSpace: 'nowrap' }}>
    {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: c }} />}{typeof children === 'string' ? t(children) : children}</span>;
}
function PlSeg({ options, value, onChange, small }) {
  return <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 2, background: 'var(--ad-bg)', border: '1px solid var(--ad-bd)', borderRadius: 999, padding: 3 }}>
    {options.map(o => { const on = o.id === value; return <button key={o.id} onClick={() => onChange(o.id)} style={{ border: 'none', cursor: 'pointer', borderRadius: 999, padding: small ? '5px 11px' : '7px 14px', fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: small ? 12 : 13, whiteSpace: 'nowrap', background: on ? 'var(--ad-accent)' : 'transparent', color: on ? '#fff' : 'var(--ad-ink-2)' }}>{t(o.label)}</button>; })}
  </div>;
}
function PlH2({ title, desc, children }) {
  return <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', margin: '28px 0 12px' }}>
    <div><h2 style={{ margin: 0, fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 17, letterSpacing: '-.01em', color: 'var(--ad-ink)' }}>{t(title)}</h2>
      {desc && <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)', marginTop: 3 }}>{t(desc)}</div>}</div>{children}</div>;
}
function PlPeriod({ P, upP }) {
  const sel = { padding: '8px 30px 8px 12px', borderRadius: 'var(--ad-r-sm)', border: '1px solid var(--ad-bd)', backgroundColor: 'var(--ad-surface)', fontFamily: 'var(--ad-font)', fontSize: 13, fontWeight: 600, color: 'var(--ad-ink)', cursor: 'pointer', outline: 'none' };
  const inp = { ...adInput, width: 146, padding: '7px 10px', fontSize: 13 };
  return (<>
    <select className="ad-select" value={P.period} onChange={e => upP(s => { s.period = e.target.value; })} style={sel}>
      {['Måned', 'Kvartal', 'År'].map(k => <optgroup key={k} label={t(k)}>{PL_PRESETS.filter(x => x.kind === k).map(x => <option key={x.id} value={x.id}>{x.label}</option>)}</optgroup>)}
      <option value="custom">{t('Egendefinert')}</option>
    </select>
    {P.period === 'custom' && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <input type="date" min={PL_MIN} max={PL_MAX} value={P.from} onChange={e => upP(s => { if (e.target.value) s.from = e.target.value; })} style={inp} />
      <span style={{ color: 'var(--ad-ink-3)' }}>–</span>
      <input type="date" min={PL_MIN} max={PL_MAX} value={P.to} onChange={e => upP(s => { if (e.target.value) s.to = e.target.value; })} style={inp} /></span>}
  </>);
}
/* endring i plassering fra forrige periode */
function PlChange({ ch, prevLabel }) {
  const base = { display: 'inline-flex', alignItems: 'center', gap: 2, fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 12.5, ...plNum };
  if (ch == null) return <span title={t('Ingen tidligere periode')} style={{ ...base, color: 'var(--ad-ink-3)', fontWeight: 400 }}>—</span>;
  if (ch === 'new') return <PlTag tone="ny" small>Ny</PlTag>;
  if (ch === 0) return <span title={t('Uendret') + ' fra ' + prevLabel} style={{ ...base, color: 'var(--ad-ink-3)' }}><Icon name="minus" size={14} /></span>;
  const n = Math.abs(ch);
  return <span title={(ch > 0 ? 'Opp ' : 'Ned ') + n + (n === 1 ? ' plass' : ' plasser') + ' fra ' + prevLabel} style={{ ...base, color: ch > 0 ? '#1F7468' : '#B04453' }}><Icon name={ch > 0 ? 'arrow-up' : 'arrow-down'} size={14} />{n}</span>;
}
/* merket når plass etter avspillinger og plass etter utbetaling spriker */
function PlGap({ note }) {
  const [on, setOn] = aUseState(false);
  return <span onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)} onClick={() => setOn(o => !o)} style={{ position: 'relative', flex: '0 0 auto', display: 'inline-grid', placeItems: 'center', width: 20, height: 20, borderRadius: '50%', background: 'var(--ad-warn-bg)', color: '#8A5E1F', cursor: 'help' }}>
    <Icon name="arrow-up-down" size={12} />
    {on && <span style={{ position: 'absolute', left: -12, top: 'calc(100% + 8px)', zIndex: 30, width: 272, padding: '11px 13px', borderRadius: 10, background: 'var(--ad-ink)', color: '#fff', boxShadow: '0 10px 30px rgba(16,24,40,.28)', fontFamily: 'var(--ad-font)', fontSize: 12.5, fontWeight: 400, lineHeight: 1.5, textAlign: 'left', cursor: 'default' }}>
      <b style={{ display: 'block', marginBottom: 4 }}>{note.head}</b>{note.why}</span>}
  </span>;
}
function PlKpi({ label, val, delta, parts, foot }) {
  const dc = (d) => d.flat ? 'var(--ad-ink-3)' : d.up ? '#1F7468' : '#B04453';
  return (
    <div className="ad-lift" style={{ ...plCard, padding: '16px 18px' }}>
      <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)', fontWeight: 500 }}>{t(label)}</div>
      <div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 25, color: 'var(--ad-ink)', letterSpacing: '-.02em', margin: '8px 0 6px', ...plNum }}>{val}</div>
      {delta ? <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--ad-font)', fontSize: 12, fontWeight: 600, color: dc(delta), whiteSpace: 'nowrap' }}><Icon name={delta.flat ? 'minus' : delta.up ? 'trending-up' : 'trending-down'} size={14} />{delta.text}</div>
        : <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)' }}>{t('Ingen tidligere periode')}</div>}
      <div style={{ display: 'grid', gap: 6, marginTop: 12, paddingTop: 11, borderTop: '1px solid var(--ad-bd-2)' }}>
        {parts.map(p => <div key={p.f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--ad-font)', fontSize: 12.5 }}>
          <span style={{ flex: '0 0 auto', width: 8, height: 8, borderRadius: '50%', background: PL_C[p.f] }} /><span style={{ color: 'var(--ad-ink-2)' }}>{t(PL_LABEL[p.f])}</span><span style={{ flex: 1 }} />
          {p.d && <span style={{ fontSize: 11.5, fontWeight: 600, color: dc(p.d), ...plNum }}>{p.d.text}</span>}
          <span style={{ fontWeight: 600, color: 'var(--ad-ink)', minWidth: 54, textAlign: 'right', ...plNum }}>{p.v}</span></div>)}
      </div>
      {foot && <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-2)', marginTop: 10 }}>{foot}</div>}
    </div>
  );
}

/* ---------- rangeringen: én liste per format ---------- */
function PlRankCard({ f, R, mk, owner, prelim, prevLabel, onOpen, onPool }) {
  const c = PL_C[f], ml = PL_METRICS.find(m => m.k === mk).label;
  const G = { display: 'grid', gridTemplateColumns: '34px minmax(0,1fr) 92px 62px 56px', columnGap: 10, alignItems: 'center' };
  const hd = { fontFamily: 'var(--ad-font)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--ad-ink-3)', lineHeight: 1.25 };
  return (
    <section style={plCard}>
      <header style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '15px 18px', borderBottom: '1px solid var(--ad-bd-2)' }}>
        <span style={{ flex: '0 0 auto', width: 38, height: 38, borderRadius: 12, background: PL_SOFT[f], color: c, display: 'grid', placeItems: 'center' }}><Icon name={PL_ICON[f]} size={19} /></span>
        <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 16, color: 'var(--ad-ink)' }}>{t(PL_LABEL[f])}</div>
          <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)', marginTop: 2 }}>{R.ranked.length} rangert</div></div>
        <div style={{ textAlign: 'right' }}><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 20, color: 'var(--ad-ink)', letterSpacing: '-.01em', ...plNum }}>{plFmtVal(mk, R.total)}</div>
          <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)', marginTop: 2 }}>{t(ml)}</div></div>
      </header>
      <div style={{ ...G, padding: '11px 18px 8px' }}><span style={{ ...hd, textAlign: 'center' }}>#</span><span style={hd}>{t('Instruktør')}</span><span style={{ ...hd, textAlign: 'right' }}>{t(ml)}</span><span style={{ ...hd, textAlign: 'right' }}>{t('Andel')}</span><span style={{ ...hd, textAlign: 'right' }}>{t('Endring')}</span></div>
      <div style={{ padding: '0 6px 8px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {R.ranked.length === 0 && <div style={{ padding: '22px 12px', textAlign: 'center', fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-3)' }}>{t('Ingen avspillinger i perioden')}</div>}
        {R.ranked.map(x => {
          const r = x.r, top = x.rank <= 3, first = x.rank === 1;
          return (
            <div key={r.id} style={{ padding: top ? '12px 12px 11px' : '9px 12px', borderRadius: 13, background: top ? 'rgba(' + PL_TINT[f] + ',' + [.14, .085, .05][x.rank - 1] + ')' : 'transparent' }}>
              <div style={G}>
                <span style={{ justifySelf: 'center', width: top ? 30 : 26, height: top ? 30 : 26, borderRadius: '50%', display: 'grid', placeItems: 'center', fontFamily: 'var(--ad-display)', fontWeight: 700, fontSize: top ? 14 : 13, ...plNum,
                  background: first ? c : top ? 'var(--ad-surface)' : 'transparent', color: first ? '#fff' : top ? c : 'var(--ad-ink-3)', border: top && !first ? '1.5px solid ' + c : 'none', boxShadow: first ? '0 4px 12px rgba(' + PL_TINT[f] + ',.4)' : 'none' }}>{x.rank}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <Avatar name={r.name} size={top ? 36 : 30} color={first ? c : undefined} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px 7px', flexWrap: 'wrap', minWidth: 0 }}>
                    <button onClick={() => onOpen(r.id)} className="ad-link" style={{ ...plLink, color: 'var(--ad-ink)', fontWeight: top ? 700 : 600, fontSize: top ? 14 : 13.5, lineHeight: 1.25 }}>{r.name}</button>
                    {owner && x.note && <PlGap note={x.note} />}
                    {r.vibe && <PlTag tone="out" small>Utenfor potten</PlTag>}
                  </div>
                </div>
                <span style={{ textAlign: 'right', fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: first ? 18 : top ? 15.5 : 14, color: 'var(--ad-ink)', ...plNum }}>{plFmtVal(mk, x.value)}</span>
                <span style={{ textAlign: 'right', fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-2)', ...plNum }}>{PCT(x.share)}</span>
                <span style={{ justifySelf: 'end' }}><PlChange ch={x.change} prevLabel={prevLabel} /></span>
              </div>
              <div style={{ paddingLeft: 44, marginTop: 8 }}>
                {R.bars && <div style={{ height: top ? 8 : 5, borderRadius: 99, background: top ? 'rgba(255,255,255,.75)' : 'rgba(' + PL_TINT[f] + ',.12)', overflow: 'hidden' }}>
                  <div style={{ width: Math.max(1.5, x.rel * 100) + '%', height: '100%', borderRadius: 99, background: c, opacity: top ? 1 : .55 }} /></div>}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4px 14px', flexWrap: 'wrap', marginTop: 7, fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-2)' }}>
                  <span style={{ whiteSpace: 'nowrap' }}>{t('Snitt per innhold')} <b style={{ color: 'var(--ad-ink)', ...plNum }}>{HRS(x.avg)}</b></span>
                  {owner && r.pool && (r.pool.amount != null
                    ? <button onClick={() => onPool(r)} title={t('Åpne avregning')} className="ad-link" style={{ ...plLink, display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, whiteSpace: 'nowrap' }}>
                        <span style={plNum}>{PCT(r.pool.share)} av potten · {NOK2(r.pool.amount)}</span>{prelim && <PlTag tone="prelim" small>Foreløpig</PlTag>}<Icon name="arrow-up-right" size={13} /></button>
                    : <span title="Beløp beregnes per hele måned" style={plNum}>{PCT(r.pool.share)} av kreditert tid</span>)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {R.unranked.length > 0 && <div style={{ borderTop: '1px dashed var(--ad-bd)', padding: '6px 18px 10px' }}>
        {R.unranked.map(r => <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '34px minmax(0,1fr)', columnGap: 10, alignItems: 'center', padding: '7px 0' }}>
          <span style={{ textAlign: 'center', color: 'var(--ad-ink-3)', fontFamily: 'var(--ad-font)', fontSize: 13 }}>—</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px 10px', flexWrap: 'wrap', minWidth: 0 }}><Avatar name={r.name} size={28} />
            <button onClick={() => onOpen(r.id)} className="ad-link" style={{ ...plLink, color: 'var(--ad-ink-2)', fontSize: 13 }}>{r.name}</button>
            <span style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)' }}>{r.tot.p > 0 ? 'Ingen avspillinger i ' + PL_LOW[f] + ' i perioden' : t('Ingen avspillinger i perioden')}</span></div>
        </div>)}
      </div>}
    </section>
  );
}

/* ---------- utvikling: avspillinger per dag, to serier ---------- */
function PlTrendChart({ data, h = 220 }) {
  const [hi, setHi] = aUseState(null);
  const n = data.days.length;
  if (!n) return <div style={{ padding: '30px 0', textAlign: 'center', fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-3)' }}>{t('Ingen avspillinger i perioden')}</div>;
  const max = plNice(Math.max(1, ...data.video, ...data.audio));
  const X = (i) => n > 1 ? i / (n - 1) * 100 : 50, Y = (v) => 100 - v / max * 100;
  const line = (a) => a.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(2) + ' ' + Y(v).toFixed(2)).join(' ');
  const step = Math.max(1, Math.ceil(n / 8)), i0 = hi == null ? null : Math.min(hi, n - 1), right = i0 != null && X(i0) > 60;
  const ax = { fontFamily: 'var(--ad-font)', fontSize: 11, color: 'var(--ad-ink-3)', ...plNum };
  return (
    <div>
      <div style={{ display: 'flex', gap: 18, marginBottom: 14, fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-2)' }}>
        {PL_FMTS.map(f => <span key={f} style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><span style={{ width: 14, height: 3, borderRadius: 2, background: PL_C[f] }} />{t(PL_LABEL[f])}</span>)}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '40px minmax(0,1fr)', columnGap: 8 }}>
        <div style={{ height: h, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          {[max, max / 2, 0].map((v, i) => <span key={i} style={{ ...ax, transform: 'translateY(' + (i === 0 ? '-50%' : i === 2 ? '50%' : '0') + ')' }}>{INT(Math.round(v))}</span>)}</div>
        <div style={{ position: 'relative', height: h }} onMouseMove={e => { const b = e.currentTarget.getBoundingClientRect(); setHi(Math.max(0, Math.min(n - 1, Math.round((e.clientX - b.left) / b.width * (n - 1))))); }} onMouseLeave={() => setHi(null)}>
          {[0, 50, 100].map(p => <span key={p} style={{ position: 'absolute', left: 0, right: 0, top: p + '%', borderTop: '1px ' + (p === 100 ? 'solid var(--ad-bd)' : 'dashed var(--ad-bd-2)') }} />)}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
            {PL_FMTS.map(f => <g key={f}>
              {n > 1 && <path d={line(data[f]) + ' L' + X(n - 1) + ' 100 L' + X(0) + ' 100 Z'} fill={PL_C[f]} opacity=".08" />}
              <path d={line(data[f])} fill="none" stroke={PL_C[f]} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></g>)}
          </svg>
          {(n <= 3 ? data.days.map((_, i) => i) : i0 != null ? [i0] : []).map(i => PL_FMTS.map(f => <span key={f + i} style={{ position: 'absolute', left: X(i) + '%', top: Y(data[f][i]) + '%', width: 9, height: 9, margin: '-4.5px 0 0 -4.5px', borderRadius: '50%', background: PL_C[f], border: '2px solid #fff' }} />))}
          {i0 != null && <>
            <span style={{ position: 'absolute', top: 0, bottom: 0, left: X(i0) + '%', borderLeft: '1px solid var(--ad-bd)' }} />
            <div style={{ position: 'absolute', top: 4, left: right ? 'auto' : 'calc(' + X(i0) + '% + 12px)', right: right ? 'calc(' + (100 - X(i0)) + '% + 12px)' : 'auto', zIndex: 5, pointerEvents: 'none', background: 'var(--ad-ink)', color: '#fff', borderRadius: 9, padding: '8px 11px', fontFamily: 'var(--ad-font)', fontSize: 12, lineHeight: 1.6, boxShadow: '0 8px 24px rgba(16,24,40,.25)', whiteSpace: 'nowrap' }}>
              <div style={{ fontWeight: 700 }}>{plDayLabel(data.days[i0])}</div>
              {PL_FMTS.map(f => <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 7 }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: f === 'video' ? '#B4B0E2' : '#7FD0C4' }} />{t(PL_LABEL[f])}<span style={{ flex: 1, minWidth: 10 }} /><b style={plNum}>{INT(Math.round(data[f][i0]))}</b></div>)}
            </div></>}
        </div>
        <span />
        <div style={{ position: 'relative', height: 22 }}>{data.days.map((d, i) => i % step === 0 && <span key={d} style={{ ...ax, position: 'absolute', top: 8, left: X(i) + '%', transform: 'translateX(' + (i === 0 ? '0' : '-50%') + ')' }}>{plDayLabel(d)}</span>)}</div>
      </div>
    </div>
  );
}

/* ================= AVSPILLINGER ================= */
function PlaysSection() {
  const [P, upP] = usePl();
  return P.detail ? <PlaysDetail P={P} upP={upP} /> : <PlaysMain P={P} upP={upP} />;
}

function PlaysMain({ P, upP }) {
  const S = window.SET_STATE;
  const [q, setQ] = aUseState('');
  const per = plPeriod(P), prev = plPrevPeriod(per), scope = P.scope, owner = P.role === 'eier';
  const mk = scope === 'all' && P.metric === 'c' ? 'p' : P.metric;
  const st = plStats(per, scope), pst = prev ? plStats(prev, scope) : null;
  const prevLabel = !prev ? '' : prev.id === 'custom' ? 'forrige periode' : prev.label[0].toLowerCase() + prev.label.slice(1);
  const trend = plTrend(per, scope), content = plContent(per, scope);
  const clipped = per.id !== 'custom' && (per.from < PL_MIN || per.to > PL_MAX);
  const openDetail = (id) => upP(s => { s.detail = id; });
  const openPool = (r) => st.single ? plOpenStatement(r.id, st.month) : openDetail(r.id);
  const kpi = (label, k, fn, foot) => { const d = pst && plDelta(st.tot.all[k], pst.tot.all[k]); return <PlKpi label={label} val={fn(st.tot.all[k])} delta={d && { ...d, text: d.text + ' fra ' + prevLabel }} foot={foot}
    parts={PL_FMTS.map(f => ({ f, v: fn(st.tot[f][k]), d: pst && plDelta(st.tot[f][k], pst.tot[f][k]) }))} />; };
  const dAct = pst && plDeltaAbs(st.tot.all.act, pst.tot.all.act);

  /* tabellen «Alle instruktører» */
  const sk = !owner && (P.sort === 'share' || P.sort === 'amount') ? 'p' : P.sort, dir = P.dir;
  const flat = st.rows.map(r => ({ id: r.id, name: r.name, vibe: r.vibe, rv: r.video.rank || 0, ra: r.audio.rank || 0, p: r.tot.p, q: r.tot.q, h: r.tot.h, c: r.tot.c, l: r.tot.l, items: r.tot.items, share: r.pool ? r.pool.share : -1, amount: r.pool && r.pool.amount != null ? r.pool.amount : -1, r }));
  const val = (x) => (sk === 'rv' || sk === 'ra') && !x[sk] ? 1e9 * dir : x[sk];
  const rows = flat.filter(x => !q || x.name.toLowerCase().includes(q.toLowerCase())).sort((a, b) => sk === 'name' ? dir * a.name.localeCompare(b.name, 'no') : dir * (val(a) - val(b)) || a.name.localeCompare(b.name, 'no'));
  const th = (k, label, w, right) => <span onClick={() => upP(s => { if (s.sort === k) s.dir = -s.dir; else { s.sort = k; s.dir = k === 'name' || k === 'rv' || k === 'ra' ? 1 : -1; } })}
    style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'flex-end', justifyContent: right ? 'flex-end' : 'flex-start', gap: 3, whiteSpace: 'normal', lineHeight: 1.3, width: w, textAlign: right ? 'right' : 'left', color: sk === k ? 'var(--ad-ink)' : undefined }}>{t(label)}{sk === k && <Icon name={dir < 0 ? 'arrow-down' : 'arrow-up'} size={11} />}</span>;
  const num = (v, bold) => <span style={{ ...plNum, fontWeight: bold ? 700 : 400 }}>{v}</span>;
  const cols = [
    { label: th('name', 'Instruktør'), render: x => <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Avatar name={x.name} size={30} /><div style={{ display: 'flex', alignItems: 'center', gap: '3px 8px', flexWrap: 'wrap' }}>
      <button onClick={() => openDetail(x.id)} className="ad-link" style={{ ...plLink, fontSize: 13.5, whiteSpace: 'nowrap' }}>{x.name}</button>{x.vibe && <PlTag tone="out" small>Utenfor potten</PlTag>}</div></div> },
    { label: th('rv', 'Plass video', 44), align: 'center', render: x => <SetRankChip fmt="video" n={x.rv} /> },
    { label: th('ra', 'Plass lyd', 44), align: 'center', render: x => <SetRankChip fmt="audio" n={x.ra} /> },
    { label: th('p', 'Avspillinger', undefined, true), align: 'right', render: x => num(INT(x.p), true) },
    { label: th('q', 'Kvalifiserte avspillinger', 96, true), align: 'right', render: x => num(INT(x.q)) },
    { label: th('h', 'Timer', undefined, true), align: 'right', render: x => num(HRS(x.h)) },
    { label: th('c', 'Krediterte timer', 76, true), align: 'right', render: x => num(HRS(x.c)) },
    { label: th('l', 'Lyttere', undefined, true), align: 'right', render: x => num(INT(x.l)) },
    { label: th('items', 'Innhold', undefined, true), align: 'right', render: x => num(INT(x.items)) },
  ].concat(owner ? [
    { label: th('share', 'Andel av potten', 70, true), align: 'right', render: x => x.share >= 0 ? num(PCT(x.share)) : <span style={{ color: 'var(--ad-ink-3)' }}>—</span> },
    { label: th('amount', 'Beløp', undefined, true), align: 'right', render: x => x.amount >= 0 ? <button onClick={() => openPool(x.r)} title={t('Åpne avregning')} className="ad-link" style={{ ...plLink, fontWeight: 700, fontSize: 13.5, ...plNum }}>{NOK2(x.amount)}</button> : <span style={{ color: 'var(--ad-ink-3)' }}>—</span> },
  ] : []);
  const exportCsv = () => {
    const head = ['Instruktør', 'Plass video', 'Plass lyd', 'Avspillinger', 'Kvalifiserte avspillinger', 'Timer', 'Krediterte timer', 'Lyttere', 'Innhold'].concat(owner ? ['Andel av potten', 'Beløp'] : []);
    const lines = [head].concat(rows.map(x => [x.name, x.rv || '', x.ra || '', x.p, x.q, HRS(x.h), HRS(x.c), x.l, x.items].concat(owner ? [x.share >= 0 ? PCT(x.share) : '', x.amount >= 0 ? NOK2(x.amount) : ''] : [])));
    const csv = '\ufeff' + lines.map(l => l.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(';')).join('\r\n');
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = 'vibe-avspillinger-' + per.id + '-' + (scope === 'all' ? 'alle' : 'oppgjor') + '.csv'; a.click(); } catch (e) {}
    window.adToast('Eksporterer CSV …', 'download');
  };
  const topCols = [
    { label: '#', w: 40, render: x => <span style={{ fontWeight: 700, color: x._i < 3 ? 'var(--ad-ink)' : 'var(--ad-ink-3)', ...plNum }}>{x._i + 1}</span> },
    { label: 'Tittel', render: x => <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px 8px', flexWrap: 'wrap' }}><span style={{ fontWeight: 600 }}>{x.t}</span>{x.out && <PlTag tone="out" small>Utenfor potten</PlTag>}</span> },
    { label: 'Instruktør', render: x => <button onClick={() => openDetail(x.iid)} className="ad-link" style={{ ...plLink, fontWeight: 500, fontSize: 13, color: 'var(--ad-ink-2)' }}>{x.name}</button> },
    { label: 'Avspillinger', align: 'right', render: x => num(INT(x.p), true) },
  ];

  return (
    <div>
      <PageHead title="Avspillinger" desc="Hvor mye hver instruktørs innhold spilles, rangert for video og lyd hver for seg.">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)' }}>{t('Vis som')}
          <PlSeg small options={[{ id: 'eier', label: 'Eier' }, { id: 'redaktor', label: 'Redaktør' }]} value={P.role} onChange={v => upP(s => { s.role = v; })} /></span>
        <PlPeriod P={P} upP={upP} />
        {clipped && <span style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)', whiteSpace: 'nowrap' }}>Data {plDayLabel(per.from < PL_MIN ? PL_MIN : per.from)} – {plDayLabel(per.to > PL_MAX ? PL_MAX : per.to)}</span>}
        {st.prelim && <PlTag tone="prelim" dot>Foreløpig</PlTag>}
        <Btn variant="secondary" icon="download" onClick={exportCsv}>Eksporter CSV</Btn>
      </PageHead>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 12, marginBottom: 14 }}>
        {[['all', 'Alle avspillinger', 'Alle medlemmer og alt innhold. Viser hvem som spilles mest.'], ['set', 'Teller i oppgjøret', 'Betalende medlemmer, innhold i potten, kvalifiserte avspillinger. Forklarer utbetalingen.']].map(([id, lbl, d]) => {
          const on = scope === id;
          return <button key={id} onClick={() => upP(s => { s.scope = id; })} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, textAlign: 'left', cursor: 'pointer', padding: '13px 16px', borderRadius: 'var(--ad-r)', border: '1.5px solid ' + (on ? 'var(--ad-accent)' : 'var(--ad-bd)'), background: on ? 'var(--ad-accent-soft)' : 'var(--ad-surface)', fontFamily: 'var(--ad-font)' }}>
            <span style={{ flex: '0 0 auto', width: 18, height: 18, marginTop: 1, borderRadius: '50%', border: '1.5px solid ' + (on ? 'var(--ad-accent)' : 'var(--ad-ink-3)'), display: 'grid', placeItems: 'center', background: 'var(--ad-surface)' }}>{on && <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--ad-accent)' }} />}</span>
            <span><span style={{ display: 'block', fontWeight: 700, fontSize: 14, color: 'var(--ad-ink)' }}>{t(lbl)}</span><span style={{ display: 'block', fontSize: 12.5, color: 'var(--ad-ink-2)', marginTop: 3, lineHeight: 1.5 }}>{t(d)}</span></span>
          </button>;
        })}
      </div>

      {scope === 'set' && <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', padding: '11px 14px', borderRadius: 'var(--ad-r-sm)', background: 'var(--ad-ok-bg)', marginBottom: 14, fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink)' }}>
        <Icon name={st.exact ? 'check-circle-2' : 'info'} size={16} color="#1F7468" />
        {st.exact
          ? <span>Samme tall som Utbetalinger for {per.label}: <b style={plNum}>{HRS(st.credTot)} krediterte timer</b>{owner && <span> og pott <b style={plNum}>{NOK2(st.pot)}</b></span>}.{st.prelim ? ' Foreløpig til perioden er godkjent.' : ''}</span>
          : <span>Perioden dekker ikke hele måneder. Beløp beregnes per hele måned.</span>}
        <span style={{ flex: 1 }} />
        {owner && st.single && <button onClick={() => { S.month = st.month; S.open = null; window.adNav('payouts'); }} className="ad-link" style={{ ...plLink, display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#1F7468' }}>{t('Åpne Utbetalinger')}<Icon name="arrow-up-right" size={13} /></button>}
      </div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 14 }}>
        {kpi('Avspillinger', 'p', INT)}
        {kpi('Timer', 'h', v => HRS(v) + ' t', scope === 'set' ? <span>{t('Krediterte timer')} <b style={{ color: 'var(--ad-ink)', ...plNum }}>{HRS(st.credTot)} t</b></span> : null)}
        {kpi('Lyttere', 'l', INT)}
        <PlKpi label="Aktive instruktører" val={String(st.tot.all.act)} delta={dAct && { ...dAct, text: dAct.text + ' fra ' + prevLabel }} parts={PL_FMTS.map(f => ({ f, v: String(st.tot[f].act) }))} />
      </div>

      <PlH2 title="Rangering" desc="Video og lyd rangeres hver for seg. En instruktør kan stå i begge.">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-3)' }}>{t('Rangér etter')}
          <PlSeg options={PL_METRICS.filter(m => !m.setOnly || scope === 'set').map(m => ({ id: m.k, label: m.label }))} value={mk} onChange={v => upP(s => { s.metric = v; })} /></span>
      </PlH2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(440px,1fr))', gap: 16, alignItems: 'start' }}>
        {PL_FMTS.map(f => <PlRankCard key={f} f={f} R={plRanking(st, pst, f, mk, scope)} mk={mk} owner={owner} prelim={st.prelim} prevLabel={prevLabel} onOpen={openDetail} onPool={openPool} />)}
      </div>
      <p style={{ display: 'flex', alignItems: 'flex-start', gap: 7, margin: '12px 2px 0', fontFamily: 'var(--ad-font)', fontSize: 12, lineHeight: 1.5, color: 'var(--ad-ink-2)' }}>
        <Icon name="info" size={13} color="var(--ad-ink-3)" style={{ marginTop: 2, flex: '0 0 auto' }} /><span>{t('Rangeringen viser hvem som spilles mest. Utbetalingene følger oppgjørsreglene og påvirkes ikke av plasseringen.')}</span></p>

      <PlH2 title="Utvikling" desc="Avspillinger per dag, video og lyd." />
      <Panel><PlTrendChart data={trend} /></Panel>

      <PlH2 title="Mest spilt innhold" desc="Topp 10 etter avspillinger" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(380px,1fr))', gap: 16, alignItems: 'start' }}>
        {PL_FMTS.map(f => <Panel key={f} title={PL_LABEL[f]} right={<span style={{ width: 30, height: 30, borderRadius: 10, background: PL_SOFT[f], color: PL_C[f], display: 'grid', placeItems: 'center' }}><Icon name={PL_ICON[f]} size={15} /></span>} pad={false}>
          <Table columns={topCols} rows={content.filter(c => c.fmt === f).sort((a, b) => b.p - a.p || a.t.localeCompare(b.t, 'no')).slice(0, 10).map((c, i) => ({ ...c, id: c.key, _i: i }))} empty="Ingen avspillinger i perioden" /></Panel>)}
      </div>

      <PlH2 title="Alle instruktører" desc="Én rad per instruktør. Klikk en kolonne for å sortere.">
        <div style={{ position: 'relative', flex: '0 1 260px' }}>
          <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', display: 'grid' }}><Icon name="search" size={15} color="var(--ad-ink-3)" /></span>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={t('Søk instruktør…')} style={{ ...adInput, padding: '8px 12px 8px 34px', fontSize: 13 }} /></div>
      </PlH2>
      <Panel pad={false}><Table columns={cols} rows={rows} /></Panel>
    </div>
  );
}

Object.assign(window, { PlaysSection, PlaysMain, PlTag, PlSeg, PlH2, PlPeriod, PlChange, PlKpi, PlTrendChart, plOpenStatement, plLink, plCard, plNum });
