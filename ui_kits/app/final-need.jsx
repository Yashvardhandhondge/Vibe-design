/* VIBE Final — behovsflyten i tre steg:
   2. Velg tid og type (hero · «Hvor mye tid har du?» · «Hva ønsker du å gjøre?»)
   3. Velg øvelse (liste filtrert på behov + type + tid)
   Data, farger og glyfer deles med launch-need.jsx (LN_NEEDS, LnGlyph, LnChip, LN_TIMES). */
const FI_NEED_HERO = {
  fokus: { scene: 'forest', img: 'need-fokus.jpg', pos: 'center 55%', t: ['Finn tilbake til fokus', 'Find your way back to focus'], d: ['Øvelser som hjelper deg å samle oppmerksomheten og skape mer klarhet.', 'Practices that help you gather your attention and create more clarity.'] },
  ro: { scene: 'fjord', img: 'need-ro.jpg', pos: 'center 55%', t: ['Finn ro i kropp og sinn', 'Find calm in body and mind'], d: ['Øvelser som hjelper deg å senke tempoet og slippe spenninger.', 'Practices that help you slow down and release tension.'] },
  energi: { scene: 'aurora', img: 'need-energi.jpg', pos: 'center 40%', t: ['Gi hele deg ny energi', 'Give your whole self new energy'], d: ['Øvelser som hjelper deg å komme rolig i gang, bli mer tilstedeværende og føle deg mer opplagt.', 'Practices that help you ease into the day, become more present and feel more refreshed.'] },
};
/* felles topplinje for underskjermer: tilbake · sentrert tittel · valgfri høyre */
/* Final: samme fem typer for alle behov — [id, ikon, norsk, engelsk, tagger som matcher LN_NEEDS.sug] */
const FI_ACTS = [
  ['pust', 'wind', 'Pust', 'Breathing', ['pust', 'wind', 'boks', 'square']],
  ['tilstede', 'eye', 'Tilstedeværelse', 'Presence', ['meditasjon', 'brain', 'skann', 'scan']],
  ['dyphvile', 'moon', 'Dyp hvile', 'Deep rest', ['yin', 'hypnose', 'hypnos', 'nidra', 'skann', 'scan'], 'ro'],
  ['sovn', 'bed', 'Søvn', 'Sleep', ['hypnose', 'hypnos', 'sovn', 'søvn', 'natur'], 'ro'],
  ['bevegelse', 'person-standing', 'Bevegelse', 'Movement', ['yin', 'yoga', 'rolig', 'aktiv', 'person-standing', 'footprints', 'zap', 'moon']],
  ['indre', 'sparkles', 'Indre liv', 'Inner life', ['takk', 'journal', 'hypnose', 'hypnos', 'refleksjon', 'pencil-line']],
  ['lyd', 'audio-lines', 'Lyd', 'Sound', ['lyd', 'natur', 'trees', 'audio-lines']],
];
const fiActs = (need) => FI_ACTS.filter(a => !a[5] || a[5] === need);
function FiTopBar({ title, onBack, right, style }) {
  return (
    <div style={{ position: 'relative', paddingTop: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 44, ...style }}>
      <div style={{ position: 'absolute', left: 0, top: 54 }}><BackBtn onClick={onBack} dark={false} /></div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--ink)', lineHeight: 1, whiteSpace: 'nowrap' }}>{title}</div>
      {right && <div style={{ position: 'absolute', right: 0, top: 54 }}>{right}</div>}
    </div>
  );
}

