/* ============================================================
   VIBE Admin — Instruktøravregning (70/30-potten)
   Én modell: 30 % av netto inntekt → felles pott → pro rata etter kreditert tid.
   Utbetalinger · Avregning · Innstillinger · Jobber
   ============================================================ */

/* ---------- formatering ---------- */
const NOK2 = (n) => 'NOK ' + Number(n || 0).toLocaleString('no-NO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const HRS = (n) => Number(n || 0).toLocaleString('no-NO', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const PCT = (n) => Number(n || 0).toLocaleString('no-NO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' %';
const INT = (n) => Number(n || 0).toLocaleString('no-NO');

/* ---------- dummy-data ---------- */
const SET_SETTINGS_DEFAULT = { rate: 30, day: 3, minPay: 500, maxHoursDay: 6, maxPlaysDay: 3, pctl: 99, maxSpeed: 2.0, lang: 'no' };
const SET_SOURCES = ['Vipps', 'App Store', 'Google Play', 'B2B', 'Annet'];
const SET_PERIODS = {
  '2026-10': { label: 'Oktober 2026', status: 'utkast', hours: 1000, generated: '3. nov 2026 06:00',
    revenue: [
      { src: 'Vipps', gross: 128500, vat: 25700, fees: 2300, refunds: 1500, promo: 3000 },     // 96 000
      { src: 'App Store', gross: 71250, vat: 14250, fees: 8550, refunds: 950, promo: 500 },   // 47 000
      { src: 'Google Play', gross: 38750, vat: 7750, fees: 4650, refunds: 350, promo: 0 },    // 26 000
      { src: 'B2B', gross: 36250, vat: 7250, fees: 0, refunds: 0, promo: 0 },                  // 29 000
      { src: 'Annet', gross: 2500, vat: 500, fees: 0, refunds: 0, promo: 0 },                  // 2 000
    ],
    anomalies: [
      { id: 'u-7f3a9c', hours: 41.2, plays: 96, reason: 'Over 99-persentil', decision: null },
      { id: 'u-b21e04', hours: 33.7, plays: 71, reason: 'Over 99-persentil', decision: null },
    ],
    rows: [
      { id: 'i3', ref: 'VIBE-2026-10-AM7', hours: 312.5, hv: 212.5, ha: 100.0, plays: 2140, pv: 1290, pa: 850, listeners: 486, lv: 342, la: 251, carry: 0, status: 'venter' },
      { id: 'i2', ref: 'VIBE-2026-10-EW2', hours: 300.0, hv: 60.0, ha: 240.0, plays: 2460, pv: 380, pa: 2080, listeners: 452, lv: 148, la: 398, carry: 0, status: 'venter' },
      { id: 'i4', ref: 'VIBE-2026-10-KL4', hours: 200.0, hv: 20.0, ha: 180.0, plays: 1150, pv: 90, pa: 1060, listeners: 318, lv: 52, la: 301, carry: 0, status: 'venter' },
      { id: 'i5', ref: 'VIBE-2026-10-SB5', hours: 110.0, hv: 90.0, ha: 20.0, plays: 610, pv: 470, pa: 140, listeners: 204, lv: 171, la: 58, carry: 0, status: 'venter' },
      { id: 'i1', ref: 'VIBE-2026-10-MO1', hours: 77.5, hv: 77.5, ha: 0, plays: 420, pv: 420, pa: 0, listeners: 131, lv: 131, la: 0, carry: 0, status: 'venter' },
    ] },
  '2026-09': { label: 'September 2026', status: 'godkjent', hours: 940, generated: '3. okt 2026 06:00', approved: '4. okt 2026 09:12', sentAt: '4. okt 2026 09:40',
    revenue: [
      { src: 'Vipps', gross: 118750, vat: 23750, fees: 2100, refunds: 900, promo: 2000 },
      { src: 'App Store', gross: 65000, vat: 13000, fees: 7800, refunds: 700, promo: 500 },
      { src: 'Google Play', gross: 35000, vat: 7000, fees: 4200, refunds: 300, promo: 0 },
      { src: 'B2B', gross: 31250, vat: 6250, fees: 0, refunds: 0, promo: 0 },
      { src: 'Annet', gross: 1250, vat: 250, fees: 0, refunds: 0, promo: 0 },
    ],
    anomalies: [],
    rows: [
      { id: 'i3', ref: 'VIBE-2026-09-AM7', hours: 282.0, hv: 120.0, ha: 162.0, plays: 1930, pv: 650, pa: 1280, listeners: 441, lv: 262, la: 301, carry: 0, status: 'fakturert', invoice: 'F-2026-118', invoiceAt: '2026-10-08' },
      { id: 'i2', ref: 'VIBE-2026-09-EW2', hours: 291.4, hv: 41.4, ha: 250.0, plays: 1902, pv: 262, pa: 1640, listeners: 430, lv: 104, la: 371, carry: 0, status: 'utbetalt', invoice: 'F-2026-102', invoiceAt: '2026-10-06', paidAt: '2026-10-10', payRef: 'DNB-88213' },
      { id: 'i4', ref: 'VIBE-2026-09-KL4', hours: 188.0, hv: 0, ha: 188.0, plays: 1240, pv: 0, pa: 1240, listeners: 297, lv: 0, la: 297, carry: 0, status: 'sendt' },
      { id: 'i5', ref: 'VIBE-2026-09-SB5', hours: 122.6, hv: 60.6, ha: 62.0, plays: 790, pv: 340, pa: 450, listeners: 199, lv: 128, la: 96, carry: 0, status: 'utbetalt', invoice: 'F-2026-097', invoiceAt: '2026-10-05', paidAt: '2026-10-10', payRef: 'DNB-88214' },
      { id: 'i1', ref: 'VIBE-2026-09-MO1', hours: 56.0, hv: 56.0, ha: 0, plays: 360, pv: 360, pa: 0, listeners: 120, lv: 120, la: 0, carry: 0, status: 'sendt' },
    ] },
};
/* Innhold per instruktør (settlement_content_lines). fmt = media_format.
   w / hw fordeler instruktørens kvalifiserte avspillinger og krediterte timer innen formatet,
   lw er andelen av formatets lyttere. out = utenfor potten (oktober-tall), vises bare under «Alle avspillinger». */
const SET_CATALOG = {
  i3: [
    { t: 'Pust deg rolig', type: 'Økt', fmt: 'video', w: 43, hw: 40, lw: .67 },
    { t: 'Pusteskolen · ep. 1–3', type: 'Episode', fmt: 'video', n: 3, w: 32, hw: 39, lw: .46 },
    { t: 'Stresslandring', type: 'Økt', fmt: 'video', w: 19, hw: 17, lw: .35 },
    { t: 'Kroppsskanning i ro', type: 'Økt', fmt: 'video', w: 6, hw: 4, lw: .12 },
    { t: 'Pust deg rolig · lytteversjon', type: 'Økt', fmt: 'audio', w: 54, hw: 52, lw: .68 },
    { t: 'Stresslandring · lytteversjon', type: 'Økt', fmt: 'audio', w: 33, hw: 33, lw: .47 },
    { t: 'Pusten som anker', type: 'Leksjon', fmt: 'audio', w: 13, hw: 15, lw: .25 },
    { t: '4-7-8 Pust', type: 'Pusteøvelse', fmt: 'audio', out: { p: 96, h: 7.2, l: 61 } },
  ],
  i2: [
    { t: 'Forstå stress', type: 'Leksjon', fmt: 'video', w: 63, hw: 65, lw: .65 },
    { t: 'Søvnworkshop med Ellen · opptak', type: 'Live-opptak', fmt: 'video', w: 37, hw: 35, lw: .48 },
    { t: 'Nervesystemet forklart · ep. 1–4', type: 'Episode', fmt: 'audio', n: 4, w: 41, hw: 43, lw: .6 },
    { t: 'Kveldslanding', type: 'Økt', fmt: 'audio', w: 35, hw: 33, lw: .5 },
    { t: 'Søvnreise: Fjorden', type: 'Søvnreise', fmt: 'audio', w: 19, hw: 20, lw: .28 },
    { t: 'Akutt nedtrapping', type: 'Økt', fmt: 'audio', w: 5, hw: 4, lw: .13 },
  ],
  i4: [
    { t: 'Gåtur-meditasjon', type: 'Økt', fmt: 'video', w: 1, hw: 1, lw: 1 },
    { t: 'Ett punkt', type: 'Økt', fmt: 'audio', w: 49, hw: 49, lw: .56 },
    { t: 'Nærvær i hverdagen · ep. 1–5', type: 'Episode', fmt: 'audio', n: 5, w: 36, hw: 37, lw: .34 },
    { t: 'Tre ting', type: 'Økt', fmt: 'audio', w: 15, hw: 14, lw: .15 },
  ],
  i5: [
    { t: 'Kveldsyin', type: 'Økt', fmt: 'video', w: 45, hw: 49, lw: .54 },
    { t: 'Rolig kveldsbevegelse', type: 'Økt', fmt: 'video', w: 36, hw: 34, lw: .47 },
    { t: 'Barnets posisjon', type: 'Økt', fmt: 'video', w: 19, hw: 17, lw: .27 },
    { t: 'Søvnreise: Nordisk skogregn', type: 'Søvnreise', fmt: 'audio', w: 1, hw: 1, lw: 1 },
  ],
  i1: [
    { t: 'Velkommen til VIBE', type: 'Økt', fmt: 'video', w: 69, hw: 64, lw: .9 },
    { t: 'Morgenfokus', type: 'Økt', fmt: 'video', w: 31, hw: 36, lw: .49 },
  ],
};
const SET_FMT_C = { video: ['#6F69BE', 'var(--ad-accent-soft)'], audio: ['#1F7468', 'var(--ad-ok-bg)'] };
const SET_TH2 = { display: 'inline-block', width: 44, whiteSpace: 'normal', lineHeight: 1.3 };
/* fordeler en sum etter vekter uten at delene slutter å summere seg til totalen */
function setSplit(total, ws, dec) {
  const k = Math.pow(10, dec || 0), T = Math.round(total * k), sum = ws.reduce((x, y) => x + y, 0) || 1;
  const raw = ws.map(w => T * w / sum), out = raw.map(Math.floor);
  let rest = T - out.reduce((x, y) => x + y, 0);
  raw.map((v, i) => [v - out[i], i]).sort((x, y) => y[0] - x[0] || x[1] - y[1]).forEach(([, i]) => { if (rest > 0) { out[i]++; rest--; } });
  return out.map(v => v / k);
}
/* per innhold for én instruktør og måned: summerer seg til avregningslinjen, delt i video og lyd */
function setContent(id, month) {
  const p = window.SET_STATE.periods[month], r = p && p.rows.find(x => x.id === id), out = [];
  if (!r) return out;
  ['video', 'audio'].forEach(f => {
    const its = (SET_CATALOG[id] || []).filter(c => c.fmt === f && !c.out); if (!its.length) return;
    const pl = setSplit(f === 'video' ? r.pv : r.pa, its.map(c => c.w), 0), hr = setSplit(f === 'video' ? r.hv : r.ha, its.map(c => c.hw), 1), L = f === 'video' ? r.lv : r.la;
    its.forEach((c, i) => { if (pl[i] > 0 || hr[i] > 0) out.push({ t: c.t, type: c.type, fmt: f, plays: pl[i], hours: hr[i], listeners: Math.round(L * c.lw) }); });
  });
  return out;
}
/* plass i video og lyd for måneden, etter kvalifiserte avspillinger (likt: flest timer, så navn) */
function setRanks(p) {
  const rk = (pk, hk) => { const o = {}; p.rows.filter(r => r[pk] > 0).sort((x, y) => y[pk] - x[pk] || y[hk] - x[hk] || setInstr(x.id).name.localeCompare(setInstr(y.id).name, 'no')).forEach((r, i) => { o[r.id] = i + 1; }); return o; };
  return { video: rk('pv', 'hv'), audio: rk('pa', 'ha') };
}
function SetFmt({ fmt }) {
  const [c, bg] = SET_FMT_C[fmt] || SET_FMT_C.audio;
  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--ad-font)', fontWeight: 600, fontSize: 11.5, color: c, background: bg, padding: '3px 9px', borderRadius: 999, whiteSpace: 'nowrap' }}><Icon name={fmt === 'video' ? 'video' : 'headphones'} size={12} />{t(fmt === 'video' ? 'Video' : 'Lyd')}</span>;
}
function SetRankChip({ fmt, n }) {
  const [c, bg] = SET_FMT_C[fmt];
  return n ? <span style={{ display: 'inline-grid', placeItems: 'center', minWidth: 26, height: 22, padding: '0 7px', borderRadius: 999, background: bg, color: c, fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 12.5, fontVariantNumeric: 'tabular-nums' }}>{n}</span> : <span style={{ color: 'var(--ad-ink-3)' }}>—</span>;
}
const SET_JOBS = {
  last: '3. nov 2026 06:00', status: 'OK', duration: '1 min 42 s', next: '3. des 2026 06:00', alert: true,
  log: [
    { at: '3. okt 2026 06:00', msg: 'OK · September 2026 beregnet (940,0 t, 5 instruktører)' },
    { at: '3. sep 2026 06:00', msg: 'Feilet · Vipps-eksport manglet, kjørt på nytt 06:41' },
    { at: '3. sep 2026 06:41', msg: 'OK · August 2026 beregnet (872,4 t, 5 instruktører)' },
  ],
};
const SET_TONE = { utkast: 'utkast', godkjent: 'aktiv', utbetalt: 'invitert', venter: 'pauset', sendt: 'invitert', fakturert: 'premium' };
const SET_STATUS_LABEL = { utkast: 'Utkast', godkjent: 'Godkjent', utbetalt: 'Utbetalt', venter: 'Venter', sendt: 'Sendt', fakturert: 'Fakturert' };

