/* VIBE Final — seriedetalj (FiCourseDetail), detaljene under episodevideoen (FiVpDetails) og delingsark (FiShareSheet).
   Samme glass-/pop-språk som Fagpersoner: glasskort med farget skygge, bilder som løftes ut over kanten, perlepucker. */
const FCO_EASE = 'cubic-bezier(.42,0,.18,1)';
const FCO_V = 'var(--brand-violet)';
const fcoMix = (c, p) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
const fcoRise = (d) => ({ animation: `fcoRise .75s ${FCO_EASE} ${d}s both` });
const fcoCard = (c) => ({ position: 'relative', borderRadius: 24, background: 'color-mix(in srgb, var(--surface) 70%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--fi-rim)',
  boxShadow: `0 24px 40px -20px ${fcoMix(c, 62)}, 0 10px 20px -12px rgba(16,28,60,.32), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` });
const fcoPuck = (s, c = '#8E6FD0') => ({ position: 'relative', boxSizing: 'border-box', width: s, height: s, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', cursor: 'pointer', padding: 0,
  border: 'none', outline: 'none', appearance: 'none', WebkitAppearance: 'none', background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
  boxShadow: `0 10px 18px -8px ${fcoMix(c, 70)}, 0 2px 5px rgba(16,28,60,.14), inset 0 1.5px 0 #fff, inset 0 -3px 6px ${fcoMix(c, 20)}` });
const fcoGlass = (s) => ({ width: s, height: s, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', padding: 0, position: 'relative', flex: '0 0 auto',
  background: 'linear-gradient(180deg, rgba(255,255,255,.2), rgba(255,255,255,.06)), rgba(14,18,36,.24)', backdropFilter: 'blur(18px) saturate(1.4)', WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
  boxShadow: '0 12px 26px -14px rgba(6,10,22,.6), inset 0 1px 0 rgba(255,255,255,.32), inset 0 -1px 2px rgba(0,0,0,.14)' });
const fcoPearl = (on) => on
  ? { background: 'var(--grad-brand)', boxShadow: '0 8px 18px -6px rgba(110,90,200,.7), inset 0 1.5px 0 rgba(255,255,255,.7), inset 0 -3px 6px rgba(43,42,106,.25)' }
  : { background: 'radial-gradient(120% 120% at 32% 22%, #FFFFFF 0%, #F6F3FB 50%, #E4DEF2 100%)', boxShadow: '0 8px 16px -6px rgba(8,12,24,.45), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(120,100,180,.2)' };
const fcoEyb = { fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', whiteSpace: 'nowrap' };
const fcoCta = { width: '100%', height: 54, border: 'none', cursor: 'pointer', borderRadius: 'var(--r-pill)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
  background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15.5, whiteSpace: 'nowrap',
  boxShadow: '0 20px 34px -14px #8E6FD0, 0 6px 14px -6px rgba(43,42,106,.35), inset 0 1.5px 0 rgba(255,255,255,.5), inset 0 -3px 6px rgba(60,40,120,.18)' };
const fcoPlayG = (on, s = 13, dark = '#2B2A6A') => <svg viewBox="0 0 24 24" width={s} height={s} fill={on ? '#fff' : dark} aria-hidden style={{ marginLeft: on ? 0 : 1.5 }}>{on
  ? <g><rect x="6.5" y="5.5" width="3.6" height="13" rx="1.8" /><rect x="13.9" y="5.5" width="3.6" height="13" rx="1.8" /></g>
  : <path d="M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.4 0-1.8l-10-6.4C8.9 4.3 8 4.8 8 5.6z" />}</svg>;
/* behovsfarge mørknet mot blekk — lesbar på lyst glass (særlig energi-gult), lysner i dark mode */
const fcoDeep = (c) => `color-mix(in srgb, ${c} 52%, var(--ink))`;
/* små, egne ikoner til nøkkeltall-linjen — fyllte, avrundede former som leses i 12 px */
function FcoMetaIc({ id, c }) {
  const p = { width: 12, height: 12, viewBox: '0 0 24 24', 'aria-hidden': true };
  if (id === 'play') return <svg {...p} fill={c}><path d="M8 5.2v13.6c0 .9 1 1.4 1.7.9l10.1-6.8c.6-.4.6-1.4 0-1.8L9.7 4.3C9 3.8 8 4.3 8 5.2z" /></svg>;
  if (id === 'layers') return <svg {...p} fill={c}><path d="M12 3.2 3 7.8l9 4.6 9-4.6-9-4.6z" /><path d="M4.6 11.6 3 12.4l9 4.6 9-4.6-1.6-.8L12 15.4l-7.4-3.8z" opacity=".75" /><path d="M4.6 16.2 3 17l9 4.6 9-4.6-1.6-.8L12 20l-7.4-3.8z" opacity=".5" /></svg>;
  if (id === 'clock') return <svg {...p} fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="8.4" /><path d="M12 7.6V12l3 2" /></svg>;
  return <svg {...p} fill={c}><rect x="3.5" y="13" width="4.4" height="7.5" rx="2.2" /><rect x="9.8" y="8.5" width="4.4" height="12" rx="2.2" opacity=".8" /><rect x="16.1" y="3.5" width="4.4" height="17" rx="2.2" opacity=".6" /></svg>;
}
const fcoInstr = (name) => (window.FU_INSTRUCTORS || []).find(i => i.name === name);
const fcoAcc = (i) => (i && window.FU_GENRE_ACCENT && FU_GENRE_ACCENT[i.genre]) || FCO_V;
const fcoSlug = (s) => (s || '').toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/å/g, 'a').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FcoShareIc = ({ size = 18, color = 'var(--ink-2)' }) => <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v12" /><path d="M7.5 7.5 12 3l4.5 4.5" /><path d="M5 12v6.5A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V12" /></svg>;

