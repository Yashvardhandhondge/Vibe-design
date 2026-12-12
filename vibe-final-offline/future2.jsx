/* ============================================================
   VIBE Future — data layer (future2.jsx)
   Insights dashboard · Wearables connect · Membership ·
   Future profile · Future tab bar.
   Reuses window globals from shared/atmosphere/screens(2)/future.
   ============================================================ */

/* ---------------- wearables ---------------- */
const FU_DATATYPES = {
  puls: { ic: 'heart', label: 'Puls' },
  hrv: { ic: 'activity', label: 'HRV' },
  sovn: { ic: 'moon', label: 'Søvn' },
  resp: { ic: 'wind', label: 'Respirasjon' },
  akt: { ic: 'footprints', label: 'Aktivitet' },
  stress: { ic: 'gauge', label: 'Stressnivå' },
};
const FU_WEARABLES = [
  { id: 'oura', name: 'Oura Ring', sub: 'Gen 3', glyph: 'circle-dot', accent: '#3B3C51', status: 'connect',
    data: ['puls', 'hrv', 'sovn', 'resp', 'stress'] },
  { id: 'apple', name: 'Apple Health', sub: 'Apple Watch', glyph: 'heart-pulse', accent: '#FF4D6D', status: 'connect',
    data: ['puls', 'hrv', 'sovn', 'akt'] },
  { id: 'whoop', name: 'Whoop', sub: '4.0 Strap', glyph: 'zap', accent: '#1A1A1A', status: 'connect',
    data: ['puls', 'hrv', 'sovn', 'stress', 'akt'] },
  { id: 'fitbit', name: 'Fitbit', sub: 'Google', glyph: 'activity', accent: '#1FB8CD', status: 'connect',
    data: ['puls', 'sovn', 'akt', 'stress'] },
  { id: 'garmin', name: 'Garmin Connect', sub: 'Venu / Fenix', glyph: 'watch', accent: '#1273C6', status: 'connect',
    data: ['puls', 'hrv', 'sovn', 'resp', 'akt'] },
  { id: 'samsung', name: 'Samsung Health', sub: 'Galaxy Watch', glyph: 'smartphone', accent: '#1428A0', status: 'connect',
    data: ['puls', 'sovn', 'akt', 'stress'] },
  { id: 'polar', name: 'Polar', sub: 'H10 / Vantage', glyph: 'gauge', accent: '#D32F2F', status: 'connect',
    data: ['puls', 'hrv', 'resp', 'akt'] },
  { id: 'withings', name: 'Withings', sub: 'ScanWatch', glyph: 'scale', accent: '#00A4B4', status: 'connect',
    data: ['puls', 'sovn', 'resp', 'akt'] },
  { id: 'googlefit', name: 'Google Fit', sub: 'Wear OS', glyph: 'footprints', accent: '#4285F4', status: 'connect',
    data: ['puls', 'akt', 'sovn'] },
];
const FU_STATUS_META = {
  connected: { label: 'Tilkoblet', color: 'var(--positive)' },
  syncing: { label: 'Synkroniserer', color: 'var(--caution)' },
  connect: { label: 'Koble til', color: 'var(--brand-violet)' },
};
/* wearable type per device — lets users tap-filter by form factor */
const FU_WTYPE = { oura: 'Ring', apple: 'Klokke', whoop: 'Reim', fitbit: 'Klokke', garmin: 'Klokke', samsung: 'Klokke', polar: 'Reim', withings: 'Klokke', googlefit: 'App' };
const FU_WCATS = [['Alle', 'layers'], ['Klokke', 'watch'], ['Ring', 'circle-dot'], ['Reim', 'activity'], ['App', 'smartphone']];

/* ---------------- insights metrics (per range) ---------------- */
const FU_METRICS = {
  dag: [
    { k: 'sleep', label: 'Søvnscore', val: '84', unit: '', delta: '+6', up: true, c: '#8FA9DC', spark: [70, 74, 72, 78, 80, 79, 84] },
    { k: 'hrv', label: 'HRV', val: '62', unit: 'ms', delta: '+12%', up: true, c: '#9686C9', spark: [48, 52, 50, 55, 58, 56, 62] },
    { k: 'rhr', label: 'Hvilepuls', val: '54', unit: 'bpm', delta: '−3', up: true, c: '#6FB6C0', spark: [60, 59, 58, 57, 56, 55, 54] },
    { k: 'stress', label: 'Stressnivå', val: '31', unit: '', delta: '−9', up: true, c: '#C49AD0', spark: [52, 48, 50, 44, 40, 36, 31] },
    { k: 'resp', label: 'Respirasjon', val: '13.4', unit: '/min', delta: '−0.6', up: true, c: '#86C5E6', spark: [15, 14.6, 14.2, 14, 13.8, 13.6, 13.4] },
    { k: 'calm', label: 'Ro-score', val: '78', unit: '', delta: '+8', up: true, c: '#A89AD6', spark: [62, 66, 64, 70, 72, 74, 78] },
  ],
  uke: [
    { k: 'sleep', label: 'Søvnscore', val: '81', unit: '', delta: '+4', up: true, c: '#8FA9DC', spark: [72, 75, 78, 76, 80, 82, 81] },
    { k: 'hrv', label: 'HRV', val: '58', unit: 'ms', delta: '+9%', up: true, c: '#9686C9', spark: [50, 52, 54, 53, 56, 57, 58] },
    { k: 'rhr', label: 'Hvilepuls', val: '56', unit: 'bpm', delta: '−2', up: true, c: '#6FB6C0', spark: [59, 58, 58, 57, 57, 56, 56] },
    { k: 'stress', label: 'Stressnivå', val: '37', unit: '', delta: '−6', up: true, c: '#C49AD0', spark: [46, 44, 42, 41, 40, 38, 37] },
    { k: 'resp', label: 'Respirasjon', val: '13.8', unit: '/min', delta: '−0.4', up: true, c: '#86C5E6', spark: [14.6, 14.4, 14.2, 14, 14, 13.9, 13.8] },
    { k: 'calm', label: 'Ro-score', val: '74', unit: '', delta: '+5', up: true, c: '#A89AD6', spark: [66, 68, 70, 69, 72, 73, 74] },
  ],
  mnd: [
    { k: 'sleep', label: 'Søvnscore', val: '79', unit: '', delta: '+7', up: true, c: '#8FA9DC', spark: [68, 70, 73, 74, 76, 78, 79] },
    { k: 'hrv', label: 'HRV', val: '55', unit: 'ms', delta: '+15%', up: true, c: '#9686C9', spark: [44, 47, 49, 51, 52, 54, 55] },
    { k: 'rhr', label: 'Hvilepuls', val: '57', unit: 'bpm', delta: '−4', up: true, c: '#6FB6C0', spark: [61, 60, 59, 58, 58, 57, 57] },
    { k: 'stress', label: 'Stressnivå', val: '40', unit: '', delta: '−11', up: true, c: '#C49AD0', spark: [54, 51, 49, 47, 44, 42, 40] },
    { k: 'resp', label: 'Respirasjon', val: '14.0', unit: '/min', delta: '−0.8', up: true, c: '#86C5E6', spark: [15, 14.8, 14.5, 14.3, 14.2, 14.1, 14] },
    { k: 'calm', label: 'Ro-score', val: '71', unit: '', delta: '+9', up: true, c: '#A89AD6', spark: [60, 63, 65, 67, 68, 70, 71] },
  ],
};
const FU_LINKS = [
  { ic: 'moon', txt: 'HRV +12 % på dager med kveldsmeditasjon', c: '#9686C9' },
  { ic: 'wind', txt: 'Hvilepuls −4 bpm etter pusteøkter', c: '#86C5E6' },
  { ic: 'sparkles', txt: 'Søvnscore +9 i uker med 4+ økter', c: '#8FA9DC' },
];

/* ---------------- English layer (keys stay Norwegian) ---------------- */
const FU_DT_EN = { puls: 'Pulse', hrv: 'HRV', sovn: 'Sleep', resp: 'Respiration', akt: 'Activity', stress: 'Stress' };
const FU_STATUS_EN = { connected: 'Connected', syncing: 'Syncing', connect: 'Connect' };
const FU_WCAT_EN = { 'Alle': 'All', 'Klokke': 'Watch', 'Ring': 'Ring', 'Reim': 'Strap', 'App': 'App' };
const FU_METRIC_EN = { sleep: 'Sleep score', hrv: 'HRV', rhr: 'Resting HR', stress: 'Stress', resp: 'Respiration', calm: 'Calm score' };
const FU_TAB_EN = { home: 'home', explore: 'explore', guide: 'your guide', insights: 'insights', profile: 'profile' };
const FU_LINKS_EN = ['HRV +12% on days with evening meditation', 'Resting HR −4 bpm after breathing sessions', 'Sleep score +9 in weeks with 4+ sessions'];
const dtLabel = (k) => tr(FU_DATATYPES[k].label, FU_DT_EN[k]);

