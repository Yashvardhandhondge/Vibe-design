/* ============================================================
   VIBE Future — Helhetlig helse-lynkurs (future-course.jsx)
   VIBEs gratis introløp «Start med VIBE». A calm, gamified
   reading journey: one lesson per screen, back/forward nav, a
   soft "journey" progress track that grows more beautiful as you
   advance, the VIBE mark as an animated narrator presence
   (HigherSelfOrb), frosted-glass text panels over aurora, and a
   small completion ceremony.
   Reuses existing components — NatureBg, HigherSelfOrb, BackBtn,
   FSerif/FEyb. Future-only. Gratis access.
   ============================================================ */

/* lesson scenes cycle through the Nordic backdrops for variety */
const COURSE_LESSONS = [
  { key: 'vane', scene: 'aurora', icon: 'sprout', tag: 'Små steg, stor effekt',
    title: 'Vanens kraft',
    body: [
      'Hei, og velkommen.',
      'Jeg tenkte å dele litt med deg om hvordan vi ser på helhetlig helse og vanens kraft.',
      'Det er lett å tenke at forandring krever mye. Lange økter. Eller at alt må gjøres perfekt. Men all forskning viser at det vi gjør regelmessig er det som betyr mest.',
      'Hjernen vår formes gjennom repetisjon. Små handlinger, dag etter dag, skaper nye mønstre i kropp og sinn, slik at de etter hvert blir til vaner.',
      'Det sies at det i snitt tar rundt 66 dager før en ny vane føles naturlig. Men dette er ikke alltid sant. For noen, når det er drevet av frykt, smerte eller en indre lidenskap, skapes det en energi som gjør at det går mye raskere. Men uansett hvor du er i din prosess, er det aller viktigste å bare starte.',
      'For å bygge en ny vane er alt fra 1–15 minutter daglig bra nok. Akkurat som å pusse tennene. I VIBE kan det for eksempel være: tre minutter pust. Fem minutter bevegelse. Ti minutter til refleksjon eller annen ro. Effekten av dette er enorm når du gjør det daglig over tid. Men kanskje skal du bare starte med to minutter om dagen, bare for å komme i gang?',
      'Etter noen uker vil du begynne å merke en liten forskjell: du blir kanskje roligere – eller mer urolig kan faktisk også skje. Det vil si at du plutselig er mer til stede, mer oppmerksom og bevisst på hva som skjer i kroppen og i hodet. Og fortsetter du da, og støtter kroppen inn i det, blir dette trygt og godt – en helt naturlig del av livet ditt, like selvfølgelig som å pusse tennene.',
      'Det er dette vi kaller vanens kraft. Små og enkle daglige valg som gradvis former helsen, velværet og den positive energien i livet ditt.',
      'Så spør gjerne deg selv: Hva passer for meg allerede nå, eller i dag, til å sette av de to minuttene for dagene fremover?',
      'Kanskje er det å fokusere på pusten din? Kanskje er det en guidet kroppsskanning før du skal sove? Kanskje er det å høre på en naturlyd til og fra jobb? Finn det du ønsker her i VIBE-plattformen.',
    ] },
  { key: 'helhetlig', scene: 'forest', icon: 'orbit', tag: 'Kropp, sinn og sjel i samspill',
    title: 'Hva er helhetlig helse?',
    body: [
      'Helhetlig helse (også kjent som holistisk helse) handler om å se hele mennesket – kropp, sinn og sjel i et samspill.',
      'Det betyr at vi både forstår og er bevisste på hvordan vi sanser vårt eget liv, men også hvordan det relaterer til omgivelsene våre og relasjonene våre.',
      'Når du opplever uforklarlige symptomer i kroppen eller kjenner på langvarig stress, er det alltid viktig først å oppsøke medisinsk hjelp for å avklare årsaken. Men parallelt finnes det små livsstilsendringer som kan styrke oss gjennom nervesystemet, balansere stressresponsen og hormonene våre, slik at vi kan skape mer støttende forbindelser til hjernen og kroppen. Litt mindre prating og mer praktisering – for kroppen trenger bevegelse og handling, ikke mer informasjon. Små, enkle daglige steg: å tenke, å gjøre og å få være.',
      'Det er lagt opp til at du kan prøve deg litt frem i plattformen. Du starter med våre introer, og derfra finner du ut hva som er mest relevant for deg å fokusere på. For vi er alle ulike.',
      'På plattformen vil du finne dyktige fagpersoner med både utdanning og erfaring, og vi har tradisjonene og forskningen i bakgrunnen hele veien.',
    ],
    list: ['Tilstedeværelse: fokus på oppmerksomt nærvær, som sanseøvelser og pust', 'Restitusjon: dyp hvile og søvnfokus', 'Bevegelse: hverdagsøvelser for å støtte kroppen på en mer tilstedeværende måte', 'Lyd og frekvenser: naturlyder og frekvenser'],
    listLead: 'Her er noen av retningene våre:' },
  { key: 'bevegelse', scene: 'fjord', icon: 'activity', tag: 'Det kroppen gjenkjenner',
    title: 'Bevegelse',
    body: [
      'Regelmessig bevegelse er en av de mest kraftfulle måtene å støtte hjernen, nervesystemet og kroppen på. Dette har vært det mest naturlige for mennesket siden vi ble født: å utforske, krabbe, gå, løpe, klatre og leke for å utvikle oss optimalt. Forskningen viser tydelig at fysisk aktivitet stimulerer både nye hjerneforbindelser og energikraftverket i cellene – også kjent som metabolismen. Dette er helt avgjørende for å forebygge utmattelse og ubalanser, og for å opprettholde energi.',
      'Finn aktiviteten du liker – det som passer deg, og det du synes er gøy og lett å gjøre. Det handler ikke om hvor lenge eller hardt du trener, men igjen om regelmessighet og det kroppen din gjenkjenner, og som skaper styrke og tålmodighet.',
      'Vi ønsker å inspirere deg til flere øvelser – de daglige som er korte, og noen litt lengre. Prøv dem ut og finn det du liker, for det er helt opp til deg.',
    ],
    listLead: 'I plattformen kan du finne:',
    list: ['Pust med bevegelse – pusteøvelser med kroppslig bevegelse. For eksempel armsvinger, noen yogaøvelser, tibetanske riter, eller noe helt annet. Du kan og bør alltid starte rolig og gradvis bygge opp intensiteten.', 'Myk bevegelse – korte sekvenser med både styrkende og strekkende bevegelser kan gi dyp effekt på nervesystemet. Skånsomme strekkøvelser og helt rolig yin yoga eller restorativ yoga har i studier vist å redusere stressnivået og bidra til bedre søvnkvalitet (Caldwell et al., 2010).', 'Naturlig bevegelse i hverdagen – gåturer, helst i naturen, lett dansing og småhopping, som gir både fysisk og mental gevinst.', 'Styrketrening og mobilitet – forskning viser at styrketrening gir bedre kroppsholdning, reduserer betennelse og støtter hormonbalanse (Heffernan et al., 2020). Du vil finne enkle styrkende øvelser i plattformen.'],
    bodyAfter: ['Nøkkelen er å gjøre noe jevnlig – ikke alt på én gang. Når du beveger deg regelmessig, støtter du hjernen til å være mer fleksibel, nervesystemet til å tåle mer, og kroppen til å bygge opp energi igjen.'],
    cta: { label: 'Prøv en bevegelsesøkt', dest: 'breath' } },
  { key: 'pust', scene: 'aurora', icon: 'wind', tag: 'Inngangen til nervesystemet',
    title: 'Pusten',
    body: [
      'Pusten er den mest tilgjengelige inngangen vi har til å påvirke nervesystemet. Hver gang du tar et rolig, dypt åndedrag, sender du et signal til kroppen og aktiverer vagusnerven direkte, som stimulerer parasympatikus – altså kroppens hvile- og reparasjonssystem.',
      'Med pusteøvelser som går raskere, skaper vi mer energi, og vi kan påvirke oksygenbalansen og bygge mer robusthet i stressende situasjoner. Dette er noe vi kan gjøre etter hvert som vi får kontroll på de rolige pusteøvelsene, og de føles komfortable.',
      'Forskning viser at særlig langsom pust har sterke effekter på stressreduksjon, hjerterytmevariabilitet (HRV) og mental ro. Bare noen få minutter.',
    ],
    listLead: 'Enkle øvelser du kan prøve:',
    list: ['Rolige, dype åndedrag', 'Forlenget utpust'],
    cta: { label: 'Prøv en pusteøvelse', dest: 'breath' } },
  { key: 'natur', scene: 'forest', icon: 'trees', tag: 'Naturen som medisin',
    title: 'Naturen',
    body: [
      'Det finnes få ting som roer kroppen og hodet så raskt som naturen. Forskning viser at bare det å oppholde seg ute reduserer stressnivået, senker blodtrykket og gir bedre mental balanse. Kanskje ikke så rart, når fugler, trær og vind er en genetisk naturlig informasjon for oss.',
      'I tillegg, når du får dagslys (jo tidligere, jo bedre), styrker du kroppens indre klokke. Det gjør det lettere å sovne om kvelden og gir dypere, mer reparerende søvn og bedre hormonhelse.',
    ],
    listLead: 'Slik kan du bruke naturen som medisin:',
    list: ['Gå turer ute – i skogen, ved havet, på fjellet eller i parken. Selv korte turer gir effekt.', 'Finn et hvilested – sett deg på en benk eller en stein, eller legg deg ned i gresset. Lytt til fuglene, kjenn luktene og observer fargene rundt deg.', 'Vær til stede – la telefon, skjerm og høretelefoner ligge igjen hjemme. Tillat deg å være helt til stede i det som skjer her og nå.'],
    bodyAfter: ['Naturen minner oss om at vi er en del av noe større – og gir kroppen roen den trenger for å hente seg inn.'],
    cta: { label: 'Hør en naturlyd', dest: 'sound' } },
  { key: 'skjerm', scene: 'fjord', icon: 'smartphone', tag: 'Pause fra det digitale',
    title: 'Skjermfri tid',
    body: [
      'Vi tilbringer store deler av dagen foran skjermer. Telefon, datamaskin, klokker og TV følger oss fra morgen til kveld. Men kroppen og hjernen vår er ikke skapt for konstant digital stimulering, som vi alle vet. Likevel er vi med på dopamin-kjøret.',
      'Når vi sitter lenge i samme stilling foran en skjerm, blir både sirkulasjon, pust og kroppsholdning påvirket. Samtidig bombarderes hjernen med lys og informasjon som holder nervesystemet aktivert og gjør det vanskeligere å finne ro.',
    ],
    listLead: 'Derfor er skjermfri tid helt avgjørende:',
    list: ['Bruk soverommet kun til søvn – unngå TV, nettbrett og mobil i sengen. Dette hjelper hjernen å forbinde soverommet med hvile.', 'Sett grenser – legg bort telefon, klokker og varslinger i perioder av dagen. Kanskje legge telefonen i en boks, eller bare slå den av?', 'Bytt ut mobilen som vekkerklokke – skaff en vanlig vekkerklokke, så slipper du å starte dagen med skjerm.', 'Ta pauser fra stillesitting – reis deg, strekk på kroppen, og la øynene hvile på noe annet enn en skjerm.'],
    bodyAfter: ['Små skjermfrie ritualer i løpet av dagen gir nervesystemet en pause, forebygger utmattelse og forbedrer søvnen din.'] },
  { key: 'sovn', scene: 'aurora', icon: 'moon', tag: 'Reparasjonstid',
    title: 'Søvn – kroppens og hjernens reparasjonstid',
    body: [
      'En god natts søvn er dessverre ikke alltid noe som bare skjer – det krever både trening og rutiner.',
      'Kroppen vår elsker rutiner. Som barn og som voksne. Når vi sover, aktiveres kroppens eget rense- og reparasjonssystem. Hjernen fjerner avfall og giftstoffer som har samlet seg gjennom dagen, og samtidig får kroppen hvile, slik at organene kan rense seg og jobbe mer effektivt.',
      'Søvnen er derfor kanskje det aller første å ta tak i, og en av de viktigste prosessene vi har for å holde oss friske – både fysisk og mentalt.',
    ],
    listLead: 'For å støtte denne prosessen trenger vi gode vaner:',
    list: ['Legg deg og stå opp til samme tid hver dag – også i helgene.', 'Rolig pust, bevegelse og yoga på kvelden kan hjelpe nervesystemet å falle til ro.', 'Lyd eller meditasjon kan støtte hjernen inn i dypere søvn.', 'Fargerik mat og dagslys ute bidrar til å regulere døgnrytmen og hormonene som styrer søvnen.'],
    bodyAfter: ['Når søvnen fungerer, fungerer også resten av kroppen. Det er her vi bygger opp energi, hukommelse, hormoner og indre balanse.'],
    cta: { label: 'Finn ro før leggetid', dest: 'sleep' } },
  { key: 'mat', scene: 'forest', icon: 'apple', tag: 'Energi på faste tider',
    title: 'Fargerik mat – på faste tider',
    body: [
      'Det vi spiser, og når vi spiser, påvirker oss mer enn vi tror. Regelmessige måltider gir stabil energi og hjelper kroppen å holde balansen mellom stress og hvile. Når vi spiser på faste tider, får hjernen bedre forutsigbarhet – noe som støtter både konsentrasjon og søvn.',
      'Et variert og fargerikt kosthold gir hjernen byggesteinene den trenger for å reparere seg selv og hente seg inn. Grønnsaker, poteter eller ris, bær, litt nøtter, sunt fett, og proteiner fra alt som kan fly, løpe eller svømme, støtter både hukommelse, nervesystem og hormoner.',
      'Hva tenker du om mer hel mat? Det som er mest naturlig, og som kan ses og beskrives i sin fulle form. Hvor og hvordan er maten kommet på bordet? Hvem står bak? Dette er også en energi i kretsen vi tror på.',
      'God mat er derfor ikke bare næring for kroppen – alt vi spiser er energi, og det skal merkes.',
    ] },
  { key: 'lek', scene: 'fjord', icon: 'palette', tag: 'Naturlig medisin',
    title: 'Kreativitet og lek',
    body: [
      'Kreativitet og lek er også en grunnleggende del av helhetlig helse. Når vi skaper, spiller, danser eller leker, frigjør kroppen hormoner som reduserer stress, styrker immunforsvaret og gir mer energi.',
      'Lek og skapende aktiviteter gir hjernen mulighet til å utforske, prøve og feile uten press. Dette stimulerer både fantasi, problemløsning og fleksibilitet i tankene. Det gjør oss bedre rustet til å møte livets utfordringer.',
      'Å sette av tid til musikk, dans, kunst, håndarbeid – eller bare det å le og være spontan – gir et viktig pusterom i hverdagen. For voksne kan det føles uvant, men effekten er den samme som for barn: tilstedeværelse og glede.',
      'Kreativitet og lek er derfor ikke luksus eller tidsfordriv, men en naturlig medisin for kropp og sinn.',
    ] },
  { key: 'mening', scene: 'aurora', icon: 'compass', tag: 'Et indre kompass',
    title: 'Mening og indre liv',
    body: [
      'Helhetlig helse handler også om hvordan vi opplever livet innenfra. Å ha en følelse av mening, retning og tilhørighet er en sterk beskyttelse for både fysisk og psykisk helse.',
      'Når vi kjenner på mening i livet, frigjøres energi. Det gir motivasjon til å ta vare på kroppen, styrke relasjoner og møte utfordringer med større ro. Mange opplever at refleksjon, åndelighet eller det å være en del av noe større enn seg selv – enten det er naturen, fellesskap eller verdier – gir en dyp følelse av tilstedeværelse.',
      'Det indre livet trenger like mye pleie som kroppen.',
      'Stillhet, meditasjon, skriving, bønn eller tid i naturen kan hjelpe oss å lytte innover og hente frem klarhet i hvem vi er. Når vi har et indre kompass, tåler vi bedre stress, usikkerhet og forandring.',
      'Å styrke mening og indre liv er derfor en grunnpilar i helhetlig helse.',
    ] },
  { key: 'relasjoner', scene: 'forest', icon: 'heart-handshake', tag: 'Vår sterkeste medisin',
    title: 'Relasjoner er vår sterkeste medisin',
    body: [
      'Mennesker er skapt for fellesskap. Trygge relasjoner er en av de største beskyttelsesfaktorene vi har for både fysisk og psykisk helse. Når vi føler oss sett, hørt og verdsatt, gjør det noe positivt med stressnivåene, og hormoner og immunforsvar styrkes.',
      'Langvarig ensomhet, derimot, har vist seg å være like skadelig for helsen som røyking eller fysisk inaktivitet. Vi trenger derfor å investere tid og tilstedeværelse i de relasjonene som gir energi og trygghet.',
      'Relasjoner handler ikke bare om andre, men også om relasjonen vi har til oss selv. Når vi møter oss selv med aksept, selvomsorg og ærlighet, bygger vi et grunnlag for å kunne møte andre med åpenhet og varme.',
      'Et sterkt nettverk av gode relasjoner gir oss motstandskraft i møte med livets utfordringer.',
      'Derfor ønsker vi å skape et fellesskap for deg – og for dere – som er gøy, trygt og lærerikt, i alle former.',
    ] },
];