/* bilde som løftes ut over kanten av kortet */
function FcoPop({ scene, w = 92, h = 84, c = FCO_V, radius = 20, children }) {
  return (
    <span style={{ position: 'relative', width: w, height: h, flex: '0 0 auto', alignSelf: 'flex-start', marginTop: -14, marginBottom: -2, marginLeft: -2, transform: 'translateY(-4px)' }}>
      <span aria-hidden style={{ position: 'absolute', left: '12%', right: '12%', bottom: -10, height: 18, borderRadius: '50%', background: fcoMix(c, 55), filter: 'blur(10px)', pointerEvents: 'none' }} />
      <span style={{ position: 'absolute', inset: 0, borderRadius: radius, overflow: 'hidden', border: '2px solid rgba(255,255,255,.9)',
        boxShadow: `0 22px 30px -12px ${fcoMix(c, 85)}, 0 10px 16px -8px rgba(8,14,30,.42), 0 2px 4px rgba(8,14,30,.18), 0 0 0 1px rgba(255,255,255,.35)` }}>
        <Photo scene={scene || 'fjord'} kenburns style={{ position: 'absolute', inset: 0 }} />
        <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-20%', bottom: '-20%', width: '45%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.32), transparent)', pointerEvents: 'none' }} />
        <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: radius - 2, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.18), transparent 45%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
        {children}
      </span>
    </span>
  );
}

/* veilederkort med portrett som stikker ut — åpner fagpersonens side */
function FcoGuide({ name, role, scene, nav, style }) {
  const i = fcoInstr(name); const c = fcoAcc(i);
  const open = i && nav ? () => nav('instructor', { id: i.id }) : undefined;
  return (
    <div onClick={open} className={open ? 'vibe-press' : ''} role={open ? 'button' : undefined} tabIndex={open ? 0 : undefined}
      style={{ ...fcoCard(c), display: 'flex', alignItems: 'center', gap: 14, padding: 7, cursor: open ? 'pointer' : 'default', ...style }}>
      <FcoPop scene={(i && i.scene) || scene} w={72} h={72} c={c} radius={18} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, lineHeight: 1.15, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-2)', marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{role ? s2role(role) : tr('instruktør', 'instructor')}</div>
      </div>
      {open && <span style={{ ...fcoPuck(30, c), marginRight: 4 }}><Icon name="chevron-right" size={15} color="var(--ink-2)" /></span>}
    </div>
  );
}

/* ---------- delingsark: postkort med valgfri hilsen, fire mål i perlepucker ---------- */
const FCO_HELLO = [['Tenkte på deg', 'Thinking of you'], ['Denne hjalp meg', 'This helped me'], ['Vil du prøve?', 'Want to try it?']];
const fcoDome = (s, on) => ({ position: 'relative', width: s, height: s, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', transition: `background .4s ${FCO_EASE}, box-shadow .4s ${FCO_EASE}`,
  background: on ? 'var(--grad-brand)' : 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
  boxShadow: on ? '0 14px 24px -10px rgba(110,90,200,.75), inset 0 1.5px 0 rgba(255,255,255,.6), inset 0 -3px 6px rgba(43,42,106,.22)'
    : '0 14px 24px -10px rgba(110,90,200,.55), 0 3px 6px rgba(16,28,60,.12), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(120,100,180,.2)' });
function FiShareSheet({ item = {}, onClose }) {
  const [leaving, setLeaving] = React.useState(false);
  const [hello, setHello] = React.useState(-1);
  const [done, setDone] = React.useState(null);
  const close = () => { if (leaving) return; setLeaving(true); setTimeout(onClose, 320); };
  const kind = item.kind || 'serie';
  const link = 'https://vibe.no/' + (kind === 'serie' ? 'serie' : 'okt') + '/' + fcoSlug(item.title);
  const heading = kind === 'serie' ? tr('Del serien', 'Share the series') : kind === 'episode' ? tr('Del episoden', 'Share the episode') : tr('Del økten', 'Share the session');
  const targets = [['message-circle', tr('Melding', 'Message'), tr('Sendt', 'Sent')], ['camera', tr('Story', 'Story'), tr('Klar', 'Ready')], ['link', tr('Kopier lenke', 'Copy link'), tr('Kopiert', 'Copied')], ['share-2', tr('Mer', 'More'), tr('Klar', 'Ready')]];
  const tap = (ic) => { if (ic === 'link') { try { navigator.clipboard && navigator.clipboard.writeText(link); } catch (_) {} } setDone(ic); setTimeout(() => setDone(d => d === ic ? null : d), 1700); };
  return (
    <FiSheetShell leaving={leaving} onScrim={close} maxH="92%">
      <div style={{ position: 'relative', padding: '10px 18px 22px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '36px 1fr 36px', alignItems: 'center', ...fcoRise(.04) }}>
          <span />
          <div style={{ textAlign: 'center', fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{heading}</div>
          <button onClick={close} aria-label={tr('Lukk', 'Close')} className="vibe-press" style={{ ...fcoDome(36), border: 'none', padding: 0, cursor: 'pointer', boxShadow: '0 8px 16px -8px rgba(110,90,200,.5), inset 0 1.5px 0 #fff, inset 0 -2px 4px rgba(120,100,180,.18)' }}>
            <Icon name="x" size={16} color="var(--ink-2)" /></button>
        </div>

        {/* postkortet — slik mottakeren ser det */}
        <div style={{ ...fcoCard('#8E6FD0'), borderRadius: 28, padding: 6, marginTop: 16, ...fcoRise(.1) }}>
          <div style={{ position: 'relative', height: 206, borderRadius: 23, overflow: 'hidden', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>
            <Photo scene={item.scene || 'fjord'} kenburns style={{ position: 'absolute', inset: 0 }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.85) 4%, rgba(8,12,24,.25) 52%, rgba(8,12,24,.28))' }} />
            <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '36%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.28), transparent)', pointerEvents: 'none' }} />
            <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 23, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.14), transparent 36%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
            <div style={{ position: 'absolute', top: 14, left: 16, right: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <span style={{ fontFamily: 'var(--font-mark)', fontSize: 13, fontWeight: 500, letterSpacing: '.32em', color: '#fff', textShadow: '0 1px 8px rgba(0,0,0,.35)' }}>VIBE</span>
              {item.meta && <span style={{ ...fcoEyb, fontSize: 9.5, letterSpacing: '.1em', color: '#fff', height: 26, padding: '0 11px', display: 'inline-flex', alignItems: 'center', borderRadius: 'var(--r-pill)', overflow: 'hidden', textOverflow: 'ellipsis',
                background: 'rgba(10,14,26,.36)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.24)' }}>{item.meta}</span>}
            </div>
            <div style={{ position: 'absolute', left: 16, right: 16, bottom: 14, color: '#fff' }}>
              {hello >= 0 && <div key={hello} style={{ display: 'inline-block', maxWidth: '100%', marginBottom: 10, padding: '7px 13px', borderRadius: '16px 16px 16px 5px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                background: 'rgba(255,255,255,.9)', boxShadow: '0 10px 20px -10px rgba(8,12,24,.6)', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 14.5, color: '#2B2A6A', animation: `fcoRise .6s ${FCO_EASE} both` }}>
                «{tr(FCO_HELLO[hello][0], FCO_HELLO[hello][1])}»</div>}
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 23, lineHeight: 1.08, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textShadow: '0 2px 12px rgba(8,12,24,.5)' }}>{s2title(item.title || '')}</div>
              {item.instr && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'rgba(255,255,255,.86)', marginTop: 4, whiteSpace: 'nowrap' }}>{tr('Med ', 'With ') + item.instr}</div>}
            </div>
          </div>
        </div>

        {/* valgfri hilsen */}
        <div style={{ ...fcoEyb, color: 'var(--ink-3)', margin: '20px 4px 10px', ...fcoRise(.14) }}>{tr('Legg ved en hilsen', 'Add a note')}</div>
        <div style={{ display: 'flex', gap: 6, ...fcoRise(.16) }}>
          {FCO_HELLO.map((h, k) => { const on = hello === k; return (
            <button key={k} onClick={() => setHello(on ? -1 : k)} className="vibe-press" aria-pressed={on} style={{ flex: '1 1 auto', minWidth: 0, height: 38, padding: '0 10px', borderRadius: 'var(--r-pill)', cursor: 'pointer', whiteSpace: 'nowrap',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, color: on ? '#6B4FC0' : 'var(--ink-2)',
              background: on ? 'var(--surface)' : 'color-mix(in srgb, var(--surface) 60%, transparent)', border: on ? '1px solid color-mix(in srgb, #8E6FD0 50%, var(--fi-rim))' : '1px solid var(--fi-rim)',
              boxShadow: on ? '0 14px 24px -12px #8E6FD0, inset 0 1.5px 0 var(--fi-hi)' : '0 8px 16px -14px rgba(16,28,60,.45), inset 0 1.5px 0 var(--fi-hi)', transform: on ? 'translateY(-1px)' : 'none',
              transition: `all .4s ${FCO_EASE}` }}>
              {on && <Icon name="check" size={12} color="#6B4FC0" />}{tr(h[0], h[1])}</button>); })}
        </div>

        {/* mål */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 4, marginTop: 24, ...fcoRise(.2) }}>
          {targets.map(([ic, lbl, ok]) => { const on = done === ic; return (
            <button key={ic} onClick={() => tap(ic)} className="vibe-press" style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9,
              fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 600, color: on ? '#6B4FC0' : 'var(--ink-2)', whiteSpace: 'nowrap' }}>
              <span style={fcoDome(56, on)}><span key={on ? 'y' : 'n'} style={{ display: 'grid', animation: on ? `fipPop .55s ${FCO_EASE}` : 'none' }}><Icon name={on ? 'check' : ic} size={21} color={on ? '#fff' : '#7A5CCB'} /></span></span>
              {on ? ok : lbl}</button>); })}
        </div>
      </div>
    </FiSheetShell>
  );
}