/* ---- tiny sparkline ---- */
function FSpark({ data, color, h = 34, fill }) {
  const min = Math.min(...data), max = Math.max(...data), rng = (max - min) || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${100 - ((v - min) / rng) * 86 - 7}`).join(' ');
  const gid = 'fsg' + color.replace(/[^a-z0-9]/gi, '');
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: h }}>
      <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={color} stopOpacity=".28" /><stop offset="1" stopColor={color} stopOpacity="0" />
      </linearGradient></defs>
      {fill && <polyline points={`0,100 ${pts} 100,100`} fill={`url(#${gid})`} stroke="none" />}
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* ===================== INSIGHTS DASHBOARD ===================== */
function FutureInsights({ nav, connected, onConnect, goals }) {
  const go = nav || (() => {});
  const [range, setRange] = React.useState('uke');
  const metrics = FU_METRICS[range];
  const cons = metrics.find(m => m.k === 'calm');
  const rangeLabel = { dag: tr('i dag', 'today'), uke: tr('denne uka', 'this week'), mnd: tr('denne måneden', 'this month') }[range];

  return (
    <FScroll>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <FSerif size={28}>{tr('Innsikt', 'Insights')}</FSerif>
        <button onClick={() => go('wearables')} className="vibe-press" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'pointer',
          border: '1px solid var(--hairline)', background: 'var(--surface)', borderRadius: 'var(--r-pill)', padding: '7px 12px 7px 11px', boxShadow: 'var(--sh-xs)' }}>
          <Icon name="watch" size={16} color="var(--brand-violet)" />
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: 'var(--ink)' }}>{tr('Enheter', 'Devices')}</span>
          {connected && <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--positive)', boxShadow: '0 0 0 3px color-mix(in srgb, var(--positive) 18%, transparent)' }} />}
        </button>
      </div>
      <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-3)', margin: '6px 0 0' }}>
        {tr('Kroppen din, koblet til det du gjør i VIBE.', 'Your body, connected to what you do in VIBE.')}</p>

      {goals && goals.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <FEyb>{tr('Dine mål', 'Your goals')}</FEyb>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
            {goals.map(g => {
              const gd = (window.OB_GOALS || []).find(x => x.id === g) || { c: 'var(--brand-violet)', ic: 'sparkles' };
              return (
                <span key={g} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 12px', borderRadius: 'var(--r-pill)',
                  background: `color-mix(in srgb, ${gd.c} 12%, transparent)`, border: `1px solid ${gd.c}`, fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, color: gd.c }}>
                  <Icon name={gd.ic} size={13} color={gd.c} />{tr(g, (window.OB_GOAL_EN || {})[g])}</span>
              );
            })}
          </div>
        </div>
      )}

      {!connected && (
        <button onClick={() => go('wearables')} className="vibe-press" style={fiPop({ width: '100%', textAlign: 'left', cursor: 'pointer', marginTop: 16,
          border: '1px solid var(--accent-bd, var(--hairline))', borderRadius: 18, padding: 15, display: 'flex', alignItems: 'center', gap: 13, background: 'var(--c-guide-bg)' }, 'color-mix(in srgb, var(--brand-violet) 50%, transparent)', true)}>
          <span style={fiPuck({ width: 40, height: 40, borderRadius: window.FI_POP ? '50%' : 12, background: 'var(--surface)', display: 'grid', placeItems: 'center', flex: '0 0 auto' })}>
            <Icon name="watch" size={20} color="var(--brand-violet)" /></span>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14, color: 'var(--ink)' }}>{tr('Koble til en wearable', 'Connect a wearable')}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', marginTop: 2 }}>{tr('Få ekte tall på effekten av øktene dine', 'Get real numbers on the effect of your sessions')}</div>
          </div>
          <Icon name="chevron-right" size={18} color="var(--brand-violet)" />
        </button>
      )}

      {/* range toggle */}
      <div style={{ display: 'flex', gap: 6, background: 'var(--cream-deep)', borderRadius: 'var(--r-pill)', padding: 4, marginTop: 18 }}>
        {[['dag', tr('Daglig', 'Daily')], ['uke', tr('Ukentlig', 'Weekly')], ['mnd', tr('Månedlig', 'Monthly')]].map(([k, l]) => (
          <button key={k} onClick={() => setRange(k)} className="vibe-press" style={{ flex: 1, border: 'none', cursor: 'pointer',
            fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, borderRadius: 'var(--r-pill)', padding: '9px 0',
            background: range === k ? 'var(--surface)' : 'transparent', color: range === k ? 'var(--ink)' : 'var(--ink-3)',
            boxShadow: range === k ? 'var(--sh-sm)' : 'none' }}>{l}</button>
        ))}
      </div>

      {/* hero — restitusjon ring */}
      <TiltCard max={6} radius={22} style={fiPop({ display: 'flex', alignItems: 'center', gap: 18, background: 'var(--surface)', padding: 20, marginTop: 16,
        border: '1px solid var(--hairline)', boxShadow: '0 18px 36px -14px rgba(43,42,106,.30), 0 4px 9px rgba(43,42,106,.12), inset 0 1px 0 rgba(255,255,255,.75)' }, 'rgba(150,134,201,.7)')}>
        <EnergyRing value={Number(cons.val)} color="#9686C9" c2="#C0ACEC" glow="rgba(150,134,201,.5)" size={92} />
        <div style={{ flex: 1 }}>
          <FEyb>{tr('Restitusjonsscore', 'Recovery score')}</FEyb>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, color: 'var(--ink)', marginTop: 6, lineHeight: 1.3 }}>{tr('Du er i god balanse ' + rangeLabel + '.', 'You’re in good balance ' + rangeLabel + '.')}</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: 'var(--positive)' }}>
            <Icon name="trending-up" size={14} color="var(--positive)" />{cons.delta} {tr('fra forrige periode', 'from last period')}</div>
        </div>
      </TiltCard>

      {/* metric grid */}
      <FSectionHead>{tr('Kroppslige signaler', 'Body signals')}</FSectionHead>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {metrics.filter(m => m.k !== 'calm').map(m => (
          <TiltCard key={m.k} max={9} radius={18} style={fiPop({ background: 'var(--surface)', padding: 14, border: '1px solid var(--hairline)',
            boxShadow: '0 12px 26px -10px rgba(43,42,106,.26), 0 3px 7px rgba(43,42,106,.10), inset 0 1px 0 rgba(255,255,255,.72)' }, 'color-mix(in srgb, ' + m.c + ' 60%, transparent)')}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, color: 'var(--ink-3)' }}>{tr(m.label, FU_METRIC_EN[m.k])}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 700, color: 'var(--positive)' }}>
                <Icon name="trending-up" size={11} color="var(--positive)" />{m.delta}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 3, marginTop: 6 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--ink)' }}>{m.val}</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)' }}>{m.unit}</span>
            </div>
            <div style={{ marginTop: 6 }}><FSpark data={m.spark} color={m.c} fill /></div>
          </TiltCard>
        ))}
      </div>

      {/* effect links — sessions ↔ body */}
      <FSectionHead>{tr('Øktene dine virker', 'Your sessions are working')}</FSectionHead>
      <div style={{ background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 20, padding: 6, border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)' }}>
        {FU_LINKS.map((l, k) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '13px 12px', borderTop: k ? '1px solid var(--hairline-2)' : 'none' }}>
            <span style={{ width: 38, height: 38, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
              background: 'color-mix(in srgb, ' + l.c + ' 16%, transparent)' }}>
              <Icon name={l.ic} size={18} color={l.c} /></span>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink)', lineHeight: 1.4 }}>{tr(l.txt, FU_LINKS_EN[k])}</span>
          </div>
        ))}
      </div>

      {/* streak + weekly summary */}
      <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
        <div style={{ flex: 1, background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 18, padding: 16, border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)' }}>
          <Icon name="flame" size={20} color="var(--caution)" />
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--ink)', marginTop: 8 }}>{tr('12 dager', '12 days')}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{tr('på rad med praksis', 'in a row with practice')}</div>
          <div style={{ display: 'flex', gap: 4, marginTop: 12 }}>
            {[1, 1, 1, 1, 1, 1, 0].map((on, i) => (
              <span key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: on ? 'var(--caution)' : 'var(--cream-deep)' }} />
            ))}
          </div>
        </div>
        <div style={{ flex: 1, background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 18, padding: 16, border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)' }}>
          <Icon name="headphones" size={20} color="var(--brand-violet)" />
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--ink)', marginTop: 8 }}>{tr('5 økter', '5 sessions')}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{rangeLabel} · {tr('1t 12m', '1h 12m')}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 12, fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, color: 'var(--positive)' }}>
            <Icon name="trending-up" size={13} color="var(--positive)" />{tr('+2 fra forrige', '+2 from last')}</div>
        </div>
      </div>

      {/* recommendation */}
      <FSectionHead>{tr('Anbefalt for deg', 'Recommended for you')}</FSectionHead>
      <button onClick={() => go('session', { title: tr('Kveldsmeditasjon', 'Evening meditation'), scene: 'aurora', cat: tr('Meditasjon', 'Meditation'), dur: '14 min', instr: 'Marit Lien' })}
        className="vibe-press" style={{ width: '100%', textAlign: 'left', cursor: 'pointer', border: '1px solid var(--hairline)', borderRadius: 20, padding: 0, overflow: 'hidden',
        background: 'var(--surface)', boxShadow: 'var(--sh-sm)', display: 'flex' }}>
        <div style={{ position: 'relative', width: 96, flex: '0 0 auto' }}><Photo scene="aurora" style={{ position: 'absolute', inset: 0 }} /></div>
        <div style={{ flex: 1, padding: 14 }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--brand-violet)', fontWeight: 600 }}>{goals && goals.length ? tr('For ditt mål: ' + goals[0].toLowerCase(), 'For your goal: ' + tr(goals[0], (window.OB_GOAL_EN || {})[goals[0]]).toLowerCase()) : tr('Fordi HRV stiger med kveldsmeditasjon', 'Because HRV rises with evening meditation')}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15, color: 'var(--ink)', marginTop: 4 }}>{tr('Kveldsmeditasjon', 'Evening meditation')}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', marginTop: 3 }}>Marit Lien · 14 min</div>
        </div>
      </button>
    </FScroll>
  );
}

