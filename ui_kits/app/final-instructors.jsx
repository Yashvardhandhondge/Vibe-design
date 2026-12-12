/* VIBE Final — Fagpersoner (liste) + Fagperson-bio. Glassrader med 3D-pop, portretter i glassramme, trinnvis ankomst. */
const FIP_EASE = 'cubic-bezier(.42,0,.18,1)';
const fipC = (g) => (window.FU_GENRE_ACCENT && FU_GENRE_ACCENT[g]) || 'var(--brand-violet)';
const fipMix = (c, p) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
const fipRise = (d) => ({ animation: `fipRise .75s ${FIP_EASE} ${d}s both` });
const fipGloss = (r) => <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: r, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,.18), transparent 45%)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.5), inset 0 0 0 1px rgba(255,255,255,.14)' }} />;
const fipCard = (c) => ({ position: 'relative', cursor: 'pointer', borderRadius: 24, padding: 7,
  background: 'color-mix(in srgb, var(--surface) 70%, transparent)', backdropFilter: 'blur(16px) saturate(1.35)', WebkitBackdropFilter: 'blur(16px) saturate(1.35)', border: '1px solid rgba(255,255,255,.75)',
  boxShadow: `0 24px 40px -20px ${fipMix(c, 62)}, 0 10px 20px -12px rgba(16,28,60,.32), 0 2px 5px rgba(16,28,60,.08), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -2px 4px rgba(120,150,200,.14)` });
const fipDome = (c, s) => ({ width: s, height: s, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
  background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)',
  boxShadow: `0 8px 16px -6px ${fipMix(c, 60)}, 0 2px 4px rgba(20,28,48,.14), inset 0 1.5px 0 #fff, inset 0 -2px 5px ${fipMix(c, 20)}` });
const FIP_SPEC_IC = { 'Coherence-pust': 'wind', 'Morgenrutine': 'sunrise', 'Stressmestring': 'shield', 'Vinyasa': 'waves', 'Yin': 'moon', 'Mobilitet': 'move', 'Yoga nidra': 'bed', 'Innsovning': 'moon-star', 'Nattlytt': 'headphones', 'Syngeskåler': 'bell', '432 Hz': 'audio-lines', 'Lydbad': 'waves', 'Energiøkter': 'zap', 'Isbad': 'snowflake', 'Mindfulness': 'flower-2', 'Nærvær': 'eye', 'Takknemlighet': 'heart' };
const fipTags = (i) => i.specialties.map(fSpec).join(' · ');

/* portrett i glassramme */
function FipPortrait({ i, size = 92, radius = 20 }) {
  const c = fipC(i.genre);
  return (
    <span style={{ position: 'relative', width: size, height: size, flex: '0 0 auto', marginTop: -10, marginBottom: -2, marginLeft: -2, transform: 'translateY(-4px)' }}>
      <span aria-hidden style={{ position: 'absolute', left: '12%', right: '12%', bottom: -10, height: 18, borderRadius: '50%', background: fipMix(c, 55), filter: 'blur(10px)', pointerEvents: 'none' }} />
      <span style={{ position: 'absolute', inset: 0, borderRadius: radius, overflow: 'hidden', border: '2px solid rgba(255,255,255,.9)',
        boxShadow: `0 22px 30px -12px ${fipMix(c, 85)}, 0 10px 16px -8px rgba(8,14,30,.42), 0 2px 4px rgba(8,14,30,.18), 0 0 0 1px rgba(255,255,255,.35)` }}>
        <Photo scene={i.scene || 'forest'} kenburns style={{ position: 'absolute', inset: 0 }} />
        <span aria-hidden className="nh-sweep" style={{ position: 'absolute', top: '-20%', bottom: '-20%', width: '45%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.32), transparent)', pointerEvents: 'none' }} />
        {fipGloss(radius - 2)}</span></span>
  );
}

