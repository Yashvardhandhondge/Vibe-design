/* Etter avspilling: «Økten er fullført» — fullskjerm i appens glass/pop-språk.
   Hake i glassdome · hilsen · hvordan kjennes det (3 fliser) · lagre / utforsk · neste live-økt · bli kjent med fagpersonen */
const FR_EASE = 'cubic-bezier(.42,0,.18,1)';
const FR_V = '#8E6FD0';
const FR_FEEL = [
  { k: 'roligere', ic: 'flower-2', c: '#4FA3B5', t: ['Roligere', 'Calmer'] },
  { k: 'bedre', ic: 'smile', c: '#8E6FD0', t: ['Bedre', 'Better'] },
  { k: 'energi', ic: 'sun', c: '#E3A857', t: ['Mer energi', 'More energy'] },
];
const frRise = (d) => ({ animation: `frRise .8s ${FR_EASE} ${d}s both` });
/* tre varianter: standard (video/kurs), lyd og pust — samme oppbygning, tilpasset innhold */
const FR_KINDS = {
  std: { t: ['Økten er fullført', 'Session complete'], p: ['Du tok deg tid til å lande. Hvordan kjennes det nå?', 'You took time to land. How does it feel now?'], feel: FR_FEEL,
    save: ['Lagre denne til neste gang', 'Save this for next time'], ex: ['Utforsk flere øvelser', 'Explore more practices'], exIc: 'compass' },
  sound: { t: ['Lyden har stilnet', 'The sound has settled'], p: ['Du lot lyden bære deg en stund. Hvordan kjennes det nå?', 'You let the sound carry you for a while. How does it feel now?'],
    feel: [{ k: 'roligere', ic: 'flower-2', c: '#4FA3B5', t: ['Roligere', 'Calmer'] }, { k: 'klarere', ic: 'sparkles', c: '#8E6FD0', t: ['Klarere', 'Clearer'] }, { k: 'sovnig', ic: 'moon', c: '#6A5FB8', t: ['Søvnig', 'Sleepy'] }],
    save: ['Lagre lyden til neste gang', 'Save this sound for next time'], ex: ['Utforsk flere lyder', 'Explore more sounds'], exIc: 'audio-lines', exDest: 'sound', more: ['Lytt videre', 'Keep listening'], genre: 'Lyd' },
  breath: { t: ['Pusten har landet', 'Your breath has landed'], p: ['Pusten fant sin egen rytme. Hvordan kjennes det nå?', 'Your breath found its own rhythm. How does it feel now?'],
    feel: [{ k: 'roligere', ic: 'flower-2', c: '#4FA3B5', t: ['Roligere', 'Calmer'] }, { k: 'lettere', ic: 'wind', c: '#3FA7BE', t: ['Lettere', 'Lighter'] }, { k: 'tilstede', ic: 'eye', c: '#8E6FD0', t: ['Mer til stede', 'More present'] }],
    save: ['Lagre teknikken til neste gang', 'Save this technique for next time'], ex: ['Utforsk flere pustøvelser', 'Explore more breathing'], exIc: 'wind', exDest: 'breath', more: ['Pust videre', 'Keep breathing'], genre: 'Pust' },
};
const frCard = (tint) => ({ position: 'relative', borderRadius: 24, padding: 6, cursor: 'pointer',
  background: 'color-mix(in srgb, var(--surface) 66%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--fi-rim)',
  boxShadow: `0 28px 44px -18px ${tint || 'rgba(70,100,170,.62)'}, 0 12px 22px -12px rgba(16,28,60,.38), 0 2px 5px rgba(16,28,60,.1), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)` });
const frGloss = (r) => <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: r, zIndex: 3, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.14), transparent 40%)', boxShadow: 'inset 0 1px 0 var(--fi-phi), inset 0 0 0 1px var(--fi-pri)' }} />;

