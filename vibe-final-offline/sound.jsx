/* ============================================================
   VIBE — Sound (Lyd) world  ·  sound.jsx
   A two-part Sound category: Natur (ambient nature sounds) and
   Musikk (composed music for the same states), a shared atmospheric
   playback screen, and "Pust i takt" — the existing BreathOrb faded
   in over playback, breathing in sync with a living aurora.
   Reuses window globals from shared.jsx + atmosphere.jsx.
   Unique identifiers (SND_ / Sound*) to avoid Babel global collisions.
   ============================================================ */

/* ---- state palette: each Natur sound maps 1:1 to a Musikk mode ---- */
const SND_STATE = {
  energi: { label: 'morgen · energi', label_en: 'morning · energy', accent: '#D9A05E' },
  ro:     { label: 'ro · kveld',      label_en: 'calm · evening', accent: '#7F93D6' },
  hvile:  { label: 'før søvn',        label_en: 'before sleep', accent: '#7E72C8' },
  dypro:  { label: 'dyp ro',          label_en: 'deep calm', accent: '#5FA0AE' },
  varme:  { label: 'varme · trygghet',label_en: 'warmth · safety', accent: '#CE8A78' },
  fokus:  { label: 'fokus · nærvær',  label_en: 'focus · presence', accent: '#6F8FCF' },
  sovn:   { label: 'dyp søvn',        label_en: 'deep sleep', accent: '#6A5FB8' },
};

/* abstract aurora visual for Musikk — primary glow tinted by the state accent */
const sndAurora = (accent) =>
  `radial-gradient(122% 86% at 22% 10%, ${accent}A6 0%, ${accent}33 30%, transparent 54%),
   radial-gradient(120% 92% at 86% 92%, rgba(176,166,235,.52) 0%, transparent 58%),
   radial-gradient(90% 70% at 60% 50%, rgba(120,232,210,.16) 0%, transparent 60%),
   linear-gradient(158deg, #151a3a 0%, #0c1026 60%, #090d20 100%)`;

const SND_NATUR = [
  { kind: 'natur', id: 'birds',    name: 'Fuglekvitter',          name_en: 'Birdsong',              line: 'Våkne mykt til skogens første toner', line_en: 'Wake softly to the forest’s first notes', state: 'energi', icon: 'bird',       scene: 'forest' },
  { kind: 'natur', id: 'stream',   name: 'Fjellbekk',             name_en: 'Mountain stream',       line: 'La en rennende bekk roe tankene',     line_en: 'Let a running brook calm your thoughts', state: 'ro',     icon: 'droplets',   scene: 'fjord' },
  { kind: 'natur', id: 'rain',     name: 'Nordisk skogregn',      name_en: 'Nordic forest rain',    line: 'Sovn til regn mot trekroner',         line_en: 'Fall asleep to rain on the treetops', state: 'hvile',  icon: 'cloud-rain', scene: 'forest' },
  { kind: 'natur', id: 'waves',    name: 'Bølgeskvulp · kyst',    name_en: 'Lapping waves · coast',  line: 'Pust med havet',                      line_en: 'Breathe with the sea', state: 'dypro',  icon: 'waves',      scene: 'fjord' },
  { kind: 'natur', id: 'fire',     name: 'Knitrende bål',         name_en: 'Crackling fire',        line: 'Et varmt bål å lande ved',            line_en: 'A warm fire to land beside', state: 'varme',  icon: 'flame',      scene: 'sunset' },
  { kind: 'natur', id: 'wind',     name: 'Vind i furuskog',       name_en: 'Wind in the pines',     line: 'Stille vind gjennom nordisk skog',    line_en: 'Quiet wind through Nordic forest', state: 'fokus',  icon: 'wind',       scene: 'mountain' },
  { kind: 'natur', id: 'night',    name: 'Nattlig fjellstillhet', name_en: 'Night mountain stillness', line: 'Fjellets ro når dagen slipper taket', line_en: 'The mountain’s calm as the day lets go', state: 'sovn',   icon: 'moon',       scene: 'aurora' },
];