function FiInstructors({ nav, onBack }) {
  const go = nav || (() => {});
  const [g, setG] = React.useState(null);
  const list = FU_INSTRUCTORS.filter(i => !g || i.genre === g);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <span aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(70% 30% at 50% 0%, rgba(192,176,245,.3), transparent 70%)' }} />
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 20px 110px' }}>
        <div style={fipRise(0)}><FiTopBar title={tr('Fagpersoner', 'Experts')} onBack={onBack} /></div>
        <div className="vibe-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', margin: '14px -20px 0', padding: '6px 20px 14px', ...fipRise(.06) }}>
          <FChip small on={!g} onClick={() => setG(null)}>{tr('Alle', 'All')}</FChip>
          {FU_GENRES.filter(x => !['Yoga', 'Energi', 'Lyd'].includes(x)).map(x => <FChip key={x} small on={g === x} onClick={() => setG(g === x ? null : x)}>{fGenre(x)}</FChip>)}
        </div>
        <div key={g || 'all'} style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 4 }}>
          {list.map((i, k) => (
            <div key={i.id} onClick={() => go('instructor', { id: i.id })} className="vibe-press" role="button" tabIndex={0} style={{ ...fipCard(fipC(i.genre)), display: 'flex', alignItems: 'center', gap: 14, marginTop: k ? 6 : 10, ...fipRise(.1 + k * .05) }}>
              <FipPortrait i={i} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, lineHeight: 1.15, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{i.name}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, lineHeight: 1.4, color: 'var(--ink-2)', marginTop: 3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{fipTags(i)}</div>
              </div>
              <span style={{ ...fipDome(fipC(i.genre), 30), marginRight: 4 }}><Icon name="chevron-right" size={15} color="var(--ink-2)" /></span>
            </div>
          ))}
          {!list.length && <div style={{ textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)', marginTop: 30 }}>{tr('Ingen fagpersoner i denne kategorien ennå.', 'No experts in this category yet.')}</div>}
        </div>
      </div>
    </div>
  );
}

