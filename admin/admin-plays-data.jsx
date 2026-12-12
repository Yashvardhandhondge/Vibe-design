/* ============================================================
   VIBE Admin — Avspillinger: datagrunnlag og beregning
   «Teller i oppgjøret» leser de samme linjene som Utbetalinger (SET_STATE.periods).
   «Alle avspillinger» legger på gratis-, prøve- og gavemedlemmer og innhold utenfor potten.
   Statistikken leser oppgjøret og skriver aldri til det.
   ============================================================ */
const PL_C = { video: '#6F69BE', audio: '#23877A' };
const PL_TINT = { video: '111,105,190', audio: '35,135,122' };
const PL_SOFT = { video: 'var(--ad-accent-soft)', audio: 'var(--ad-ok-bg)' };
const PL_LABEL = { video: 'Video', audio: 'Lyd' };
const PL_LOW = { video: 'video', audio: 'lyd' };
const PL_ICON = { video: 'video', audio: 'headphones' };
const PL_FMTS = ['video', 'audio'];
const PL_MONTHS = ['2026-09', '2026-10'];              // avspillingstabellen er i drift fra 1. sep 2026
const PL_MIN = '2026-09-01', PL_MAX = '2026-10-31';
const PL_MSHORT = ['jan', 'feb', 'mar', 'apr', 'mai', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'des'];
const PL_IDS = ['i3', 'i2', 'i4', 'i5', 'i1', 'i6'];    // i6 har profil, men ingen avspillinger
const PL_GAP = 2;                                       // rank_gap_note
const PL_METRICS = [{ k: 'p', label: 'Avspillinger' }, { k: 'h', label: 'Timer' }, { k: 'l', label: 'Lyttere' }, { k: 'c', label: 'Krediterte timer', setOnly: true }];
const PL_PRESETS = [
  { id: '2026-10', kind: 'Måned', label: 'Oktober 2026', from: '2026-10-01', to: '2026-10-31', prev: '2026-09' },
  { id: '2026-09', kind: 'Måned', label: 'September 2026', from: '2026-09-01', to: '2026-09-30' },
  { id: 'q4', kind: 'Kvartal', label: '4. kvartal 2026', from: '2026-10-01', to: '2026-12-31', prev: 'q3' },
  { id: 'q3', kind: 'Kvartal', label: '3. kvartal 2026', from: '2026-07-01', to: '2026-09-30' },
  { id: 'y26', kind: 'År', label: '2026', from: '2026-01-01', to: '2026-12-31' },
];
/* alle avspillinger i forhold til dem som teller i oppgjøret (gratis-, prøve- og gavemedlemmer) */
const PL_F = { i3: { video: 1.40, audio: 1.40 }, i2: { video: 1.39, audio: 1.41 }, i4: { video: 1.42, audio: 1.40 }, i5: { video: 1.38, audio: 1.41 }, i1: { video: 1.45, audio: 1.40 } };
/* spilt tid før sperrene, i forhold til kreditert tid */
const PL_G = { i3: { video: 1.04, audio: 1.03 }, i2: { video: 1.05, audio: 1.04 }, i4: { video: 1.03, audio: 1.05 }, i5: { video: 1.04, audio: 1.02 }, i1: { video: 1.06, audio: 1 } };
/* VIBEs eget innhold uten kreditert instruktør: lydlandskap, utenfor potten (oktober-tall) */
const PL_SOUNDS = [
  { t: 'Regn på tak', p: 1120, h: 224.0, l: 512 }, { t: 'Skogsbekk', p: 840, h: 168.0, l: 430 }, { t: 'Bølgeskvulp', p: 610, h: 116.0, l: 326 },
  { t: 'Dyp ro', p: 590, h: 130.0, l: 301 }, { t: 'Fokusflyt', p: 480, h: 100.0, l: 264 }, { t: 'Vind i furu', p: 260, h: 42.0, l: 148 },
];
const PL_VIBE_L = 1420;
const PL_OUT_K = { '2026-10': 1, '2026-09': .9 };
/* unike lyttere totalt. Kan ikke summeres på tvers av instruktører, så de lagres per måned. */
const PL_LT = {
  '2026-10': { set: { video: 742, audio: 812, all: 1184 }, all: { video: 1085, audio: 2240, all: 2610 } },
  '2026-09': { set: { video: 548, audio: 861, all: 1096 }, all: { video: 792, audio: 2050, all: 2395 } },
};

