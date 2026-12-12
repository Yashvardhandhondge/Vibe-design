/* VIBE Final — behovsflyten i tre steg:
   2. Velg tid og type (hero · «Hvor mye tid har du?» · «Hva vil du gjøre?»)
   3. Velg øvelse (liste filtrert på behov + type + tid)
   Data, farger og glyfer deles med launch-need.jsx (LN_NEEDS, LnGlyph, LnChip, LN_TIMES). */
const FI_NEED_HERO = {
  fokus: { scene: 'forest', img: 'need-fokus.jpg', pos: 'center 55%', t: ['Samle tankene.', 'Gather your thoughts.'], d: ['Økter for klarhet og konsentrasjon.', 'Sessions for clarity and concentration.'] },
  ro: { scene: 'fjord', img: 'need-ro.jpg', pos: 'center 55%', t: ['Senk tempoet.', 'Slow down.'], d: ['Økter for avspenning og hvile.', 'Sessions for relaxation and rest.'] },
  energi: { scene: 'aurora', img: 'need-energi.jpg', pos: 'center 40%', t: ['Våkne i kroppen.', 'Wake up in the body.'], d: ['Økter som varmer opp kropp og sinn.', 'Sessions that warm up body and mind.'] },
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
/* Søvn · «Før leggetid»: økter valgt ut for søvn («Vis i Søvn»). De bor fortsatt på sine vanlige steder; her vises de i tillegg. Rekkefølgen er redaksjonens. */
const fiSleepPicks = () => {
  const malin = { who: 'Malin', instr: 'Malin R. Olsen', role: 'veileder i pust og meditasjon' };
  const yin = (typeof LN_NEEDS !== 'undefined' && LN_NEEDS.ro.sug.find(s => s.t[0] === 'Kveldsyin')) || { t: ['Kveldsyin', 'Evening yin'], min: 20, scene: 'forest' };
  return [
    { t: ['Rolig kveldsbevegelse', 'Gentle evening movement'], min: 10, who: 'Anette', instr: 'Anette', role: 'yogalærer', scene: 'fjord', cat: 'Bevegelse', fmt: 'video' },
    { ...yin, ...malin, cat: 'Bevegelse', fmt: 'video' },
    { t: ['Barnets posisjon', 'Child’s pose'], min: 5, ...malin, scene: 'mountain', cat: 'Bevegelse', fmt: 'video' },
  ];
};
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
        <div className="lh-rise" style={{ animationDelay: '.1s', marginTop: 16, ...FFRAME, borderRadius: 26, padding: 6, border: '1px solid var(--fi-rim)', boxShadow: `0 28px 44px -18px ${N.c}aa, 0 12px 22px -12px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` }}>
          <div style={{ position: 'relative', height: 208, borderRadius: 21, overflow: 'hidden', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>
            {H.img ? <img decoding="sync" src={(window.VIBE_ASSETS || 'assets/') + H.img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: H.pos || 'center' }} /> : <Photo scene={H.scene} kenburns style={{ position: 'absolute', inset: 0 }} />}
            <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 21, zIndex: 3, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.14), transparent 40%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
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
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, color: 'var(--ink)', marginBottom: 10 }}>{tr('Hva vil du gjøre?', 'What do you want to do?')}</div>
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
function FiNeedList({ need = 'ro', act, tm: tm0 = 5, nav, onBack, sovn }) {
  const go = nav || (() => {});
  const N = LN_NEEDS[need] || LN_NEEDS.ro;
  const A = FI_ACTS.find(a => a[0] === act);
  const [tm, setTm] = React.useState(tm0);
  /* grensene overlapper ikke: 1–5 · 6–10 · 11–15 · 16+ */
  const fitsTime = (s) => tm === 99 ? s.min >= 16 : s.min <= tm && s.min > tm - 5;
  const byAct = N.sug.filter(s => !A || s.tags.some(t => A[4].includes(t)));
  const list = (byAct.length ? byAct : N.sug).filter(fitsTime);
  /* Søvn: to grupper — «Søvnreiser» (som før) og «Før leggetid». Lengdefilteret gjelder begge; en gruppe uten treff vises ikke. */
  const both = act === 'sovn' && sovn !== 'bare søvnreiser';
  const picks = both ? fiSleepPicks().filter(fitsTime) : [];
  const openPick = (s) => s.fmt === 'video'
    ? go('videodetail', { title: tr(s.t[0], s.t[1]), instr: s.instr || s.who, role: s.role, scene: s.scene || 'forest', dur: s.min + ' min', cat: s.cat || 'Bevegelse', need, fmt: 'video' })
    : fiStart(go, s, need);
  const head = (label, d, first) => <div className="lh-rise" style={{ animationDelay: d + 's' }}><FiHead style={{ margin: first ? '0 0 -6px' : '8px 0 -6px' }}>{label}</FiHead></div>;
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
        <div key={act + tm + (both ? '-2' : '')} style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 18 }}>
          {both && list.length > 0 && head(tr('Søvnreiser', 'Sleep journeys'), .16, true)}
          {list.map((s, i) => (
            <div key={s.t[0]} className="lh-rise" style={{ animationDelay: (.2 + i * .05) + 's' }}>
              <FiMediaCard s={s} N={N} onPlay={() => fiStart(go, s, need)} />
            </div>
          ))}
          {picks.length > 0 && head(tr('Før leggetid', 'Before bed'), .2 + list.length * .05, !list.length)}
          {picks.map((s, i) => (
            <div key={'p-' + s.t[0]} className="lh-rise" style={{ animationDelay: (.25 + (list.length + i) * .05) + 's' }}>
              <FiMediaCard s={s} N={N} fmt={s.fmt} onPlay={() => openPick(s)} />
            </div>
          ))}
          {!list.length && !picks.length && <div className="lh-rise" style={{ animationDelay: '.2s', textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: 1.5, color: 'var(--ink-3)', marginTop: 12 }}>{tr('Ingen økter på denne lengden ennå. Prøv en annen.', 'No sessions of this length yet. Try another.')}</div>}
        </div>
      </div>
    </div>
  );
}