/* ===================== WEARABLES ===================== */
function FutureWearables({ onBack, devices, onChange }) {
  const [sheet, setSheet] = React.useState(null);   // device being connected (API)
  const [scan, setScan] = React.useState(false);    // bluetooth direct-connect scan
  const [q, setQ] = React.useState('');
  const [cat, setCat] = React.useState('Alle');
  const ql = q.trim().toLowerCase();
  const list = devices.filter(d => (!ql || d.name.toLowerCase().includes(ql) || d.sub.toLowerCase().includes(ql))
    && (cat === 'Alle' || FU_WTYPE[d.id] === cat));
  const connectedCount = list.filter(d => d.status === 'connected' || d.status === 'syncing').length;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <FScroll>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <BackBtn onClick={onBack} dark={false} />
          <FSerif size={28}>{tr('Enheter', 'Devices')}</FSerif>
        </div>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-3)', margin: '0 0 4px' }}>
          {tr('Koble VIBE til wearablen din via API. ', 'Connect VIBE to your wearable via API. ')}{connectedCount} {tr('av', 'of')} {list.length} {tr('tilkoblet.', 'connected.')}</p>

        {/* search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--surface)', margin: '16px 0 4px',
          borderRadius: 'var(--r-pill)', padding: '12px 16px', boxShadow: 'var(--sh-sm)', border: '1px solid var(--hairline)' }}>
          <Icon name="search" size={18} color="var(--ink-3)" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={tr('Søk etter en enhet …', 'Search for a device …')}
            style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--ink)' }} />
          {q && <button onClick={() => setQ('')} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'grid' }}><Icon name="x" size={16} color="var(--ink-3)" /></button>}
        </div>

        {/* type filter chips */}
        <div className="vibe-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', margin: '12px 0 2px', padding: '0 1px 2px' }}>
          {FU_WCATS.map(([c, ic]) => {
            const on = cat === c;
            return (
              <button key={c} onClick={() => setCat(c)} className="vibe-press" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'pointer', flex: '0 0 auto',
                fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, borderRadius: 'var(--r-pill)', padding: '8px 15px 8px 12px',
                background: on ? 'linear-gradient(180deg, color-mix(in srgb, var(--ink) 78%, #8A93C8), var(--ink))' : 'var(--surface)', color: on ? 'var(--cream)' : 'var(--ink-2)',
                border: on ? '1px solid var(--ink)' : '1px solid var(--hairline)',
                boxShadow: on ? '0 10px 22px -8px rgba(20,28,48,.55), 0 2px 6px rgba(20,28,48,.18), inset 0 1px 0 rgba(255,255,255,.22), inset 0 -3px 6px rgba(0,0,0,.35)' : 'var(--sh-xs)' }}>
                <Icon name={ic} size={15} color={on ? 'var(--cream)' : 'var(--brand-violet)'} />{tr(c, FU_WCAT_EN[c])}</button>
            );
          })}
        </div>

        {/* Direct Connect — pair over Bluetooth */}
        <button onClick={() => setScan(true)} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', cursor: 'pointer',
          border: 'none', borderRadius: 18, padding: '13px 15px', marginTop: 14,
          background: 'linear-gradient(135deg, #2A7DE1, #4AA3F0)', boxShadow: '0 10px 26px rgba(42,125,225,.34)' }}>
          <span style={{ width: 40, height: 40, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
            background: 'rgba(255,255,255,.2)', border: '1px solid rgba(255,255,255,.4)' }}>
            <Icon name="bluetooth" size={20} color="#fff" /></span>
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 15, color: '#fff' }}>Direct Connect</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'rgba(255,255,255,.85)', marginTop: 1 }}>{tr('Finn enheten din via Bluetooth', 'Find your device via Bluetooth')}</div>
          </div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 11px', borderRadius: 'var(--r-pill)',
            background: 'rgba(255,255,255,.22)', border: '1px solid rgba(255,255,255,.45)', fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.04em', color: '#fff' }}>
            <Icon name="bluetooth" size={12} color="#fff" />BT</span>
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14 }}>
          {list.length === 0 && <div style={{ textAlign: 'center', color: 'var(--ink-3)', fontFamily: 'var(--font-ui)', fontSize: 14, padding: '30px 0' }}>{tr('Ingen enheter matcher «' + q + '».', 'No devices match “' + q + '”.')}</div>}
          {list.map(d => {
            const sm = FU_STATUS_META[d.status];
            return (
              <div key={d.id} style={{ background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 18, padding: 14, border: '1px solid var(--hairline)', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)', border: '1px solid var(--hairline)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
                  <span style={{ width: 46, height: 46, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
                    background: 'color-mix(in srgb, ' + d.accent + ' 14%, var(--cream-hi))', border: '1px solid color-mix(in srgb, ' + d.accent + ' 30%, transparent)' }}>
                    <Icon name={d.glyph} size={22} color={d.accent} /></span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14.5, color: 'var(--ink)' }}>{d.name}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', marginTop: 1 }}>{d.sub}</div>
                  </div>
                  {d.status === 'connect' ? (
                    <button onClick={() => setSheet(d)} className="vibe-press" style={{ border: 'none', cursor: 'pointer', background: 'var(--grad-brand)', color: 'var(--on-brand)',
                      borderRadius: 'var(--r-pill)', padding: '9px 16px', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, boxShadow: 'var(--sh-glow)' }}>{tr('Koble til', 'Connect')}</button>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: sm.color }}>
                      <span className={d.status === 'syncing' ? 'vibe-navspin' : ''} style={{ display: 'grid' }}>
                        <Icon name={d.status === 'syncing' ? 'refresh-cw' : 'check-circle-2'} size={15} color={sm.color} /></span>{tr(sm.label, FU_STATUS_EN[d.status])}</span>
                  )}
                </div>
                {/* data types pulled */}
                <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginTop: 12 }}>
                  {d.data.map(k => {
                    const dt = FU_DATATYPES[k];
                    const live = d.status !== 'connect';
                    return (
                      <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 'var(--r-pill)',
                        background: live ? 'color-mix(in srgb, var(--positive) 12%, transparent)' : 'var(--cream-deep)',
                        fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 500, color: live ? 'var(--positive)' : 'var(--ink-3)' }}>
                        <Icon name={dt.ic} size={12} color={live ? 'var(--positive)' : 'var(--ink-3)'} />{dtLabel(k)}</span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </FScroll>

      {sheet && <FConnectSheet device={sheet} onClose={() => setSheet(null)}
        onDone={() => { onChange(sheet.id, 'syncing'); setSheet(null); setTimeout(() => onChange(sheet.id, 'connected'), 2600); }} />}
      {scan && <FBluetoothScan devices={devices} onClose={() => setScan(false)}
        onPick={(id) => { onChange(id, 'syncing'); setScan(false); setTimeout(() => onChange(id, 'connected'), 2600); }} />}
    </div>
  );
}

/* ---- connect-via-API sheet (state machine) ---- */
function FConnectSheet({ device, onClose, onDone }) {
  const [phase, setPhase] = React.useState('intro');   // intro · auth · done
  React.useEffect(() => {
    if (phase === 'auth') { const t = setTimeout(() => setPhase('done'), 1700); return () => clearTimeout(t); }
    if (phase === 'done') { const t = setTimeout(onDone, 900); return () => clearTimeout(t); }
  }, [phase]);
  return (
    <div onClick={onClose} style={{ position: 'absolute', inset: 0, zIndex: 60, background: 'rgba(12,16,32,.46)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'flex-end' }}>
      <div onClick={e => e.stopPropagation()} className="screen-rise" style={{ width: '100%', background: 'var(--cream-hi)',
        borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: '12px 22px 30px', boxShadow: '0 -10px 40px rgba(8,12,24,.3)' }}>
        <div style={{ width: 38, height: 4, borderRadius: 2, background: 'var(--hairline)', margin: '0 auto 18px' }} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '6px 0 4px' }}>
          <span style={{ width: 64, height: 64, borderRadius: 18, display: 'grid', placeItems: 'center',
            background: 'color-mix(in srgb, ' + device.accent + ' 14%, var(--surface))', border: '1px solid color-mix(in srgb, ' + device.accent + ' 30%, transparent)' }}>
            <Icon name={device.glyph} size={30} color={device.accent} /></span>

          {phase === 'intro' && <>
            <FSerif size={24} style={{ marginTop: 18 }}>{tr('Koble til ', 'Connect ')}{device.name}</FSerif>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.55, margin: '10px 0 0', maxWidth: 300 }}>
              {tr('VIBE henter data sikkert via ', 'VIBE fetches data securely via the ')}{device.name}{tr('-API. Du blir bedt om å godkjenne tilgang i neste steg.', ' API. You’ll be asked to approve access in the next step.')}</p>
            <div style={{ width: '100%', background: 'var(--surface)', borderRadius: 16, padding: 14, margin: '18px 0 4px', boxShadow: 'var(--sh-sm)' }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--ink-3)', textAlign: 'left' }}>{tr('Vi leser', 'We read')}</div>
              <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginTop: 10 }}>
                {device.data.map(k => (
                  <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 'var(--r-pill)',
                    background: 'var(--cream-deep)', fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-2)' }}>
                    <Icon name={FU_DATATYPES[k].ic} size={12} color="var(--brand-violet)" />{dtLabel(k)}</span>
                ))}
              </div>
            </div>
            <button onClick={() => setPhase('auth')} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'var(--grad-brand)',
              color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: 15, marginTop: 14, fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15, boxShadow: 'var(--sh-glow)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Icon name="link" size={17} color="var(--on-brand)" /> {tr('Godkjenn med ', 'Approve with ')}{device.name}</button>
          </>}

          {phase === 'auth' && <>
            <FSerif size={24} style={{ marginTop: 18 }}>{tr('Kobler til …', 'Connecting …')}</FSerif>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)', margin: '10px 0 20px' }}>{tr('Autoriserer sikker tilgang via API', 'Authorising secure access via API')}</p>
            <span className="vibe-navspin" style={{ display: 'grid', marginBottom: 8 }}><Icon name="loader" size={30} color="var(--brand-violet)" /></span>
          </>}

          {phase === 'done' && <>
            <div className="vibe-breathe" style={{ marginTop: 14, width: 56, height: 56, borderRadius: '50%', background: 'color-mix(in srgb, var(--positive) 16%, transparent)', display: 'grid', placeItems: 'center' }}>
              <Icon name="check" size={28} color="var(--positive)" /></div>
            <FSerif size={24} style={{ marginTop: 14 }}>{tr('Tilkoblet', 'Connected')}</FSerif>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)', margin: '8px 0 0' }}>{tr('Synkroniserer dataene dine nå …', 'Syncing your data now …')}</p>
          </>}
        </div>
      </div>
    </div>
  );
}