const plR1 = (n) => Math.round(n * 10) / 10;
const plIso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const plDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const plDayLabel = (s) => +s.slice(8) + '. ' + PL_MSHORT[+s.slice(5, 7) - 1];
const plMonthEnd = (m) => { const [y, mo] = m.split('-').map(Number); return new Date(y, mo, 0).getDate(); };
const plName = (id) => id === 'vibe' ? 'VIBE Musikk' : setInstr(id).name;
const plJoinL = (ls) => Math.round([...ls].sort((a, b) => b - a).reduce((a, v, i) => a + v * Math.pow(.42, i), 0));

/* ---------- perioder ---------- */
function plPeriod(P) {
  if (P.period !== 'custom') return PL_PRESETS.find(x => x.id === P.period) || PL_PRESETS[0];
  let a = P.from || PL_MIN, b = P.to || PL_MAX; if (a > b) { const x = a; a = b; b = x; }
  return { id: 'custom', kind: 'Egendefinert', label: plDayLabel(a) + ' – ' + plDayLabel(b) + ' ' + b.slice(0, 4), from: a, to: b };
}
function plPrevPeriod(per) {
  if (per.id !== 'custom') return per.prev ? PL_PRESETS.find(x => x.id === per.prev) : null;
  const a = plDate(per.from), n = Math.round((plDate(per.to) - a) / 864e5) + 1;
  const pb = new Date(a.getFullYear(), a.getMonth(), a.getDate() - 1), pa = new Date(pb.getFullYear(), pb.getMonth(), pb.getDate() - n + 1);
  return plIso(pa) >= PL_MIN ? { id: 'custom', label: 'forrige periode', from: plIso(pa), to: plIso(pb) } : null;
}
/* månedene perioden dekker, og om hver av dem er hel */
function plParts(per) {
  const a = per.from < PL_MIN ? PL_MIN : per.from, b = per.to > PL_MAX ? PL_MAX : per.to, out = [];
  if (a > b) return out;
  PL_MONTHS.forEach(m => {
    const n = plMonthEnd(m), first = m + '-01', last = m + '-' + String(n).padStart(2, '0');
    if (last < a || first > b) return;
    const d0 = a > first ? +a.slice(8) : 1, d1 = b < last ? +b.slice(8) : n;
    out.push({ m, d0, d1, n, full: d0 === 1 && d1 === n });
  });
  return out;
}