/* ---------- beregning ---------- */
const setNet = (r) => r.gross - r.vat - r.fees - r.refunds - r.promo;
function setCompute(p, settings) {
  const net = p.revenue.reduce((a, r) => a + setNet(r), 0);
  const pot = Math.round(net * settings.rate) / 100;
  const excluded = p.anomalies.filter(a => a.decision === 'ekskluder').reduce((a, x) => a + x.hours, 0);
  const totalHours = p.hours - excluded;
  let acc = 0;
  const rows = p.rows.map((r, i) => {
    const share = r.hours / totalHours;
    let amount = Math.round(share * pot * 100) / 100;
    if (i === p.rows.length - 1) amount = Math.round((pot - acc) * 100) / 100; else acc += amount;
    const due = amount + (r.carry || 0);
    return { ...r, share: share * 100, amount, due: due < settings.minPay ? 0 : due, deferred: due < settings.minPay ? due : 0 };
  });
  return { net, pot, totalHours, rows };
}
/* delt tilstand mellom undersidene */
window.SET_STATE = window.SET_STATE || { periods: SET_PERIODS, settings: SET_SETTINGS_DEFAULT, open: null, month: '2026-10' };
function useSet() {
  const [, tick] = aUseState(0);
  const S = window.SET_STATE;
  const update = (fn) => { fn(S); tick(x => x + 1); };
  return [S, update];
}
const setMask = (acc) => acc ? '•••• ' + acc.replace(/\s/g, '').slice(-4) : '—';
const setInstr = (id) => { const i = INSTRUCTORS.find(x => x.id === id) || {}; return { ...i, company: i.company || (i.name ? i.name.split(' ')[0] + ' Helse AS' : '—'), orgnr: i.orgnr || '9' + (id.charCodeAt(1) * 7919 % 100000000).toString().padStart(8, '0'), setEmail: i.setEmail || i.email || ((i.name || 'x').split(' ')[0].toLowerCase().replace(/[^a-z]/g, '') + '@faktura.no') }; };

