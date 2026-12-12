/* VIBE Final — Vilkår og personvern.
   A. FlConsent — godkjenningsskjermen (første gang, over innloggingen)
   B. FlHub     — samleskjermen (lesemodus)
   C/D. FlDoc   — lesesidene «Vilkår for bruk» og «Personvernerklæring»
   FlFlow holder flyten (egen liten stakk med myke overganger). FlFooter er bunnteksten, FlSafety sikkerhetslinjen på øvelser.
   Den juridiske teksten står ordrett og kun på norsk. Tweaks leses fra window.FT_TW: termsAccepted (Nei/Ja), draftMode (Av/På). */
const FL_MAIL = 'malin@vibe.no';
const FL_DATE = '12. november 2026';
const FL_SAFETY = 'Ta det i ditt eget tempo. Stopp hvis du kjenner deg uvel.';
const FL_E = { mail: true };                                   // e-postadressen, vist som lenke
const FL_PV = { doc: 'privacy', t: 'Personvernerklæringen' };  // lenken som erstatter [lenke] i kilden
const FL_HEALTH = 'Hvis VIBE ber om opplysninger om helsen din, gjør vi det bare med ditt uttrykkelige samtykke, og du kan trekke det tilbake når du vil.';
/* h = overskrift · p = avsnitt (streng, eller biter: streng · FL_E · FL_PV) · list = punktliste · draft = vises kun i utkast-modus · note = intern utkastmerknad */
const FL_TERMS = [
  { h: 'Velkommen til VIBE', p: ['Fint at du er her. VIBE er laget for å gi deg små pauser med mer ro, fokus og energi i hverdagen. Her forklarer vi på enkelt språk hvordan vi og du bruker VIBE sammen. Når du går videre, bekrefter du at du har lest og er enig i dette.'] },
  { h: 'Hvem vi er', p: [['VIBE lages av Vibe Helse AS, org.nr. 937 442 912, Fridtjof Nansens vei 19, 0369 Oslo. Spørsmål? Skriv til oss på ', FL_E, '. Vi svarer gjerne.']] },
  { h: 'Hva VIBE er', p: ['VIBE er en velværetjeneste med øvelser og innhold for ro, fokus, energi, søvn og bevegelse. Bruk det som inspirasjon og som en støtte til dine egne rutiner.',
    'VIBE erstatter ikke lege eller annet helsepersonell. Vi stiller ikke diagnoser, og vi lover ingen bestemte helseeffekter. Trenger du medisinsk hjelp, er legen din riktig sted å gå.'] },
  { h: 'Ta vare på deg selv', p: ['Du kjenner kroppen din best. Derfor ber vi deg om dette:'], list: [
    'Du må være 18 år eller eldre.',
    'Øvelsene er laget for friske voksne. Har du en sykdom eller helsetilstand, er gravid eller er usikker på om en øvelse passer for deg, er det lurt å snakke med legen din først.',
    'Gjør øvelsene et trygt sted, ikke mens du kjører eller er i vann.',
    'Kjenner du deg uvel (for eksempel svimmel, tung pust eller ubehag), stopper du bare og hviler. Ved akutt sykdom: ring 113.',
    'Du bestemmer selv farten. Det er helt i orden å gjøre mindre.'] },
  { h: 'Din konto', p: ['Hold innloggingen din for deg selv, og gi oss riktige opplysninger. Tilgangen er personlig og kan ikke deles eller brukes kommersielt uten avtale med oss. Misbruk kan føre til at vi må stenge tilgangen.'] },
  { h: 'Innholdet vårt', p: ['Øvelsene, lydene, videoene, tekstene og designet tilhører Vibe Helse AS eller våre samarbeidspartnere. Du får bruke dem fritt i appen til eget bruk. Vi ber deg la være å kopiere, spille inn, dele eller selge dem.'] },
  { h: 'Din tilbakemelding', p: ['Vi setter stor pris på det du forteller oss, og bruker det til å gjøre VIBE bedre. Vi siterer deg bare hvis du har sagt ja, og da anonymt med mindre du ønsker noe annet.'] },
  { h: 'Personvern', p: [['Dine opplysninger er dine. Vi behandler dem i tråd med GDPR og norsk lov, og Vibe Helse AS er behandlingsansvarlig. ', FL_PV, ' vår forklarer hva vi samler inn, hvorfor, hvor lenge vi lagrer det, hvem vi deler det med, og hvilke rettigheter du har. Du kan når som helst be om innsyn, retting eller sletting hos ', FL_E, '.'], FL_HEALTH] },
  { h: 'Abonnement og betaling', draft: true, note: 'Fylles ut når betalte tjenester lanseres: pris, betalingsmåte, fornyelse, angrerett og oppsigelse. Dine rettigheter som forbruker etter norsk lov gjelder uansett.' },
  { h: 'Når noe ikke går som det skal', p: ['VIBE er i stadig utvikling, og noen ganger kan det være feil eller pauser i tjenesten. Si gjerne fra, så fikser vi det. Dine rettigheter som forbruker etter norsk lov gjelder fullt ut. Vi er ikke ansvarlige for tap som oppstår fordi sikkerhetsinformasjonen i appen ikke er fulgt, eller fordi du ikke har snakket med lege når du hadde grunn til det.'] },
  { h: 'Pilot- og testversjoner', p: ['Prøver du en pilot- eller betaversjon, kan ting endre seg og feil dukke opp. Du kan når som helst slutte å bruke den, og tilbakemeldingen din hjelper oss mye.'] },
  { h: 'Hvis vilkårene endres', p: ['Vi kan oppdatere vilkårene. Er endringene viktige, gir vi deg beskjed i appen eller på e-post, og ber om ny bekreftelse når loven krever det.'] },
  { h: 'Lov og uenighet', p: ['Norsk rett gjelder. Skulle vi bli uenige, kan du ta saken til Forbrukertilsynet, Forbrukerrådet eller de ordinære domstolene. Vibe Helse AS har Oslo tingrett som verneting, men det tar ikke fra deg retten som forbruker til å bringe saken inn for domstolen der du bor.'] },
];
/* den fulle erklæringen limes inn her senere, med samme oppbygning som vilkårene (h · p · list) */
const FL_PRIVACY = [
  { h: 'Personvern', p: [['Dine opplysninger er dine. Vi behandler dem i tråd med GDPR og norsk lov, og Vibe Helse AS er behandlingsansvarlig. Du kan når som helst be om innsyn, retting eller sletting hos ', FL_E, '.'], FL_HEALTH] },
  { draft: true, note: 'Full personvernerklæring settes inn her: hva vi samler inn, hvorfor, hvor lenge vi lagrer det, hvem vi deler det med, og hvilke rettigheter du har.' },
];
const FL_TITLE = { terms: 'Vilkår for bruk', privacy: 'Personvernerklæring' };