/* øvelseskort i samme format som «Anbefalt til deg»: glassramme, 3D-skygge, lyssveip, Ken Burns */
function FiMediaCard({ s, N, onPlay, fmt }) {
  const c = N.c; const fa = facIt(s);
  const [sound, setSound] = React.useState(false);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pill = { display: 'inline-flex', alignItems: 'center', borderRadius: 'var(--r-pill)', background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.26)', fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap' };
  return (
    <div style={{ position: 'relative', borderRadius: 24, padding: 6, background: 'color-mix(in srgb, var(--surface) 66%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--fi-rim)',
      boxShadow: `0 28px 44px -18px ${c}bb, 0 12px 22px -12px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` }}>
      <div onClick={onPlay} style={{ position: 'relative', height: 172, borderRadius: 19, overflow: 'hidden', cursor: 'pointer', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>
        <Photo scene={s.scene || 'forest'} kenburns style={{ position: 'absolute', inset: 0 }} />
        <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 19, zIndex: 3, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.14), transparent 40%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
        <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '36%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.32), transparent)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.86) 4%, rgba(8,12,24,.3) 48%, rgba(8,12,24,.1) 70%, rgba(8,12,24,.24))' }} />
        {/* formatmerke: bare videoøkter, så det synes med ett blikk hva som krever skjermen */}
        {fmt === 'video' && <span style={{ ...pill, position: 'absolute', top: 10, left: 10, zIndex: 4, gap: 5, height: 24, padding: '0 10px 0 8px' }}><Icon name="video" size={12} color="#fff" />{tr('Video', 'Video')}</span>}
        <FacF it={fa} light style={{ position: 'absolute', top: 10, right: 10, zIndex: 4 }} />
        <FacM it={fa} tone="glass" size={44} style={{ position: 'absolute', top: '40%', left: '50%', margin: '-22px 0 0 -22px' }}><span className="vibe-press" style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%,-50%)', width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center',
          background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,.45)', boxShadow: '0 10px 30px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.4)' }}>
          {!reduce && <span aria-hidden style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: '1px solid rgba(255,255,255,.5)', animation: 'nhHalo 5.5s ease-in-out infinite' }} />}
          <svg viewBox="0 0 24 24" width="17" height="17" fill="#fff" style={{ marginLeft: 2, filter: 'drop-shadow(0 1px 6px rgba(0,0,0,.35))' }}><path d="M8 5v14l11-7z" /></svg></span></FacM>
        <div style={{ position: 'absolute', left: 14, right: 12, bottom: 12, color: '#fff', display: 'flex', alignItems: 'flex-end', gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 600, lineHeight: 1.2, letterSpacing: '-.005em', textShadow: '0 1px 12px rgba(0,0,0,.35)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(s.t[0], s.t[1])}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'rgba(255,255,255,.86)', marginTop: 4, whiteSpace: 'nowrap' }}><FtMeta of={s} dur={s.min + ' min'} tail={s.who} light compact={fmt === 'video'} /></div>
          </div>
          <button onClick={(e) => { e.stopPropagation(); setSound(v => !v); }} aria-label={tr('lyd av/på', 'sound on/off')} className="vibe-press" style={{
            width: 34, height: 34, borderRadius: '50%', border: '1px solid rgba(255,255,255,.3)', cursor: 'pointer', background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
            <Icon name={sound ? 'volume-2' : 'volume-x'} size={15} color="#fff" /></button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FiNeedScreen, FiNeedList, FiTopBar, FiMediaCard });