/* små byggesteiner */
function SetLock({ children }) {
  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--ad-font)', fontSize: 11.5, fontWeight: 600, color: 'var(--ad-ink-3)', background: 'var(--ad-bg)', border: '1px solid var(--ad-bd)', borderRadius: 999, padding: '3px 9px' }}><Icon name="lock" size={12} />{children || 'Låst · kun lesing'}</span>;
}
function SetNum({ children, bold, muted }) {
  return <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: bold ? 700 : 400, color: muted ? 'var(--ad-ink-3)' : 'var(--ad-ink)' }}>{children}</span>;
}
function SetSubTabs({ tab, onTab }) {
  return <Tabs tabs={[{ id: 'payouts', label: 'Utbetalinger' }, { id: 'settings', label: 'Innstillinger' }, { id: 'jobs', label: 'Jobber' }]} active={tab} onChange={onTab} />;
}
function SetConfirm({ open, title, body, confirm, onConfirm, onClose }) {
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 90, display: 'grid', placeItems: 'center' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(16,24,40,.42)' }} />
      <div style={{ position: 'relative', width: 420, background: 'var(--ad-surface)', borderRadius: 'var(--ad-r)', border: '1px solid var(--ad-bd)', boxShadow: '0 24px 60px rgba(16,24,40,.28)', padding: 22 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}><span style={{ width: 34, height: 34, borderRadius: 10, display: 'grid', placeItems: 'center', background: 'var(--ad-warn-bg)', color: 'var(--ad-warn)' }}><Icon name="lock" size={17} /></span>
          <div style={{ fontFamily: 'var(--ad-display)', fontWeight: 600, fontSize: 17, color: 'var(--ad-ink)' }}>{title}</div></div>
        <div style={{ fontFamily: 'var(--ad-font)', fontSize: 13.5, color: 'var(--ad-ink-2)', lineHeight: 1.55 }}>{body}</div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 20 }}><Btn variant="ghost" onClick={onClose}>Avbryt</Btn><Btn variant="primary" icon="lock" onClick={onConfirm}>{confirm}</Btn></div>
      </div>
    </div>
  );
}

/* ================= UTBETALINGER ================= */
function PayoutsSection() {
  const [S, update] = useSet();
  const [tab, setTab] = aUseState('payouts');
  if (S.open) return <SettlementPage />;
  return (
    <div>
      <SetSubTabs tab={tab} onTab={setTab} />
      {tab === 'payouts' && <PayoutsMain S={S} update={update} />}
      {tab === 'settings' && <SetSettings S={S} update={update} />}
      {tab === 'jobs' && <SetJobs S={S} update={update} />}
    </div>
  );
}