function FiNeedScreen({ need = 'ro', nav, onBack }) {
  const go = nav || (() => {});
  const N = LN_NEEDS[need] || LN_NEEDS.ro;
  const H = FI_NEED_HERO[need] || FI_NEED_HERO.ro;
  const [tm, setTm] = React.useState(() => NH_SESSION.fiTime || 5);
  const pickTm = (v) => { NH_SESSION.fiTime = v; setTm(v); };
  const label = (k) => { if (k === 'pust') return tr('Pust', 'Breath'); return null; };
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: `radial-gradient(90% 40% at 50% -6%, ${N.c}33, transparent 70%), var(--cream)` }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 22px 28px' }}>
        <div className="lh-rise"><FiTopBar title={tr(N.t[0], N.t[1])} onBack={onBack} /></div>
        {/* hero — foto med periodens lys, tittel og én linje */}
        <div className="lh-rise" style={{ animationDelay: '.1s', marginTop: 16, ...FFRAME, borderRadius: 26, padding: 6, border: '1px solid rgba(255,255,255,.75)', boxShadow: `0 28px 44px -18px ${N.c}aa, 0 12px 22px -12px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -2px 4px rgba(120,150,200,.18)` }}>
          <div style={{ position: 'relative', height: 208, borderRadius: 21, overflow: 'hidden', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>
            {H.img ? <img src={(window.VIBE_ASSETS || 'assets/') + H.img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: H.pos || 'center' }} /> : <Photo scene={H.scene} kenburns style={{ position: 'absolute', inset: 0 }} />}
            <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 21, zIndex: 3, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.14), transparent 40%)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.45), inset 0 0 0 1px rgba(255,255,255,.14)' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.82) 0%, rgba(8,12,24,.36) 55%, rgba(8,12,24,.14) 100%)' }} />
            <div style={{ position: 'absolute', left: 18, right: 18, bottom: 16, color: '#fff', textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1.12, textShadow: '0 1px 14px rgba(0,0,0,.4)', textWrap: 'balance' }}>{tr(H.t[0], H.t[1])}</div>
              <p style={{ margin: '8px 0 0', fontFamily: 'var(--font-ui)', fontSize: 12, lineHeight: 1.5, color: 'rgba(255,255,255,.88)', textWrap: 'pretty' }}>{tr(H.d[0], H.d[1])}</p>
            </div>
          </div>
        </div>

        <div className="lh-rise" style={{ animationDelay: '.18s', marginTop: 18 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, color: 'var(--ink)', marginBottom: 10 }}>{tr('Hvor mye tid har du?', 'How much time do you have?')}</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {LN_TIMES.map(([v, l]) => <LnChip key={v} on={tm === v} c={N.c} small onClick={() => pickTm(v)}>{l}</LnChip>)}
          </div>
        </div>

        <div className="lh-rise" style={{ animationDelay: '.26s', marginTop: 20 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, color: 'var(--ink)', marginBottom: 10 }}>{tr('Hva ønsker du å gjøre?', 'What would you like to do?')}</div>
          <div style={{ borderRadius: 22, overflow: 'hidden', ...glass('auto'), background: 'var(--surface)', boxShadow: '0 14px 32px -20px rgba(20,28,48,.3), inset 0 1px 0 rgba(255,255,255,.5)' }}>
            {fiActs(need).map(([k, ic, l, le], i) => (
              <div key={k} onClick={() => go('needlist', { need, act: k, tm })} className="vibe-press" role="button" tabIndex={0} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '11px 14px 11px 12px', cursor: 'pointer', borderTop: i ? '1px solid var(--hairline-2)' : 'none' }}>
                <FPuck icon={ic} c={N.c} size={34} iconSize={16} />
                <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr(l, le)}</span>
                <Icon name="chevron-right" size={17} color="var(--ink-3)" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Velg øvelse — alle øvelser for behovet, filtrert på type og tid */