/* ---------- seriedetalj ---------- */
const FCO_NEED_OF = { 'Ro i en travel hverdag': 'ro', 'Yoga for nybegynnere': 'energi', 'Bedre søvn på 14 dager': 'ro', 'Pusten som anker': 'fokus', 'Nærvær i hverdagen': 'fokus', 'Morgenyoga ved fjorden': 'energi', 'Kveldsro & innsovning': 'ro',
  'Morgenpust': 'energi', 'Stille nærvær': 'fokus', 'Solhilsen ved daggry': 'energi', 'Innsovning': 'ro', 'Kveldsmeditasjon': 'ro', 'Pust deg rolig': 'ro' };
const fcoNeedOf = (c) => c.need || FCO_NEED_OF[c.title] || ({ 'Søvn': 'ro', 'Yoga': 'energi', 'Pust': 'fokus' })[c.cat] || 'ro';
/* kind="okt" = enkeltøkt (video): samme oppsett, men plakat med spill i stedet for innblikk, behovsmerke og «Se nå» */
function FiCourseDetail({ course = {}, onBack, onPlay, onPlayClip, nav, kind = 'serie' }) {
  const okt = kind === 'okt';
  const c = { title: 'Ro i en travel hverdag', instr: 'Marit Lien', role: 'mindfulness-veileder', scene: 'fjord', n: 8, ...course };
  const clip = window.nhClipFor ? nhClipFor(c.title) : null;
  const nd = okt ? fcoNeedOf(course) : null; const NN = nd && window.LN_NEEDS ? LN_NEEDS[nd] : null;
  const tint = okt && NN ? NN.c : clip && window.NH_INTENTS ? (NH_INTENTS.find(x => x.id === clip.m) || NH_INTENTS[0]).c : '#8E6FD0';
  const ins = fcoInstr(c.instr); const ac = fcoAcc(ins);
  const [sound, setSound] = React.useState(false);
  const [share, setShare] = React.useState(false);
  const syR = React.useRef(0); const sy = syR.current; const bgR = React.useRef(null);
  const raf = React.useRef(0);
  const onScroll = (e) => { syR.current = e.currentTarget.scrollTop; if (!raf.current) raf.current = requestAnimationFrame(() => { raf.current = 0; const s = syR.current, el = bgR.current; if (el) { el.style.opacity = Math.max(0, 1 - s / 360); el.style.transform = `translateY(${-s * .25}px)`; } }); };
  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const eps = c.eps ? c.eps.map(([t, d]) => ({ t: tr(t[0], t[1]), d })) : Array.from({ length: c.n }, (_, i) => ({ t: s2title(['Komme til ro', 'Pusten som anker', 'Kroppsskanning', 'Møte tanker', 'Mykne skuldrene', 'Stillhet', 'Takknemlighet', 'Kveldsro', 'Naturlyder', 'Fokusøkt', 'Energi', 'Avslutning', 'Refleksjon', 'Videre'][i] || 'Episode ' + (i + 1)), d: `${8 + (i % 7)} min` }));
  const totalMin = eps.reduce((s, e) => s + parseInt(e.d, 10), 0);
  /* lyttekurs: merke, økter i stedet for episoder, ingen videoforhåndsvisning, hovedknappen går til neste økt som ikke er fullført */
  const lyt = !okt && typeof fliCourseLabel === 'function' && fliCourseLabel(c).key === 'listen';
  if (typeof window !== 'undefined') { window.__fcoEps = window.__fcoEps || {}; window.__fcoEps[c.title] = eps; }
  const nx = lyt ? Math.max(0, eps.findIndex((e, k) => !fliDoneHas(c.title, k + 1))) : 0;
  const first = c.instr.split(' ')[0];
  /* innholdslås: hovedknappen gjelder økten (eller neste leksjon). Uten låsen er faIt/fa tomme og alt står som før */
  const faIt = window.facOf && window.facOn && facOn() ? (okt ? facOf({ title: c.title, instr: c.instr, dur: c.dur, scene: c.scene }) : facLesson(c.title, nx + 1, { title: eps[nx] ? eps[nx].t : c.title, instr: c.instr, dur: eps[nx] ? eps[nx].d : '', scene: c.scene })) : null;
  const fa = faIt ? facCta(faIt) : null;
  /* låst leksjon: porten kommer med en gang, og husker leksjonen (samme parametre som App.onPlay bruker) */
  const facGo = (n, e) => { if (!faIt) return false; const p = { title: e ? e.t : c.title, series: c.title, instr: c.instr, role: c.role, scene: c.scene, dur: e ? e.d : '10 min', epNum: n, n: c.n, scat: c.cat, course };
    return facTry(facLesson(c.title, n, { title: p.title, instr: c.instr, dur: p.dur, scene: c.scene }), typeof fliIs === 'function' && fliIs(p) ? { route: 'listenplay', params: {}, listen: p } : { route: 'video', params: p }); };
  const tagIcon = ({ 'Meditasjon': 'flower-2', 'Yoga': 'person-standing', 'Søvn': 'moon', 'Pust': 'wind', 'Bevegelse': 'person-standing', 'Lyd': 'audio-lines', 'Energi': 'sun' })[c.cat] || 'layers';
  const playClip = () => { if (onPlayClip) onPlayClip(clip ? { clip, course: c } : { clip: { id: 'x', t: c.title, te: c.title, dur: '1:00', scene: c.scene, m: 'ro' }, course: c }); };
  const pearlTop = { width: 42, height: 42, borderRadius: '50%', border: 'none', padding: 0, cursor: 'pointer', display: 'grid', placeItems: 'center',
    background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, var(--brand-violet) 8%, #fff) 56%, color-mix(in srgb, var(--brand-violet) 22%, #fff) 100%)',
    boxShadow: '0 12px 24px -8px rgba(8,14,30,.42), 0 2px 5px rgba(20,28,48,.14), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, var(--brand-violet) 18%, transparent)' };
  const chip = { display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, whiteSpace: 'nowrap', background: 'color-mix(in srgb, var(--surface) 74%, transparent)', border: '1px solid var(--fi-rim)',
    backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', fontFamily: 'var(--font-ui)', fontWeight: 600,
    boxShadow: 'var(--fi-drop), 0 16px 28px -18px color-mix(in srgb, var(--brand-violet) 55%, transparent), 0 6px 12px -8px rgba(16,28,60,.18), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)' };
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      {/* bakteppe — seriens bilde, stort og uskarpt, toner ut */}
      <div ref={bgR} aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 440, overflow: 'hidden', pointerEvents: 'none', willChange: 'transform, opacity', opacity: Math.max(0, 1 - sy / 360), transform: `translateY(${-sy * .25}px)`,
        WebkitMaskImage: 'linear-gradient(to bottom, #000 50%, transparent)', maskImage: 'linear-gradient(to bottom, #000 50%, transparent)' }}>
        <div style={{ position: 'absolute', inset: '-12%', transform: 'scale(1.15)' }}><FiBlurPhoto scene={c.scene} blur={34} filter="saturate(1.25)" /></div>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(70% 55% at 50% 40%, ${fcoMix(tint, 26)}, transparent 70%), linear-gradient(to bottom, rgba(8,12,24,.2), transparent 40%)` }} />
      </div>
      <div style={{ position: 'absolute', top: 54, left: 20, right: 20, zIndex: 4, display: 'flex', justifyContent: 'space-between', ...fcoRise(.06) }}>
        <BackBtn onClick={onBack} />
        <button onClick={() => setShare(true)} aria-label={okt ? tr('Del økten', 'Share the session') : tr('Del serien', 'Share the series')} className="vibe-press" style={{ ...pearlTop, color: 'var(--fi-back-ink, var(--ink))' }}><FcoShareIc color="currentColor" /></button>
      </div>

      <div className="vibe-scroll" onScroll={onScroll} style={{ position: 'absolute', inset: 0, overflowY: 'auto', zIndex: 2, padding: '108px 20px 44px' }}>
        {/* innblikk — levende trailer i glassramme */}
        <div style={{ ...fcoCard(tint), borderRadius: 28, padding: 6, ...fcoRise(.08) }}>
          <div onClick={lyt ? undefined : okt ? () => onPlay(c) : playClip} style={{ position: 'relative', height: 208, borderRadius: 23, overflow: 'hidden', cursor: lyt ? 'default' : 'pointer', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>
            <Photo scene={c.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
            <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-18%', bottom: '-18%', width: '36%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.3), transparent)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,24,.62) 0%, rgba(8,12,24,.1) 48%, rgba(8,12,24,.22))' }} />
            <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 23, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.14), transparent 36%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />
            <div style={{ position: 'absolute', top: 12, right: 12, display: okt || lyt ? 'none' : 'flex', alignItems: 'center', gap: 7 }}>
              {!sound && <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', textShadow: '0 1px 8px rgba(0,0,0,.5)' }}>{tr('trykk for lyd', 'tap for sound')}</span>}
              <button onClick={(e) => { e.stopPropagation(); setSound(s => !s); }} aria-label={tr('lyd av/på', 'sound on/off')} className="vibe-press" style={fcoGlass(34)}><Icon name={sound ? 'volume-2' : 'volume-x'} size={15} color="#fff" /></button>
            </div>
            <div style={{ position: 'absolute', left: '50%', top: '46%', width: 60, height: 60, marginLeft: -30, marginTop: -30, display: lyt ? 'none' : 'grid', placeItems: 'center' }}>
              <span aria-hidden style={{ position: 'absolute', inset: -6, borderRadius: '50%', background: 'rgba(255,255,255,.12)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.28)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }} />
              <span style={{ position: 'relative', width: 60, height: 60, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'radial-gradient(120% 120% at 32% 22%, #FFFFFF 0%, #F6F3FB 50%, #E4DEF2 100%)',
                boxShadow: '0 18px 36px -14px #8E6FD0, 0 10px 22px -12px rgba(6,10,22,.55), inset 0 1.5px 0 #fff, inset 0 -4px 8px rgba(120,100,180,.18)' }}>{okt && faIt ? <FacMark it={faIt} tone="bare" size={22} c="#8E6FD0" quiet>{fcoPlayG(false, 21)}</FacMark> : fcoPlayG(false, 21)}</span>
            </div>
            <span style={{ position: 'absolute', left: 12, bottom: 12, display: lyt ? 'none' : 'inline-flex', alignItems: 'center', gap: 7, height: 30, padding: '0 12px 0 4px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap',
              background: 'rgba(10,14,26,.42)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.22)', fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, color: '#fff' }}>
              <span style={{ width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center', background: tint, boxShadow: `0 0 10px ${fcoMix(tint, 70)}, inset 0 1px 0 rgba(255,255,255,.4)` }}><Icon name="circle-play" size={12} color="#fff" /></span>
              {okt ? (c.dur || '') + tr(' · enkeltvideo', ' · single video') : tr('Innblikk fra ' + first, 'Glimpse from ' + first) + (clip ? ' · ' + clip.dur : '')}</span>
            <span aria-hidden style={{ position: 'absolute', left: 0, bottom: 0, height: 2.5, width: 0, background: tint, opacity: .7, animation: reduce || okt || lyt ? 'none' : 'nhProg 46s linear both' }} />
          </div>
        </div>

        {/* tittel */}
        <div style={{ padding: '22px 4px 0', ...fcoRise(.14) }}>
          {/* én rolig etikettlinje: form · type(r). Typene er lenker til typelisten. Antall episoder står i nøkkeltallene under. */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 20, whiteSpace: 'nowrap', overflow: 'hidden' }}>
            {okt && NN ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, ...fcoEyb, fontSize: 10.5, color: `color-mix(in srgb, ${NN.c} 40%, var(--ink))` }}>
                {window.LnGlyph ? <LnGlyph need={nd} c={fcoDeep(NN.c)} size={13} /> : null}{tr(NN.t[0], NN.t[1])}<span style={{ color: 'var(--ink-3)' }}>· {tr('Enkeltøkt', 'Session')}</span></span>
              : <span style={{ ...fcoEyb, fontSize: 10.5, color: '#5B42B0' }}>{typeof fliCourseLabel === 'function' ? fliCourseLabel(c).label : tr('Serie', 'Series')}</span>}
            {typeof ftTypes !== 'undefined' && ftTypes(c).filter(k => k !== 'lyd' && ftHas(k) && FT[k]).map(k => (
              <React.Fragment key={k}>
                <span aria-hidden style={{ width: 3, height: 3, borderRadius: '50%', background: 'var(--ink-3)', opacity: .6, flex: '0 0 auto' }} />
                <button onClick={() => nav && nav('typelist', { type: k })} className="vibe-press" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '12px 2px', margin: '-12px -2px', border: 'none', background: 'none', cursor: 'pointer', ...fcoEyb, fontSize: 10.5, color: 'var(--ink-2)' }}>
                  <FtIcon type={k} size={13} color="var(--ink-2)" sw={2} />{tr(FT[k].no, FT[k].en)}</button>
              </React.Fragment>))}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: 1.08, color: 'var(--ink)', letterSpacing: '-.01em', marginTop: 8, textWrap: 'balance' }}>{s2title(c.title)}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', marginTop: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr('Med ', 'With ')}{c.instr} · {s2role(c.role)}</div>
        </div>

        {/* nøkkeltall — én rolig linje, ikke eget kort */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', padding: '0 4px', marginTop: 14, ...fcoRise(.18) }}>
          {(okt ? [['play', tr('1 økt', '1 session')], ['clock', (parseInt(c.dur, 10) || 8) + ' min'], ['level', tr('Alle nivåer', 'All levels')]]
            : [['layers', c.n + ' ' + (lyt ? (c.n === 1 ? tr('økt', 'session') : tr('økter', 'sessions')) : (c.n === 1 ? tr('episode', 'episode') : tr('episoder', 'episodes')))], ['clock', totalMin + ' min'], ['level', c.level ? tr(c.level[0], c.level[1]) : tr('Alle nivåer', 'All levels')]]).map(([ic, l]) => (
            <span key={ic} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 500, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>
              <span style={{ ...fcoPuck(24, tint), cursor: 'default' }}><FcoMetaIc id={ic} c={fcoDeep(tint)} /></span>{l}</span>
          ))}
        </div>

        <button onClick={() => okt ? onPlay(c) : facGo(nx + 1, eps[nx]) || onPlay({ title: eps[nx] ? eps[nx].t : c.title, dur: eps[nx] ? eps[nx].d : '10 min', n: nx + 1 })} className="vibe-press" style={{ ...fcoCta, marginTop: 16, ...fcoRise(.22) }}>
          {faIt ? <FacMark it={faIt} tone="bare" size={16} c="var(--on-brand)" quiet><svg viewBox="0 0 24 24" width={16} height={16} fill="var(--on-brand)" aria-hidden><path d="M8 5v14l11-7z" /></svg></FacMark>
            : <svg viewBox="0 0 24 24" width={16} height={16} fill="var(--on-brand)" aria-hidden><path d="M8 5v14l11-7z" /></svg>}{fa ? fa.label : okt ? tr('Se nå', 'Watch now') : lyt && nx > 0 ? tr('Neste økt', 'Next session') : tr('Start serien', 'Start the series')}</button>
        {faIt && <FacLine it={faIt} />}
        {typeof FlSafety !== 'undefined' && <div style={fcoRise(.26)}><FlSafety style={{ marginTop: 12 }} /></div>}

        {!okt && c.eps && <React.Fragment>
          <div style={{ ...fcoEyb, color: 'var(--ink-3)', margin: '28px 4px 6px' }}>{lyt ? tr('Øktene', 'Sessions') : tr('Episodene', 'Episodes')}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {eps.map((e, k) => (
              <button key={k} onClick={() => facGo(k + 1, e) || onPlay({ title: e.t, dur: e.d, n: k + 1 })} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', minHeight: 44, padding: '6px 4px', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left' }}>
                <span style={{ ...fcoPuck(30, ac), fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 700, color: '#5B42B0' }}>{k + 1}</span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.t}</span>
                  {faIt && <FacFree it={facLesson(c.title, k + 1)} style={{ height: 18, fontSize: 10, marginTop: 4 }} />}</span>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, fontWeight: 500, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{e.d}</span>
                {faIt && <FacMark it={facLesson(c.title, k + 1)} tone="bare" size={15} c="var(--ink-3)" quiet />}
              </button>))}
          </div>
        </React.Fragment>}

        {/* sitat — anførselstegnet løfter seg ut av kortet */}
        <div style={{ ...fcoCard('#8E6FD0'), marginTop: 34, padding: '24px 18px 18px' }}>
          <span aria-hidden style={{ ...fcoPuck(40), position: 'absolute', top: -20, left: 16, cursor: 'default' }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="#8E6FD0" aria-hidden><path d="M10.2 6.6C7 7.6 5 10.3 5 13.8V18h5.6v-5.6H8.2c.2-1.7 1.3-2.9 2.8-3.5l-.8-2.3zm8.8 0c-3.2 1-5.2 3.7-5.2 7.2V18h5.6v-5.6H17c.2-1.7 1.3-2.9 2.8-3.5L19 6.6z" /></svg></span>
          <SerifT italic size={18} style={{ color: 'var(--ink-2)' }}>«{c.quote || (okt ? tr('Noen minutter med pust kan endre hele dagen.', 'A few minutes of breath can change the whole day.') : tr('Ro er ikke fravær av travelhet — det er måten du møter den på.', 'Calm isn’t the absence of busyness — it’s the way you meet it.'))}»</SerifT>
        </div>

        <div style={{ ...fcoEyb, color: 'var(--ink-3)', margin: '28px 4px 10px' }}>{okt ? tr('Om økten', 'About the session') : tr('Om serien', 'About the series')}</div>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, lineHeight: 1.62, color: 'var(--ink-2)', margin: '0 4px', textWrap: 'pretty' }}>
          {c.about || (okt ? tr('En kort, frittstående økt du kan ta når du trenger den. Følg med og pust i takt – på noen få minutter lander du i kroppen og finner roen igjen.', 'A short, standalone session you can take whenever you need it. Follow along and breathe in time – in a few minutes you land in your body and find calm again.') : null) || tr('En rolig serie som tar deg gjennom enkle pusteteknikker og myke bevegelser. Målet er at du etter hver økt kjenner deg litt roligere, mindre spent og mer til stede i din egen hverdag.', 'A calm series that takes you through simple breathing techniques and soft movements. The goal is that after each session you feel a little calmer, less tense and more present in your everyday life.')}</p>

        <div style={{ ...fcoEyb, color: 'var(--ink-3)', margin: '28px 4px 12px' }}>{tr('Dette får du', 'What you get')}</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {(c.gains || [tr('Roligere pust', 'Calmer breath'), tr('Mindre stress', 'Less stress'), okt ? tr('Klarere hode', 'A clearer head') : tr('Bedre søvn', 'Better sleep'), tr('Mer nærvær', 'More presence')]).map((g, k) => (
            <span key={k} style={{ ...chip, padding: '11px 12px', borderRadius: 20, fontSize: 13, color: 'var(--ink)' }}>
              <span style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--grad-brand)', display: 'grid', placeItems: 'center', flex: '0 0 auto',
                boxShadow: '0 6px 12px -5px color-mix(in srgb, var(--brand-violet) 70%, transparent), inset 0 1.5px 0 rgba(255,255,255,.55), inset 0 -2px 4px rgba(43,42,106,.2)' }}><Icon name="check" size={12} color="#fff" /></span>{g}</span>
          ))}
        </div>

        <div style={{ ...fcoEyb, color: 'var(--ink-3)', margin: '30px 4px 24px' }}>{tr('Om fagpersonen', 'About the guide')}</div>
        <FcoGuide name={c.instr} role={c.role} scene={c.scene} nav={nav} />
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, lineHeight: 1.62, color: 'var(--ink-2)', margin: '16px 4px 14px', textWrap: 'pretty' }}>
          {c.bio || tr(first + ' er ' + c.role + ' med over ti års erfaring innen pust, yoga og mindfulness. Med en varm og rolig stil gjør hen det enkelt å lande – uansett hvor du er i livet.', first + ' is a ' + s2role(c.role) + ' with over ten years of experience in breath, yoga and mindfulness. With a warm, calm style they make it easy to land – wherever you are in life.')}</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {(c.creds || [tr('10+ års erfaring', '10+ years’ experience'), tr('Pust & yoga', 'Breath & yoga'), tr('5 serier på VIBE', '5 series on VIBE')]).map((cr, k) => (
            <span key={k} style={{ ...chip, gap: 8, padding: '10px 14px', borderRadius: 'var(--r-pill)', fontSize: 12.5, color: 'var(--ink-2)' }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: ac, flex: '0 0 auto', boxShadow: '0 0 8px ' + ac }} />{cr}</span>
          ))}
        </div>
      </div>
      {share && <FiShareSheet item={okt ? { kind: 'okt', title: c.title, instr: c.instr, scene: c.scene, meta: (c.dur || '') + tr(' · enkeltøkt', ' · session') } : { kind: 'serie', title: c.title, instr: c.instr, scene: c.scene, meta: c.n + ' ' + tr('episoder · serie', 'episodes · series') }} onClose={() => setShare(false)} />}
    </div>
  );
}

/* ---------- detaljene under episodevideoen (VideoPlayer, FI_POP) ---------- */
function FiVpDetails({ v, isSeries, epNum, episodes, playEp, dl, dling, startDl, chapters, chEn, pct, total, onChapter, nav }) {
  const [share, setShare] = React.useState(false);
  const [fav, setFav] = React.useState(() => !!(window.vibeFavHas && vibeFavHas(v.title)));
  const [favPop, setFavPop] = React.useState(0);
  React.useEffect(() => { const h = () => setFav(!!(window.vibeFavHas && vibeFavHas(v.title))); h(); window.addEventListener('vibefav', h); return () => window.removeEventListener('vibefav', h); }, [v.title]);
  const toggleFav = () => { if (!window.vibeFavToggle) return setFav(f => !f); const now = vibeFavToggle(v.title, { title: v.title, scene: v.scene, dur: v.dur || '', cat: 'Kurs', instr: v.instr, role: v.role || 'instruktør' }); setFav(now); if (now) setFavPop(n => n + 1); };
  const fmt = (s) => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const eq = <span aria-hidden style={{ display: 'flex', alignItems: 'flex-end', gap: 2.5, height: 15, marginRight: 10, flex: '0 0 auto' }}>
    {[0, 1, 2].map(b => <span key={b} className="vibe-eq" style={{ width: 3, height: '100%', borderRadius: 2, background: '#8E6FD0', transformOrigin: 'bottom', animationDelay: (b * 0.18) + 's' }} />)}</span>;
  const curBg = { background: 'linear-gradient(120deg, color-mix(in srgb, var(--brand-violet) 16%, var(--surface)), color-mix(in srgb, var(--surface) 74%, transparent))', border: '1px solid color-mix(in srgb, var(--brand-violet) 38%, var(--fi-rim))' };
  return (
    <div className="vibe-scroll" style={{ flex: 1, overflowY: 'auto', padding: '20px 20px 34px' }}>
      <div style={{ ...fcoEyb, color: '#8E6FD0', overflow: 'hidden', textOverflow: 'ellipsis', padding: '0 2px', ...fcoRise(.04) }}>
        {isSeries ? v.series + ' · ' + tr('episode ', 'episode ') + epNum + tr(' av ', ' of ') + v.n : s2cat(v.cat) + tr(' · video', ' · video')}</div>
      {/* tittel og type til venstre, handlingene som tre runde ikonknapper til høyre */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginTop: 8, ...fcoRise(.08) }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, lineHeight: 1.08, color: 'var(--ink)', letterSpacing: '-.01em', textWrap: 'balance', padding: '0 2px' }}>{s2title(v.title)}</div>
          {typeof ftTypes !== 'undefined' && (() => { const ks = ftTypes(v).filter(k => k !== 'lyd' && ftHas(k) && FT[k]); return ks.length > 0 &&
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 7, padding: '0 2px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
              {ks.map((k, i) => <React.Fragment key={k}>
                {i > 0 && <span aria-hidden style={{ width: 3, height: 3, borderRadius: '50%', background: 'var(--ink-3)', opacity: .6, flex: '0 0 auto' }} />}
                <button onClick={() => nav && nav('typelist', { type: k })} className="vibe-press" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '12px 2px', margin: '-12px -2px', border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 500, color: 'var(--ink-2)' }}>
                  <FtIcon type={k} size={14} color="var(--ink-2)" sw={1.9} />{tr(FT[k].no, FT[k].en)}</button></React.Fragment>)}
            </div>; })()}
        </div>
        <div style={{ display: 'flex', gap: 6, flex: '0 0 auto', marginTop: -2 }}>
        {[
          ['fav', fav ? tr('Lagret', 'Saved') : tr('Favoritt', 'Favourite'), fav, toggleFav],
          ['dl', dl ? tr('Lastet ned', 'Downloaded') : dling ? tr('Laster …', 'Saving …') : tr('Last ned', 'Download'), dl, startDl],
          ['share', tr('Del', 'Share'), false, () => setShare(true)],
        ].map(([id, lbl, on, fn]) => {
          const tint = id === 'fav' ? '#E8637E' : '#8E6FD0';
          return (
            <button key={id} onClick={fn} className="vibe-press" aria-label={lbl} title={lbl} aria-pressed={id === 'share' ? undefined : on} style={{ width: 44, height: 44, padding: 0, borderRadius: '50%', cursor: 'pointer', flex: '0 0 auto',
              display: 'grid', placeItems: 'center', appearance: 'none', WebkitAppearance: 'none', outline: 'none', border: '1px solid var(--fi-rim)',
              background: on ? (id === 'fav' ? 'linear-gradient(140deg, #F49AAE, #E8637E)' : 'var(--grad-brand)') : 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, ' + tint + ' 8%, #fff) 58%, color-mix(in srgb, ' + tint + ' 20%, #fff) 100%)',
              boxShadow: on ? `0 10px 20px -8px ${fcoMix(tint, 85)}, inset 0 1.5px 0 rgba(255,255,255,.55)` : `0 10px 20px -12px ${fcoMix(tint, 70)}, 0 4px 10px -6px rgba(16,28,60,.18), inset 0 1.5px 0 rgba(255,255,255,.95)`,
              transition: `background .4s ${FCO_EASE}, box-shadow .4s ${FCO_EASE}` }}>
              <span key={id + (on ? 1 : 0) + (id === 'fav' ? favPop : 0)} style={{ display: 'grid', placeItems: 'center', animation: on ? `fipPop .55s ${FCO_EASE}` : (id === 'dl' && dling ? 'fcoBob .7s ease-in-out infinite' : 'none') }}>
                {id === 'fav' && <svg viewBox="0 0 24 24" width="18" height="18" fill={on ? '#fff' : 'none'} stroke={on ? '#fff' : tint} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>}
                {id === 'dl' && (on ? <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5.5 12.6l4 4L18.6 7.4" /></svg>
                  : <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke={tint} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 4v11" /><path d="m7.5 10.5 4.5 4.5 4.5-4.5" /><path d="M5 19.5h14" /></svg>)}
                {id === 'share' && <FcoShareIc size={18} color={tint} />}
              </span>
            </button>);
        })}
        </div>
      </div>

      <div style={{ marginTop: 18, ...fcoRise(.1) }}><FcoGuide name={v.instr} role={v.role} scene={v.scene} nav={nav} /></div>

      <p style={{ fontFamily: 'var(--font-ui)', fontSize: 14.5, lineHeight: 1.62, color: 'var(--ink-2)', margin: '18px 2px 0', textWrap: 'pretty' }}>
        {tr('En rolig videoøkt du følger steg for steg. Finn en behagelig posisjon, og la ', 'A calm video session you follow step by step. Find a comfortable position, and let ')}{v.instr.split(' ')[0]}{tr(' lede deg gjennom.', ' guide you through.')}</p>

      <div style={{ ...fcoEyb, color: 'var(--ink-3)', margin: '28px 2px 0' }}>{isSeries ? tr('Neste i serien', 'Next in the series') : tr('Kapitler', 'Chapters')}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: isSeries ? 24 : 12 }}>
        {isSeries
          ? episodes.map((e) => {
              const cur = e.k === epNum;
              return (
                <div key={e.k} onClick={cur ? undefined : () => playEp(e.k)} className={cur ? '' : 'vibe-press'} role={cur ? undefined : 'button'} tabIndex={cur ? undefined : 0}
                  style={{ ...fcoCard('#8E6FD0'), ...(cur ? curBg : {}), display: 'flex', alignItems: 'center', gap: 14, padding: 7, marginTop: 8, cursor: cur ? 'default' : 'pointer' }}>
                  <FcoPop scene={v.scene} w={84} h={70} c="#8E6FD0" radius={18}>
                    <span style={{ position: 'absolute', inset: 0, margin: 'auto', width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', ...fcoPearl(cur) }}>{fcoPlayG(cur, 12)}</span>
                  </FcoPop>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 16.5, lineHeight: 1.15, color: cur ? '#8E6FD0' : 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.k}. {s2title(e.t)}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', marginTop: 4, whiteSpace: 'nowrap' }}>
                      {cur ? <React.Fragment><Icon name="circle-play" size={12} color="#8E6FD0" />{tr('Spilles nå', 'Now playing')}</React.Fragment> : <FtMeta of={{ title: e.t }} dur={e.d} size={12} />}</div>
                  </div>
                  {cur ? eq : <span style={{ ...fcoPuck(30), marginRight: 4 }}><Icon name="chevron-right" size={15} color="var(--ink-2)" /></span>}
                </div>
              );
            })
          : chapters.map(([name, f], i) => {
              const on = pct >= f * 100 && (i === chapters.length - 1 || pct < chapters[i + 1][1] * 100);
              return (
                <div key={name} onClick={() => onChapter(f)} className="vibe-press" role="button" tabIndex={0}
                  style={{ ...fcoCard('#8E6FD0'), ...(on ? curBg : {}), display: 'flex', alignItems: 'center', gap: 12, padding: '8px 10px 8px 8px', cursor: 'pointer' }}>
                  <span style={{ ...fcoPuck(44), fontFamily: 'var(--font-ui)', fontSize: 11.5, fontWeight: 700, color: on ? '#8E6FD0' : 'var(--ink-2)' }}>{fmt(f * total)}</span>
                  <div style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontSize: 16, color: on ? '#8E6FD0' : 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr(name, (chEn || {})[name] || name)}</div>
                  {on ? eq : <span style={{ width: 32, height: 32, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', ...fcoPearl(false) }}>{fcoPlayG(false, 12)}</span>}
                </div>
              );
            })}
      </div>
      {share && <FiShareSheet item={{ kind: isSeries ? 'episode' : 'okt', title: v.title, instr: v.instr, scene: v.scene, meta: isSeries ? v.series + ' · ' + tr('episode ', 'episode ') + epNum : s2cat(v.cat) + ' · ' + (v.dur || '') }} onClose={() => setShare(false)} />}
    </div>
  );
}

(() => {
  if (typeof document === 'undefined' || document.getElementById('fco-kf')) return;
  const s = document.createElement('style'); s.id = 'fco-kf';
  const wob = '{0%{transform:none}18%{transform:scale(.93,1.05) rotate(-3deg)}38%{transform:scale(1.05,.96) rotate(2.4deg)}58%{transform:scale(.98,1.02) rotate(-1.4deg)}78%{transform:scale(1.01,.99) rotate(.6deg)}100%{transform:none}}';
  s.textContent = '@keyframes fcoWobA' + wob + '@keyframes fcoWobB' + wob + '@keyframes fcoWobW{0%{transform:none}16%{transform:scale(.95,1.04) rotate(-1.5deg)}36%{transform:scale(1.03,.97) rotate(1.2deg)}56%{transform:scale(.985,1.015) rotate(-.7deg)}76%{transform:scale(1.008,.992) rotate(.3deg)}100%{transform:none}}' + '@keyframes fcoBob{0%,100%{transform:translateY(0)}50%{transform:translateY(2px)}}' + '@keyframes fcoRise{0%{opacity:0;transform:translateY(16px) scale(.985)}70%{opacity:1;transform:translateY(-2px) scale(1.002)}100%{opacity:1;transform:none}}'
    + '@media (prefers-reduced-motion: reduce){[style*="fcoRise"]{animation:none!important}}';
  document.head.appendChild(s);
})();
/* forhåndsblurret foto: blur + filter regnes ut én gang på et canvas (halv oppløsning) i stedet for av CSS-filter
   på hver scroll-frame. Samme bilde som <div filter=blur()><Photo/></div>. Faller tilbake til CSS uten ctx.filter. */
function FiBlurPhoto({ scene = 'forest', blur = 30, filter = '' }) {
  const ref = React.useRef(null);
  const [css, setCss] = React.useState(false);
  React.useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const x = cv.getContext('2d'); if (!x || !('filter' in x) || typeof photoURL !== 'function') { setCss(true); return; }
    let dead = false; const im = new Image(); im.src = photoURL(scene);
    const draw = () => { if (dead || !im.naturalWidth) return; const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; const k = .5;
      cv.width = Math.round(w * k); cv.height = Math.round(h * k);
      const s = Math.max(cv.width / im.naturalWidth, cv.height / im.naturalHeight), dw = im.naturalWidth * s, dh = im.naturalHeight * s;
      x.clearRect(0, 0, cv.width, cv.height); x.filter = `blur(${blur * k}px) ${filter}`.trim(); x.drawImage(im, (cv.width - dw) / 2, (cv.height - dh) / 2, dw, dh); x.filter = 'none'; };
    (im.decode ? im.decode() : new Promise((r) => { im.onload = r; })).then(draw).catch(() => setCss(true));
    return () => { dead = true; };
  }, [scene, blur, filter]);
  if (css) return <div style={{ position: 'absolute', inset: 0, filter: `blur(${blur}px) ${filter}`.trim() }}><Photo scene={scene} style={{ position: 'absolute', inset: 0 }} /></div>;
  return <canvas ref={ref} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', display: 'block' }} />;
}
Object.assign(window, { FiCourseDetail, FiVpDetails, FiShareSheet, FcoPop, FcoGuide, FiBlurPhoto });