/* ---------- dagsfordeling (deterministisk) ---------- */
const plHash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const plRand = (seed) => () => { seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
const PL_DOW = { video: [1.1, .98, .95, .97, .96, .92, 1.12], audio: [1.14, 1, .97, .98, .96, .9, 1.05] };
const plWCache = {};
function plW(m, id, f) {
  const k = m + id + f; if (plWCache[k]) return plWCache[k];
  const [y, mo] = m.split('-').map(Number), n = plMonthEnd(m), r = plRand(plHash(k)), w = [];
  for (let d = 0; d < n; d++) w.push(PL_DOW[f][new Date(y, mo - 1, d + 1).getDay()] * (1 + .006 * d) * (.88 + r() * .24));
  const s = w.reduce((a, b) => a + b, 0);
  return plWCache[k] = w.map(x => x / s);
}
function plFrac(pt, id, f) { const w = plW(pt.m, id, f); let s = 0; for (let d = pt.d0; d <= pt.d1; d++) s += w[d - 1]; return s; }

/* ---------- månedsgrunnlag per instruktør og format, begge visninger ---------- */
const plBaseCache = {};
function plBase(m) {
  if (plBaseCache[m]) return plBaseCache[m];
  const p = window.SET_STATE.periods[m], k = PL_OUT_K[m] || 1, B = {};
  ((p && p.rows) || []).forEach(r => {
    const F = PL_F[r.id] || { video: 1.4, audio: 1.4 }, G = PL_G[r.id] || { video: 1.04, audio: 1.04 };
    const o = { lt: { set: r.listeners, all: Math.round(r.listeners * 1.05 * (F.video + F.audio) / 2) } };
    PL_FMTS.forEach(f => {
      const q = f === 'video' ? r.pv : r.pa, c = f === 'video' ? r.hv : r.ha, l = f === 'video' ? r.lv : r.la;
      const outs = (SET_CATALOG[r.id] || []).filter(x => x.fmt === f && x.out);
      const op = outs.reduce((a, x) => a + Math.round(x.out.p * k), 0), oh = outs.reduce((a, x) => a + plR1(x.out.h * k), 0), ol = outs.reduce((a, x) => a + Math.round(x.out.l * k * .4), 0);
      const hs = plR1(c * G[f]), pin = Math.round(q * F[f]), hin = plR1(hs * F[f] * 1.02), lin = Math.round(l * F[f] * 1.04);
      o[f] = { set: { p: q, pin: q, q, h: hs, hin: hs, c, l, lin: l }, all: { p: pin + op, pin, q, h: plR1(hin + oh), hin, c, l: lin + ol, lin } };
    });
    B[r.id] = o;
  });
  const sp = PL_SOUNDS.reduce((a, x) => a + Math.round(x.p * k), 0), sh = plR1(PL_SOUNDS.reduce((a, x) => a + plR1(x.h * k), 0)), sl = Math.round(PL_VIBE_L * k);
  B.vibe = { lt: { all: sl }, video: {}, audio: { all: { p: sp, pin: 0, q: 0, h: sh, hin: 0, c: 0, l: sl, lin: 0 } } };
  return plBaseCache[m] = B;
}
/* tall for én instruktør, ett format og én visning i perioden */
function plRec(per, id, f, scope) {
  const o = { p: 0, pin: 0, q: 0, h: 0, c: 0 }, ls = [];
  plParts(per).forEach(pt => {
    const b = plBase(pt.m)[id], x = b && b[f] && b[f][scope]; if (!x) return;
    const fr = pt.full ? 1 : plFrac(pt, id, f);
    o.p += Math.round(x.p * fr); o.pin += Math.round(x.pin * fr); o.q += Math.round(x.q * fr); o.h += plR1(x.h * fr); o.c += plR1(x.c * fr);
    ls.push(Math.round(x.l * Math.pow(fr, .62)));
  });
  o.h = plR1(o.h); o.c = plR1(o.c); o.l = plJoinL(ls);
  return o;
}
function plLt(per, id, scope) {
  const ls = [];
  plParts(per).forEach(pt => { const b = plBase(pt.m)[id]; if (!b || !b.lt[scope]) return; const fr = pt.full ? 1 : (plFrac(pt, id, 'video') + plFrac(pt, id, 'audio')) / 2; ls.push(Math.round(b.lt[scope] * Math.pow(fr, .62))); });
  return plJoinL(ls);
}
function plLtAll(per, scope, key) {
  return plJoinL(plParts(per).map(pt => Math.round(PL_LT[pt.m][scope][key] * Math.pow(pt.full ? 1 : (pt.d1 - pt.d0 + 1) / pt.n, .62))));
}
function plItems(id, f, scope) {
  if (id === 'vibe') return f === 'audio' ? PL_SOUNDS.length : 0;
  return (SET_CATALOG[id] || []).filter(c => c.fmt === f && (!c.out || scope === 'all')).reduce((a, c) => a + (c.n || 1), 0);
}
const plCmp = (f, k) => (a, b) => b[f][k] - a[f][k] || b[f].h - a[f].h || a.name.localeCompare(b.name, 'no');

/* ---------- hovedberegningen ---------- */
function plStats(per, scope) {
  const S = window.SET_STATE, parts = plParts(per), exact = parts.length > 0 && parts.every(x => x.full), single = exact && parts.length === 1;
  let prelim = false, pot = 0, credTot = 0; const pool = {};
  parts.forEach(pt => {
    const p = S.periods[pt.m]; if (!p || p.status === 'utkast') prelim = true; if (!p) return;
    const C = setCompute(p, S.settings); if (pt.full) { pot += C.pot; credTot += C.totalHours; }
    C.rows.forEach(r => { const o = pool[r.id] = pool[r.id] || { amount: 0, share: 0 }; if (pt.full) o.amount += r.amount; if (single) o.share = r.share; });
  });
  const rows = PL_IDS.concat(scope === 'all' ? ['vibe'] : []).map(id => {
    const r = { id, name: plName(id), vibe: id === 'vibe' };
    PL_FMTS.forEach(f => { const x = plRec(per, id, f, scope); x.items = x.p > 0 ? plItems(id, f, scope) : 0; r[f] = x; });
    r.tot = { p: r.video.p + r.audio.p, q: r.video.q + r.audio.q, h: plR1(r.video.h + r.audio.h), c: plR1(r.video.c + r.audio.c), l: plLt(per, id, scope), items: r.video.items + r.audio.items };
    return r;
  });
  const credAll = rows.reduce((a, r) => a + r.tot.c, 0);
  rows.forEach(r => {
    if (r.vibe || !pool[r.id]) return;
    r.pool = exact ? { share: single ? pool[r.id].share : (pot ? pool[r.id].amount / pot * 100 : 0), amount: pool[r.id].amount } : { share: credAll ? r.tot.c / credAll * 100 : 0, amount: null };
  });
  rows.filter(r => r.pool).sort((a, b) => (exact ? b.pool.amount - a.pool.amount : b.pool.share - a.pool.share) || b.tot.c - a.tot.c).forEach((r, i) => { r.payoutRank = i + 1; });
  PL_FMTS.forEach(f => rows.filter(r => r[f].p > 0).sort(plCmp(f, 'p')).forEach((r, i) => { r[f].rank = i + 1; }));
  const tot = {};
  PL_FMTS.forEach(f => { tot[f] = { p: rows.reduce((a, r) => a + r[f].p, 0), h: plR1(rows.reduce((a, r) => a + r[f].h, 0)), c: plR1(rows.reduce((a, r) => a + r[f].c, 0)), l: plLtAll(per, scope, f), act: rows.filter(r => !r.vibe && r[f].p > 0).length }; });
  tot.all = { p: tot.video.p + tot.audio.p, h: plR1(tot.video.h + tot.audio.h), c: plR1(tot.video.c + tot.audio.c), l: plLtAll(per, scope, 'all'), act: rows.filter(r => !r.vibe && r.tot.p > 0).length };
  return { rows, tot, parts, prelim, exact, single, pot, credTot: single ? credTot : plR1(credAll), month: single ? parts[0].m : null };
}

/* hvorfor plass etter avspillinger og plass etter utbetaling spriker */
function plNote(r, f, st, scope) {
  const rank = r[f].rank; if (!rank || !r.payoutRank) return null;
  const gap = rank - r.payoutRank; if (Math.abs(gap) < PL_GAP) return null;
  const o = f === 'video' ? 'audio' : 'video';
  const head = 'Nr. ' + rank + ' i ' + PL_LOW[f] + ' etter avspillinger, nr. ' + r.payoutRank + ' i utbetaling.';
  let why;
  if (gap > 0) {
    why = r[o].c > r[f].c ? 'Mesteparten av den krediterte tiden kommer fra ' + PL_LOW[o] + ' (' + HRS(r[o].c) + ' av ' + HRS(r.tot.c) + ' t).' : 'Lengre innhold gir mer kreditert tid per avspilling.';
  } else {
    const L = st.rows.filter(x => x[f].q > 0), sq = L.reduce((a, x) => a + x[f].q, 0), sc = L.reduce((a, x) => a + x[f].c, 0), sp = L.reduce((a, x) => a + x[f].pin, 0);
    const min = r[f].q ? r[f].c / r[f].q * 60 : 0, avgMin = sq ? sc / sq * 60 : 0;
    const outShare = scope === 'all' && r[f].p ? (r[f].p - r[f].pin) / r[f].p : 0;
    const free = scope === 'all' && r[f].pin ? 1 - r[f].q / r[f].pin : 0, avgFree = scope === 'all' && sp ? 1 - sq / sp : 0;
    if (outShare >= .25) why = 'Flere avspillinger utenfor potten: ' + Math.round(outShare * 100) + ' % gjelder innhold som ikke inngår.';
    else if (free > avgFree + .05) why = 'Flere lyttere som ikke betaler: ' + Math.round(free * 100) + ' % av avspillingene kommer fra medlemmer uten betalt abonnement.';
    else if (min < avgMin * .85) why = 'Kortere innhold: ' + HRS(min) + ' min kreditert per avspilling mot ' + HRS(avgMin) + ' i snitt.';
    else why = (r[o].c > 0 ? 'Lite kreditert tid i ' + PL_LOW[o] + ' (' + HRS(r[o].c) + ' t).' : 'Ingen kreditert tid i ' + PL_LOW[o] + '.') + ' Potten deles etter samlet tid i video og lyd.';
  }
  return { head, why };
}

/* én liste (video eller lyd) rangert etter valgt tall */
function plRanking(st, pst, f, k, scope) {
  const ord = (S) => S.rows.filter(r => r[f][k] > 0).sort(plCmp(f, k));
  const cur = ord(st), prev = pst ? ord(pst).map(r => r.id) : null, total = cur.reduce((a, r) => a + r[f][k], 0), top = cur.length ? cur[0][f][k] : 0;
  return {
    total: k === 'l' ? st.tot[f].l : k === 'p' ? total : plR1(total), bars: st.tot[f].p >= 10,
    ranked: cur.map((r, i) => { const pi = prev ? prev.indexOf(r.id) : -1; return { r, rank: i + 1, value: r[f][k], rel: top ? r[f][k] / top : 0, share: total ? r[f][k] / total * 100 : 0, change: !prev ? null : pi < 0 ? 'new' : pi - i, avg: r[f].items ? r[f].p / r[f].items : 0, note: plNote(r, f, st, scope) }; }),
    unranked: st.rows.filter(r => !r.vibe && !(r[f][k] > 0)),
  };
}

/* avspillinger per dag, video og lyd */
function plTrend(per, scope, id) {
  const days = [], out = { video: [], audio: [] }, ids = id ? [id] : PL_IDS.concat('vibe');
  plParts(per).forEach(pt => {
    const B = plBase(pt.m);
    for (let d = pt.d0; d <= pt.d1; d++) {
      days.push(pt.m + '-' + String(d).padStart(2, '0'));
      PL_FMTS.forEach(f => { let v = 0; ids.forEach(i => { const x = B[i] && B[i][f] && B[i][f][scope]; if (x && x.p) v += x.p * plW(pt.m, i, f)[d - 1]; }); out[f].push(v); });
    }
  });
  return { days, video: out.video, audio: out.audio };
}

/* per innhold: samme fordeling som avregningens «Per innhold» */
function plContent(per, scope, id) {
  const acc = {}, ids = id ? [id] : PL_IDS.concat(scope === 'all' ? ['vibe'] : []);
  const add = (i, c, f, fr, v, lv) => {
    const key = i + '|' + c.t, o = acc[key] = acc[key] || { key, iid: i, name: plName(i), t: c.t, type: c.type, fmt: f, out: !!c.out, p: 0, q: 0, h: 0, c: 0, ls: [] };
    o.p += Math.round(v.p * fr); o.q += Math.round(v.q * fr); o.h += plR1(v.h * fr); o.c += plR1(v.c * fr); o.ls.push(Math.round(lv * Math.pow(fr, .62)));
  };
  plParts(per).forEach(pt => {
    const B = plBase(pt.m), k = PL_OUT_K[pt.m] || 1;
    ids.forEach(i => PL_FMTS.forEach(f => {
      const fr = pt.full ? 1 : plFrac(pt, i, f);
      if (i === 'vibe') { if (f === 'audio' && scope === 'all') PL_SOUNDS.forEach(s => add(i, { t: s.t, type: 'Lydlandskap', out: true }, f, fr, { p: s.p * k, q: 0, h: s.h * k, c: 0 }, s.l * k)); return; }
      const b = B[i] && B[i][f] && B[i][f][scope]; if (!b) return;
      const its = (SET_CATALOG[i] || []).filter(c => c.fmt === f), inn = its.filter(c => !c.out);
      const Pp = setSplit(b.pin, inn.map(c => c.w), 0), Q = setSplit(b.q, inn.map(c => c.w), 0), H = setSplit(b.hin, inn.map(c => c.hw), 1), C = setSplit(b.c, inn.map(c => c.hw), 1);
      inn.forEach((c, j) => add(i, c, f, fr, { p: Pp[j], q: Q[j], h: H[j], c: C[j] }, b.lin * c.lw));
      if (scope === 'all') its.filter(c => c.out).forEach(c => add(i, c, f, fr, { p: c.out.p * k, q: 0, h: c.out.h * k, c: 0 }, c.out.l * k));
    }));
  });
  return Object.keys(acc).map(key => { const o = acc[key]; return { ...o, h: plR1(o.h), c: plR1(o.c), l: plJoinL(o.ls) }; }).filter(o => o.p > 0);
}

const plPct1 = (n) => Math.abs(n).toLocaleString('no-NO', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' %';
function plDelta(cur, prev) {
  if (!prev) return cur > 0 ? { text: 'Ny', up: true } : null;
  const d = (cur - prev) / prev * 100;
  return { text: (d >= 0 ? '+' : '−') + plPct1(d), up: d >= 0 };
}
function plDeltaAbs(cur, prev) { const d = cur - prev; return d === 0 ? { text: 'Uendret', flat: true } : { text: (d > 0 ? '+' : '−') + Math.abs(d), up: d > 0 }; }
const plNice = (v) => { const p = Math.pow(10, Math.floor(Math.log10(v))), x = v / p; return (x <= 1 ? 1 : x <= 2 ? 2 : x <= 2.5 ? 2.5 : x <= 5 ? 5 : 10) * p; };

Object.assign(window, { PL_C, PL_TINT, PL_SOFT, PL_LABEL, PL_LOW, PL_ICON, PL_FMTS, PL_MIN, PL_MAX, PL_METRICS, PL_PRESETS, plR1, plDayLabel, plPeriod, plPrevPeriod, plParts, plStats, plRanking, plTrend, plContent, plDelta, plDeltaAbs, plNice });