const flT = (s) => tr(s, s);   // grensesnittet her er norsk i begge språkvalg (juridisk tekst oversettes ikke)
const flTw = () => (typeof window !== 'undefined' && window.FT_TW) || {};
const flDraft = () => flTw().draftMode === 'På';
const flAccepted = () => flTw().termsAccepted === 'Ja';
const flReduce = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FL_EASE = 'cubic-bezier(.42,0,.18,1)';
const flRise = (d) => flReduce() ? {} : { animation: `flRise .75s ${FL_EASE} ${d}s both` };
const flLink = { color: 'var(--ft-ic)', fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: 3, textDecorationColor: 'color-mix(in srgb, var(--ft-ic) 45%, transparent)', cursor: 'pointer' };
/* myk rulling med pustetempo (egen rAF-tween: jevn varighet, ingen hakking i skalert forhåndsvisning) */
const flEase = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const flStop = (el) => { if (el && el.__flG) { cancelAnimationFrame(el.__flG); el.__flG = 0; } };
function flGlide(el, prop, to, done) {
  flStop(el); const max = prop === 'scrollTop' ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
  const from = el[prop], d = Math.max(0, Math.min(max, to)) - from;
  if (flReduce() || Math.abs(d) < 1) { el[prop] = from + d; done && done(); return; }
  const dur = Math.min(950, 440 + Math.abs(d) * .28), t0 = performance.now();
  const step = (now) => { const t = Math.min(1, (now - t0) / dur); el[prop] = from + d * flEase(t); if (t < 1) el.__flG = requestAnimationFrame(step); else { el.__flG = 0; done && done(); } };
  el.__flG = requestAnimationFrame(step);
}
const flBody = { fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', textWrap: 'pretty' };

if (typeof document !== 'undefined' && !document.getElementById('fl-kf')) { const st = document.createElement('style'); st.id = 'fl-kf'; st.textContent =
  '@keyframes flRise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}' +
  '@keyframes flInFwd{from{opacity:0;transform:translate3d(26px,0,0)}to{opacity:1;transform:translate3d(0,0,0)}}@keyframes flInBack{from{opacity:0;transform:translate3d(-26px,0,0)}to{opacity:1;transform:translate3d(0,0,0)}}' +
  '.fl-chip{outline:none;-webkit-tap-highlight-color:transparent}.fl-chip:focus-visible>span{box-shadow:0 0 0 2px var(--surface),0 0 0 4px rgba(142,111,208,.55)!important}' +
  '@keyframes flOutFwd{from{opacity:1;transform:none}to{opacity:0;transform:translate3d(-16px,0,0)}}@keyframes flOutBack{from{opacity:1;transform:none}to{opacity:0;transform:translate3d(16px,0,0)}}' +
  '@keyframes flCoverIn{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}@keyframes flCoverOut{from{opacity:1}to{opacity:0}}' +
  '@keyframes flCheck{0%{opacity:0;transform:scale(.4)}60%{opacity:1;transform:scale(1.14)}100%{opacity:1;transform:none}}' +
  '@keyframes flOrbBreath{0%,100%{transform:scale(1)}43%{transform:scale(1.045)}}' +
  '@keyframes flHaloIn{from{opacity:0;transform:translate(-50%,-50%) scale(.6)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}';
  document.head.appendChild(st); }

/* topplinje: tilbakeknapp til venstre, tittel sentrert under statuslinjen (som FiTopBar, med plass til lange titler) */
function FlTop({ title, onBack }) {
  return (
    <div style={{ position: 'relative', boxSizing: 'border-box', minHeight: 98, padding: '54px 50px 0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', left: 0, top: 54 }}><BackBtn onClick={onBack} dark={false} /></div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--ink)', lineHeight: '28px', whiteSpace: 'nowrap' }}>{title}</div>
    </div>
  );
}
/* inngang til et dokument: glassrad med perlepuck */
function FlEntry({ icon, label, onClick }) {
  return (
    <button onClick={onClick} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 13, width: '100%', minHeight: 62, padding: '10px 14px 10px 11px', borderRadius: 22, cursor: 'pointer', textAlign: 'left', ...glass('auto'),
      background: 'var(--surface)', border: '1px solid var(--fi-rim)', boxShadow: '0 22px 40px -26px rgba(110,100,190,.42), 0 6px 16px -12px rgba(16,28,60,.14), inset 0 1.5px 0 var(--fi-hi)' }}>
      <FPuck icon={icon} c="#8E6FD0" size={38} iconSize={17} />
      <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{label}</span>
      <Icon name="chevron-right" size={17} color="var(--ink-3)" />
    </button>
  );
}