function PayoutsMain({ S, update }) {
  const p = S.periods[S.month];
  const C = setCompute(p, S.settings);
  const [sort, setSort] = aUseState('hours');
  const [confirm, setConfirm] = aUseState(false);
  const draft = p.status === 'utkast', approved = p.status === 'godkjent';
  const pendingAnoms = p.anomalies.filter(a => !a.decision).length;
  const reviewed = p.anomalies.length - pendingAnoms;
  const rows = [...C.rows].sort((a, b) => sort === 'hours' ? b.hours - a.hours : b.amount - a.amount);
  const setRev = (i, k, v) => update(s => { s.periods[S.month].revenue[i][k] = Math.max(0, +v || 0); });
  const decide = (id, d) => update(s => { const a = s.periods[S.month].anomalies.find(x => x.id === id); a.decision = d; });
  const approve = () => { update(s => { const q = s.periods[S.month]; q.status = 'godkjent'; q.approved = '3. nov 2026 14:02'; q.rows.forEach(r => r.status = 'venter'); }); setConfirm(false); window.adToast('Perioden er godkjent og låst', 'lock'); };
  const sendAll = () => { update(s => { const q = s.periods[S.month]; q.sentAt = '3. nov 2026 14:10'; q.rows.forEach(r => { if (r.status === 'venter') r.status = 'sendt'; }); }); window.adToast('Alle avregninger sendt', 'send'); };
  const cellIn = (v, i, k) => draft
    ? <input type="number" value={v} onChange={e => setRev(i, k, e.target.value)} style={{ ...adInput, width: 104, padding: '5px 8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums', fontSize: 13 }} />
    : <SetNum>{NOK2(v).replace('NOK ', '')}</SetNum>;
  const revCols = [
    { label: 'Kilde', render: r => <span style={{ fontWeight: 600 }}>{r.src}</span> },
    { label: 'Brutto', align: 'right', render: (r) => cellIn(r.gross, r._i, 'gross') },
    { label: 'MVA', align: 'right', render: (r) => cellIn(r.vat, r._i, 'vat') },
    { label: 'Gebyrer', align: 'right', render: (r) => cellIn(r.fees, r._i, 'fees') },
    { label: 'Refusjoner', align: 'right', render: (r) => cellIn(r.refunds, r._i, 'refunds') },
    { label: 'Kampanjerabatter', align: 'right', render: (r) => cellIn(r.promo, r._i, 'promo') },
    { label: 'Netto', align: 'right', render: r => <SetNum bold>{NOK2(setNet(r))}</SetNum>, w: 150 },
  ];
  const RK = setRanks(p);
  const cols = [
    { label: 'Instruktør', render: r => { const i = setInstr(r.id); const lk = { border: 'none', background: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--ad-font)', fontWeight: 600, color: 'var(--ad-accent)' }; return <div style={{ display: 'flex', alignItems: 'center', gap: 11, fontFamily: 'var(--ad-font)' }}>
      <Avatar name={i.name} size={32} /><div><button onClick={() => update(s => { s.open = { month: S.month, id: r.id }; s.openFrom = null; })} className="ad-link" style={{ ...lk, display: 'block', fontSize: 13.5 }}>{i.name}</button><div style={{ fontSize: 12, color: 'var(--ad-ink-3)', whiteSpace: 'nowrap' }}>{r.ref} · <button onClick={() => window.plOpenStats(r.id, S.month)} className="ad-link" title={t('Åpne statistikk')} style={{ ...lk, fontSize: 12 }}>{t('Statistikk')}</button></div></div></div>; } },
    { label: <span style={{ cursor: 'pointer', display: 'inline-flex', gap: 4, alignItems: 'center' }} onClick={() => setSort('hours')}>Grunnlag (t){sort === 'hours' && <Icon name="arrow-down" size={11} />}</span>, align: 'right', render: r => <SetNum bold>{HRS(r.hours)}</SetNum> },
    { label: 'Kval. avsp.', align: 'right', render: r => <SetNum>{INT(r.plays)}</SetNum> },
    { label: 'Unike lyttere', align: 'right', render: r => <SetNum>{INT(r.listeners)}</SetNum> },
    { label: 'Andel', align: 'right', render: r => <SetNum>{PCT(r.share)}</SetNum> },
    { label: <span style={{ cursor: 'pointer', display: 'inline-flex', gap: 4, alignItems: 'center' }} onClick={() => setSort('amount')}>Beløp{sort === 'amount' && <Icon name="arrow-down" size={11} />}</span>, align: 'right', render: r => <SetNum bold>{NOK2(r.amount)}</SetNum> },
    { label: 'Overført', align: 'right', render: r => <SetNum muted>{NOK2(r.carry)}</SetNum> },
    { label: 'Til utbetaling', align: 'right', render: r => <SetNum bold>{NOK2(r.due)}</SetNum> },
    { label: <span style={SET_TH2}>{t('Plass video')}</span>, align: 'center', render: r => <SetRankChip fmt="video" n={RK.video[r.id]} />, w: 72 },
    { label: <span style={SET_TH2}>{t('Plass lyd')}</span>, align: 'center', render: r => <SetRankChip fmt="audio" n={RK.audio[r.id]} />, w: 72 },
    { label: 'Status', render: r => draft ? <Badge tone="utkast">Utkast</Badge> : <Badge tone={SET_TONE[r.status]} dot>{SET_STATUS_LABEL[r.status]}</Badge>, w: 110 },
  ];
  const sum = { id: '_sum', _sum: true, hours: C.totalHours, plays: rows.reduce((a, r) => a + r.plays, 0), listeners: rows.reduce((a, r) => a + r.listeners, 0), share: rows.reduce((a, r) => a + r.share, 0), amount: rows.reduce((a, r) => a + r.amount, 0), carry: rows.reduce((a, r) => a + r.carry, 0), due: rows.reduce((a, r) => a + r.due, 0) };
  const B = (v) => <span style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{v}</span>;
  const sumCols = cols.map((c, i) => ({ ...c, render: (x) => x._sum ? (i === 0 ? B('Sum · ' + rows.length + ' instruktører') : i === 1 ? B(HRS(x.hours) + ' t') : i === 2 ? B(INT(x.plays)) : i === 3 ? B(INT(x.listeners)) : i === 4 ? B(PCT(x.share)) : i === 5 ? B(NOK2(x.amount)) : i === 6 ? B(NOK2(x.carry)) : i === 7 ? B(NOK2(x.due)) : null) : c.render(x) }));
  return (
    <div>
      <PageHead title="Utbetalinger" desc="30 % av netto inntekt fordeles pro rata etter kreditert lytte- og seertid.">
        <FilterSelect value={S.month} onChange={v => update(s => { s.month = v; })} label="" options={Object.keys(S.periods).sort().reverse().map(k => ({ value: k, label: S.periods[k].label }))} />
        <Badge tone={SET_TONE[p.status]} dot>{SET_STATUS_LABEL[p.status]}</Badge>
        <span style={{ flex: 1 }} />
        {draft && <Btn variant="secondary" icon="refresh-cw" onClick={() => window.adToast('Beregnet på nytt · ' + HRS(C.totalHours) + ' t', 'refresh-cw')}>Beregn på nytt</Btn>}
        <Btn variant="secondary" icon="download" onClick={() => window.adToast('Eksporterer CSV …', 'download')}>Eksporter CSV</Btn>
        {draft && <span title={pendingAnoms ? 'Vurder alle anomalier før godkjenning' : ''} style={{ display: 'inline-block', opacity: pendingAnoms ? .5 : 1, pointerEvents: pendingAnoms ? 'none' : 'auto' }}><Btn variant="primary" icon="lock" onClick={() => setConfirm(true)}>Godkjenn og lås</Btn></span>}
        {approved && <Btn variant="primary" icon="send" onClick={sendAll}>Send alle avregninger</Btn>}
      </PageHead>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 16 }}>
        <KPI label="Netto inntekt" val={NOK2(C.net)} />
        <KPI label={'Pott (' + S.settings.rate + ' %)'} val={NOK2(C.pot)} delta={'Σ beløp = pott'} up />
        <KPI label="Totalt krediterte timer" val={HRS(C.totalHours) + ' t'} delta={p.anomalies.filter(a => a.decision === 'ekskluder').length ? p.anomalies.filter(a => a.decision === 'ekskluder').length + ' ekskludert' : undefined} up={false} />
        <KPI label="Antall instruktører" val={String(p.rows.length)} />
      </div>

      <Panel title="Inntektsregistrering" desc="Netto beregnes automatisk: brutto − MVA − gebyrer − refusjoner − kampanjerabatter." right={draft ? <span style={{ fontFamily: 'var(--ad-font)', fontSize: 11.5, color: 'var(--ad-ink-3)' }}>Registrert av Malin Olsen · {p.generated}</span> : <SetLock />} pad={false} style={{ marginBottom: 16, opacity: draft ? 1 : .92 }}>
        <Table columns={revCols} rows={p.revenue.map((r, i) => ({ ...r, id: r.src, _i: i }))} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderTop: '2px solid var(--ad-bd)', background: 'var(--ad-bg)', fontFamily: 'var(--ad-font)' }}>
          <span style={{ fontSize: 12, color: 'var(--ad-ink-3)', display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="info" size={13} />Manuelt inntil Vipps og app-butikkene er integrert (fase 3).</span>
          <div style={{ display: 'flex', gap: 28, alignItems: 'baseline' }}>
            <span style={{ fontSize: 13 }}>Sum netto <SetNum bold>{NOK2(C.net)}</SetNum></span>
            <span style={{ fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 8 }}>Pott ({S.settings.rate} %) <span style={{ fontFamily: 'var(--ad-display)', fontWeight: 700, fontSize: 18, color: 'var(--ad-accent)', fontVariantNumeric: 'tabular-nums' }}>{NOK2(C.pot)}</span></span>
          </div>
        </div>
      </Panel>

      {draft && p.anomalies.length > 0 && (
        <Panel title="Anomalier å vurdere" desc="Pseudonyme bruker-ID-er. Ekskluderte timer trekkes fra grunnlaget." right={<span style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, fontWeight: 600, color: pendingAnoms ? 'var(--ad-warn)' : 'var(--ad-ok)' }}>{reviewed} av {p.anomalies.length} vurdert</span>} pad={false} style={{ marginBottom: 16 }}>
          <Table columns={[
            { label: 'Bruker-ID', render: r => <span style={{ fontFamily: 'var(--ad-mono)', fontSize: 12.5 }}>{r.id}…</span> },
            { label: 'Kreditert tid', align: 'right', render: r => <SetNum>{HRS(r.hours)} t</SetNum> },
            { label: 'Avspillinger', align: 'right', render: r => <SetNum>{INT(r.plays)}</SetNum> },
            { label: 'Årsak', render: r => <Badge tone="utkast">{r.reason}</Badge> },
            { label: 'Vurdering', align: 'right', render: r => r.decision
              ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Badge tone={r.decision === 'ekskluder' ? 'arkivert' : 'aktiv'} dot>{r.decision === 'ekskluder' ? 'Ekskludert' : 'Beholdt'}</Badge><Btn size="sm" variant="ghost" onClick={() => decide(r.id, null)}>Angre</Btn></span>
              : <span style={{ display: 'inline-flex', gap: 6 }}><Btn size="sm" variant="secondary" icon="x" onClick={() => decide(r.id, 'ekskluder')}>Ekskluder</Btn><Btn size="sm" variant="primary" icon="check" onClick={() => decide(r.id, 'behold')}>Behold</Btn></span>, w: 260 },
          ]} rows={p.anomalies} />
        </Panel>
      )}

      <Panel title="Instruktører" desc={draft ? 'Utkast · tallene kan endres til perioden godkjennes.' : 'Låst · åpne en instruktør for avregningen.'} right={!draft && <SetLock />} pad={false}>
        <div className="set-instr"><Table columns={sumCols} rows={[...rows, sum]} /></div>
        <style>{'.set-instr tbody tr:last-child td{background:var(--ad-bg);border-top:2px solid var(--ad-bd)}'}</style>
      </Panel>

      <SetConfirm open={confirm} onClose={() => setConfirm(false)} onConfirm={approve} title="Godkjenn og lås perioden?" confirm="Godkjenn og lås"
        body={<span><b>{p.label}</b> blir uforanderlig. Inntekter, grunnlag og alle avregninger låses. Pott {NOK2(C.pot)} fordeles på {p.rows.length} instruktører. Dette kan ikke angres.</span>} />
    </div>
  );
}