/* ---- Direct Connect: Bluetooth scan sheet ---- */
function FBluetoothScan({ devices, onClose, onPick }) {
  const available = devices.filter(d => d.status === 'connect');
  const [found, setFound] = React.useState([]);
  const [scanning, setScanning] = React.useState(true);
  const [pairing, setPairing] = React.useState(null);
  React.useEffect(() => {
    const timers = available.map((d, i) => setTimeout(() => setFound(f => [...f, d.id]), 700 + i * 520));
    const done = setTimeout(() => setScanning(false), 800 + available.length * 520);
    return () => { timers.forEach(clearTimeout); clearTimeout(done); };
  }, []);
  const pick = (d) => { if (pairing) return; setPairing(d.id); setTimeout(() => onPick(d.id), 1500); };
  const foundDevs = available.filter(d => found.includes(d.id));
  return (
    <div onClick={onClose} style={{ position: 'absolute', inset: 0, zIndex: 60, background: 'rgba(12,16,32,.46)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'flex-end' }}>
      <div onClick={e => e.stopPropagation()} className="screen-rise" style={{ width: '100%', maxHeight: '82%', overflowY: 'auto', background: 'var(--cream-hi)',
        borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: '12px 22px 28px', boxShadow: '0 -10px 40px rgba(8,12,24,.3)' }}>
        <div style={{ width: 38, height: 4, borderRadius: 2, background: 'var(--hairline)', margin: '0 auto 16px' }} />
        {/* radar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ position: 'relative', width: 108, height: 108, display: 'grid', placeItems: 'center' }}>
            {scanning && [0, 1, 2].map(i => (
              <span key={i} className="vibe-breathe" style={{ position: 'absolute', width: 108, height: 108, borderRadius: '50%',
                border: '1.5px solid rgba(42,125,225,.4)', animationDelay: i * 1.1 + 's' }} />
            ))}
            <span style={{ position: 'relative', width: 64, height: 64, borderRadius: '50%', display: 'grid', placeItems: 'center',
              background: 'linear-gradient(135deg, #2A7DE1, #4AA3F0)', boxShadow: '0 10px 26px rgba(42,125,225,.4)' }}>
              <Icon name={scanning ? 'bluetooth-searching' : 'bluetooth-connected'} size={28} color="#fff" /></span>
          </div>
          <FSerif size={23} style={{ marginTop: 16 }}>{scanning ? tr('Søker via Bluetooth …', 'Searching via Bluetooth …') : tr('Enheter i nærheten', 'Devices nearby')}</FSerif>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-2)', margin: '8px 0 4px', maxWidth: 300 }}>
            {scanning ? tr('Hold enheten din våken og i nærheten.', 'Keep your device awake and nearby.') : tr('Trykk for å koble til over Bluetooth.', 'Tap to connect over Bluetooth.')}</p>
        </div>
        {/* found list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
          {foundDevs.map(d => {
            const on = pairing === d.id;
            return (
              <button key={d.id} onClick={() => pick(d)} className="vibe-press screen-rise" style={{ display: 'flex', alignItems: 'center', gap: 13, width: '100%', textAlign: 'left',
                cursor: 'pointer', background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--hairline)', borderRadius: 16, padding: 12, boxShadow: 'var(--sh-sm)' }}>
                <span style={{ width: 44, height: 44, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
                  background: 'color-mix(in srgb, ' + d.accent + ' 14%, var(--cream-hi))', border: '1px solid color-mix(in srgb, ' + d.accent + ' 30%, transparent)' }}>
                  <Icon name={d.glyph} size={21} color={d.accent} /></span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14.5, color: 'var(--ink)' }}>{d.name}</div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', marginTop: 1 }}>{d.sub}</div>
                </div>
                {on
                  ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 600, color: '#2A7DE1' }}>
                      <span className="vibe-navspin" style={{ display: 'grid' }}><Icon name="loader" size={15} color="#2A7DE1" /></span>{tr('Kobler …', 'Connecting …')}</span>
                  : <Icon name="bluetooth" size={18} color="#2A7DE1" />}
              </button>
            );
          })}
          {scanning && <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '12px 0', fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)' }}>
            <span className="vibe-navspin" style={{ display: 'grid' }}><Icon name="loader-circle" size={15} color="var(--ink-3)" /></span>{tr('leter …', 'searching …')}</div>}
          {!scanning && foundDevs.length === 0 &&
            <div style={{ textAlign: 'center', color: 'var(--ink-3)', fontFamily: 'var(--font-ui)', fontSize: 13.5, padding: '16px 0' }}>{tr('Fant ingen nye enheter i nærheten.', 'Found no new devices nearby.')}</div>}
        </div>
      </div>
    </div>
  );
}

/* ---- gentle, cinematic celebration confetti for joining VIBE Sirkel ----
   Soft pastel pieces rise from the CTA, arc to a peak, then drift back down
   and fade — calm enough for VIBE's mood, but a touch fancy. */
function SirkelConfetti({ seed }) {
  if (window.FiConfetti3D) return <window.FiConfetti3D seed={seed} />;   /* kun Vibe Final laster FiConfetti3D */
  React.useEffect(() => {
    if (document.getElementById('sirkel-confetti-kf')) return;
    const s = document.createElement('style');
    s.id = 'sirkel-confetti-kf';
    s.textContent = '@keyframes sirkelRise{' +
      '0%{transform:translate(0,0) rotate(0deg) scale(.4);opacity:0}' +
      '12%{opacity:1;transform:translate(calc(var(--dx)*.28),calc(var(--peak)*.55)) rotate(calc(var(--rot)*.3)) scale(1)}' +
      '52%{opacity:1;transform:translate(calc(var(--dx)*.72),var(--peak)) rotate(calc(var(--rot)*.62)) scale(1)}' +
      '100%{transform:translate(var(--dx),var(--fall)) rotate(var(--rot)) scale(.82);opacity:0}}' +
      '@keyframes sirkelReveal{0%{opacity:0;transform:translateY(16px) scale(.97)}100%{opacity:1;transform:none}}';
    document.head.appendChild(s);
  }, []);
  const pieces = React.useMemo(() => {
    const COLORS = ['var(--brand-violet)', 'var(--brand-lavender)', 'var(--accent)', '#F3C9DD', '#E7D7F4', '#FBF1E6'];
    const N = 40;
    const rnd = (a, b) => a + Math.random() * (b - a);
    return Array.from({ length: N }, (_, i) => {
      const ang = rnd(-1, 1);
      const kind = Math.random() < .26 ? 'star' : (Math.random() < .5 ? 'dot' : 'strip');
      const sz = rnd(6, 13);
      return {
        left: 50 + ang * 9,
        dx: (ang * rnd(70, 165)).toFixed(0) + 'px',
        peak: (-rnd(150, 280)).toFixed(0) + 'px',
        fall: rnd(190, 300).toFixed(0) + 'px',
        rot: (rnd(-1, 1) * rnd(180, 460)).toFixed(0) + 'deg',
        dur: rnd(2.0, 2.9),
        delay: rnd(0, .55),
        color: COLORS[i % COLORS.length],
        kind, sz,
      };
    });
  }, [seed]);
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 60 }}>
      {pieces.map((p, i) => (
        <span key={i} style={{
          position: 'absolute', left: p.left + '%', bottom: 92,
          width: p.kind === 'strip' ? p.sz * .5 : p.sz, height: p.kind === 'strip' ? p.sz * 1.5 : p.sz,
          display: 'grid', placeItems: 'center', opacity: 0,
          background: p.kind === 'star' ? 'transparent' : p.color,
          borderRadius: p.kind === 'dot' ? '50%' : 2,
          boxShadow: p.kind === 'star' ? 'none' : '0 1px 5px rgba(86,74,128,.22)',
          '--dx': p.dx, '--peak': p.peak, '--fall': p.fall, '--rot': p.rot,
          animation: `sirkelRise ${p.dur}s cubic-bezier(.18,.7,.3,1) ${p.delay}s both`,
        }}>
          {p.kind === 'star' && <Icon name="sparkles" size={p.sz * 1.5} color={p.color} />}
        </span>
      ))}
    </div>
  );
}

/* ===================== MEMBERSHIP (VIBE Sirkel) ===================== */
function FutureMembership({ onBack, nav, member, planInfo, onJoin, onSeePlans, celebrate }) {
  const go = nav || (() => {});
  const seePlans = onSeePlans || (() => go('paywall'));
  const [plan, setPlan] = React.useState('aar');
  const [burst, setBurst] = React.useState(0);   // >0 while confetti runs
  const [tierSheet, setTierSheet] = React.useState(null);   // tier id whose detail sheet is open
  const [tierLeaving, setTierLeaving] = React.useState(false);
  const closeTier = () => { setTierLeaving(true); setTimeout(() => { setTierSheet(null); setTierLeaving(false); }, 320); };
  const [justJoined, setJustJoined] = React.useState(() => !!celebrate && !(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches));  // plays the frosted-glass unlock reveal once, right after joining
  const scrollRef = React.useRef(null);
  // after joining, jump the view back to the top so the reveal lands on the hero + card
  React.useEffect(() => {
    if (justJoined && scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [justJoined]);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // joined from the paywall → clear the unlock reveal after it plays (overlay starts visible via initial state)
  React.useEffect(() => {
    if (justJoined) {
      setBurst(Date.now());                                  // confetti follows in onto the membership screen
      const t = setTimeout(() => setJustJoined(false), 3100);
      const b = setTimeout(() => setBurst(0), 3200);
      return () => { clearTimeout(t); clearTimeout(b); };
    }
  }, []);
  const perks = [
    ['video', tr('Eksklusive instruktørvideoer', 'Exclusive instructor videos'), tr('Hele dybdebiblioteket, kun for medlemmer', 'The full in-depth library, members only')],
    ['calendar-heart', tr('Prioritert tilgang til eventer', 'Priority access to events'), tr('Book live-opplevelser før alle andre', 'Book live experiences before everyone else')],
    ...(window.VIBE_DIGITAL_ONLY ? [] : [['users', tr('VIBE Sirkel-fellesskap', 'VIBE Sirkel community'), tr('Del praksis, møt likesinnede, månedlige live-sendinger', 'Share practice, meet like-minded people, monthly livestreams')]]),
    ['sparkles', tr('Personlige anbefalinger', 'Personal recommendations'), (window.VIBE_DIGITAL_ONLY ? tr('Tilpasset deg og målene dine', 'Tailored to you and your goals') : tr('Tilpasset dine wearable-data og mål', 'Tailored to your wearable data and goals'))],
    ['download', tr('Ubegrensede nedlastinger', 'Unlimited downloads'), tr('Ta øktene med deg offline', 'Take your sessions offline')],
  ];
  // 3D lavender puck — the same treatment used by the home-screen category pucks
  const puck = { width: 40, height: 40, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
    background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, var(--brand-violet) 10%, #fff) 56%, color-mix(in srgb, var(--brand-violet) 26%, #fff) 100%)', boxShadow: '0 6px 14px -4px color-mix(in srgb, var(--brand-violet) 55%, transparent), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, var(--brand-violet) 22%, transparent)' };
  const reveal = reduce ? undefined : 'sirkelReveal .6s var(--ease-calm) both';

  // three comparison tiers — tapping a column opens a slide-up detail sheet
  const TIERS = [
    { id: 'free', label: tr('Gratis', 'Free'), tag: tr('Kom i gang uten kostnad', 'Start at no cost'), price: tr('kr 0', 'kr 0'), note: tr('alltid gratis', 'always free'),
      feats: [tr('Daglige økter', 'Daily sessions'), tr('Pust & søvn', 'Breath & sleep'), tr('AI-veiviser', 'AI guide')],
      full: [tr('Daglige guidede økter', 'Daily guided sessions'), tr('Pust- & søvnverktøy', 'Breath & sleep tools'), tr('Din AI-veiviser', 'Your AI guide'), tr('Begrenset innholdsbibliotek', 'Limited content library')] },
    { id: 'sirkel', label: 'Sirkel', tag: tr('Full tilgang til alt innhold', 'Full access to all content'), price: tr('fra kr 207 / mnd', 'from kr 207 / mo'), note: tr('faktureres månedlig el. årlig', 'billed monthly or yearly'),
      feats: [tr('Alt i gratis', 'Everything in free'), tr('Eksklusive videoer', 'Exclusive videos'), tr('Prioriterte eventer', 'Priority events')],
      full: [tr('Alt i Gratis', 'Everything in Free'), tr('Eksklusive instruktørvideoer', 'Exclusive instructor videos'), tr('Prioritert tilgang til eventer', 'Priority access to events'), ...(window.VIBE_DIGITAL_ONLY ? [] : [tr('VIBE Sirkel-fellesskap', 'VIBE Sirkel community')]), tr('Ubegrensede nedlastinger', 'Unlimited downloads')] },
    { id: 'founding', label: 'Founding', tag: tr('Sikre prisen for alltid', 'Lock your price forever'), price: tr('kr 1 749 / år', 'kr 1,749 / yr'), note: tr('begrenset tilbud', 'limited offer'),
      feats: [tr('Alt i Sirkel', 'Everything in Sirkel'), tr('Pris låst for alltid', 'Price locked forever'), tr('Fremtidige Premium', 'Future Premium')],
      full: [tr('Alt i VIBE Sirkel', 'Everything in VIBE Sirkel'), tr('Prisen låst så lenge abonnementet er aktivt', 'Price locked while your subscription stays active'), tr('Alle fremtidige Premium-funksjoner', 'All future Premium features'), tr('Eksklusivt Founding-merke', 'Exclusive Founding badge')] },
  ];
  const activeTier = TIERS.find(t => t.id === tierSheet);

  const handleJoin = () => {
    if (member) return;
    if (reduce) { onJoin && onJoin(); return; }
    setBurst(Date.now());
    setTimeout(() => { onJoin && onJoin(); setJustJoined(true); }, 620);    // flip to member mid-burst → card mounts frosted, then clears
    setTimeout(() => setJustJoined(false), 3100);
    setTimeout(() => setBurst(0), 3200);
  };

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div ref={scrollRef} className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: member ? 40 : 130 }}>
        {/* hero */}
        <div style={{ position: 'relative', height: 280 }}>
          <NatureBg scene="aurora" scrim="full" moteTone="rgba(150,232,210,.6)" style={{ height: '100%' }} />
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '40%', pointerEvents: 'none',
            background: 'linear-gradient(to top, var(--cream) 0%, rgba(245,240,234,.72) 16%, transparent 50%)' }} />
          <div style={{ position: 'absolute', top: 54, left: 22 }}><BackBtn onClick={onBack} /></div>
          <div style={{ position: 'absolute', left: 22, right: 22, bottom: 52, color: '#fff' }}>
            <FSerif size={36} italic style={{ color: '#fff' }}>VIBE Sirkel</FSerif>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14, color: 'rgba(255,255,255,.85)', marginTop: 8, maxWidth: 290, lineHeight: 1.5 }}>
              {member ? tr('Velkommen inn. Døren til det eksklusive står åpen.', 'Welcome in. The door to the exclusive stands open.') : tr('Et eksklusivt rom for dypere praksis – på skjermen og i den virkelige verden.', 'An exclusive space for deeper practice – on screen and in the real world.')}</p>
          </div>
        </div>

        <div style={{ padding: '20px 22px 0' }}>
          {member ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, animation: reveal }}>
              {/* ---- celebratory membership card ---- */}
              <div data-vcard={planInfo && planInfo.founding ? 'gold' : 'light'} style={{ position: 'relative', overflow: 'hidden', borderRadius: 22, padding: '20px 20px 18px', transform: 'translateY(-2px)',
                background: planInfo && planInfo.founding ? 'linear-gradient(135deg,#2A2440 0%,#4A3F73 55%,#6E5FA6 100%)' : 'var(--grad-brand)',
                color: planInfo && planInfo.founding ? '#fff' : 'var(--on-brand)',
                border: planInfo && planInfo.founding ? '1px solid #C99A3A' : '1px solid rgba(255,255,255,.35)',
                boxShadow: '0 22px 46px rgba(154,161,219,.5), 0 8px 18px rgba(111,105,190,.28), inset 0 1px 0 rgba(255,255,255,.45), inset 0 -10px 24px rgba(74,64,136,.14)' }}>
                <span aria-hidden="true" style={{ position: 'absolute', top: -70, right: -50, width: 200, height: 200, borderRadius: '50%',
                  background: planInfo && planInfo.founding ? 'radial-gradient(circle, rgba(243,217,164,.28), transparent 66%)' : 'radial-gradient(circle, rgba(255,255,255,.4), transparent 68%)', opacity: .85 }} />
                <span aria-hidden="true" className="vibe-breathe" style={{ position: 'absolute', bottom: -60, left: -40, width: 170, height: 170, borderRadius: '50%',
                  background: planInfo && planInfo.founding ? 'radial-gradient(circle, rgba(150,135,210,.34), transparent 70%)' : 'radial-gradient(circle, rgba(255,255,255,.22), transparent 70%)' }} />
                <span aria-hidden="true" className="vibe-sheen" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '38%',
                  background: planInfo && planInfo.founding ? 'linear-gradient(105deg, transparent 0%, rgba(255,255,255,.2) 50%, transparent 100%)' : 'linear-gradient(105deg, transparent 0%, rgba(255,255,255,.55) 50%, transparent 100%)', pointerEvents: 'none' }} />
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 11 }}>
                  <span data-vmark="" style={{ width: 38, height: 38, borderRadius: 11, background: 'rgba(255,255,255,.2)', border: '1px solid rgba(255,255,255,.4)',
                    display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
                    <img src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="VIBE"
                      style={{ width: 20, height: 20, objectFit: 'contain', filter: 'brightness(0) invert(1)' }} /></span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, letterSpacing: '.02em' }}>VIBE Sirkel</span>
                  <span style={{ flex: 1 }} />
                  {planInfo && planInfo.founding && <FoundingBadge size="sm" style={{ marginRight: 6 }} />}
                  <span data-vpill="" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 700,
                    background: 'rgba(255,255,255,.2)', border: '1px solid rgba(255,255,255,.36)', borderRadius: 'var(--r-pill)', padding: '4px 10px' }}>
                    <Icon name="check" size={13} color="#fff" />{tr('AKTIV', 'ACTIVE')}</span>
                </div>
                <div style={{ position: 'relative', fontFamily: 'var(--font-display)', fontSize: 27, marginTop: 18, lineHeight: 1.05 }}>{tr('Du er medlem', 'You’re a member')}</div>
                <div style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(255,255,255,.85)', marginTop: 6, lineHeight: 1.5 }}>
                  {(window.VIBE_DIGITAL_ONLY ? tr('Alt eksklusivt innhold er låst opp — videoer, kurs og live-eventer.', 'All exclusive content is unlocked — videos, courses and live events.') : tr('Alt eksklusivt innhold er låst opp — videoer, eventer og fellesskapet.', 'All exclusive content is unlocked — videos, events and the community.'))}</div>
                <div data-vdiv="" style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, marginTop: 18,
                  paddingTop: 14, borderTop: '1px solid rgba(255,255,255,.22)' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, letterSpacing: '.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,.7)' }}>{(window.FI_POP ? tr('Abonnement', 'Subscription') : tr('Plan', 'Plan'))}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14, marginTop: 3 }}>{window.fpiOn && fpiOn() ? <FiPilotPrice /> : fuPlanPrice(planInfo)}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, letterSpacing: '.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,.7)' }}>{tr('Medlem siden', 'Member since')}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14, marginTop: 3 }}>{tr('i dag', 'today')}</div>
                  </div>
                </div>
                {justJoined && !reduce && (window.FI_POP ? (
                  /* Vibe Final: hele kortet frostes i sin egen farge, merket og «Velkommen inn» lander i midten,
                     stiger og oppløses før frosten løser seg opp — teksten under kommer aldri fram samtidig */
                  <div className="sirkel-unlock" aria-hidden="true" style={{ position: 'absolute', inset: 0, borderRadius: 22, zIndex: 6, overflow: 'hidden', pointerEvents: 'none',
                    background: (typeof glNight === 'function' && glNight()) ? 'radial-gradient(90% 70% at 50% 46%, rgba(192,176,245,.42), transparent 70%), linear-gradient(160deg, rgba(58,54,110,.94), rgba(40,46,92,.95) 55%, rgba(66,52,112,.94))'
                      : 'radial-gradient(90% 70% at 50% 46%, rgba(192,176,245,.4), transparent 70%), linear-gradient(160deg, rgba(240,236,252,.94), rgba(230,236,250,.95) 55%, rgba(244,232,248,.94))',
                    backdropFilter: 'blur(30px) saturate(1.4)', WebkitBackdropFilter: 'blur(30px) saturate(1.4)', animation: 'fiWelFrost 2.8s cubic-bezier(.42,0,.18,1) both' }}>
                    <span style={{ position: 'absolute', left: '50%', top: '50%', width: 300, height: 300, margin: '-150px 0 0 -150px', borderRadius: '50%',
                      background: 'radial-gradient(closest-side, rgba(255,255,255,.55), rgba(192,176,245,.32) 45%, rgba(150,232,210,.14) 68%, transparent)', animation: 'fiWelBloom 2.8s cubic-bezier(.42,0,.18,1) both' }} />
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, animation: 'fiWelMark 2.8s cubic-bezier(.42,0,.18,1) both' }}>
                      <span data-fi-keep="" style={{ position: 'relative', width: 58, height: 58, borderRadius: '50%', display: 'grid', placeItems: 'center',
                        background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, #8E6FD0 7%, #fff) 54%, color-mix(in srgb, #8E6FD0 20%, #fff) 100%)',
                        boxShadow: '0 18px 32px -14px rgba(142,111,208,.85), 0 4px 10px -4px rgba(20,28,48,.22), inset 0 1.5px 0 #fff, inset 0 -3px 7px rgba(142,111,208,.18)' }}>
                        <img src={window.VIBE_MARK_LIGHT || window.VIBE_MARK || 'assets/vibe-logo.png'} alt="" style={{ width: 32, height: 32, objectFit: 'contain' }} /></span>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1.1, letterSpacing: '-.01em', color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr('Velkommen inn', 'Welcome in')}</span>
                    </div>
                  </div>
                ) : (
                  <React.Fragment>
                    <div className="sirkel-unlock" aria-hidden="true" style={{ position: 'absolute', inset: 0, borderRadius: 22, zIndex: 6, display: 'grid', placeItems: 'center',
                      background: 'rgba(255,255,255,.38)', backdropFilter: 'blur(26px) saturate(1.3)', WebkitBackdropFilter: 'blur(26px) saturate(1.3)' }}>
                      <span className="sirkel-pop-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '13px 24px', borderRadius: 'var(--r-pill)',
                        background: 'rgba(255,255,255,.72)', border: '1px solid rgba(255,255,255,.92)', boxShadow: '0 16px 36px rgba(74,64,136,.32), inset 0 1px 0 rgba(255,255,255,.95)',
                        fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 15.5, color: 'var(--on-brand)' }}>
                        <Icon name="sparkles" size={19} color="var(--brand-violet)" />{tr('Velkommen inn', 'Welcome in')}
                      </span>
                    </div>
                    <div className="sirkel-bloom" aria-hidden="true" style={{ position: 'absolute', top: '42%', left: '50%', width: 320, height: 320, borderRadius: '50%', zIndex: 7, pointerEvents: 'none',
                      background: 'radial-gradient(circle, rgba(255,255,255,.95), rgba(214,236,255,.5) 40%, transparent 70%)' }} />
                    <div className="sirkel-sweep" aria-hidden="true" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '55%', zIndex: 8, pointerEvents: 'none',
                      background: 'linear-gradient(100deg, transparent 0%, rgba(255,255,255,.85) 50%, transparent 100%)' }} />
                  </React.Fragment>
                ))}
              </div>

              {/* ---- quick start ---- */}
              <div>
                <FEyb>{tr('Kom i gang', 'Get started')}</FEyb>
                <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                  {[['video', tr('Eksklusive videoer', 'Exclusive videos'), tr('Hele dybdebiblioteket', 'The full in-depth library'), () => go('video', { title: tr('Dyp ro', 'Deep calm'), scene: 'aurora', cat: tr('Meditasjon', 'Meditation'), dur: '18 min', instr: 'Ingrid Solberg', role: tr('pustelærer', 'breath coach') })],
                    ['calendar-heart', tr('Prioriterte eventer', 'Priority events'), tr('Book før alle andre', 'Book before everyone'), () => go('events')]].map(([ic, t, d, fn]) => (
                    <button key={t} onClick={fn} className="vibe-press" style={{ flex: 1, textAlign: 'left', cursor: 'pointer', border: '1px solid var(--hairline)',
                      background: 'var(--surface)', borderRadius: 18, padding: 14, boxShadow: 'var(--sh-sm), inset 0 1px 0 rgba(255,255,255,.6)' }}>
                      <span style={{ ...puck, marginBottom: 11 }}><Icon name={ic} size={18} color="var(--brand-violet)" /></span>
                      <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13.5, color: 'var(--ink)' }}>{t}</div>
                      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2, lineHeight: 1.35 }}>{d}</div>
                    </button>
                  ))}
                </div>
              </div>
              {typeof FgiMemberRows !== 'undefined' && <FgiMemberRows nav={go} />}
            </div>
          ) : (
            <>
              {typeof FgiMemberRows !== 'undefined' && <FgiMemberRows nav={go} style={{ marginBottom: 22 }} />}
              <FEyb>{tr('Hvorfor bli VIBE Sirkel-medlem?', 'Why become a VIBE Sirkel member?')}</FEyb>
              <div style={{ display: 'flex', alignItems: 'stretch', gap: 8, marginTop: 12 }}>
                {/* Gratis */}
                <button onClick={() => setTierSheet('free')} className="vibe-press" style={{ flex: 1, minWidth: 0, cursor: 'pointer', textAlign: 'left', font: 'inherit',
                  display: 'flex', flexDirection: 'column', background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 18, padding: '13px 11px 11px', boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)', border: '1px solid var(--hairline)' }}>
                  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 13, color: 'var(--ink-2)' }}>{tr('Gratis', 'Free')}</div>
                  {[tr('Daglige økter', 'Daily sessions'), tr('Pust & søvn', 'Breath & sleep'), tr('AI-veiviser', 'AI guide')].map(t => (
                    <div key={t} style={{ display: 'flex', alignItems: 'flex-start', gap: 6, marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', lineHeight: 1.22 }}>
                      <Icon name="check" size={13} color="var(--ink-3)" style={{ flex: '0 0 auto', marginTop: 1 }} />{t}</div>
                  ))}
                  <div style={{ marginTop: 'auto', paddingTop: 11, display: 'flex', alignItems: 'center', gap: 3, fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 11, color: 'var(--ink-3)' }}>
                    {tr('Detaljer', 'Details')}<Icon name="chevron-right" size={12} color="var(--ink-3)" /></div>
                </button>
                {/* Sirkel */}
                <button onClick={() => setTierSheet('sirkel')} className="vibe-press" style={{ position: 'relative', overflow: 'hidden', flex: 1, minWidth: 0, cursor: 'pointer', textAlign: 'left', font: 'inherit',
                  display: 'flex', flexDirection: 'column', background: 'var(--grad-brand-soft)', borderRadius: 18, padding: '13px 11px 11px', boxShadow: '0 12px 26px rgba(154,161,219,.38), 0 4px 10px rgba(111,105,190,.18), inset 0 1px 0 rgba(255,255,255,.75)', border: '1px solid var(--brand-lavender)' }}>
                  <span aria-hidden="true" className="vibe-sheen" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '40%', background: 'linear-gradient(105deg, transparent 0%, rgba(255,255,255,.55) 50%, transparent 100%)', pointerEvents: 'none', zIndex: 2 }} />
                  <div style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 13, color: 'var(--brand-violet)' }}>Sirkel</div>
                  {[tr('Alt i gratis', 'Everything in free'), tr('Eksklusive videoer', 'Exclusive videos'), tr('Prioriterte eventer', 'Priority events')].map(t => (
                    <div key={t} style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', gap: 6, marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink)', lineHeight: 1.22 }}>
                      <Icon name="sparkles" size={13} color="var(--brand-violet)" style={{ flex: '0 0 auto', marginTop: 1 }} />{t}</div>
                  ))}
                  <div style={{ position: 'relative', marginTop: 'auto', paddingTop: 11, display: 'flex', alignItems: 'center', gap: 3, fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 11, color: 'var(--brand-violet)' }}>
                    {tr('Detaljer', 'Details')}<Icon name="chevron-right" size={12} color="var(--brand-violet)" /></div>
                </button>
                {/* Founding — darker founding color */}
                <button onClick={() => setTierSheet('founding')} className="vibe-press" style={{ position: 'relative', overflow: 'hidden', flex: 1, minWidth: 0, cursor: 'pointer', textAlign: 'left', font: 'inherit',
                  display: 'flex', flexDirection: 'column', background: 'linear-gradient(135deg,#2A2440 0%,#4A3F73 55%,#6E5FA6 100%)', color: '#fff', borderRadius: 18, padding: '13px 11px 11px', boxShadow: '0 12px 26px -6px rgba(74,63,115,.7), inset 0 1px 0 rgba(255,255,255,.16)', border: '1px solid #C99A3A' }}>
                  <span aria-hidden="true" style={{ position: 'absolute', top: -40, right: -24, width: 110, height: 110, borderRadius: '50%', background: 'radial-gradient(circle, rgba(243,217,164,.32), transparent 66%)' }} />
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 13, color: '#F3D9A4' }}>
                    <Icon name="crown" size={14} color="#F3D9A4" />Founding</div>
                  {[tr('Alt i Sirkel', 'Everything in Sirkel'), tr('Pris låst for alltid', 'Price locked forever'), tr('Fremtidige Premium', 'Future Premium')].map(t => (
                    <div key={t} style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', gap: 6, marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'rgba(255,255,255,.92)', lineHeight: 1.22 }}>
                      <Icon name="check" size={13} color="#F3D9A4" style={{ flex: '0 0 auto', marginTop: 1 }} />{t}</div>
                  ))}
                  <div style={{ position: 'relative', marginTop: 'auto', paddingTop: 11, display: 'flex', alignItems: 'center', gap: 3, fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 11, color: '#F3D9A4' }}>
                    {tr('Detaljer', 'Details')}<Icon name="chevron-right" size={12} color="#F3D9A4" /></div>
                </button>
              </div>
            </>
          )}

          <FSectionHead>{member ? tr('Dette er låst opp', 'This is unlocked') : tr('Dette får du', 'What you get')}</FSectionHead>
          <div style={{ background: 'color-mix(in srgb, var(--surface) 72%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', borderRadius: 20, padding: 6, boxShadow: '0 8px 22px -10px rgba(20,28,48,.16), inset 0 1px 0 rgba(255,255,255,.6)', border: '1px solid var(--hairline)' }}>
            {perks.map(([ic, t, d], k) => (
              <div key={t} style={{ display: 'flex', alignItems: 'flex-start', gap: 13, padding: '14px 12px', borderTop: k ? '1px solid var(--hairline-2)' : 'none' }}>
                <span style={puck}><Icon name={ic} size={18} color="var(--brand-violet)" /></span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14, color: 'var(--ink)' }}>{t}</div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2, lineHeight: 1.4 }}>{d}</div>
                </div>
                {member && <span style={{ width: 24, height: 24, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', marginTop: 6,
                  background: 'var(--accent-soft)', border: '1px solid var(--accent-bd)' }}><Icon name="check" size={14} color="var(--accent)" /></span>}
              </div>
            ))}
          </div>

          {member ? (
            <button onClick={() => go('subscription')} className="vibe-press" style={{ width: '100%', textAlign: 'left', cursor: 'pointer', marginTop: 14,
              border: '1px solid var(--hairline)', borderRadius: 18, padding: 15, display: 'flex', alignItems: 'center', gap: 13,
              background: 'var(--surface)', boxShadow: 'var(--sh-sm), inset 0 1px 0 rgba(255,255,255,.6)' }}>
              <span style={puck}><Icon name="credit-card" size={18} color="var(--brand-violet)" /></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14, color: 'var(--ink)' }}>{tr('Administrer medlemskap', 'Manage membership')}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>{(window.FI_POP ? tr('Abonnement, betaling og fakturaer', 'Subscription, payment and invoices') : tr('Plan, betaling og fakturaer', 'Plan, payment and invoices'))}</div>
              </div>
              <Icon name="chevron-right" size={18} color="var(--ink-3)" />
            </button>
          ) : null}
        </div>
      </div>

      {!member && (
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 24px', background: 'linear-gradient(to top, var(--cream) 64%, transparent)', zIndex: 20 }}>
          <button onClick={seePlans} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'var(--grad-brand)',
            color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: 16, fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15.5, boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
            <Icon name="sparkles" size={18} color="var(--on-brand)" /> {(window.FI_POP ? tr('Se abonnementer & priser', 'See subscriptions & pricing') : tr('Se planer & priser', 'See plans & pricing'))}</button>
        </div>
      )}

      {burst > 0 && <SirkelConfetti seed={burst} />}

      {activeTier && (() => {
        const isF = activeTier.id === 'founding', isS = activeTier.id === 'sirkel';
        const puckBg = isF ? 'linear-gradient(140deg,#F7E6C2,#E9CF96)' : 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, var(--brand-violet) 10%, #fff) 56%, color-mix(in srgb, var(--brand-violet) 26%, #fff) 100%)';
        const puckSh = isF ? '0 5px 12px rgba(193,150,72,.34), inset 0 1px 0 rgba(255,255,255,.7)' : '0 6px 14px -4px color-mix(in srgb, var(--brand-violet) 55%, transparent), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, var(--brand-violet) 22%, transparent)';
        const tIcon = isF ? 'crown' : isS ? 'sparkles' : 'leaf';
        const tCol = isF ? '#B8860B' : 'var(--brand-violet)';
        const chkBg = isF ? 'rgba(243,217,164,.22)' : 'var(--accent-soft)';
        const chkBd = isF ? '1px solid rgba(193,150,72,.4)' : '1px solid var(--accent-bd)';
        const chkCol = isF ? '#B8860B' : 'var(--accent)';
        if (window.FI_POP && window.FiTierSheet) return <FiTierSheet tier={activeTier} leaving={tierLeaving} onClose={closeTier} onPlans={() => { closeTier(); setTimeout(() => seePlans(), 320); }} />;
        return (
        <div style={{ position: 'absolute', inset: 0, zIndex: 80, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <div onClick={closeTier} style={{ position: 'absolute', inset: 0, background: 'rgba(12,16,32,.46)', backdropFilter: 'blur(2px)', WebkitBackdropFilter: 'blur(2px)',
            opacity: tierLeaving ? 0 : 1, transition: 'opacity .32s var(--ease-calm)', animation: 'obScrimIn .32s var(--ease-calm)' }} />
          <div style={{ position: 'relative', borderTopLeftRadius: 28, borderTopRightRadius: 28, background: 'var(--cream-hi)', padding: '14px 22px 28px',
            boxShadow: '0 -18px 50px rgba(16,28,60,.3)', transform: tierLeaving ? 'translateY(105%)' : 'none', transition: 'transform .32s var(--ease-calm)', animation: 'obSheetUp .42s var(--ease-calm)' }}>
            <div style={{ width: 42, height: 5, borderRadius: 3, background: 'rgba(120,120,150,.28)', margin: '0 auto 18px' }} />
            {/* header: puck icon + name + tagline */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
              <span style={{ width: 52, height: 52, borderRadius: 15, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: puckBg, boxShadow: puckSh }}>
                <Icon name={tIcon} size={24} color={tCol} /></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 25, letterSpacing: '-.01em', color: 'var(--ink)' }}>{activeTier.label}</span>
                  {isF && <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 9.5, letterSpacing: '.1em', color: '#8A6D1A', background: 'linear-gradient(135deg,#FBEFD2,#F2DDB0)', border: '1px solid rgba(193,150,72,.45)', borderRadius: 'var(--r-pill)', padding: '3px 8px' }}>BEGRENSET</span>}
                </div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', marginTop: 3 }}>{activeTier.tag}</div>
              </div>
            </div>
            {/* price row */}
            <div style={{ marginTop: 14, paddingBottom: 14, borderBottom: '1px solid var(--hairline-2)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 27, color: 'var(--ink)', letterSpacing: '-.01em', lineHeight: 1.05 }}>{activeTier.price}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', marginTop: 4 }}>{activeTier.note}</div>
            </div>
            {/* feature list */}
            <div style={{ marginTop: 4 }}>
              {activeTier.full.map((t, i) => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', borderTop: i ? '1px solid var(--hairline-2)' : 'none' }}>
                  <span style={{ width: 27, height: 27, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: chkBg, border: chkBd }}>
                    <Icon name="check" size={14} color={chkCol} /></span>
                  <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--ink)', lineHeight: 1.35 }}>{t}</span>
                </div>
              ))}
            </div>
            {/* CTA */}
            {activeTier.id === 'free' ? (
              <button onClick={closeTier} className="vibe-press" style={{ width: '100%', height: 52, marginTop: 18, border: '1px solid var(--hairline)', cursor: 'pointer', borderRadius: 16,
                background: 'var(--surface)', color: 'var(--ink)', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15, boxShadow: 'var(--sh-sm)' }}>{tr('Lukk', 'Close')}</button>
            ) : (
              <button onClick={() => { closeTier(); setTimeout(() => seePlans(), 320); }} className="vibe-press" style={{ width: '100%', height: 54, marginTop: 18, border: 'none', cursor: 'pointer', borderRadius: 16,
                background: isF ? 'linear-gradient(135deg,#2A2440 0%,#4A3F73 55%,#6E5FA6 100%)' : 'var(--grad-brand)', color: isF ? '#fff' : 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15.5,
                boxShadow: isF ? '0 14px 30px -8px rgba(74,63,115,.6), inset 0 1px 0 rgba(255,255,255,.18)' : 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.5)', border: isF ? '1px solid #C99A3A' : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
                <Icon name={isF ? 'crown' : 'sparkles'} size={17} color={isF ? '#F3D9A4' : 'var(--on-brand)'} />{(window.FI_POP ? tr('Se abonnementer & priser', 'See subscriptions & pricing') : tr('Se planer & priser', 'See plans & pricing'))}</button>
            )}
          </div>
        </div>
        );
      })()}
    </div>
  );
}