/* merket på godkjenningsskjermen: det offisielle VIBE-merket (FiMarkHD) lander i en glasskule som puster 3 s inn / 4 s ut, aurora-glorie og stille ringer bak. Trykk snurrer merket én runde. */
function FlHeroMark({ size = 96 }) {
  const reduce = flReduce();
  const api = React.useRef(null);
  const S = size * 2.5, tint = '#C0B0F5';
  const ring = (d) => ({ position: 'absolute', left: '50%', top: '50%', width: size, height: size, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,.75)', boxShadow: '0 0 14px rgba(192,176,245,.35)', pointerEvents: 'none',
    opacity: 0, animation: reduce ? 'none' : `foRing 7s ${FL_EASE} ${d}s infinite` });
  return (
    <div role="button" aria-label="VIBE" onClick={() => api.current && api.current.spin()} style={{ position: 'relative', width: size, height: size, cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}>
      <span aria-hidden style={{ position: 'absolute', left: '50%', top: '50%', width: S, height: S, borderRadius: '50%', pointerEvents: 'none', transform: 'translate(-50%,-50%)',
        background: 'radial-gradient(closest-side at 38% 42%, rgba(150,232,210,.42), transparent 70%), radial-gradient(closest-side at 64% 56%, rgba(230,183,224,.46), transparent 72%), radial-gradient(closest-side, rgba(192,176,245,.5), transparent 76%)',
        animation: reduce ? 'none' : `flHaloIn 1.8s ${FL_EASE} .3s both, foAurora 16s ease-in-out 2.1s infinite` }} />
      {[1.6, 5.1].map(d => <span key={d} aria-hidden style={ring(d)} />)}
      <div style={{ position: 'relative', width: size, height: size, animation: reduce ? 'none' : 'flOrbBreath 7s ease-in-out 1.8s infinite' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden',
          background: `radial-gradient(120% 120% at 30% 22%, rgba(255,255,255,.95) 0%, rgba(255,255,255,.5) 38%, transparent 62%), radial-gradient(90% 90% at 70% 86%, ${tint}88, transparent 70%), radial-gradient(circle at 50% 50%, rgba(246,248,254,.8), rgba(214,224,246,.5))`,
          boxShadow: `0 26px 50px -20px ${tint}cc, 0 8px 20px rgba(16,44,88,.16), inset 0 2px 0 rgba(255,255,255,.95), inset 0 -10px 22px ${tint}44, inset 0 0 0 1px rgba(255,255,255,.55)`,
          animation: reduce ? 'none' : `foOrbIn 1.4s cubic-bezier(.16,1,.3,1) .05s both` }}>
          <span style={{ position: 'absolute', left: '16%', top: '9%', width: '40%', height: '19%', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,255,255,.85), rgba(255,255,255,0))', transform: 'rotate(-18deg)' }} />
        </div>
        {typeof FiMarkHD !== 'undefined'
          ? <FiMarkHD size={size * .9} apiRef={api} reduce={reduce} style={{ position: 'absolute', left: size * .05, top: size * .05 }} />
          : <VvOrb size={size} state="recognize" warm={.35} />}
      </div>
    </div>
  );
}