const SND_MUSIKK = [
  { kind: 'musikk', id: 'm-morgen', name: 'Morgenenergi',     name_en: 'Morning energy',    line: 'Lyse toner som vekker dagen',         line_en: 'Bright tones that wake the day', state: 'energi', icon: 'sunrise' },
  { kind: 'musikk', id: 'm-kveld',  name: 'Kveldsro',         name_en: 'Evening calm',      line: 'Mykt komponert for å lande kvelden',  line_en: 'Softly composed to land the evening', state: 'ro',     icon: 'sunset' },
  { kind: 'musikk', id: 'm-hvile',  name: 'Søvn & hvile',     name_en: 'Sleep & rest',      line: 'Sakte klanger inn mot natten',        line_en: 'Slow tones into the night', state: 'hvile',  icon: 'moon' },
  { kind: 'musikk', id: 'm-dypro',  name: 'Dyp ro',           name_en: 'Deep calm',         line: 'Vid, åpen musikk for full ro',        line_en: 'Wide, open music for full calm', state: 'dypro',  icon: 'orbit' },
  { kind: 'musikk', id: 'm-varme',  name: 'Varme & trygghet', name_en: 'Warmth & safety',   line: 'Varme akkorder å hvile i',            line_en: 'Warm chords to rest in', state: 'varme',  icon: 'heart' },
  { kind: 'musikk', id: 'm-fokus',  name: 'Fokus & nærvær',   name_en: 'Focus & presence',  line: 'Jevn flyt for konsentrasjon',         line_en: 'Even flow for concentration', state: 'fokus',  icon: 'sparkles' },
  { kind: 'musikk', id: 'm-sovn',   name: 'Dyp søvn',         name_en: 'Deep sleep',        line: 'Nær stille — toner for natten',        line_en: 'Near silence — tones for the night', state: 'sovn',   icon: 'moon-star' },
];
const SND_FIND = (id) => [...SND_NATUR, ...SND_MUSIKK].find(s => s.id === id);

/* ---- one sound card: visual + monoline icon + name + mood line ---- */
function SoundCard({ item, onClick }) {
  const st = SND_STATE[item.state];
  const accent = st.accent;
  const visual = item.kind === 'natur'
    ? <Photo scene={item.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
    : <div style={{ position: 'absolute', inset: 0, background: sndAurora(accent) }} />;
  return <MediaCard fac={window.facOn && facOn() ? facSound(item.id) : null} visual={visual} icon={item.icon} tag={tr(st.label, st.label_en)} title={tr(item.name, item.name_en)} line={tr(item.line, item.line_en)}
    accent={accent} onClick={onClick} label={'Lyd-kort ' + item.name} />;
}

/* ===================== SOUND HUB (Natur · Musikk) ===================== */
function SoundHub({ onBack, onOpen }) {
  const [sub, setSub] = React.useState('natur');
  const list = sub === 'natur' ? SND_NATUR : SND_MUSIKK;
  const intro = sub === 'natur'
    ? tr('Naturlyder.', 'Nature sounds.')
    : tr('Komponert musikk for de samme tilstandene.', 'Composed music for the same states.');
  const go = onOpen || (() => {});
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <div data-screen-label="Lyd – hub" style={{ position: 'absolute', inset: 0, background: 'var(--cream)', overflow: 'hidden' }}>
      {/* soft aurora glow at the top for atmosphere */}
      <div style={{ position: 'absolute', top: -120, left: -40, right: -40, height: 320, pointerEvents: 'none',
        background: 'radial-gradient(60% 70% at 30% 8%, rgba(154,161,219,.30), transparent 62%), radial-gradient(56% 64% at 88% 4%, rgba(192,176,245,.26), transparent 62%)' }} />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 22px 40px' }}>
        {/* samme topplinje og sikre sone som de andre skjermtitlene: tilbakeknappen til venstre, tittelen sentrert og klar av statuslinjen */}
        {typeof FiTopBar !== 'undefined' ? <FiTopBar title={tr('Lyd', 'Sound')} onBack={onBack} />
          : <div style={{ paddingTop: 54, display: 'flex', alignItems: 'center', gap: 12 }}><BackBtn onClick={onBack} /><div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 28, lineHeight: 1.1, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr('Lyd', 'Sound')}</div></div>}
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, color: 'var(--ink-3)', margin: '12px 0 0', maxWidth: 300 }}>
          {tr('Naturlyder og musikk for ro, fokus og energi.', 'Nature sounds and music for calm, focus and energy.')}</p>

        <GlassSeg value={sub} onChange={setSub} style={{ marginTop: 18 }}
          options={[{ id: 'natur', label: tr('Natur', 'Nature'), icon: 'leaf' }, { id: 'musikk', label: tr('Musikk', 'Music'), icon: 'music' }]} />

        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink-3)', margin: '16px 2px 12px' }}>{intro}</p>

        <div key={sub} style={{ display: 'flex', flexDirection: 'column', gap: 14, animation: reduce ? 'none' : 'swap 360ms var(--ease-calm)' }}>
          {list.map(item => <SoundCard key={item.id} item={item} onClick={() => go(item.id)} />)}
        </div>
      </div>
    </div>
  );
}

