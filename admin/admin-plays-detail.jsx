/* ============================================================
   VIBE Admin — Avspillinger: instruktørdetalj
   Åpnes fra navnet i rangeringen eller tabellen, og fra Utbetalinger.
   ============================================================ */
function PlaysDetail({ P, upP }) {
  const S = window.SET_STATE, id = P.detail, owner = P.role === 'eier', scope = P.scope;
  const per = plPeriod(P), prev = plPrevPeriod(per), st = plStats(per, scope), pst = prev ? plStats(prev, scope) : null;
  const r = st.rows.find(x => x.id === id), pr = pst && pst.rows.find(x => x.id === id);
  const I = id === 'vibe' ? { name: 'VIBE Musikk', role: 'Lydlandskap · VIBEs eget innhold' } : setInstr(id);
  const prevLabel = !prev ? '' : prev.id === 'custom' ? 'forrige periode' : prev.label[0].toLowerCase() + prev.label.slice(1);
  const stMonth = id === 'vibe' ? null : [...st.parts].reverse().map(x => x.m).find(m => S.periods[m] && S.periods[m].rows.some(x => x.id === id));
  const head = (
    <PageHead title={I.name} desc={(I.role ? I.role + ' · ' : '') + per.label} back={() => upP(s => { s.detail = null; })}>
      <PlSeg small options={[{ id: 'all', label: 'Alle avspillinger' }, { id: 'set', label: 'Teller i oppgjøret' }]} value={scope} onChange={v => upP(s => { s.scope = v; })} />
      <PlPeriod P={P} upP={upP} />
      {st.prelim && <PlTag tone="prelim" dot>Foreløpig</PlTag>}
      {owner && stMonth && <Btn variant="primary" icon="receipt" onClick={() => plOpenStatement(id, stMonth)}>Åpne avregning</Btn>}
    </PageHead>
  );
  if (!r || !(r.tot.p > 0)) return <div>{head}<StubNote>{id === 'vibe' ? 'Lydlandskap er utenfor potten og vises bare under «Alle avspillinger».' : 'Ingen avspillinger i perioden'}</StubNote></div>;

  const trend = plTrend(per, scope, id), content = plContent(per, scope, id).sort((a, b) => b.p - a.p);
  const d = (cur, prv) => pst && pr ? plDelta(cur, prv) : null;
  const kpi = (label, k, fn) => { const x = d(r.tot[k], pr && pr.tot[k]); return <PlKpi label={label} val={fn(r.tot[k])} delta={x && { ...x, text: x.text + ' fra ' + prevLabel }}
    parts={PL_FMTS.map(f => ({ f, v: fn(r[f][k]), d: d(r[f][k], pr && pr[f][k]) }))} />; };
  const lbl = { fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)', fontWeight: 500 };
  const big = { fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 30, color: 'var(--ad-ink)', letterSpacing: '-.02em', lineHeight: 1, ...plNum };
  const num = (v, bold) => <span style={{ ...plNum, fontWeight: bold ? 700 : 400 }}>{v}</span>;
  const hist = id === 'vibe' ? [] : Object.keys(S.periods).sort().reverse().map(m => { const p = S.periods[m], x = setCompute(p, S.settings).rows.find(y => y.id === id); return x && { id: m, m, p, x }; }).filter(Boolean);

  return (
    <div>
      {head}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 14, marginBottom: 14 }}>
        {PL_FMTS.map(f => {
          const list = st.rows.filter(x => x[f].rank), rk = r[f].rank, prk = pr && pr[f].rank, tot = st.tot[f].p;
          return <div key={f} style={{ ...plCard, padding: '16px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}><span style={{ width: 26, height: 26, borderRadius: 9, background: PL_SOFT[f], color: PL_C[f], display: 'grid', placeItems: 'center' }}><Icon name={PL_ICON[f]} size={14} /></span><span style={lbl}>{t(f === 'video' ? 'Plass video' : 'Plass lyd')}</span></div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, margin: '12px 0 8px' }}><span style={{ ...big, color: rk ? PL_C[f] : 'var(--ad-ink-3)' }}>{rk || '—'}</span>
              {rk && <span style={{ fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink-3)' }}>av {list.length}</span>}<span style={{ flex: 1 }} />
              {rk && <PlChange ch={!pst ? null : !prk ? 'new' : prk - rk} prevLabel={prevLabel} />}</div>
            <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-2)' }}>{rk ? <span><b style={plNum}>{PCT(tot ? r[f].p / tot * 100 : 0)}</b> av avspillingene i listen</span> : 'Ingen avspillinger i ' + PL_LOW[f] + ' i perioden'}</div>
          </div>;
        })}
        {owner && r.pool && <div style={{ ...plCard, padding: '16px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}><span style={{ width: 26, height: 26, borderRadius: 9, background: 'var(--ad-bg)', color: 'var(--ad-ink-2)', display: 'grid', placeItems: 'center' }}><Icon name="wallet" size={14} /></span><span style={lbl}>{t('Andel av potten')}</span>{st.prelim && <PlTag tone="prelim" small>Foreløpig</PlTag>}</div>
          <div style={{ ...big, margin: '12px 0 8px' }}>{PCT(r.pool.share)}</div>
          <div style={{ fontFamily: 'var(--ad-font)', fontSize: 12, color: 'var(--ad-ink-2)' }}>{r.pool.amount != null ? <span><b style={plNum}>{NOK2(r.pool.amount)}</b> · nr. {r.payoutRank} i utbetaling</span> : 'Beløp beregnes per hele måned'}</div>
        </div>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 14 }}>
        {kpi('Avspillinger', 'p', INT)}
        {kpi('Timer', 'h', v => HRS(v) + ' t')}
        {kpi('Krediterte timer', 'c', v => HRS(v) + ' t')}
        <PlKpi label="Lyttere" val={INT(r.tot.l)} delta={(() => { const x = d(r.tot.l, pr && pr.tot.l); return x && { ...x, text: x.text + ' fra ' + prevLabel }; })()} parts={PL_FMTS.map(f => ({ f, v: INT(r[f].l), d: d(r[f].l, pr && pr[f].l) }))} />
      </div>

      <PlH2 title="Utvikling" desc="Avspillinger per dag, video og lyd." />
      <Panel><PlTrendChart data={trend} h={190} /></Panel>

      <PlH2 title="Per innhold" desc="Sortert etter avspillinger." />
      <Panel pad={false}>
        <Table columns={[
          { label: 'Tittel', render: c => <div><div style={{ fontWeight: 600 }}>{c.t}</div><div style={{ fontSize: 12, color: 'var(--ad-ink-3)' }}>{c.type}</div></div> },
          { label: 'Format', render: c => <SetFmt fmt={c.fmt} />, w: 100 },
          { label: 'Avspillinger', align: 'right', render: c => num(INT(c.p), true) },
          { label: 'Kvalifiserte avspillinger', align: 'right', render: c => num(INT(c.q)) },
          { label: 'Timer', align: 'right', render: c => num(HRS(c.h)) },
          { label: 'Lyttere', align: 'right', render: c => num(INT(c.l)) },
          { label: 'Pott', render: c => c.out ? <PlTag tone="out">Utenfor potten</PlTag> : <PlTag tone="in">I potten</PlTag>, w: 140 },
        ]} rows={content.map(c => ({ ...c, id: c.key }))} />
      </Panel>

      {owner && hist.length > 0 && <>
        <PlH2 title="Utbetalingshistorikk" desc="Per måned, med lenke til hver avregning." />
        <Panel pad={false}>
          <Table columns={[
            { label: 'Måned', render: h => <span style={{ fontWeight: 600 }}>{h.p.label}</span> },
            { label: 'Krediterte timer', align: 'right', render: h => num(HRS(h.x.hours)) },
            { label: 'Andel av potten', align: 'right', render: h => num(PCT(h.x.share)) },
            { label: 'Beløp', align: 'right', render: h => num(NOK2(h.x.amount), true) },
            { label: 'Status', render: h => h.p.status === 'utkast' ? <PlTag tone="prelim" dot>Foreløpig</PlTag> : <Badge tone={SET_TONE[h.x.status]} dot>{SET_STATUS_LABEL[h.x.status]}</Badge>, w: 130 },
            { label: '', align: 'right', render: h => <Btn size="sm" variant="secondary" iconRight="arrow-up-right" onClick={() => plOpenStatement(id, h.m)}>Åpne avregning</Btn>, w: 170 },
          ]} rows={hist} />
        </Panel>
      </>}
    </div>
  );
}

Object.assign(window, { PlaysDetail });