/* the narrator mark — wraps HigherSelfOrb, "talks" while text fades in */
function CourseNarrator({ size = 92, talking }) {
  return (
    <div style={{ display: 'grid', placeItems: 'center', filter: 'drop-shadow(0 12px 28px rgba(120,110,200,.4))' }}>
      <HigherSelfOrb size={size} talking={talking} light={true} />
    </div>
  );
}

/* a single lesson screen */
function CourseLesson({ lesson, index, total, onPrev, onNext, onPractice, onClose }) {
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [talking, setTalking] = React.useState(true);
  const scrollRef = React.useRef(null);
  React.useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    setTalking(true);
    const t = setTimeout(() => setTalking(false), 4200);
    return () => clearTimeout(t);
  }, [lesson.key]);

  // assemble the staggered text blocks (intro body → optional list → after body)
  const blocks = [];
  (lesson.body || []).forEach((p, i) => blocks.push({ kind: 'p', text: p, k: 'b' + i }));
  if (lesson.listLead) blocks.push({ kind: 'lead', text: lesson.listLead, k: 'lead' });
  (lesson.list || []).forEach((p, i) => blocks.push({ kind: 'li', text: p, k: 'l' + i }));
  (lesson.bodyAfter || []).forEach((p, i) => blocks.push({ kind: 'p', text: p, k: 'a' + i }));

  return (
    <div key={lesson.key} className="course-screen" style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--night)' }}>
      {/* parallax aurora/nature backdrop */}
      <div className="course-bg" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
        <NatureBg scene={lesson.scene} scrim="full" moteTone="rgba(150,232,210,.55)" style={{ height: '100%' }} />
      </div>

      <div ref={scrollRef} className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 116 }}>
        {/* top bar */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '54px 22px 0', zIndex: 3 }}>
          <BackBtn onClick={onClose} />
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: '.04em', color: 'rgba(255,255,255,.8)' }}>{index + 1} / {total}</span>
        </div>

        {/* journey progress track — fills + brightens as you advance */}
        <div style={{ position: 'relative', zIndex: 3, padding: '16px 22px 0' }}><CourseProgress index={index} total={total} /></div>

        {/* narrator */}
        <div style={{ position: 'relative', zIndex: 3, display: 'flex', justifyContent: 'center', marginTop: 14 }}>
          <CourseNarrator talking={talking} />
        </div>

        {/* frosted glass content panel */}
        <div className="course-rise" style={{ position: 'relative', zIndex: 3, margin: '18px 16px 0', borderRadius: 28, overflow: 'hidden',
          background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.24)',
          backdropFilter: 'blur(30px) saturate(1.4)', WebkitBackdropFilter: 'blur(30px) saturate(1.4)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,.32), 0 28px 60px rgba(0,0,0,.34)', padding: '24px 22px 26px' }}>
          <div className="course-fade" style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, lineHeight: '20px', letterSpacing: 0, textTransform: 'none', color: 'var(--brand-lavender)', animationDelay: '.04s' }}>{tr(lesson.tag, lesson.tag)}</div>
          <div className="course-fade" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: '#F4F2FA', marginTop: 9, letterSpacing: '-.01em', animationDelay: '.10s' }}>{lesson.title}</div>

          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {blocks.map((b, i) => {
              const delay = reduce ? 0 : 0.34 + i * 0.085;
              if (b.kind === 'li') return (
                <div key={b.k} className="course-fade" style={{ display: 'flex', gap: 11, animationDelay: delay + 's' }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', flex: '0 0 auto', marginTop: 8, background: 'linear-gradient(135deg,#9CE8D2,#B0A6EB)' }} />
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'rgba(244,242,250,.92)' }}>{b.text}</span>
                </div>
              );
              if (b.kind === 'lead') return (
                <div key={b.k} className="course-fade" style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: '#F4F2FA', fontWeight: 500, animationDelay: delay + 's' }}>{b.text}</div>
              );
              return (
                <p key={b.k} className="course-fade" style={{ margin: 0, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'rgba(244,242,250,.9)', textWrap: 'pretty', animationDelay: delay + 's' }}>{b.text}</p>
              );
            })}
          </div>

          {lesson.cta && (
            <button onClick={() => onPractice(lesson.cta.dest)} className="vibe-press course-fade" style={{ marginTop: 20, width: '100%', cursor: 'pointer',
              border: '1px solid rgba(255,255,255,.3)', borderRadius: 'var(--r-pill)', padding: 14, background: 'rgba(255,255,255,.14)',
              backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', color: '#fff', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, animationDelay: '.5s' }}>
              <Icon name="play" size={15} color="#fff" />{tr(lesson.cta.label, lesson.cta.label)}</button>
          )}
        </div>
      </div>

      {/* nav controls */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 6, padding: '14px 16px 24px',
        display: 'flex', gap: 12, background: 'linear-gradient(to top, rgba(11,13,24,.92) 55%, transparent)' }}>
        <button onClick={onPrev} className="vibe-press" style={{ flex: '0 0 auto', width: 54, cursor: 'pointer', borderRadius: 'var(--r-pill)', padding: '14px 0',
          border: '1px solid rgba(255,255,255,.24)', background: 'rgba(255,255,255,.1)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
          display: 'grid', placeItems: 'center', color: '#fff' }}><Icon name="arrow-left" size={18} color="#fff" /></button>
        <button onClick={onNext} className="vibe-press" style={{ flex: 1, cursor: 'pointer', borderRadius: 'var(--r-pill)', padding: 15, border: 'none',
          background: 'var(--grad-brand)', color: 'var(--on-brand)', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
          {index === total - 1 ? tr('Fullfør', 'Finish') : tr('Neste', 'Next')}<Icon name="arrow-right" size={17} color="var(--on-brand)" /></button>
      </div>
    </div>
  );
}

/* soft journey progress — a flowing track that brightens as you go */
function CourseProgress({ index, total }) {
  const pct = ((index + 1) / total) * 100;
  return (
    <div style={{ position: 'relative', height: 6, borderRadius: 999, background: 'rgba(255,255,255,.16)', overflow: 'hidden' }}>
      <span style={{ position: 'absolute', inset: 0, width: pct + '%', borderRadius: 999, transition: 'width 1s var(--ease-calm)',
        background: 'linear-gradient(90deg, rgba(143,169,220,.9), rgba(150,232,210,.95))', boxShadow: '0 0 12px rgba(150,232,210,.6)' }} />
    </div>
  );
}

/* ===================== COURSE OVERVIEW (entry) ===================== */
function CourseOverview({ onStart, onClose, title }) {
  return (
    <div className="course-view-in" style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--cream)' }}>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', paddingBottom: 120 }}>
        <div style={{ position: 'relative', height: 270 }}>
          <NatureBg scene="aurora" scrim="full" moteTone="rgba(150,232,210,.6)" style={{ height: '100%' }} />
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '42%', pointerEvents: 'none',
            background: 'linear-gradient(to top, var(--cream) 0%, color-mix(in srgb, var(--cream) 72%, transparent) 18%, transparent 52%)' }} />
          <div style={{ position: 'absolute', top: 54, left: 22 }}><BackBtn onClick={onClose} /></div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 92, display: 'flex', justifyContent: 'center' }}><CourseNarrator size={104} talking /></div>
          <div style={{ position: 'absolute', left: 22, right: 22, bottom: 30 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none',
              color: '#fff', background: 'rgba(255,255,255,.18)', border: '1px solid rgba(255,255,255,.3)', borderRadius: 'var(--r-pill)', padding: '4px 11px', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
              <Icon name="unlock" size={12} color="#fff" />{tr('Gratis · Start med VIBE', 'Free · Start with VIBE')}</span>
          </div>
        </div>

        <div style={{ padding: '4px 22px 0' }}>
          <FSerif size={30} italic style={{ color: 'var(--ink)' }}>{title || tr('VIBE helhetlig helse-lynkurs', 'VIBE holistic health crash course')}</FSerif>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--brand-violet)', marginTop: 6 }}>{tr('Vanens kraft – små steg, stor effekt', 'The power of habit – small steps, big effect')}</div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'var(--ink-2)', margin: '14px 0 0' }}>
            {tr('Velkommen til et lite lynkurs om helhetlig helse. Her deler vi hvordan vi i VIBE ser på kropp, sinn og sjel i samspill – og hvordan små, daglige steg gradvis kan forme helsen, velværet og energien din. Ta det i ditt eget tempo. Du kan gå frem og tilbake når du vil.', 'Welcome to a little crash course on holistic health. Here we share how we at VIBE see body, mind and soul in interplay – and how small, daily steps can gradually shape your health, wellbeing and energy. Take it at your own pace. You can move back and forth whenever you like.')}</p>

          <FSectionHead>{tr('Leksjoner', 'Lessons')}</FSectionHead>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {COURSE_LESSONS.map((l, i) => (
              <button key={l.key} onClick={() => onStart(i)} className="vibe-press" style={{ display: 'flex', alignItems: 'center', gap: 13, width: '100%', textAlign: 'left', cursor: 'pointer',
                background: 'var(--surface)', borderRadius: 18, padding: 14, border: '1px solid var(--hairline)', boxShadow: 'var(--sh-sm), inset 0 1px 0 rgba(255,255,255,.6)' }}>
                <span style={{ position: 'relative', width: 44, height: 44, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', overflow: 'hidden',
                  background: 'radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, var(--brand-violet) 10%, #fff) 56%, color-mix(in srgb, var(--brand-violet) 26%, #fff) 100%)', boxShadow: '0 6px 14px -4px color-mix(in srgb, var(--brand-violet) 55%, transparent), inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, var(--brand-violet) 22%, transparent)' }}>
                  <span aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 25%, rgba(176,166,235,.5), transparent 70%)' }} />
                  <Icon name={l.icon} size={20} color="var(--brand-violet)" style={{ position: 'relative' }} /></span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink)' }}>{l.title}</div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--ink-3)', marginTop: 2 }}>{l.tag}</div>
                </div>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, color: 'var(--ink-3)' }}>{i + 1}</span>
                <Icon name="chevron-right" size={17} color="var(--ink-3)" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 22px 24px', background: 'linear-gradient(to top, var(--cream) 64%, transparent)', zIndex: 20 }}>
        <button onClick={() => onStart(0)} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'var(--grad-brand)',
          color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: 16, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
          <Icon name="sparkles" size={18} color="var(--on-brand)" />{tr('Start kurset', 'Start the course')}</button>
      </div>
    </div>
  );
}