/* ===================== FUTURE PROFILE ===================== */
function FutureProfile({ nav, member, planInfo, devices, username, onUsername }) {
  const go = nav || (() => {});
  const facGuest = !!(window.facOn && facOn() && facUser() === 'guest');   // innholdslås: profilen viser tilstanden
  const connected = devices.filter(d => d.status !== 'connect').length;
  const [name, setName] = React.useState('Malin Berg');
  const [email, setEmail] = React.useState('malin.berg@vibe.no');
  const [editing, setEditing] = React.useState(false);
  const [unameSheet, setUnameSheet] = React.useState(false);
  const [leaving, setLeaving] = React.useState(false);
  const [dName, setDName] = React.useState(name);
  const [dEmail, setDEmail] = React.useState(email);
  const openEdit = () => { setDName(name); setDEmail(email); setLeaving(false); setEditing(true); };
  const closeEdit = (saveIt) => {
    if (saveIt) { setName(dName.trim() || name); setEmail(dEmail.trim() || email); }
    setLeaving(true); setTimeout(() => setEditing(false), 320);
  };
  const stEl = document.querySelector('.stage'); const stM = stEl ? stEl.getAttribute('data-vibe-mode') : 'day';
  const rows = [
    ['settings', tr('Innstillinger', 'Settings'), (window.__vibeLang === 'en' ? 'English' : 'Norsk') + ' · ' + (stM === 'night' ? tr('Mørk', 'Dark') : stM === 'winter' ? tr('Vinter', 'Winter') : stM === 'spring' ? tr('Vår', 'Spring') : tr('Lys', 'Light')), 'settings'],
    ['at-sign', tr('Vibe-brukernavn', 'Vibe username'), '@' + (username || 'malin'), 'username'],
    ['credit-card', tr('Abonnement', 'Subscription'), member ? fuPlanTitle(planInfo) : tr('Gratis', 'Free'), 'subscription'],
    ...(window.VIBE_DIGITAL_ONLY ? [] : [['watch', tr('Tilkoblede enheter', 'Connected devices'), connected + ' ' + tr('aktive', 'active'), 'wearables'],
    ['ticket', tr('Eventer & billetter', 'Events & tickets'), '', 'events']]),
    ['bookmark', tr('Bibliotek', 'Library'), '', 'library'],
    ['graduation-cap', tr('Mine kurs', 'My courses'), tr('3 aktive', '3 active'), 'courses'],
    ['bell', tr('Påminnelser', 'Reminders'), tr('kl. 07:30', '07:30')],
    ...(typeof fgiCanRedeem === 'function' && fgiCanRedeem() ? [['gift', tr('Har du fått en gave?', 'Have you received a gift?'), '', 'giftcode']] : []),
    ['shield-check', tr('Vilkår og personvern', 'Vilkår og personvern'), '', 'legal'],
    ['circle-help', tr('Hjelp & støtte', 'Help & support'), ''],
  ];
  return (
   <React.Fragment>
    <ScreenBody>
      <FSerif size={28}>{tr('Profil', 'Profile')}</FSerif>
      <div style={{ ...FFRAME, display: 'flex', alignItems: 'center', gap: 13, marginTop: 18, padding: '10px 12px 10px 10px' }}>
        <div style={{ position: 'relative', width: 54, height: 54, borderRadius: '50%', background: 'var(--grad-brand)', display: 'grid', placeItems: 'center', color: 'var(--on-brand)', fontFamily: 'var(--font-display)', fontSize: 22, flex: '0 0 auto',
          boxShadow: '0 8px 18px -6px color-mix(in srgb, var(--brand-violet) 70%, transparent), inset 0 1.5px 0 rgba(255,255,255,.55), inset 0 -3px 6px rgba(43,42,106,.25)' }}>
          <span aria-hidden="true" style={{ position: 'absolute', left: 11, top: 7, width: 18, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,.65)', filter: 'blur(2px)' }} />
          <span style={{ position: 'relative' }}>{(name.trim()[0] || 'M').toUpperCase()}</span></div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', rowGap: 5 }}>
            <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 16, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{facGuest ? tr('Gjest', 'Guest') : name}</span>
            {member && (planInfo && planInfo.founding
              ? <FoundingBadge size="sm" />
              : <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, color: 'var(--brand-violet)', background: 'var(--c-guide-bg)', borderRadius: 'var(--r-pill)', padding: '3px 8px' }}>
              <Icon name="sparkles" size={11} color="var(--brand-violet)" />SIRKEL</span>)}
          </div>
          {!facGuest && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>@{username || 'malin'}</div>}
        </div>
        {facGuest ? <FChip small ic="user-plus" onClick={() => facOpenGate(null, { it: null, route: null, at: Date.now() })}>{tr('Opprett bruker', 'Create account')}</FChip> : <FChip small ic="pencil" onClick={openEdit}>{tr('Rediger', 'Edit')}</FChip>}
      </div>

      {typeof FtmCard !== 'undefined' && <FtmCard />}
      {window.FI_POP && member && window.FiMemberCard && <FiMemberCard planInfo={planInfo} onOpen={() => go('membership')} />}
      {/* Vibe Community — a premium social room (locked for free users) */}
      {!window.VIBE_DIGITAL_ONLY && <button onClick={() => go('community')} className="vibe-press" style={{ width: '100%', textAlign: 'left', cursor: 'pointer', border: 'none', padding: 0, background: 'none', marginTop: 16 }}>
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 20, padding: '15px 16px', display: 'flex', alignItems: 'center', gap: 13,
          background: 'linear-gradient(122deg, #5B57A8 0%, #6E6ABE 46%, #4E84A0 100%)', color: '#fff', boxShadow: '0 16px 36px -14px rgba(56,58,120,.55), inset 0 1px 0 rgba(255,255,255,.18)' }}>
          <span aria-hidden="true" className="vibe-breathe" style={{ position: 'absolute', top: -46, right: -28, width: 150, height: 150, borderRadius: '50%', background: 'radial-gradient(circle, rgba(120,210,200,.42), transparent 68%)' }} />
          <span style={{ position: 'relative', width: 46, height: 46, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
            background: 'radial-gradient(120% 120% at 32% 24%, rgba(255,255,255,.42) 0%, rgba(255,255,255,.16) 56%, rgba(255,255,255,.08) 100%)', border: '1px solid rgba(255,255,255,.34)',
            boxShadow: '0 8px 18px -6px rgba(20,24,60,.5), inset 0 1.5px 0 rgba(255,255,255,.55), inset 0 -3px 6px rgba(20,24,60,.3)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
            <Icon name="users" size={22} color="#fff" /></span>
          <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 19, lineHeight: 1.1 }}>{tr('Vibe Community', 'Vibe Community')}</span>
              {!member && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontFamily: 'var(--font-ui)', fontSize: 9.5, fontWeight: 700, letterSpacing: '.06em', color: '#fff', background: 'rgba(255,255,255,.2)', border: '1px solid rgba(255,255,255,.32)', borderRadius: 999, padding: '2px 7px' }}><Icon name="lock" size={9} color="#fff" />SIRKEL</span>}
            </div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'rgba(255,255,255,.84)', marginTop: 2 }}>
              {member ? tr('Venner, deling & pust sammen', 'Friends, sharing & breathe together') : tr('En del av Sirkel-medlemskapet', 'Part of Sirkel membership')}</div>
          </div>
          {member
            ? <span style={{ position: 'relative', display: 'inline-flex', flex: '0 0 auto' }}>
                {COMM_INIT_FRIENDS.map((id, i) => { const m = COMM_FIND(id); return <span key={id} style={{ marginLeft: i ? -12 : 0, borderRadius: '50%', border: '2px solid #5E66B0' }}><CommAvatar username={m.username} accent={m.accent} size={30} /></span>; })}
              </span>
            : <Icon name="chevron-right" size={20} color="rgba(255,255,255,.82)" />}
        </div>
      </button>}

      {/* membership teaser — the real Sirkel card behind frosted glass, taps into membership */}
      {!member && (
        <>
          <FEyb style={{ marginTop: 20, marginBottom: 12 }}>{tr('Du er ikke VIBE-medlem ennå', 'You’re not a VIBE member yet')}</FEyb>
          <button onClick={() => go('membership')} className="vibe-press" aria-label={tr('Bli VIBE Sirkel-medlem', 'Become a VIBE Sirkel member')} style={{ display: 'block', width: '100%', padding: 0, border: 'none', background: 'none', cursor: 'pointer' }}>
            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 22, transform: 'translateY(-2px)',
              background: 'var(--grad-brand)', color: 'var(--on-brand)', border: '1px solid rgba(255,255,255,.35)',
              boxShadow: '0 22px 46px rgba(154,161,219,.5), 0 8px 18px rgba(111,105,190,.28), inset 0 1px 0 rgba(255,255,255,.45), inset 0 -10px 24px rgba(74,64,136,.14)' }}>
              {/* the real card, peeking through the glass */}
              <div style={{ position: 'relative', padding: '20px 20px 18px' }}>
                <span aria-hidden="true" style={{ position: 'absolute', top: -70, right: -50, width: 200, height: 200, borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(255,255,255,.4), transparent 68%)', opacity: .8 }} />
                <span aria-hidden="true" className="vibe-breathe" style={{ position: 'absolute', bottom: -60, left: -40, width: 170, height: 170, borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(255,255,255,.22), transparent 70%)' }} />
                <span aria-hidden="true" className="vibe-sheen" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '38%',
                  background: 'linear-gradient(105deg, transparent 0%, rgba(255,255,255,.55) 50%, transparent 100%)', pointerEvents: 'none' }} />
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 11 }}>
                  <span style={{ width: 38, height: 38, borderRadius: 11, background: 'rgba(255,255,255,.2)', border: '1px solid rgba(255,255,255,.4)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
                    <img src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="VIBE" style={{ width: 20, height: 20, objectFit: 'contain', filter: 'brightness(0) invert(1)' }} /></span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, letterSpacing: '.02em' }}>VIBE Sirkel</span>
                </div>
                <div style={{ position: 'relative', fontFamily: 'var(--font-display)', fontSize: 25, marginTop: 16, lineHeight: 1.05 }}>{tr('Alt eksklusivt venter', 'Everything exclusive awaits')}</div>
                <div style={{ position: 'relative', fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(255,255,255,.85)', marginTop: 6, lineHeight: 1.5 }}>
                  {(window.VIBE_DIGITAL_ONLY ? tr('Eksklusive videoer, kurs og prioriterte live-eventer.', 'Exclusive videos, courses and priority live events.') : tr('Eksklusive videoer, prioriterte eventer og fellesskapet.', 'Exclusive videos, priority events and the community.'))}</div>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, marginTop: 16, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,.22)' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, letterSpacing: '.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,.7)' }}>{tr('Fra', 'From')}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14, marginTop: 3 }}>kr 99 / mnd</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, letterSpacing: '.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,.7)' }}>{tr('Prøv', 'Try')}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14, marginTop: 3 }}>{tr('7 dager gratis', '7 days free')}</div>
                  </div>
                </div>
              </div>
              {/* frosted glass over the whole card */}
              <div style={{ position: 'absolute', inset: 0, borderRadius: 22, display: 'grid', placeItems: 'center', zIndex: 3,
                background: 'rgba(255,255,255,.16)', backdropFilter: 'blur(6px) saturate(1.15)', WebkitBackdropFilter: 'blur(6px) saturate(1.15)' }}>
                <span data-fi-keep="" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '13px 22px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap',
                  background: 'linear-gradient(180deg, rgba(255,255,255,.92), rgba(244,240,252,.82))', border: '1px solid rgba(255,255,255,.9)', boxShadow: '0 14px 30px -10px rgba(74,64,136,.55), 0 3px 8px rgba(43,42,106,.16), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(142,111,208,.16)',
                  backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)' }}>
                  <Icon name="sparkles" size={18} color="#6F69BE" />
                  <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 15, color: '#2B2A6A' }}>{tr('Bli VIBE Sirkel-medlem', 'Become a VIBE Sirkel member')}</span>
                  <Icon name="chevron-right" size={17} color="#6F69BE" />
                </span>
              </div>
            </div>
          </button>
        </>
      )}

      <div style={fiPop({ background: 'var(--surface)', borderRadius: 20, marginTop: 16, boxShadow: 'var(--sh-sm)', overflow: 'hidden' })}>
        {rows.map(([ic, t, v, dest], i) => (
          <div key={t} onClick={() => dest === 'username' ? setUnameSheet(true) : dest === 'giftcode' ? fgiOpenCode() : (dest && go(dest))} className={dest ? 'vibe-press' : ''} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '15px 16px',
            borderTop: i ? '1px solid var(--hairline-2)' : 'none', cursor: dest ? 'pointer' : 'default' }}>
            <Icon name={ic} size={20} color="var(--brand-violet)" />
            <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 14.5, color: 'var(--ink)' }}>{t}</span>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)' }}>{v}</span>
            <Icon name="chevron-right" size={18} color="var(--ink-3)" />
          </div>
        ))}
      </div>
      {typeof FgiProfileCard !== 'undefined' && <FgiProfileCard />}
      {typeof FlFooter !== 'undefined' && <FlFooter onOpen={(d) => go('legal', { doc: d })} style={{ marginTop: 26 }} />}
    </ScreenBody>

    {editing && window.FI_POP && window.FiEditSheet ? <FiEditSheet name={dName} setName={setDName} email={dEmail} setEmail={setDEmail} leaving={leaving} onSave={() => closeEdit(true)} onCancel={() => closeEdit(false)} /> : editing && (
      <div style={{ position: 'absolute', inset: 0, zIndex: 80, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        <div onClick={() => closeEdit(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(12,16,32,.46)', backdropFilter: 'blur(2px)',
          opacity: leaving ? 0 : 1, transition: 'opacity .32s var(--ease-calm)', animation: 'obScrimIn .32s var(--ease-calm)' }} />
        <div style={{ position: 'relative', borderTopLeftRadius: 28, borderTopRightRadius: 28, background: 'var(--cream-hi)', padding: '14px 24px 30px',
          boxShadow: '0 -18px 50px rgba(16,28,60,.3)', transform: leaving ? 'translateY(105%)' : 'none', transition: 'transform .32s var(--ease-calm)', animation: 'obSheetUp .42s var(--ease-calm)' }}>
          <div style={{ width: 42, height: 5, borderRadius: 3, background: 'rgba(120,120,150,.28)', margin: '0 auto 16px' }} />
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 23, color: 'var(--ink)', letterSpacing: '-.01em' }}>{tr('Rediger profil', 'Edit profile')}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11, marginTop: 18 }}>
            <label style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 11.5, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--ink-3)' }}>{tr('Navn', 'Name')}</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, background: 'var(--cream)', border: '1px solid var(--hairline)', borderRadius: 14, padding: '13px 14px', marginTop: -4 }}>
              <Icon name="user" size={18} color="var(--ink-3)" />
              <input value={dName} onChange={e => setDName(e.target.value)} placeholder={tr('Navn', 'Name')}
                style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-ui)', fontSize: 15, color: 'var(--ink)' }} />
            </div>
            <label style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 11.5, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--ink-3)', marginTop: 6 }}>{tr('E-post', 'Email')}</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, background: 'var(--cream)', border: '1px solid var(--hairline)', borderRadius: 14, padding: '13px 14px', marginTop: -4 }}>
              <Icon name="mail" size={18} color="var(--ink-3)" />
              <input type="email" value={dEmail} onChange={e => setDEmail(e.target.value)} placeholder={tr('navn@epost.no', 'name@email.com')}
                style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-ui)', fontSize: 15, color: 'var(--ink)' }} />
            </div>
          </div>
          <button onClick={() => closeEdit(true)} className="vibe-press" style={{ width: '100%', height: 52, marginTop: 22, border: 'none', cursor: 'pointer', borderRadius: 14,
            background: 'linear-gradient(120deg, #8A8FD4 0%, #6F69BE 52%, #8E6FD0 100%)', color: '#fff', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15.5,
            boxShadow: '0 12px 30px -8px rgba(111,105,190,.6)' }}>{tr('Lagre', 'Save')}</button>
          <button onClick={() => closeEdit(false)} className="vibe-press" style={{ width: '100%', marginTop: 6, padding: 12, border: 'none', cursor: 'pointer',
            background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14, color: 'var(--ink-3)' }}>{tr('Avbryt', 'Cancel')}</button>
        </div>
      </div>
    )}
    {unameSheet && <CommUsernameSheet current={username} onClose={() => setUnameSheet(false)} onSave={(v) => { setUnameSheet(false); onUsername && onUsername(v); }} />}
   </React.Fragment>
  );
}