/* A. godkjenningsskjermen */
function FlConsent({ checked, onToggle, onOpen, onContinue, onNotNow }) {
  const reduce = flReduce();
  const key = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); onToggle(); } };
  return (
    <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', overflowX: 'hidden' }}>
      <div style={{ minHeight: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', padding: '84px 24px 24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <FlHeroMark size={96} />
          <h1 style={{ margin: '30px 0 0', fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: 'var(--ink)', whiteSpace: 'nowrap', ...flRise(.45) }}>{flT('Velkommen til VIBE')}</h1>
          <p style={{ margin: '10px 0 0', maxWidth: 300, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', textWrap: 'pretty', ...flRise(.58) }}>{flT('Små pauser for mer ro, fokus og energi i hverdagen. I ditt eget tempo.')}</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 28 }}>
          <div style={flRise(.68)}><FlEntry icon="file-text" label={flT('Les vilkårene')} onClick={() => onOpen('terms')} /></div>
          <div style={flRise(.75)}><FlEntry icon="shield-check" label={flT('Les personvernerklæringen')} onClick={() => onOpen('privacy')} /></div>
        </div>
        {/* hele linjen slår avkrysningen av og på */}
        <div style={flRise(.82)}>
          <div role="checkbox" aria-checked={checked} tabIndex={0} onClick={onToggle} onKeyDown={key} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 13, minHeight: 56, marginTop: 14, padding: '8px 6px', borderRadius: 18, cursor: 'pointer', userSelect: 'none' }}>
            <span aria-hidden style={{ width: 28, height: 28, borderRadius: 10, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: checked ? 'var(--grad-brand)' : 'var(--surface)',
              boxShadow: checked ? '0 10px 20px -8px rgba(142,111,208,.8), inset 0 1px 0 rgba(255,255,255,.5)' : 'inset 0 0 0 1.5px color-mix(in srgb, var(--ink-3) 60%, transparent), inset 0 2px 4px rgba(16,28,60,.08)', transition: reduce ? 'none' : `box-shadow .5s ${FL_EASE}` }}>
              {checked && <span style={{ display: 'grid', animation: reduce ? 'none' : 'flCheck .5s cubic-bezier(.34,1.4,.5,1) both' }}><Icon name="check" size={16} color="var(--on-brand)" /></span>}
            </span>
            <span style={{ flex: 1, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink)', textWrap: 'pretty' }}>{flT('Jeg har lest og er enig i vilkårene og personvernerklæringen.')}</span>
          </div>
        </div>
        <div style={{ flex: 1, minHeight: 20 }} />
        <div style={flRise(.9)}>
          <button onClick={checked ? onContinue : undefined} disabled={!checked} aria-disabled={!checked} className={checked ? 'vibe-press' : ''} style={{ width: '100%', height: 54, border: 'none', borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px',
            color: 'var(--on-brand)', background: 'var(--grad-brand)', cursor: checked ? 'pointer' : 'default', opacity: checked ? 1 : .42, filter: checked ? 'none' : 'saturate(.55)', boxShadow: checked ? 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.45)' : 'none',
            transition: reduce ? 'none' : `opacity .6s ${FL_EASE}, box-shadow .6s ${FL_EASE}, filter .6s ${FL_EASE}` }}>{flT('Fortsett')}</button>
          <button onClick={onNotNow} className="vibe-press" style={{ width: '100%', minHeight: 44, marginTop: 6, border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)' }}>{flT('Ikke nå')}</button>
        </div>
      </div>
    </div>
  );
}

/* B. samleskjermen — lesemodus: to innganger, vanlig tilbake */
function FlHub({ onOpen, onBack }) {
  return (
    <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '0 22px 28px' }}>
      <div style={flRise(0)}><FlTop title={flT('Vilkår og personvern')} onBack={onBack} /></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 22 }}>
        <div style={flRise(.1)}><FlEntry icon="file-text" label={flT('Vilkår for bruk')} onClick={() => onOpen('terms')} /></div>
        <div style={flRise(.16)}><FlEntry icon="shield-check" label={flT('Personvernerklæring')} onClick={() => onOpen('privacy')} /></div>
      </div>
    </div>
  );
}