/* ===================== COMPLETION CEREMONY ===================== */
function CourseDone({ onExplore, onClose }) {
  const [burst, setBurst] = React.useState(0);
  React.useEffect(() => { const t = setTimeout(() => setBurst(Date.now()), 280); return () => clearTimeout(t); }, []);
  return (
    <div className="course-view-in" style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'var(--night)' }}>
      <NatureBg scene="aurora" scrim="full" moteTone="rgba(150,232,210,.7)" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', top: 54, left: 22, zIndex: 5 }}><BackBtn onClick={onClose} /></div>
      <div className="vibe-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '90px 24px 120px', textAlign: 'center' }}>
        <div><CourseNarrator size={128} talking /></div>
        <div className="course-rise" style={{ position: 'relative', width: '100%', maxWidth: 400, marginTop: 24, borderRadius: 28, overflow: 'hidden',
          background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.24)',
          backdropFilter: 'blur(30px) saturate(1.4)', WebkitBackdropFilter: 'blur(30px) saturate(1.4)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,.32), 0 28px 60px rgba(0,0,0,.34)', padding: '28px 24px 30px' }}>
          <div className="course-fade" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: '38px', color: '#F4F2FA', letterSpacing: '-.01em', animationDelay: '.2s' }}>
            {tr('Gratulerer – du har fullført lynkurset', 'Congratulations – you completed the crash course')}</div>
          <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              'Og med alt dette sagt, har du nå gjennomført ditt første informasjonskurs om helhetlig helse.',
              'Husk: det viktigste er ikke å gjøre alt på én gang, men å begynne – med små, daglige steg. Velg én ting som passer for deg akkurat nå, og sett av et par minutter til den fremover.',
              'Så la oss begynne. Finn det som passer for deg her i VIBE.',
            ].map((p, i) => (
              <p key={i} className="course-fade" style={{ margin: 0, fontFamily: 'var(--font-ui)', fontSize: 16, lineHeight: '24px', color: 'rgba(244,242,250,.92)', textWrap: 'pretty', animationDelay: (0.32 + i * 0.12) + 's' }}>{p}</p>
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 6, padding: '14px 22px 26px', background: 'linear-gradient(to top, rgba(11,13,24,.92) 55%, transparent)' }}>
        <button onClick={onExplore} className="vibe-press" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'var(--grad-brand)',
          color: 'var(--on-brand)', borderRadius: 'var(--r-pill)', padding: 16, fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', boxShadow: 'var(--sh-glow), inset 0 1px 0 rgba(255,255,255,.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
          <Icon name="compass" size={18} color="var(--on-brand)" />{tr('Utforsk VIBE', 'Explore VIBE')}</button>
      </div>
      {burst > 0 && <SirkelConfetti seed={burst} />}
    </div>
  );
}