/* ================= INSTRUKTØRAVREGNING ================= */
function SettlementPage() {
  const [S, update] = useSet();
  const { month, id } = S.open;
  const p = S.periods[month]; const C = setCompute(p, S.settings);
  const r = C.rows.find(x => x.id === id); const I = setInstr(id);
  const draft = p.status === 'utkast';
  const [ytd, setYtd] = aUseState(false);
  const back = () => { const from = S.openFrom; update(s => { s.open = null; s.openFrom = null; }); if (from === 'plays' && window.adNav) window.adNav('plays'); };
  const setRow = (k, v) => update(s => { const row = s.periods[month].rows.find(x => x.id === id); row[k] = v; });
  const content = setContent(id, month).sort((a, b) => b.hours - a.hours);
  const cHours = content.reduce((a, c) => a + c.hours, 0) || 1;
  const steps = ['venter', 'sendt', 'fakturert', 'utbetalt']; const stepIdx = steps.indexOf(r.status);
  const ytdRows = Object.keys(S.periods).filter(k => S.periods[k].status !== 'utkast').map(k => { const c = setCompute(S.periods[k], S.settings); return c.rows.find(x => x.id === id); }).filter(Boolean);
  const Y = ytd ? { hours: ytdRows.reduce((a, x) => a + x.hours, 0), plays: ytdRows.reduce((a, x) => a + x.plays, 0), listeners: ytdRows.reduce((a, x) => a + x.listeners, 0), amount: ytdRows.reduce((a, x) => a + x.amount, 0), due: ytdRows.reduce((a, x) => a + x.due, 0), carry: 0, hv: ytdRows.reduce((a, x) => a + (x.hv || 0), 0), ha: ytdRows.reduce((a, x) => a + (x.ha || 0), 0), pv: ytdRows.reduce((a, x) => a + (x.pv || 0), 0), pa: ytdRows.reduce((a, x) => a + (x.pa || 0), 0) } : r;
  const Row = ({ k, v, strong, accent, sub }) => <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto', gap: 12, padding: '9px 0', borderBottom: '1px solid var(--ad-bd-2)', fontFamily: 'var(--ad-font)', fontSize: 13.5 }}><span style={{ color: 'var(--ad-ink-2)' }}>{k}</span><span style={{ fontWeight: strong ? 700 : 500, color: accent ? 'var(--ad-accent)' : 'var(--ad-ink)', fontVariantNumeric: 'tabular-nums', textAlign: 'right', minWidth: 0, overflowWrap: 'anywhere' }}>{v}{sub && <span style={{ display: 'block', fontWeight: 400, fontSize: 12, color: 'var(--ad-ink-3)', marginTop: 2, whiteSpace: 'nowrap' }}>{sub}</span>}</span></div>;
  return (
    <div style={{ position: 'relative' }}>
      {draft && <div aria-hidden style={{ position: 'sticky', top: 120, height: 0, zIndex: 5, pointerEvents: 'none', display: 'grid', placeItems: 'center', overflow: 'visible' }}>
        <div style={{ transform: 'rotate(-22deg)', fontFamily: 'var(--ad-display)', fontWeight: 700, fontSize: 64, letterSpacing: '.12em', color: 'var(--ad-warn)', opacity: .14, whiteSpace: 'nowrap', border: '5px solid var(--ad-warn)', borderRadius: 18, padding: '8px 32px', marginTop: 260 }}>UTKAST – IKKE ENDELIG</div>
      </div>}
      <PageHead title={'Avregning ' + r.ref} desc={p.label + ' · generert ' + p.generated} back={back}>
        <Badge tone={draft ? 'utkast' : SET_TONE[r.status]} dot>{draft ? 'Utkast' : SET_STATUS_LABEL[r.status]}</Badge>
        <span style={{ flex: 1 }} />
        <Toggle on={ytd} onChange={setYtd} label="Hittil i år" />
        <Btn variant="secondary" icon="bar-chart-3" onClick={() => window.plOpenStats(id, month)}>Åpne statistikk</Btn>
        <Btn variant="secondary" icon="file-text" onClick={() => window.adToast('Genererer PDF …', 'file-text')}>Last ned PDF</Btn>
        <Btn variant="secondary" icon="download" onClick={() => window.adToast('Genererer CSV …', 'download')}>Last ned CSV</Btn>
        {!draft && r.status === 'venter' && <Btn variant="primary" icon="send" onClick={() => { setRow('status', 'sendt'); update(s => { s.periods[month].sentAt = s.periods[month].sentAt || '3. nov 2026 14:02'; }); window.adToast('Avregning sendt til ' + I.setEmail, 'send'); }}>Send til instruktør</Btn>}
        {!draft && r.status !== 'venter' && <span style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)', display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="check" size={14} color="var(--ad-ok)" />Sendt {p.sentAt || '3. nov 2026 14:02'}</span>}
      </PageHead>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: 16, marginBottom: 16 }}>
        <Panel title="Instruktør">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}><Avatar name={I.name} color="var(--ad-accent)" size={40} /><div><div style={{ fontFamily: 'var(--ad-font)', fontWeight: 700, fontSize: 15 }}>{I.name}</div><div style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)' }}>{I.role}</div></div></div>
          <Row k="E-post for avregning" v={I.setEmail} /><Row k="Firmanavn" v={I.company} /><Row k="Organisasjonsnummer" v={I.orgnr.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')} /><Row k="Kontonummer" v={setMask(I.account)} />
        </Panel>
        <Panel title="Pottberegning" desc={p.label}>
          <Row k="Netto inntekt (måned)" v={NOK2(C.net)} /><Row k="Pottsats" v={S.settings.rate + ' %'} /><Row k="Pott" v={NOK2(C.pot)} strong /><Row k="Totalt krediterte timer" v={HRS(C.totalHours) + ' t'} />
        </Panel>
        <Panel title={ytd ? 'Instruktørens resultat · hittil i år' : 'Instruktørens resultat'} desc={ytd ? ytdRows.length + ' godkjente måneder' : undefined}>
          <Row k="Krediterte timer" v={HRS(Y.hours) + ' t'} sub={t('Video') + ' ' + HRS(Y.hv) + ' t · ' + t('Lyd') + ' ' + HRS(Y.ha) + ' t'} /><Row k="Kvalifiserte avspillinger" v={INT(Y.plays)} sub={t('Video') + ' ' + INT(Y.pv) + ' · ' + t('Lyd') + ' ' + INT(Y.pa)} /><Row k="Unike lyttere" v={INT(Y.listeners)} />
          {!ytd && <Row k="Andel av pott" v={PCT(r.share)} />}<Row k="Beløp" v={NOK2(Y.amount)} strong /><Row k="Overført fra tidligere" v={NOK2(Y.carry)} /><Row k="Til utbetaling" v={NOK2(Y.due)} strong accent />
        </Panel>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderRadius: 'var(--ad-r)', background: 'var(--ad-accent-soft)', border: '1px solid var(--ad-bd)', marginBottom: 16, fontFamily: 'var(--ad-font)' }}>
        <Icon name="receipt" size={18} color="var(--ad-accent)" />
        <span style={{ fontSize: 14, color: 'var(--ad-ink)' }}><b>Fakturagrunnlag:</b> <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700 }}>{NOK2(r.due)}</span> ekskl. mva · <b>Referanse:</b> <span style={{ fontFamily: 'var(--ad-mono)' }}>{r.ref}</span></span>
      </div>

      <Panel title="Per innhold" desc="Sortert etter kreditert tid." pad={false} style={{ marginBottom: 16 }}>
        <Table columns={[
          { label: 'Tittel', render: c => <span style={{ fontWeight: 600 }}>{c.t}</span> },
          { label: 'Type', render: c => <Badge tone={c.type === 'Søvnreise' ? 'premium' : c.type === 'Episode' ? 'invitert' : 'aktiv'}>{c.type}</Badge>, w: 120 },
          { label: 'Format', render: c => <SetFmt fmt={c.fmt} />, w: 100 },
          { label: 'Kval. avsp.', align: 'right', render: c => <SetNum>{INT(c.plays)}</SetNum> },
          { label: 'Unike lyttere', align: 'right', render: c => <SetNum>{INT(c.listeners)}</SetNum> },
          { label: 'Timer', align: 'right', render: c => <SetNum bold>{HRS(c.hours)}</SetNum> },
          { label: 'Andel av instruktørens total', align: 'right', render: c => <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><span style={{ width: 90, height: 6, borderRadius: 3, background: 'var(--ad-bg)', overflow: 'hidden' }}><span style={{ display: 'block', width: (c.hours / cHours * 100) + '%', height: '100%', background: 'var(--ad-accent-grad)' }} /></span><SetNum>{PCT(c.hours / cHours * 100)}</SetNum></span>, w: 220 },
        ]} rows={content.map((c, i) => ({ ...c, id: i }))} />
      </Panel>

      <div style={{ display: 'grid', gridTemplateColumns: !draft ? '1fr 1.4fr' : '1fr', gap: 16 }}>
        <Panel title="Regler anvendt">
          <p style={{ margin: 0, fontFamily: 'var(--ad-font)', fontSize: 13.5, lineHeight: 1.6, color: 'var(--ad-ink-2)' }}>{S.settings.rate} % av netto inntekt fordeles pro rata etter kreditert lytte- og seertid. Avspillinger under 50 % fullføring og avspillinger fra ikke-betalende brukere telles ikke. Maks {S.settings.maxHoursDay} t kreditert per bruker per dag og {S.settings.maxPlaysDay} kvalifiserte avspillinger per bruker, innhold og dag.</p>
        </Panel>
        {!draft && <Panel title="Faktura og utbetaling" desc="«Utbetalt» kan først settes når faktura er mottatt.">
          <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 18 }}>
            {steps.map((s, i) => <React.Fragment key={s}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, minWidth: 74 }}>
                <span style={{ width: 26, height: 26, borderRadius: '50%', display: 'grid', placeItems: 'center', background: i <= stepIdx ? 'var(--ad-accent)' : 'var(--ad-bg)', border: '1px solid ' + (i <= stepIdx ? 'var(--ad-accent)' : 'var(--ad-bd)'), color: i <= stepIdx ? '#fff' : 'var(--ad-ink-3)' }}>{i < stepIdx ? <Icon name="check" size={13} /> : <span style={{ fontFamily: 'var(--ad-font)', fontSize: 11, fontWeight: 700 }}>{i + 1}</span>}</span>
                <span style={{ fontFamily: 'var(--ad-font)', fontSize: 11.5, fontWeight: i === stepIdx ? 700 : 500, color: i <= stepIdx ? 'var(--ad-ink)' : 'var(--ad-ink-3)' }}>{SET_STATUS_LABEL[s]}</span></div>
              {i < steps.length - 1 && <span style={{ flex: 1, height: 2, background: i < stepIdx ? 'var(--ad-accent)' : 'var(--ad-bd)', marginBottom: 20 }} />}
            </React.Fragment>)}
          </div>
          <FormGrid>
            <Field label="Fakturanummer"><TextInput value={r.invoice || ''} onChange={v => setRow('invoice', v)} placeholder="F-2026-000" /></Field>
            <Field label="Faktura mottatt"><TextInput type="date" value={r.invoiceAt || ''} onChange={v => { setRow('invoiceAt', v); if (v && r.status === 'sendt') setRow('status', 'fakturert'); }} /></Field>
            <Field label="Utbetalt" hint={!r.invoiceAt ? 'Krever mottatt faktura' : undefined}><span style={{ display: 'block', opacity: r.invoiceAt ? 1 : .5, pointerEvents: r.invoiceAt ? 'auto' : 'none' }}><TextInput type="date" value={r.paidAt || ''} onChange={v => { setRow('paidAt', v); if (v) setRow('status', 'utbetalt'); }} /></span></Field>
            <Field label="Utbetalingsreferanse"><TextInput value={r.payRef || ''} onChange={v => setRow('payRef', v)} placeholder="DNB-00000" /></Field>
          </FormGrid>
        </Panel>}
      </div>
    </div>
  );
}