/* ---- a small frosted pill switch (on/off) ---- */
function SndSwitch({ on, accent }) {
  return (
    <span style={{ position: 'relative', width: 50, height: 30, borderRadius: 999, flex: '0 0 auto', display: 'inline-block',
      background: on ? accent : 'rgba(255,255,255,.14)',
      boxShadow: on ? ('inset 0 0 0 1px ' + accent) : 'inset 0 0 0 1.5px rgba(255,255,255,.30)',
      transition: 'background .26s var(--ease-calm), box-shadow .26s var(--ease-calm)' }}>
      <span style={{ position: 'absolute', top: 3, left: 3, width: 24, height: 24, borderRadius: '50%', background: '#fff',
        transform: on ? 'translateX(20px)' : 'translateX(0)', transition: 'transform .26s var(--ease-calm)',
        boxShadow: '0 1px 2px rgba(8,12,24,.45), 0 3px 8px rgba(8,12,24,.3)' }} /></span>
  );
}

/* ===================== SHARED PLAYBACK SCREEN ===================== */
function SoundPlayer({ mode, onClose, onPreviewGift }) {
  const m = (mode && mode.kind) ? mode : (mode && SND_FIND(mode.id)) || SND_NATUR[0];
  const st = SND_STATE[m.state];
  const accent = st.accent;
  const [playing, setPlaying] = React.useState(true);
  const [breath, setBreath] = React.useState(false);
  const [timer, setTimer] = React.useState('av');
  const [vol, setVol] = React.useState(68);
  const [bgPlay, setBgPlay] = React.useState(true);
  const [dl, setDl] = React.useState(false);
  const [sendOpen, setSendOpen] = React.useState(false);
  // publish a global "now playing" so a mini-bar persists across the app while bg-play is on
  const npRef = React.useRef({});
  npRef.current = { id: m.id, on: bgPlay && playing };
  React.useEffect(() => () => { sndNowSet(npRef.current.on ? npRef.current.id : null); }, []);

  /* light haptics on the breath, synced to BreathOrb's 11s rhythm
     (inhale crest ≈ 2.2s, exhale trough ≈ 6.8s); aurora reacts via CSS so it stays in lockstep */
  React.useEffect(() => {
    if (!breath || typeof navigator === 'undefined' || !navigator.vibrate) return;
    let timers = [];
    const fire = () => {
      timers.push(setTimeout(() => { try { navigator.vibrate(14); } catch (e) {} }, 2200));
      timers.push(setTimeout(() => { try { navigator.vibrate(8); } catch (e) {} }, 6800));
    };
    fire();
    const iv = setInterval(fire, 11000);
    return () => { clearInterval(iv); timers.forEach(clearTimeout); try { navigator.vibrate(0); } catch (e) {} };
  }, [breath]);

  return (
    <div data-screen-label="Lyd – avspilling" style={{ position: 'absolute', inset: 0, background: '#090d20', color: '#fff', overflow: 'hidden' }}>
      {/* ---- background visual ---- */}
      {m.kind === 'natur'
        ? <div className="vibe-kenburns" style={{ position: 'absolute', inset: '-6%',
            backgroundImage: `url("${photoURL(m.scene)}")`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        : <div style={{ position: 'absolute', inset: 0, background: sndAurora(accent) }} />}
      {/* living aurora glows that drift slowly */}
      <div className="vibe-d1" style={{ position: 'absolute', width: '78%', height: '48%', top: '-8%', left: '-12%', borderRadius: '50%',
        background: `radial-gradient(circle, ${accent}55, transparent 66%)`, filter: 'blur(26px)', pointerEvents: 'none' }} />
      <div className="vibe-d2" style={{ position: 'absolute', width: '70%', height: '46%', top: '24%', right: '-14%', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(176,166,235,.42), transparent 66%)', filter: 'blur(28px)', pointerEvents: 'none' }} />
      {/* readability scrim */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'linear-gradient(180deg, rgba(8,12,24,.42) 0%, rgba(8,12,24,.06) 24%, rgba(8,12,24,.5) 58%, #090d20 94%)' }} />
      <Motes n={13} tone="rgba(214,234,246,.5)" />

      {/* ---- top bar ---- */}
      <div style={{ position: 'absolute', top: 54, left: 22, right: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
        <button onClick={onClose} className="vibe-press" style={{ width: 40, height: 40, borderRadius: '50%', cursor: 'pointer',
          background: 'rgba(255,255,255,.16)', backdropFilter: 'blur(14px) saturate(1.3)', WebkitBackdropFilter: 'blur(14px) saturate(1.3)', border: '1px solid rgba(255,255,255,.25)', display: 'grid', placeItems: 'center' }}>
          <Icon name="chevron-down" size={22} color="#fff" /></button>
        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,.78)' }}>
          {m.kind === 'natur' ? tr('natur', 'nature') : tr('musikk', 'music')}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button onClick={() => setSendOpen(true)} className="vibe-press" aria-label={tr('Send en pust', 'Send a breath')} style={{ width: 40, height: 40, borderRadius: '50%', cursor: 'pointer',
            background: 'rgba(255,255,255,.16)', backdropFilter: 'blur(14px) saturate(1.3)', WebkitBackdropFilter: 'blur(14px) saturate(1.3)', border: '1px solid rgba(255,255,255,.25)', display: 'grid', placeItems: 'center' }}>
            <Icon name="gift" size={19} color="#fff" /></button>
          <FavHeart id={m.id} dark size={40} meta={{ title: m.name, scene: m.scene || 'aurora', dur: '', cat: (['hvile', 'dypro'].includes(m.state) ? 'Søvn' : 'Lyd'), instr: m.line || '', role: '' }} />
          <button onClick={() => setDl(v => !v)} className="vibe-press" aria-label={dl ? tr('Lastet ned', 'Downloaded') : tr('Last ned', 'Download')} style={{ width: 40, height: 40, borderRadius: '50%', cursor: 'pointer',
            background: dl ? accent : 'rgba(255,255,255,.16)', backdropFilter: 'blur(14px) saturate(1.3)', WebkitBackdropFilter: 'blur(14px) saturate(1.3)', border: '1px solid ' + (dl ? accent : 'rgba(255,255,255,.25)'), display: 'grid', placeItems: 'center' }}>
            <Icon name={dl ? 'check' : 'download'} size={20} color="#fff" /></button>
        </div>
      </div>

      {/* ---- center focal: breathing orb (reused) fades in over playback; soft icon glow when off ----
          conditional render + one-shot keyframe (transitions on these stacked layers stick at their
          start value in this app's animated screen container, so we mount/unmount with a fade instead) */}
      <div style={{ position: 'absolute', top: 64, left: 0, right: 0, height: 300, display: 'grid', placeItems: 'center', pointerEvents: 'none' }}>
        {/* ambient aurora bloom — always breathing on the same 11s rhythm as the orb; brightens when Pust i takt is on */}
        <div className="vibe-breathe" style={{ gridArea: '1 / 1', width: 300, height: 300, borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}${breath ? 'A6' : '4D'}, rgba(176,166,235,.24) 52%, transparent 72%)`, filter: 'blur(6px)' }} />
        {breath
          ? <div key="orb" style={{ gridArea: '1 / 1', animation: 'sndFadeIn .7s var(--ease-calm) both' }}>
              <BrthOrb phases={[['pust inn', 5], ['pust ut', 5]]} accent={accent} playing /></div>
          : <div key="icon" style={{ gridArea: '1 / 1', animation: 'sndFadeIn .5s var(--ease-calm) both',
              width: 128, height: 128, borderRadius: '50%', display: 'grid', placeItems: 'center', ...glossyOrb(accent),
              boxShadow: `inset 0 1.5px 0 rgba(255,255,255,.7), inset 0 -8px 16px color-mix(in srgb, ${accent} 30%, transparent), 0 24px 56px -10px rgba(8,12,24,.6), 0 0 0 1px rgba(255,255,255,.35), 0 0 60px -10px ${accent}` }}>
              <Icon name={m.icon} size={48} color="#fff" style={{ filter: 'drop-shadow(0 2px 6px rgba(8,12,24,.35))' }} /></div>}
      </div>

      {/* ---- bottom control panel ---- */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '0 22px 28px', zIndex: 10 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 12px 5px 6px', borderRadius: 999, ...glass(true), background: 'rgba(255,255,255,.1)' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: accent, boxShadow: `0 0 10px ${accent}` }} />
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,.9)' }}>{tr(st.label, st.label_en)}</span></div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 32, lineHeight: 1.05, marginTop: 12, letterSpacing: '-.005em' }}>{tr(m.name, m.name_en)}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14, color: 'rgba(255,255,255,.74)', marginTop: 6 }}>{tr(m.line, m.line_en)}</div>

        {/* play + Pust i takt */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 20 }}>
          <GlossyPlayButton playing={playing} accent={accent} size={64} glyph={25} onClick={() => setPlaying(p => !p)} />
          <GlassBtn on={breath} accent={accent} icon="wind" onClick={() => setBreath(b => !b)} style={{ flex: 1 }}>
            {tr('Pust i takt', 'Breathe in time')}{breath ? tr(' · på', ' · on') : ''}</GlassBtn>
        </div>

        <GlassPanel style={{ marginTop: 18, padding: '16px 16px 14px' }}>
          {/* volume */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Icon name="volume-1" size={17} color="rgba(255,255,255,.7)" />
            <GlassSlider value={vol} onChange={setVol} accent={accent} label={tr('volum', 'volume')} />
            <Icon name="volume-2" size={18} color="rgba(255,255,255,.9)" />
          </div>

          {/* sleep timer */}
          <div style={{ marginTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <Icon name="timer" size={14} color="rgba(255,255,255,.7)" />
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,.7)' }}>{tr('sovetimer', 'sleep timer')}</span></div>
            <div className="vibe-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 2, margin: '0 -16px', padding: '0 16px 2px' }}>
              {['15 min', '30 min', '60 min', 'til jeg stopper', 'av'].map(t => {
                const lbl = t === 'til jeg stopper' ? tr(t, 'until I stop') : t === 'av' ? tr('av', 'off') : t;
                return <GlassChip key={t} on={timer === t} onClick={() => setTimer(t)}>{lbl}</GlassChip>;
              })}
            </div>
          </div>

          <div style={{ height: 1, background: 'rgba(255,255,255,.12)', margin: '16px 0 12px' }} />
          {/* background playback */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <Icon name="headphones" size={18} color="rgba(255,255,255,.85)" />
            <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 500, color: '#fff' }}>{tr('Spill i bakgrunnen', 'Play in the background')}</span>
            <GlassSwitch on={bgPlay} accent={accent} onClick={() => setBgPlay(v => !v)} />
          </div>
        </GlassPanel>
      </div>
      {sendOpen && <SendBreathSheet session={shareSession('sound', m)} onClose={() => setSendOpen(false)}
        onPreview={(sess, greeting) => { setSendOpen(false); onPreviewGift && onPreviewGift(sess, greeting); }} />}
    </div>
  );
}

/* ---- global "now playing" so a mini-bar can persist across app navigation ---- */
const SND_NOW = { id: null, subs: new Set() };
function sndNowSet(id) { if (SND_NOW.id === id) return; SND_NOW.id = id; SND_NOW.subs.forEach(f => f()); }
function useSndNow() { const [, f] = React.useState(0); React.useEffect(() => { const fn = () => f(n => n + 1); SND_NOW.subs.add(fn); return () => SND_NOW.subs.delete(fn); }, []); return SND_NOW.id; }

function SoundMiniBar({ onOpen }) {
  const id = useSndNow();
  if (!id) return null;
  const m = SND_FIND(id); if (!m) return null;
  const accent = (SND_STATE[m.state] || {}).accent || 'var(--brand-violet)';
  /* Vibe Final: lyst glasskort med perledome, farget skygge, utvidelses- og lukkeknapp */
  if (typeof window !== 'undefined' && window.FI_POP) {
    const mx = (p) => `color-mix(in srgb, ${accent} ${p}%, transparent)`;
    const pk = { width: 34, height: 34, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', cursor: 'pointer', padding: 0, border: 'none', appearance: 'none', WebkitAppearance: 'none',
      background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', boxShadow: `0 8px 14px -7px ${mx(75)}, 0 2px 4px rgba(16,28,60,.12), inset 0 1.5px 0 #fff, inset 0 -2px 4px ${mx(20)}` };
    const open = () => onOpen && onOpen(id);
    return (
      <div style={{ position: 'absolute', left: 14, right: 14, bottom: 98, zIndex: 19, pointerEvents: 'none' }}>
        <div onClick={open} onKeyDown={(e) => { if (e.key === 'Enter') open(); }} role="button" tabIndex={0} className="vibe-press" aria-label={tr('Åpne ', 'Open ') + tr(m.name, m.name_en)}
          style={{ pointerEvents: 'auto', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', padding: '7px 8px 7px 7px', borderRadius: 26,
            background: 'color-mix(in srgb, var(--surface) 82%, transparent)', backdropFilter: 'blur(20px) saturate(1.4)', WebkitBackdropFilter: 'blur(20px) saturate(1.4)', border: '1px solid var(--fi-rim)',
            boxShadow: `0 24px 40px -18px ${mx(70)}, 0 10px 22px -12px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` }}>
          <span style={{ position: 'relative', width: 48, height: 48, flex: '0 0 auto', display: 'grid', placeItems: 'center' }}>
            <span aria-hidden className="vibe-breathe" style={{ position: 'absolute', inset: -3, borderRadius: '50%', background: `radial-gradient(circle, ${mx(38)}, transparent 70%)` }} />
            <span style={{ position: 'relative', width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center',
              background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', boxShadow: `0 10px 18px -8px ${mx(85)}, inset 0 1.5px 0 #fff, inset 0 -3px 6px ${mx(24)}` }}>
              <Icon name={m.icon} size={19} color={accent} /></span>
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: 1.15, color: 'var(--ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tr(m.name, m.name_en)}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 3, whiteSpace: 'nowrap' }}>
              <span aria-hidden style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 2, height: 11 }}>
                {[0, 1, 2].map(b => <span key={b} className="vibe-eq" style={{ width: 2.5, height: '100%', borderRadius: 2, background: accent, transformOrigin: 'bottom', animationDelay: (b * 0.18) + 's' }} />)}
              </span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-2)' }}>{tr('Spiller · ', 'Playing · ')}{m.kind === 'natur' ? tr('natur', 'nature') : tr('musikk', 'music')}</span>
            </div>
          </div>
          <span aria-hidden style={pk}><Icon name="chevron-up" size={16} color="var(--ink-2)" /></span>
          <button onClick={(e) => { e.stopPropagation(); sndNowSet(null); }} aria-label={tr('Lukk og stopp lyden', 'Close and stop the sound')} className="vibe-press" style={pk}>
            <Icon name="x" size={16} color="var(--ink-2)" /></button>
        </div>
      </div>
    );
  }
  return (
    <div style={{ position: 'absolute', left: 14, right: 14, bottom: 98, zIndex: 19, pointerEvents: 'none' }}>
      <button onClick={() => onOpen && onOpen(id)} className="vibe-press" aria-label={tr('Åpne ', 'Open ') + tr(m.name, m.name_en)}
        style={{ pointerEvents: 'auto', width: '100%', display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer',
        background: 'rgba(18,24,44,.82)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,.16)',
        borderRadius: 16, padding: '9px 12px', boxShadow: '0 14px 32px rgba(8,12,24,.34)', textAlign: 'left' }}>
        <span style={{ width: 36, height: 36, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: accent + '33', border: '1px solid ' + accent }}>
          <Icon name={m.icon} size={18} color="#fff" /></span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13.5, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tr(m.name, m.name_en)}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 1 }}>
            <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 2, height: 10 }}>
              {[0, 1, 2].map(b => <span key={b} className="vibe-dot" style={{ width: 2.5, height: 10, borderRadius: 1, background: accent, animationDelay: (b * 0.18) + 's' }} />)}
            </span>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'rgba(255,255,255,.72)' }}>{tr('spiller · ', 'playing · ')}{m.kind === 'natur' ? tr('natur', 'nature') : tr('musikk', 'music')}</span>
          </div>
        </div>
        <Icon name="chevron-up" size={18} color="rgba(255,255,255,.85)" />
      </button>
    </div>
  );
}

Object.assign(window, { SND_STATE, SND_NATUR, SND_MUSIKK, SND_FIND, SoundCard, SoundHub, SoundPlayer, SndSwitch, SoundMiniBar, useSndNow, sndNowSet });