function FrFeel({ f, on, onClick, delay }) {
  return (
    <button onClick={onClick} className="vibe-press" style={{ minWidth: 0, cursor: 'pointer', padding: '14px 4px 12px', borderRadius: 22, fontFamily: 'var(--font-ui)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9,
      background: on ? `radial-gradient(120% 90% at 50% 100%, ${f.c}33, transparent 70%), color-mix(in srgb, var(--surface) 86%, transparent)` : 'color-mix(in srgb, var(--surface) 80%, transparent)',
      backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)',
      border: on ? `1px solid color-mix(in srgb, ${f.c} 50%, var(--fi-rim))` : '1px solid var(--fi-rim)',
      boxShadow: `0 22px 34px -18px ${f.c}${on ? 'dd' : '88'}, 0 10px 20px -12px rgba(16,28,60,.3), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)`,
      transform: on ? 'translateY(-3px)' : 'none', transition: `all .5s ${FR_EASE}`, ...frRise(delay) }}>
      <span style={{ position: 'relative', width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center',
        background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
        boxShadow: `0 10px 18px -6px ${f.c}aa, 0 2px 5px rgba(20,28,48,.16), inset 0 1.5px 0 #fff, inset 0 -3px 6px ${f.c}2a` }}>
        {on && <span aria-hidden key="r" style={{ position: 'absolute', inset: -2, borderRadius: '50%', border: `1.5px solid ${f.c}`, animation: `frRing .9s ${FR_EASE} both`, pointerEvents: 'none' }} />}
        <span key={on ? 'a' : 'b'} style={{ display: 'grid', animation: on ? `frPop .6s ${FR_EASE}` : 'none' }}><Icon name={f.ic} size={20} color={f.c} /></span>
      </span>
      <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{tr(f.t[0], f.t[1])}</span>
    </button>
  );
}