/* ================= INNSTILLINGER ================= */
function SetSettings({ S, update }) {
  const s = S.settings; const set = (k, v) => update(x => { x.settings[k] = v; });
  const F = ({ label, hint, k, type = 'number', suffix, step }) => <Field label={label} hint={hint}><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><input type={type} step={step} value={s[k]} onChange={e => set(k, type === 'number' ? +e.target.value : e.target.value)} style={adInput} />{suffix && <span style={{ fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink-3)', whiteSpace: 'nowrap' }}>{suffix}</span>}</div></Field>;
  return (
    <div>
      <PageHead title="Innstillinger for avregning" desc="Regler for potten, kvalifisering og utbetaling.">
        <Btn variant="primary" icon="check" onClick={() => window.adToast('Innstillinger lagret · gjelder neste utkast', 'check')}>Lagre</Btn>
      </PageHead>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '12px 14px', borderRadius: 'var(--ad-r-sm)', background: 'var(--ad-warn-bg)', border: '1px solid var(--ad-bd)', marginBottom: 16, fontFamily: 'var(--ad-font)', fontSize: 13, color: 'var(--ad-ink)' }}><Icon name="info" size={15} color="var(--ad-warn)" />Endringer gjelder neste utkast. Godkjente perioder påvirkes aldri.</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Panel title="Potten"><FormGrid cols={1}>
          <F label="Pottsats" k="rate" suffix="% av netto inntekt" hint="Andelen av netto inntekt som fordeles til instruktørene. Standard 30 %." />
          <F label="Avregningsdag" k="day" suffix=". hver måned" hint="Dagen den månedlige jobben kjører og utkastet genereres. Standard den 3." />
          <F label="Minimumsutbetaling" k="minPay" suffix="NOK" hint="Under dette overføres beløpet til neste måned." />
          <Field label="Språk på avregning" hint="Språket i PDF og e-post til instruktøren."><SelectInput value={s.lang} onChange={v => set('lang', v)} options={[{ value: 'no', label: 'Norsk' }, { value: 'en', label: 'Engelsk' }]} /></Field>
        </FormGrid></Panel>
        <Panel title="Kvalifisering og anomalier"><FormGrid cols={1}>
          <F label="Maks kreditert tid per bruker per dag" k="maxHoursDay" suffix="timer" hint="Tid over grensen telles ikke. Standard 6 timer." />
          <F label="Maks kvalifiserte avspillinger per bruker, innhold og dag" k="maxPlaysDay" hint="Gjentatte avspillinger av samme innhold telles inntil denne grensen. Standard 3." />
          <F label="Anomali-persentil" k="pctl" suffix="persentil" hint="Brukere over denne persentilen i kreditert tid flagges for vurdering. Standard 99." />
          <F label="Maks avspillingshastighet" k="maxSpeed" step="0.1" suffix="×" hint="Avspillinger raskere enn dette telles ikke. Standard 2,0×." />
        </FormGrid></Panel>
      </div>
    </div>
  );
}