/* ===================== CONTAINER ===================== */
function HealthCourse({ onClose, onPractice, onExplore, title }) {
  const [stage, setStage] = React.useState('intro'); // 'intro' | <number> | 'done'
  const total = COURSE_LESSONS.length;
  const go = (s) => setStage(s);
  if (stage === 'intro') return <CourseOverview title={title} onStart={(i) => go(i)} onClose={onClose} />;
  if (stage === 'done') return <CourseDone onExplore={onExplore} onClose={() => go('intro')} />;
  const i = stage;
  return (
    <CourseLesson lesson={COURSE_LESSONS[i]} index={i} total={total}
      onClose={() => go('intro')}
      onPrev={() => go(i === 0 ? 'intro' : i - 1)}
      onNext={() => go(i === total - 1 ? 'done' : i + 1)}
      onPractice={onPractice} />
  );
}

Object.assign(window, { COURSE_LESSONS, CourseNarrator, CourseLesson, CourseProgress, CourseOverview, CourseDone, HealthCourse, CoursePrompt });

/* ===================== COURSE PROMO BOTTOM SHEET =====================
   Shown a beat after landing — invites the user into the free crash course. */
function CoursePrompt({ onOpen, onLater }) {
  const [leaving, setLeaving] = React.useState(false);
  const close = (cb) => { setLeaving(true); setTimeout(() => cb && cb(), 360); };
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 70, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={() => close(onLater)} style={{ position: 'absolute', inset: 0, background: 'rgba(12,16,32,.46)',
        backdropFilter: 'blur(2px)', opacity: leaving ? 0 : 1, transition: 'opacity .36s var(--ease-calm)', animation: 'obScrimIn .36s var(--ease-calm)' }} />
      <div style={{ position: 'relative', borderTopLeftRadius: 28, borderTopRightRadius: 28, overflow: 'hidden',
        background: 'var(--cream-hi)', boxShadow: '0 -18px 50px rgba(16,28,60,.3)',
        transform: leaving ? 'translateY(105%)' : 'none', transition: 'transform .36s var(--ease-calm)', animation: 'obSheetUp .5s var(--ease-calm)' }}>
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 42, height: 5, borderRadius: 3, zIndex: 3, background: 'rgba(120,120,150,.28)' }} />
        <div style={{ padding: '30px 22px 26px' }}>
          {/* the course card (matches the home banner) */}
          <button onClick={() => close(onOpen)} className="vibe-press" style={{ width: '100%', textAlign: 'left', cursor: 'pointer', border: 'none', padding: 0, background: 'none' }}>
            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 24, padding: '20px 20px',
              background: 'linear-gradient(135deg,#2A2440 0%,#4A3F73 52%,#3E6E78 100%)', color: '#fff',
              boxShadow: '0 22px 46px -14px rgba(74,63,115,.6), inset 0 1px 0 rgba(255,255,255,.2)' }}>
              <span aria-hidden="true" className="vibe-breathe" style={{ position: 'absolute', top: -60, right: -40, width: 190, height: 190, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(150,232,210,.42), transparent 68%)' }} />
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 15 }}>
                <span style={{ width: 60, height: 60, borderRadius: 17, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.3)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
                  <img src={window.VIBE_MARK || 'assets/vibe-mark.png'} alt="" className="vibe-breathe" style={{ width: 30, filter: 'brightness(0) invert(1)' }} /></span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', fontWeight: 500, letterSpacing: 0, textTransform: 'none', color: 'rgba(255,255,255,.8)' }}>
                    <Icon name="unlock" size={12} color="rgba(255,255,255,.8)" />{tr('Gratis · Start med VIBE', 'Free · Start with VIBE')}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20, marginTop: 6, lineHeight: '28px' }}>{tr('Helhetlig helse-lynkurs', 'Holistic health crash course')}</div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: '20px', color: 'rgba(255,255,255,.82)', marginTop: 5 }}>{tr('Vanens kraft – små steg, stor effekt', 'The power of habit – small steps, big effect')}</div>
                </div>
                <Icon name="chevron-right" size={22} color="rgba(255,255,255,.82)" />
              </div>
            </div>
          </button>
          <button onClick={() => close(onOpen)} className="vibe-press" style={{ width: '100%', height: 54, marginTop: 18, border: 'none', cursor: 'pointer',
            borderRadius: 15, background: 'linear-gradient(120deg, #8A8FD4 0%, #6F69BE 52%, #8E6FD0 100%)', color: '#fff',
            fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', letterSpacing: '.01em', boxShadow: '0 12px 30px -8px rgba(111,105,190,.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
            <Icon name="sparkles" size={17} color="#fff" />{tr('Start kurset', 'Start the course')}</button>
          <button onClick={() => close(onLater)} className="vibe-press" style={{ width: '100%', marginTop: 6, padding: 13, border: 'none', cursor: 'pointer',
            background: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 16, lineHeight: '24px', color: 'var(--ink-3)' }}>{tr('Kanskje senere', 'Maybe later')}</button>
        </div>
      </div>
    </div>
  );
}