function FiRatePopup({ session, name, onClose, nav, onExplore }) {
  const kind = session && session.kind;
  const K = FR_KINDS[kind] || FR_KINDS.std;
  const [feel, setFeel] = React.useState(null);
  const [saved, setSaved] = React.useState(false);
  const [out, setOut] = React.useState(false);
  const close = (then) => { if (out) return; setOut(true); setTimeout(() => { onClose && onClose(); then && then(); }, 480); };
  const lives = typeof FU_LIVE !== 'undefined' ? FU_LIVE : [];
  const l = lives.find(x => x.status === 'upcoming') || lives[0];
  const I0 = l && typeof FU_INSTR === 'function' ? FU_INSTR(l.instr) : null;
  const I = (K.genre && typeof FU_INSTRUCTORS !== 'undefined' && FU_INSTRUCTORS.find(x => x.genre === K.genre)) || I0;
  const first = I ? I.name.split(' ')[0] : '';
  const lTitle = l ? (typeof fuLiveTitle === 'function' ? fuLiveTitle(l) : l.title) : '';
  const lDate = l ? (typeof fuLiveDate === 'function' ? fuLiveDate(l) : l.date) : '';
  const bio = I ? (tr(I.bio, (typeof FU_INSTR_TX !== 'undefined' && FU_INSTR_TX[I.id] && FU_INSTR_TX[I.id].bio) || I.bio)) : '';
  const H = { fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--ink)', margin: '0 0 10px', whiteSpace: 'nowrap' };
  const sid = session && session.id;
  const src = kind === 'sound' && typeof SND_FIND === 'function' ? SND_FIND(sid) : kind === 'breath' && typeof BRTH_TECH !== 'undefined' ? BRTH_TECH.find(x => x.id === sid) : null;
  const title = src ? tr(src.name, src.name_en || src.name) : session && session.title;
  const more = kind === 'sound' && typeof SND_NATUR !== 'undefined' ? SND_NATUR.filter(x => x.id !== sid).slice(0, 2).map(x => ({ id: x.id, scene: x.scene, t: tr(x.name, x.name_en), sub: tr(x.line, x.line_en), go: () => nav && nav('soundplayer', { id: x.id }) }))
    : kind === 'breath' && typeof BRTH_TECH !== 'undefined' ? BRTH_TECH.filter(x => x.id !== sid).slice(0, 2).map(x => ({ id: x.id, scene: x.scene, t: tr(x.name, x.name_en), sub: tr(x.line, x.line_en), meta: x.pattern + ' · ' + x.dur, go: () => nav && nav('breathplay', { id: x.id }) })) : null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 60, overflow: 'hidden', background: 'var(--cream)', animation: `${out ? 'frSink' : 'frIn'} .6s ${FR_EASE} both` }}>
      <span aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: `radial-gradient(80% 36% at 50% 0%, ${FR_V}38, transparent 70%), radial-gradient(60% 30% at 0% 30%, #96E8D233, transparent 70%), radial-gradient(60% 30% at 100% 26%, #F6B17A2a, transparent 70%)` }} />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '54px 22px 34px' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={() => close()} aria-label={tr('Lukk', 'Close')} className="vibe-press" style={{ width: 40, height: 40, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center',
            background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', boxShadow: '0 10px 20px -8px rgba(110,100,190,.6), 0 2px 5px rgba(20,28,48,.14), inset 0 1.5px 0 #fff, inset 0 -3px 6px rgba(120,110,170,.16)', ...frRise(.1) }}>
            <Icon name="x" size={18} color="var(--fi-back-ink, var(--ink))" /></button>
        </div>

        {/* hake i glassdome — lander, streken tegnes, glorien puster */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: -4 }}>
          <div style={{ position: 'relative', width: 104, height: 104, animation: `frLand 1s ${FR_EASE} .15s both` }}>
            <span aria-hidden style={{ position: 'absolute', inset: -22, borderRadius: '50%', background: `radial-gradient(circle, ${FR_V}55, #96E8D222 55%, transparent 72%)`, animation: `frBreathe 7s ${FR_EASE} 1.2s infinite` }} />
            {kind === 'breath' && [0, 1].map(j => <span key={j} aria-hidden style={{ position: 'absolute', inset: -8 - j * 10, borderRadius: '50%', border: `1.5px solid ${FR_V}${j ? '26' : '44'}`, animation: `frBreathRing 10s ${FR_EASE} ${1 + j * .25}s infinite` }} />)}
            <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', padding: 1.5, background: 'conic-gradient(from 0deg, #96E8D2, #B6D4F4, #C0B0F5, #E6B7E0, #F6B17A, #96E8D2)', WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', maskComposite: 'exclude', opacity: .8 }} />
            <span style={{ position: 'absolute', inset: 5, borderRadius: '50%', display: 'grid', placeItems: 'center',
              background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
              boxShadow: `0 24px 40px -16px ${FR_V}cc, 0 6px 14px rgba(43,42,106,.16), inset 0 2px 0 #fff, inset 0 -6px 12px ${FR_V}26` }}>
              {kind === 'breath' && <span aria-hidden style={{ position: 'absolute', inset: 18, borderRadius: '50%', background: 'radial-gradient(circle, #96E8D255, #C0B0F533 55%, transparent 72%)', animation: `frBreathRing 10s ${FR_EASE} 1s infinite` }} />}
              {kind === 'sound'
                ? <span style={{ display: 'flex', alignItems: 'center', gap: 4, height: 34, animation: `frSettle 2.6s ${FR_EASE} 1.4s both` }}>
                    {[14, 24, 32, 22, 12].map((h, j) => <span key={j} style={{ width: 4.5, height: h, borderRadius: 3, background: 'linear-gradient(180deg, #D993C8, #8E6FD0 55%, #6FC7C0)', transformOrigin: '50% 50%', animation: `frEq ${1.5 + j * .23}s ${FR_EASE} ${.6 + j * .08}s infinite` }} />)}</span>
                : <svg viewBox="0 0 48 48" width="46" height="46" fill="none" style={{ position: 'relative' }}><defs><linearGradient id="frChk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6FC7C0" /><stop offset=".55" stopColor={FR_V} /><stop offset="1" stopColor="#D993C8" /></linearGradient></defs>
                <path d="M12 25.5l8 8L36.5 16" stroke="url(#frChk)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 40, strokeDashoffset: 40, animation: `frDraw .9s ${FR_EASE} .75s forwards` }} /></svg>}
            </span>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: 1.05, color: 'var(--ink)', letterSpacing: '-.01em', whiteSpace: 'nowrap', ...frRise(.35) }}>{tr(K.t[0], K.t[1])}</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 600, color: FR_V, marginTop: 8, whiteSpace: 'nowrap', ...frRise(.42) }}>{tr(`Så bra, ${name || 'deg'}!`, `Well done, ${name || 'you'}!`)}</div>
          <p style={{ margin: '12px auto 0', maxWidth: 260, fontFamily: 'var(--font-ui)', fontSize: 14, lineHeight: 1.5, color: 'var(--ink-2)', textWrap: 'pretty', ...frRise(.5) }}>
            {feel ? tr('Takk. Vi husker det til neste gang.', 'Thanks. We will remember that next time.') : tr(K.p[0], K.p[1])}</p>
          {title && <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)', marginTop: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', ...frRise(.5) }}>{title}</div>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 10, marginTop: 18 }}>
          {K.feel.map((f, i) => <FrFeel key={f.k} f={f} on={feel === f.k} onClick={() => setFeel(v => v === f.k ? null : f.k)} delay={.56 + i * .06} />)}
        </div>

        <button onClick={() => setSaved(v => !v)} className="vibe-press" style={{ width: '100%', height: 52, marginTop: 18, borderRadius: 'var(--r-pill)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
          background: 'var(--grad-brand)', color: 'var(--on-brand, #fff)', fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 600, whiteSpace: 'nowrap',
          boxShadow: `0 18px 32px -14px ${FR_V}, 0 6px 14px -6px rgba(43,42,106,.35), inset 0 1.5px 0 rgba(255,255,255,.5), inset 0 -3px 6px rgba(60,40,120,.18)`, ...frRise(.76) }}>
          <span key={saved ? 's' : 'n'} style={{ display: 'grid', animation: saved ? `frPop .6s ${FR_EASE}` : 'none' }}><Icon name={saved ? 'check' : 'bookmark'} size={18} /></span>
          {saved ? tr('Lagret i biblioteket', 'Saved to library') : tr(K.save[0], K.save[1])}</button>
        <button onClick={() => close(K.exDest ? () => nav && nav(K.exDest) : onExplore)} className="vibe-press" style={{ width: '100%', height: 48, marginTop: 10, borderRadius: 'var(--r-pill)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          background: 'color-mix(in srgb, var(--surface) 80%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid var(--fi-rim)',
          fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap',
          boxShadow: '0 18px 30px -18px rgba(110,100,190,.6), 0 8px 16px -10px rgba(16,28,60,.26), inset 0 1.5px 0 var(--fi-hi), inset 0 -2px 4px var(--fi-lo)', ...frRise(.82) }}>
          <Icon name={K.exIc} size={16} color="var(--ink-2)" />{tr(K.ex[0], K.ex[1])}</button>

        {window.FacNextStep && <FacNextStep session={session} title={title} close={close} nav={nav} head={H} rise={frRise(.86)} />}
        {more && <div style={{ marginTop: 26, ...frRise(.9) }}>
          <div style={H}>{tr(K.more[0], K.more[1])}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {more.map(x => <FiRow key={x.id} scene={x.scene} thumb={58} title={x.t} sub={x.sub} meta={x.meta} onClick={() => close(x.go)} right={<span style={{ marginRight: 4 }}><FiPlay size={32} it={window.facOn && facOn() ? (kind === 'sound' ? facSound(x.id) : kind === 'breath' ? facBreath(x.id) : null) : null} /></span>} />)}
          </div>
        </div>}

        {!more && l && <div style={{ marginTop: 26, ...frRise(.9) }}>
          <div style={H}>{tr('Neste live-økt', 'Next live session')}</div>
          <div onClick={() => close(() => nav && nav('livecourse', { id: l.id }))} className="vibe-press" style={frCard()}>
            <div style={{ position: 'relative', height: 86, borderRadius: 18, overflow: 'hidden', display: 'flex', alignItems: 'center', boxShadow: '0 10px 18px -8px rgba(8,14,30,.6)' }}>
              <Photo scene={l.scene} kenburns style={{ position: 'absolute', inset: 0 }} />
              {frGloss(18)}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(8,12,24,.86) 0%, rgba(8,12,24,.6) 55%, rgba(8,12,24,.1) 100%)' }} />
              <div style={{ position: 'relative', padding: '0 14px', color: '#fff', flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, lineHeight: 1.1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{lTitle}{first ? ' ' + tr('med', 'with') + ' ' + first : ''}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'rgba(255,255,255,.84)', marginTop: 4, whiteSpace: 'nowrap' }}>{lDate} · {l.time}</div>
              </div>
              <span style={{ position: 'relative', marginRight: 12, width: 34, height: 34, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.22)', border: '1px solid rgba(255,255,255,.4)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }}><Icon name="chevron-right" size={16} color="#fff" /></span>
            </div>
          </div>
        </div>}

        {I && <div style={{ marginTop: 24, ...frRise(.98) }}>
          <div style={H}>{tr('Bli kjent med fagpersonen', 'Meet the expert')}</div>
          <div onClick={() => close(() => nav && nav('instructor', I))} className="vibe-press" style={{ ...frCard(), padding: 12, display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ position: 'relative', width: 78, height: 78, flex: '0 0 auto', borderRadius: '50%', padding: 4,
              background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', boxShadow: `0 14px 24px -10px ${FR_V}aa, 0 3px 7px rgba(43,42,106,.16), inset 0 1.5px 0 #fff` }}>
              <span style={{ position: 'relative', display: 'block', width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden' }}><Photo scene={I.scene} kenburns style={{ position: 'absolute', inset: 0 }} />{frGloss('50%')}</span>
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{I.name}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, lineHeight: 1.45, color: 'var(--ink-2)', marginTop: 3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{bio}</div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 7, fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, color: FR_V, whiteSpace: 'nowrap' }}>{tr(`Les mer om ${first}`, `Read more about ${first}`)}<Icon name="arrow-right" size={14} color={FR_V} /></div>
            </div>
          </div>
        </div>}
      </div>
    </div>
  );
}
(() => {
  const old = document.getElementById('fr-kf'); if (old) old.remove();
  const s = document.createElement('style'); s.id = 'fr-kf';
  s.textContent = '@keyframes frIn{0%{opacity:0;transform:translateY(48px)}100%{opacity:1;transform:none}}'
    + '@keyframes frSink{from{opacity:1;transform:none}to{opacity:0;transform:translateY(40px)}}'
    + '@keyframes frRise{0%{opacity:0;transform:translateY(18px) scale(.98)}70%{opacity:1;transform:translateY(-2px) scale(1.003)}100%{opacity:1;transform:none}}'
    + '@keyframes frLand{0%{opacity:0;transform:translateY(-26px) scale(.6)}70%{opacity:1;transform:translateY(3px) scale(1.05)}100%{opacity:1;transform:none}}'
    + '@keyframes frDraw{to{stroke-dashoffset:0}}'
    + '@keyframes frPop{0%{transform:scale(.6)}45%{transform:scale(1.3) rotate(-8deg)}100%{transform:scale(1)}}'
    + '@keyframes frRing{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(1.7)}}'
    + '@keyframes frBreathe{0%,100%{transform:scale(.94);opacity:.75}45%{transform:scale(1.08);opacity:1}}'
    + '@keyframes frBreathRing{0%,100%{transform:scale(.92);opacity:.55}50%{transform:scale(1.12);opacity:1}}'
    + '@keyframes frEq{0%,100%{transform:scaleY(.4)}50%{transform:scaleY(1)}}'
    + '@keyframes frSettle{from{transform:scaleY(1)}to{transform:scaleY(.5)}}'
    + '@media (prefers-reduced-motion: reduce){[style*="frRise"],[style*="frLand"],[style*="frPop"],[style*="frRing"],[style*="frBreathe"],[style*="frBreathRing"],[style*="frEq"],[style*="frSettle"],[style*="frIn"]{animation:none!important}[style*="frDraw"]{animation:none!important;stroke-dashoffset:0!important}}';
  document.head.appendChild(s);
})();
Object.assign(window, { FiRatePopup });