/* bunnteksten — lesesidene og profilen. «Personvern» og «Vilkår» åpner hver sin leseside. */
function FlFooter({ onOpen, style }) {
  const seg = { whiteSpace: 'nowrap' };
  const lk = (doc, t) => <a href="#" onClick={(e) => { e.preventDefault(); onOpen && onOpen(doc); }} style={{ ...flLink, fontWeight: 500, whiteSpace: 'nowrap', padding: '14px 3px', margin: '-14px -3px' }}>{t}</a>;
  return (
    <div style={{ textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', textWrap: 'balance', ...style }}>
      <span style={seg}>© VIBE 2026</span> · <span style={seg}>Vibe Helse AS</span> · <span style={seg}>Org.nr 937 442 912</span> · <span style={seg}>Fridtjof Nansens vei 19, 0369 Oslo</span> · {lk('privacy', 'Personvern')} · {lk('terms', 'Vilkår')}
    </div>
  );
}
/* sikkerhetslinjen på øvelser — samme ordlyd overalt, kan ikke lukkes */
function FlSafety({ light, align = 'center', style }) {
  return <div role="note" style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, textAlign: align, textWrap: 'balance', color: light ? 'rgba(255,255,255,.92)' : 'var(--ink-2)', textShadow: light ? '0 1px 8px rgba(6,10,22,.55)' : 'none', ...style }}>{flT(FL_SAFETY)}</div>;
}
function FlDraftNote({ children }) {
  return (
    <div role="note" style={{ marginTop: 12, padding: '12px 14px 13px', borderRadius: 16, background: 'color-mix(in srgb, #F6B17A 20%, var(--surface))', boxShadow: 'inset 0 0 0 1.5px color-mix(in srgb, #F6B17A 75%, transparent)' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', height: 20, padding: '0 9px', borderRadius: 999, background: '#F6B17A', color: '#3A2208', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', whiteSpace: 'nowrap' }}>{flT('Utkast · intern merknad')}</span>
      <div style={{ marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontStyle: 'normal', color: 'var(--ink)', textWrap: 'pretty' }}>{children}</div>
    </div>
  );
}
const flParts = (p, onDoc) => typeof p === 'string' ? p : p.map((x, i) => typeof x === 'string' ? x
  : x.mail ? <a key={i} href={'mailto:' + FL_MAIL} style={flLink}>{FL_MAIL}</a>
  : <a key={i} href="#" onClick={(e) => { e.preventDefault(); onDoc(x.doc); }} style={flLink}>{x.t}</a>);
/* posisjon i rullefeltet, uavhengig av skalering av telefonen i forhåndsvisningen */
const flTopOf = (el, n) => { const er = el.getBoundingClientRect(), k = (er.height / el.offsetHeight) || 1; return (n.getBoundingClientRect().top - er.top) / k + el.scrollTop; };

/* C/D. lesesiden — fast topplinje som toner mykt ut, seksjonene som piller (trykk glir dit, en mørk pille glir til den du leser) */
function FlDoc({ doc, onBack, onDoc, mem }) {
  const draft = flDraft(), reduce = flReduce();
  const secs = (doc === 'terms' ? FL_TERMS : FL_PRIVACY).filter(s => !s.draft || draft);
  const heads = secs.filter(s => s.h);
  const sc = React.useRef(null), hdr = React.useRef(null), chips = React.useRef(null), raf = React.useRef(0), lock = React.useRef(null), actR = React.useRef(0);
  const [act, setAct] = React.useState(0);
  const [ind, setInd] = React.useState(null);   // den rosa pillen som glir mellom seksjonene
  const [burst, setBurst] = React.useState({ i: -1, k: 0 });   // gnister ved trykk, som LnChip
  const press = (i) => { if (!reduce) setBurst(b => ({ i, k: b.k + 1 })); try { navigator.vibrate && navigator.vibrate(6); } catch (e) {} jump(i); };
  actR.current = act;
  const hdrH = () => (hdr.current ? hdr.current.offsetHeight - 16 : 0);   // minus den myke uttoningen nederst
  const measure = () => { raf.current = 0; const el = sc.current; if (!el) return;
    mem.current[doc] = el.scrollTop;
    if (lock.current != null) return setAct(lock.current);
    const max = el.scrollHeight - el.clientHeight, line = el.scrollTop + hdrH() + 28; let a = 0;
    el.querySelectorAll('[data-fl-sec]').forEach((n, i) => { if (flTopOf(el, n) <= line) a = i; });
    if (max > 0 && el.scrollTop >= max - 2) a = Math.max(0, heads.length - 1);
    setAct(a); };
  const onScroll = () => { if (!raf.current) raf.current = requestAnimationFrame(measure); };
  const release = () => { const el = sc.current; if (el && el.__flG) { flStop(el); lock.current = null; onScroll(); } };
  const place = (anim) => { const c = chips.current, b = c && c.querySelector('[data-fl-chip="' + actR.current + '"]'), s = b && b.firstChild; if (!s) return;
    setInd(p => ({ x: b.offsetLeft + s.offsetLeft, y: b.offsetTop + s.offsetTop, w: s.offsetWidth, h: s.offsetHeight, anim: anim && !!p })); };
  React.useLayoutEffect(() => { const el = sc.current; if (el && mem.current[doc]) el.scrollTop = mem.current[doc]; measure(); return () => { cancelAnimationFrame(raf.current); flStop(el); }; }, [draft]);
  React.useEffect(() => { document.fonts && document.fonts.ready.then(() => place(false)); }, []);
  React.useLayoutEffect(() => { place(true); const c = chips.current, b = c && c.querySelector('[data-fl-chip="' + act + '"]'); if (!b) return;
    const l = b.offsetLeft, r = l + b.offsetWidth, pad = 30;
    if (l < c.scrollLeft + pad) flGlide(c, 'scrollLeft', l - pad); else if (r > c.scrollLeft + c.clientWidth - pad) flGlide(c, 'scrollLeft', r - c.clientWidth + pad); }, [act, heads.length]);
  const jump = (i) => { const el = sc.current, n = el && el.querySelector('[data-fl-sec="' + i + '"]'); if (!n) return;
    lock.current = i; setAct(i);
    flGlide(el, 'scrollTop', flTopOf(el, n) - hdrH() - 16, () => { lock.current = null; onScroll(); }); };
  const glide = `cubic-bezier(.34,1.16,.5,1)`;
  const chip = (on) => ({ position: 'relative', overflow: 'hidden', display: 'inline-flex', alignItems: 'center', height: 34, padding: '0 14px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500,
    color: on ? 'var(--on-brand)' : 'var(--ink)', background: on ? 'transparent' : 'color-mix(in srgb, var(--surface) 70%, transparent)',
    boxShadow: on ? 'none' : '0 10px 20px -16px rgba(16,28,60,.32), inset 0 0 0 1px var(--fi-rim), inset 0 1.5px 0 var(--fi-hi)',
    transition: reduce ? 'none' : `background .5s ${FL_EASE}, color .45s ${FL_EASE} .08s, box-shadow .5s ${FL_EASE}` });
  const fadeX = 'linear-gradient(to right, transparent 0, #000 22px, #000 calc(100% - 22px), transparent 100%)';
  const fadeY = 'linear-gradient(to bottom, #000 calc(100% - 26px), transparent 100%)';
  return (
    <div ref={sc} onScroll={onScroll} onWheel={release} onTouchStart={release} onPointerDown={release} data-fl-scroll={doc} className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', scrollBehavior: 'auto' }}>
      <div ref={hdr} style={{ position: 'sticky', top: 0, zIndex: 5, padding: '0 22px 16px', marginBottom: -16,
        background: 'linear-gradient(to bottom, color-mix(in srgb, var(--cream) 95%, transparent) 0%, color-mix(in srgb, var(--cream) 88%, transparent) 70%, color-mix(in srgb, var(--cream) 0%, transparent) 100%)',
        backdropFilter: 'blur(20px) saturate(1.3)', WebkitBackdropFilter: 'blur(20px) saturate(1.3)', WebkitMaskImage: fadeY, maskImage: fadeY }}>
        <FlTop title={flT(FL_TITLE[doc])} onBack={onBack} />
        {heads.length > 1 && <div ref={chips} className="vibe-scroll" role="navigation" aria-label={flT(FL_TITLE[doc])} style={{ position: 'relative', display: 'flex', gap: 6, overflowX: 'auto', overflowY: 'hidden', scrollBehavior: 'auto', margin: '2px -22px 0', padding: '0 22px 10px', WebkitMaskImage: fadeX, maskImage: fadeX }}>
          {ind && <span aria-hidden style={{ position: 'absolute', left: 0, top: ind.y, width: ind.w, height: ind.h, borderRadius: 'var(--r-pill)', overflow: 'hidden', pointerEvents: 'none', background: 'var(--grad-brand)',
            boxShadow: '0 12px 24px -10px rgba(192,176,245,.75), 0 0 0 1px rgba(255,255,255,.35), inset 0 1px 0 rgba(255,255,255,.45)', transform: `translate3d(${ind.x}px,0,0)`, willChange: 'transform',
            transition: reduce || !ind.anim ? 'none' : `transform .62s ${glide}, width .62s ${glide}` }}>
            {!reduce && <span style={{ position: 'absolute', top: '-60%', bottom: '-60%', width: '40%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.55), transparent)', animation: 'lnSheen 4.5s ease-in-out infinite' }} />}</span>}
          {heads.map((s, i) => <button key={s.h} data-fl-chip={i} onClick={() => press(i)} aria-current={act === i ? 'true' : undefined} className="vibe-press fl-chip" style={{ position: 'relative', flex: '0 0 auto', minHeight: 44, padding: 0, border: 'none', background: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}>
            <span style={chip(act === i && !!ind)}><span style={{ position: 'relative' }}>{s.h}</span>{typeof LnSparks !== 'undefined' && <LnSparks k={burst.i === i ? burst.k : 0} c="#8E6FD0" />}</span></button>)}
        </div>}
      </div>
      <div style={{ padding: '14px 22px 30px' }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', padding: '0 4px', ...flRise(.06) }}>{flT((draft ? 'Utkast ' : 'Sist oppdatert ') + FL_DATE)}</div>
        <div style={flRise(.12)}>
          <article style={{ marginTop: 12, borderRadius: 26, padding: '24px 20px 26px', background: 'var(--surface)', boxShadow: '0 26px 44px -26px rgba(110,100,190,.5), 0 10px 22px -14px rgba(16,28,60,.22), inset 0 1.5px 0 var(--fi-hi)' }}>
            {secs.map((s, i) => (
              <section key={i} data-fl-sec={s.h ? heads.indexOf(s) : undefined} style={{ marginTop: i ? 28 : 0 }}>
                {s.h && <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, lineHeight: '28px', color: 'var(--ink)' }}>{s.h}</h2>}
                {(s.p || []).map((p, k) => <p key={k} style={{ ...flBody, margin: '10px 0 0' }}>{flParts(p, onDoc)}</p>)}
                {s.list && <ul style={{ listStyle: 'none', margin: '12px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {s.list.map((li, k) => <li key={k} style={{ ...flBody, display: 'flex', gap: 11 }}>
                    <span aria-hidden style={{ width: 7, height: 7, borderRadius: '50%', flex: '0 0 auto', marginTop: 8, background: 'var(--grad-brand)', boxShadow: '0 0 8px rgba(142,111,208,.55)' }} /><span style={{ flex: 1, minWidth: 0 }}>{li}</span></li>)}
                </ul>}
                {s.note && <FlDraftNote>{s.note}</FlDraftNote>}
              </section>
            ))}
          </article>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 22 }}>
          <button onClick={onBack} className="vibe-press" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 48, padding: '0 24px 0 16px', borderRadius: 'var(--r-pill)', cursor: 'pointer', ...glass('auto'), background: 'var(--surface)', border: '1px solid var(--fi-rim)',
            fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: 'var(--ink)', boxShadow: '0 14px 26px -16px rgba(16,28,60,.4), inset 0 1.5px 0 var(--fi-hi)' }}><Icon name="chevron-left" size={16} color="var(--ink-2)" />{flT('Tilbake')}</button>
        </div>
        <FlFooter onOpen={onDoc} style={{ marginTop: 26 }} />
      </div>
    </div>
  );
}