/* ================= JOBBER ================= */
function SetJobs({ S }) {
  const J = SET_JOBS; const hasDraft = Object.values(S.periods).some(p => p.status === 'utkast');
  return (
    <div>
      <PageHead title="Jobber" desc="Den månedlige avregningen og loggen fra kjøringene.">
        <span title={hasDraft ? '' : 'Kun for perioder i Utkast'} style={{ display: 'inline-block', opacity: hasDraft ? 1 : .5, pointerEvents: hasDraft ? 'auto' : 'none' }}><Btn variant="primary" icon="refresh-cw" onClick={() => window.adToast('Månedlig avregning kjører …', 'refresh-cw')}>Kjør på nytt</Btn></span>
      </PageHead>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Panel title="Månedlig avregning" desc="Genererer utkast for forrige måned og flagger anomalier.">
          {[['Siste kjøring', J.last], ['Status', <Badge tone={J.status === 'OK' ? 'aktiv' : 'arkivert'} dot>{J.status}</Badge>], ['Varighet', J.duration], ['Neste kjøring', J.next]].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--ad-bd-2)', fontFamily: 'var(--ad-font)', fontSize: 13.5 }}><span style={{ color: 'var(--ad-ink-2)' }}>{k}</span><span style={{ fontWeight: 600 }}>{v}</span></div>))}
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 14, padding: '11px 13px', borderRadius: 'var(--ad-r-sm)', background: 'var(--ad-ok-bg)', fontFamily: 'var(--ad-font)', fontSize: 12.5, color: 'var(--ad-ink)' }}><Icon name="bell-ring" size={14} color="var(--ad-ok)" />E-postvarsel ved feil eller manglende kjøring innen den {S.settings.day + 1}.: <b style={{ marginLeft: 4 }}>{J.alert ? 'På' : 'Av'}</b></div>
        </Panel>
        <Panel title="Feillogg" pad={false}>
          <Table columns={[
            { label: 'Tidspunkt', render: r => <span style={{ fontFamily: 'var(--ad-mono)', fontSize: 12.5, whiteSpace: 'nowrap' }}>{r.at}</span>, w: 170 },
            { label: 'Melding', render: r => <span style={{ color: r.msg.startsWith('Feilet') ? 'var(--ad-warn)' : 'var(--ad-ink)' }}>{r.msg}</span> },
          ]} rows={J.log.map((l, i) => ({ ...l, id: i }))} />
        </Panel>
      </div>
    </div>
  );
}

Object.assign(window, { PayoutsSection, SettlementPage, NOK2, HRS, PCT, INT, setCompute, setInstr, setSplit, setContent, setRanks, SetFmt, SetRankChip, SET_CATALOG, SET_FMT_C, SET_TONE, SET_STATUS_LABEL });