function FiNeedList({ need = 'ro', act, tm: tm0 = 5, nav, onBack, acc }) {
  const go = nav || (() => {});
  const N = LN_NEEDS[need] || LN_NEEDS.ro;
  const A = FI_ACTS.find(a => a[0] === act);
  const [tm, setTm] = React.useState(tm0);
  const fitsTime = (s) => tm === 99 ? s.min >= 15 : s.min <= tm;
  const byAct = N.sug.filter(s => !A || s.tags.some(t => A[4].includes(t)));
  let list = byAct.filter(fitsTime);
  if (!list.length) list = byAct.length ? byAct : N.sug;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: `radial-gradient(90% 40% at 50% -6%, ${N.c}33, transparent 70%), var(--cream)` }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 22px 28px' }}>
        <div className="lh-rise"><FiTopBar title={tr(N.t[0], N.t[1])} onBack={onBack} /></div>
        <div className="lh-rise" style={{ animationDelay: '.08s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, marginTop: 14 }}>
          <span style={{ position: 'relative', width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center',
            background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
            boxShadow: `0 12px 24px -8px ${N.c}99, 0 3px 7px rgba(43,42,106,.16), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -3px 6px ${N.c}22` }}>
            <span aria-hidden style={{ position: 'absolute', inset: -9, borderRadius: '50%', background: `radial-gradient(circle, ${N.c}44, transparent 70%)`, animation: 'lnHalo 8s ease-in-out infinite', pointerEvents: 'none' }} />
            {A ? <Icon name={A[1]} size={20} color={N.c} style={{ position: 'relative' }} /> : <span style={{ position: 'relative', display: 'grid' }}><LnGlyph need={need} c={N.c} size={21} /></span>}</span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{A ? tr(A[2], A[3]) : tr('Alle øvelser', 'All practices')}</div>
        </div>
        <div className="lh-rise" style={{ animationDelay: '.14s', display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', marginTop: 14 }}>
          {LN_TIMES.map(([v, l]) => <LnChip key={v} on={tm === v} c={N.c} small onClick={() => setTm(v)}>{l}</LnChip>)}
        </div>
        <div key={act + tm} style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 18 }}>
          {list.map((s, i) => (
            <div key={s.t[0]} className="lh-rise" style={{ animationDelay: (.2 + i * .05) + 's' }}>
              <FiMediaCard s={s} N={N} info={acc ? acc.info(s) : null} onPlay={() => acc ? acc.request(s, () => fiStart(go, s, need)) : fiStart(go, s, need)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* øvelseskort i samme format som «Anbefalt til deg»: glassramme, 3D-skygge, lyssveip, Ken Burns */
function FiMediaCard({ s, N, onPlay, info }) {
  const c = N.c;
  const open = !info || info.open;
  const [sound, setSound] = React.useState(false);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pill = { display: 'inline-flex', alignItems: 'center', borderRadius: 'var(--r-pill)', background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.26)', fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap' };
  return (
    <div style={{ position: 'relative', borderRadius: 24, padding: 6, background: 'color-mix(in srgb, var(--surface) 66%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid rgba(255,255,255,.75)',
      boxShadow: `0 28px 44px -18px ${c}bb, 0 12px 22px -12px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -2px 4px rgba(120,150,200,.18)` }}>
      <div onClick={onPlay} style={{ position: 'relative', height: 172, borderRadius: 19, overflow: 'hidden', cursor: 'pointer', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>
        <Photo scene={s.scene || 'forest'} kenburns style={{ position: 'absolute', inset: 0 }} />
        <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 19, zIndex: 3, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.14), transparent 40%)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.45), inset 0 0 0 1px rgba(255,255,255,.14)' }} />
        <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '36%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.32), transparent)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.86) 4%, rgba(8,12,24,.3) 48%, rgba(8,12,24,.1) 70%, rgba(8,12,24,.24))' }} />
        {info && info.badge && <span style={{ position: 'absolute', top: 10, left: 10, zIndex: 4 }}><FaBadge>{info.badge}</FaBadge></span>}
        {info && <FaVeil info={info} radius={19} label={false} />}
        <span className="vibe-press" style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%,-50%)', width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center',
          background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,.45)', boxShadow: '0 10px 30px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.4)' }}>
          {!reduce && <span aria-hidden style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: '1px solid rgba(255,255,255,.5)', animation: 'nhHalo 5.5s ease-in-out infinite' }} />}
          <svg viewBox="0 0 24 24" width="17" height="17" fill="#fff" style={{ marginLeft: 2, filter: 'drop-shadow(0 1px 6px rgba(0,0,0,.35))' }}><path d="M8 5v14l11-7z" /></svg></span>
        <div style={{ position: 'absolute', left: 14, right: 12, bottom: 12, color: '#fff', display: 'flex', alignItems: 'flex-end', gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 600, lineHeight: 1.2, letterSpacing: '-.005em', textShadow: '0 1px 12px rgba(0,0,0,.35)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(s.t[0], s.t[1])}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'rgba(255,255,255,.86)', marginTop: 4, whiteSpace: 'nowrap' }}>{tr('Med', 'With')} {s.who} · {s.min} min</div>
          </div>
          {open ? <button onClick={(e) => { e.stopPropagation(); setSound(v => !v); }} aria-label={tr('lyd av/på', 'sound on/off')} className="vibe-press" style={{
            width: 34, height: 34, borderRadius: '50%', border: '1px solid rgba(255,255,255,.3)', cursor: 'pointer', background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
            <Icon name={sound ? 'volume-2' : 'volume-x'} size={15} color="#fff" /></button> : <span style={faVeilLabel}>{info.label}</span>}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FiNeedScreen, FiNeedList, FiTopBar, FiMediaCard });