/* flyten: start = 'consent' | 'hub' | 'terms' | 'privacy'. Skjermene bytter med en myk gli-og-oppløs (lande · oppløse); avkrysning og leseposisjon huskes. */
function FlFlow({ start = 'hub', onClose, onAccept }) {
  const reduce = flReduce();
  const [nav, setNav] = React.useState({ stack: [start], prev: null, dir: 'fwd', k: 0 });
  const [checked, setChecked] = React.useState(false);
  const mem = React.useRef({});
  const cur = nav.stack[nav.stack.length - 1];
  React.useEffect(() => { if (!nav.prev) return; const t = setTimeout(() => setNav(n => ({ ...n, prev: null })), 640); return () => clearTimeout(t); }, [nav.k]);
  const push = (v) => setNav(n => ({ stack: [...n.stack, v], prev: n.stack[n.stack.length - 1], dir: 'fwd', k: n.k + 1 }));
  const pop = () => { if (nav.stack.length < 2) return onClose && onClose(); setNav(n => ({ stack: n.stack.slice(0, -1), prev: n.stack[n.stack.length - 1], dir: 'back', k: n.k + 1 })); };
  const openDoc = (d) => {
    if (d === cur) { const el = document.querySelector('[data-fl-scroll="' + d + '"]'); if (el) el.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); return; }
    if (nav.stack[nav.stack.length - 2] === d) return pop();
    mem.current[d] = 0; push(d); };
  const anim = (isCur) => reduce ? 'none' : isCur ? (nav.k ? `${nav.dir === 'fwd' ? 'flInFwd' : 'flInBack'} .72s ${FL_EASE} .06s both` : 'none') : `${nav.dir === 'fwd' ? 'flOutFwd' : 'flOutBack'} .5s ${FL_EASE} both`;
  const views = nav.prev && nav.prev !== cur ? [nav.prev, cur] : [cur];
  return (
    <div data-screen-label="Vilkår og personvern" style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div aria-hidden style={{ position: 'absolute', top: -120, left: -40, right: -40, height: 340, pointerEvents: 'none', background: 'radial-gradient(60% 70% at 26% 8%, rgba(150,232,210,.22), transparent 62%), radial-gradient(56% 64% at 88% 4%, rgba(192,176,245,.3), transparent 62%)' }} />
      {views.map(v => (
        <div key={v} aria-hidden={v !== cur} style={{ position: 'absolute', inset: 0, zIndex: v === cur ? 2 : 1, pointerEvents: v === cur ? 'auto' : 'none', animation: anim(v === cur), willChange: nav.prev ? 'transform, opacity' : 'auto' }}>
          {v === 'consent' ? <FlConsent checked={checked} onToggle={() => setChecked(c => !c)} onOpen={openDoc} onContinue={() => onAccept && onAccept()} onNotNow={() => onClose && onClose()} />
            : v === 'hub' ? <FlHub onOpen={openDoc} onBack={pop} />
            : <FlDoc doc={v} onBack={pop} onDoc={openDoc} mem={mem} />}
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { FlFlow, FlConsent, FlHub, FlDoc, FlFooter, FlSafety, flAccepted, flDraft, FL_TERMS, FL_PRIVACY });