function FiInstrBio({ instr = {}, nav, onBack, member, onJoin }) {
  const go = nav || (() => {});
  const i = FU_INSTR(instr.id);
  const c = fipC(i.genre);
  const first = i.name.split(' ')[0];
  const [fav, setFav] = React.useState(false);
  const [joined, setJoined] = React.useState({});
  const [sy, setSy] = React.useState(0);
  const raf = React.useRef(0);
  const onScroll = (e) => { const t = e.currentTarget.scrollTop; cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(() => setSy(t)); };
  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const lives = (typeof FU_LIVE !== 'undefined' ? FU_LIVE : []).filter(l => l.instr === i.id && l.status !== 'recorded');
  const HERO = 250;
  const puck = { width: 42, height: 42, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', background: 'linear-gradient(180deg, rgba(255,255,255,.78), rgba(243,240,249,.62))', backdropFilter: 'blur(18px) saturate(1.6)', WebkitBackdropFilter: 'blur(18px) saturate(1.6)', border: '1px solid rgba(255,255,255,.85)', boxShadow: '0 12px 24px -8px rgba(8,14,30,.5), 0 2px 5px rgba(20,28,48,.16), inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -3px 6px rgba(120,110,170,.14)' };
  const openVid = (v) => (v.ex && !member) ? (onJoin && onJoin()) : go('video', { title: fVid(v.t), scene: v.scene, cat: v.genre, dur: v.dur, instr: i.name, role: i.role });
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      {/* hero — parallakse og myk utfasing mot innholdet */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: HERO + 40, overflow: 'hidden', borderRadius: '0 0 36px 36px', boxShadow: `0 30px 50px -24px ${fipMix(c, 70)}`, transform: `translateY(${-sy * .45}px)`, opacity: Math.max(0, 1 - sy / 320) }}>
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${1 + Math.max(0, -sy) / 400})`, animation: `fipHero 1.1s ${FIP_EASE} both` }}><Photo scene={i.scene || 'forest'} kenburns style={{ position: 'absolute', inset: 0 }} /></div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(8,12,24,.3), transparent 32%, transparent 62%, rgba(8,12,24,.22))' }} />
      </div>
      <div style={{ position: 'absolute', top: 54, left: 20, right: 20, zIndex: 4, display: 'flex', justifyContent: 'space-between', ...fipRise(.1) }}>
        <button onClick={onBack} aria-label={tr('Tilbake', 'Back')} className="vibe-press" style={puck}><Icon name="chevron-left" size={20} color="var(--fi-back-ink, var(--ink))" /></button>
        <button onClick={() => setFav(v => !v)} aria-label={tr('Favoritt', 'Favourite')} className="vibe-press" style={puck}>
          <span key={fav ? 'on' : 'off'} style={{ display: 'grid', animation: fav ? `fipPop .6s ${FIP_EASE}` : 'none' }}>
            <svg viewBox="0 0 24 24" width="19" height="19" fill={fav ? '#D6457F' : 'none'} stroke={fav ? '#D6457F' : 'var(--ink)'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg></span></button>
      </div>

      <div className="vibe-scroll" onScroll={onScroll} style={{ position: 'absolute', inset: 0, overflowY: 'auto', zIndex: 2, paddingBottom: 110 }}>
        <div style={{ height: HERO + 62 }} />
        <div style={{ padding: '0 16px' }}>
          {/* identitetskort — glass med 3D-pop, samme språk som listen */}
          <div style={{ padding: '0 4px', ...fipRise(.16) }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, lineHeight: 1.08, color: 'var(--ink)', letterSpacing: '-.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{i.name}</div>
                <div style={{ marginTop: 6, fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{fRole(i.role).replace(/^./, s => s.toUpperCase())}{i.city ? ' · ' + i.city : ''}</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14 }}>
              {i.specialties.map((x, k) => <span key={x} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap', fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 500, color: 'var(--ink-2)', padding: '6px 12px 6px 10px', borderRadius: 'var(--r-pill)',
                background: 'rgba(255,255,255,.62)', border: '1px solid rgba(255,255,255,.85)', boxShadow: `0 6px 12px -8px ${fipMix(c, 60)}, inset 0 1px 0 #fff`, ...fipRise(.26 + k * .04) }}><Icon name={FIP_SPEC_IC[x] || 'sparkles'} size={13} color={c} />{fSpec(x)}</span>)}
            </div>
          </div>
          {/* bio — rett på bakgrunnen: sitat med gradientstrek, så brødtekst */}
          <div style={{ marginTop: 24, padding: '0 4px', ...fipRise(.36) }}>
            {i.quote && <div style={{ position: 'relative', paddingLeft: 18 }}>
              <span aria-hidden style={{ position: 'absolute', left: 0, top: 4, bottom: 4, width: 3, borderRadius: 3, background: 'linear-gradient(180deg, #96E8D2, #C0B0F5 50%, #F6B17A)', boxShadow: `0 0 12px ${fipMix(c, 60)}`, transformOrigin: 'top', animation: `fipLine 1s ${FIP_EASE} .5s both` }} />
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, lineHeight: 1.32, color: 'var(--ink)', letterSpacing: '-.005em', textWrap: 'balance' }}>«{(typeof fQuote === 'function' ? fQuote(i) : i.quote).replace(/^./, s => s.toUpperCase())}»</div>
              <div style={{ marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>— {first}</div>
            </div>}
            <p style={{ margin: '20px 0 0', fontFamily: 'var(--font-ui)', fontSize: 14.5, lineHeight: 1.7, color: 'var(--ink-2)', textWrap: 'pretty' }}>{fBio(i)}</p>
          </div>
        </div>
        <div style={{ padding: '0 20px' }}>

          {lives.length > 0 && <div style={fipRise(.42)}>
            <FiHead action={tr('Se alle', 'See all')} onAction={() => go('liveall', {})}>{tr(`Live events med ${first}`, `Live events with ${first}`)}</FiHead>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {lives.map(l => {
                const on = !!joined[l.id];
                return (
                  <div key={l.id} onClick={() => go('livecourse', { id: l.id })} className="vibe-press" role="button" tabIndex={0} style={{ ...fipCard(c), display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ position: 'relative', width: 84, height: 60, borderRadius: 16, overflow: 'hidden', flex: '0 0 auto', boxShadow: '0 10px 18px -8px rgba(8,14,30,.55)' }}>
                      <Photo scene={l.scene} kenburns style={{ position: 'absolute', inset: 0 }} />{fipGloss(16)}
                      {l.status === 'live' && <span style={{ position: 'absolute', left: 6, top: 6, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 7px', borderRadius: 'var(--r-pill)', background: 'rgba(214,69,80,.92)', fontFamily: 'var(--font-ui)', fontSize: 9.5, fontWeight: 700, color: '#fff', letterSpacing: '.06em' }}>LIVE</span>}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{fuLiveTitle(l)}</div>
                      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', marginTop: 3, whiteSpace: 'nowrap' }}>{fuLiveDate(l)}{l.time ? ' · ' + l.time : ''}</div>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); setJoined(s => ({ ...s, [l.id]: !s[l.id] })); }} className="vibe-press" style={{ flex: '0 0 auto', marginRight: 2, border: 'none', cursor: 'pointer', height: 34, padding: '0 13px', borderRadius: 'var(--r-pill)', display: 'inline-flex', alignItems: 'center', gap: 5,
                      fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap', transition: `all .45s ${FIP_EASE}`,
                      ...(on ? { background: 'var(--grad-brand)', color: '#fff', boxShadow: '0 10px 20px -8px rgba(142,111,208,.8), inset 0 1px 0 rgba(255,255,255,.45)' }
                        : { background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, #F3F0F9 52%, #E2DCF0 100%)', color: 'var(--ink)', boxShadow: `0 8px 16px -8px ${fipMix(c, 70)}, inset 0 1.5px 0 #fff, inset 0 -2px 4px ${fipMix(c, 16)}` }) }}>
                      {on && <span style={{ display: 'grid', animation: `fipPop .6s ${FIP_EASE}` }}><Icon name="check" size={13} color="#fff" /></span>}
                      {on ? tr('Påmeldt', 'Joined') : tr('Meld deg på', 'Sign up')}</button>
                  </div>
                );
              })}
            </div>
          </div>}

          <div style={fipRise(.5)}>
            <FiHead>{tr(`Alle økter med ${first}`, `All sessions with ${first}`)}</FiHead>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {i.videos.map((v, k) => (
                <div key={k} onClick={() => openVid(v)} className="vibe-press" role="button" tabIndex={0} style={{ ...fipCard(fipC(v.genre)), display: 'flex', alignItems: 'center', gap: 12, ...fipRise(.54 + k * .05) }}>
                  <span style={{ position: 'relative', width: 84, height: 56, borderRadius: 15, overflow: 'hidden', flex: '0 0 auto', boxShadow: '0 10px 18px -8px rgba(8,14,30,.55)' }}>
                    <Photo scene={v.scene} style={{ position: 'absolute', inset: 0 }} />{fipGloss(15)}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{fVid(v.t)}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', marginTop: 3, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 5 }}>{fGenre(v.genre)} · {v.dur}{v.ex && !member && <Icon name="lock" size={11} color="var(--ink-3)" />}</div>
                  </div>
                  <span style={{ marginRight: 4 }}><FiPlay size={34} c={fipC(v.genre)} /></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
(() => {
  const old = document.getElementById('fip-kf'); if (old) old.remove();
  const s = document.createElement('style'); s.id = 'fip-kf';
  s.textContent = '@keyframes fipRise{0%{opacity:0;transform:translateY(16px) scale(.985)}70%{opacity:1;transform:translateY(-2px) scale(1.002)}100%{opacity:1;transform:none}}'
    + '@keyframes fipHero{from{opacity:0;transform:scale(1.08)}to{opacity:1;transform:none}}'
    + '@keyframes fipLine{from{transform:scaleY(0);opacity:0}to{transform:none;opacity:1}}' + '@keyframes fipPop{0%{transform:scale(.6)}45%{transform:scale(1.3) rotate(-8deg)}100%{transform:scale(1)}}'
    + '@media (prefers-reduced-motion: reduce){[style*="fipRise"],[style*="fipHero"],[style*="fipPop"],[style*="fipLine"]{animation:none!important}}';
  document.head.appendChild(s);
})();
Object.assign(window, { FiInstructors, FiInstrBio });