/* ===================== FUTURE TAB BAR ===================== */
const FU_TABS = [
  { id: 'home', icon: 'house', label: 'hjem' },
  { id: 'explore', icon: 'compass', label: 'utforsk' },
  { id: 'guide', icon: 'sparkles', label: 'din veiviser' },
  { id: 'insights', icon: 'activity', label: 'innsikt' },
  { id: 'profile', icon: 'user', label: 'profil' },
];
function FutureTabBar({ active, onChange }) {
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'center', padding: '0 16px 26px', zIndex: 20, pointerEvents: 'none' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 3, pointerEvents: 'auto',
        background: 'var(--surface)',
        backdropFilter: 'blur(26px) saturate(1.5)', WebkitBackdropFilter: 'blur(26px) saturate(1.5)', borderRadius: 30, padding: '9px 12px',
        border: '1px solid var(--hairline)',
        boxShadow: '0 16px 38px rgba(20,28,48,.20), 0 3px 10px rgba(20,28,48,.10), inset 0 1px 0 rgba(255,255,255,.45), inset 0 -1px 0 rgba(20,28,48,.05)' }}>
        {FU_TABS.map((t, i) => {
          const on = active === t.id;
          const showDiv = i > 0 && active !== t.id && active !== FU_TABS[i - 1].id;
          return (
            <React.Fragment key={t.id}>
              <span style={{ width: 1, height: 22, background: 'var(--hairline-2)', opacity: showDiv ? 1 : 0, transition: 'opacity .25s' }} />
              <button onClick={() => onChange(t.id)} className="vibe-press" aria-label={tr(t.label, FU_TAB_EN[t.id])} title={tr(t.label, FU_TAB_EN[t.id])}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, width: 50, height: 50, display: 'grid', placeItems: 'center' }}>
                {/* inactive icon — fades out as this tab becomes active */}
                <span style={{ gridArea: '1 / 1', display: 'grid', placeItems: 'center',
                  opacity: on ? 0 : 1, transition: 'opacity .34s var(--ease-calm)',
                  filter: 'drop-shadow(0 1px 0 rgba(255,255,255,.5)) drop-shadow(0 1.5px 2px rgba(20,28,48,.18))' }}>
                  {t.id === 'home'
                    ? <img src={window.VIBE_MARK_LIGHT || window.VIBE_MARK || '../../assets/vibe-logo.png'} alt="" style={{ width: 25, height: 25, opacity: .72 }} />
                    : <Icon name={t.icon} size={22} color="var(--ink-3)" />}
                </span>
                {/* active pill — gently scales + lifts + fades in when selected */}
                <span style={{ gridArea: '1 / 1', position: 'relative', width: 48, height: 48, borderRadius: 17, display: 'grid', placeItems: 'center', overflow: 'hidden',
                  opacity: on ? 1 : 0, pointerEvents: 'none',
                  transform: on ? 'translateY(-3px) scale(1)' : 'translateY(0) scale(.6)',
                  transition: 'opacity .32s var(--ease-calm), transform .46s cubic-bezier(.34,1.5,.5,1)',
                  boxShadow: on ? '0 10px 22px rgba(43,42,106,.42), 0 3px 7px rgba(43,42,106,.28)' : '0 0 0 rgba(43,42,106,0)' }}>
                  <span className="vibe-navspin" style={{ position: 'absolute', top: '-35%', left: '-35%', width: '170%', height: '170%',
                    background: 'conic-gradient(from 0deg, #6FB6C0, #3E6EA0, #2B2A6A, #3E6EA0, #6FB6C0)' }} />
                  <span style={{ position: 'absolute', inset: 2.5, borderRadius: 15,
                    background: 'linear-gradient(165deg, rgba(255,255,255,.98), rgba(241,246,252,.86))',
                    boxShadow: 'inset 0 1.5px 1.5px rgba(255,255,255,.95), inset 0 -2px 4px rgba(43,62,120,.14)' }} />
                  {t.id === 'home'
                    ? <img src={window.VIBE_MARK_LIGHT || window.VIBE_MARK || '../../assets/vibe-logo.png'} alt="" style={{ width: 27, height: 27, position: 'relative', filter: 'drop-shadow(0 1px 1px rgba(43,62,120,.22))' }} />
                    : <Icon name={t.icon} size={23} color="var(--brand-violet)" style={{ position: 'relative', filter: 'drop-shadow(0 1px 1px rgba(43,62,120,.25))' }} />}
                </span>
              </button>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

Object.assign(window, {
  FU_DATATYPES, FU_WEARABLES, FU_STATUS_META, FU_METRICS, FU_LINKS, FSpark,
  FutureInsights, FutureWearables, FConnectSheet, FBluetoothScan, FutureMembership, FutureProfile, FU_TABS, FutureTabBar,
});
