/* VIBE Final — DE SYV ENERGISENTRENE som Sesongfokus-kategorier.
   Innhold ordrett fra kompendiet «De syv energisentrene» (Malin R. Olsen). Hjulet følger naturens år slik kompendiet beskriver sesongene:
   Sakral (feb–apr) → Mage (mai–jul) → Hjerte (aug–sep) → Hals (senhøst, mørketid — nå i oktober) → Rot (november) → Øyenbryn «Det indre øyet» (desember, vintersolverv) → Krone (midtvinter, nytt år).
   FcWheel er Final sin egen kopi av årshjulet (LsWheel i Launch er urørt). FcCenterSheet viser hele senteret; sekvensene Fokus · Ro · Energi kan startes direkte. */
const FC_EASE = 'cubic-bezier(.42,0,.18,1)';
const FC_CENTERS = [
  { id: 'rot', num: 'I', c: '#C86756', name: 'Rotsenteret', short: 'fundament og jording', when: 'november', period: 'Vinter · 6 uker', scene: 'forest', quote: '«Har jeg rett til å være her — akkurat som jeg er?»',
    subtitle: 'Fundament, trygghet og jording',
    tema: 'Trygghet, stabilitet, tilhørighet, eksistensiell ro og fysisk forankring.',
    sesong: 'Senhøst og vinter — november til januar. Naturen trekker energien ned i røttene.',
    farge: 'Rød', element: 'Jord',
    anatomi: 'Bekkenbunn, sete, skjelett, ryggrad, tenner, bein, føtter, tykktarm, endetarm.',
    filosofi: 'Rotsenteret handler om inkarnasjon — å ta fullverdig bolig i egen kropp. Det bærer spørsmålet: «Har jeg rett til å være her — akkurat som jeg er?» Et stødig fundament gjør det lettere å møte følelser, relasjoner og handling uten å miste kontakten med kroppen.',
    patterns: ['Eksistensiell frykt', 'Økonomisk uro', 'Manglende tilhørighet', 'Konstant beredskap', 'Kontrollbehov', 'Dyp utmattelse'],
    praksis: [
      ['Kroppsskanning med tyngde', 'Før oppmerksomheten rolig gjennom kroppen og kjenn kontaktpunktene mot underlaget.'],
      ['Visualisering av røtter', 'Se for deg røtter fra føttene eller bekkenet ned i jorden som symbol på stabilitet.'],
      ['Trygt sted', 'Se for deg et virkelig eller forestilt sted som gir opplevelse av ro og beskyttelse.'],
      ['Fem sanser i naturen', 'Registrer noe du ser, hører, kjenner, lukter og smaker for å samle oppmerksomheten.'],
      ['Rolig diafragmapust', 'La diafragma bevege seg fritt slik at mage, sider og rygg utvider seg mykt på innpust.'],
      ['Press føttene mot gulvet', 'Kjenn støtte, kraft og kontakt med underlaget.'],
      ['Selvomfavnelse', 'Legg armene rundt overkroppen og gi kroppen et støttende, selvvalgt trykk.'],
      ['Rolig gange inne', 'Bruk kontakten med underlaget som et enkelt oppmerksomhetsanker — gjerne barbent.']],
    sekvenser: [['Fokus', '5–10 min', ['Diafragmapust', 'Rolig gange', 'ett minutts stillhet.']], ['Ro', '5–10 min', ['Orientering i rommet', 'Rolig pust uten pustehold', 'Kroppsskanning.']], ['Energi', '5–15 min', ['Fjellstilling', 'Knebøy til stol', 'valgfri lyd.']]] },
  { id: 'sakral', num: 'II', c: '#E09A56', name: 'Sakralsenteret', short: 'følelser og flyt', when: 'feb–apr', period: 'Tidlig vår · 10 uker', scene: 'fjord', quote: '«Flyt betyr ikke grenseløshet.»',
    subtitle: 'Følelser, flyt og skaperkraft',
    tema: 'Følelser, glede, sensualitet, seksualitet, kreativitet og livsnytelse.',
    sesong: 'Senvinter og tidlig vår — februar til april. Is og snø begynner å smelte.',
    farge: 'Oransje', element: 'Vann',
    anatomi: 'Nedre mage, bekken, hofter, kjønnsorganer, livmor, eggstokker, testikler, nyrer og blære.',
    filosofi: 'Sakralsenteret handler om møtet mellom meg og deg, om det feminine skapende prinsippet og vannets evne til å bevege og forandre seg. Der roten gir retten til å være, gir dette senteret retten til å føle, sanse og skape. Flyt betyr ikke grenseløshet; det betyr å kunne bevege seg uten å stivne eller miste seg selv.',
    patterns: ['Skyld og skam', 'Undertrykte følelser', 'Rigid kontroll', 'Frykt for endring', 'Frykt for nærhet', 'Tap av skaperglede'],
    praksis: [
      ['Flytmeditasjon', 'Følg pustens og kroppens små bevegelser og øv på å la fornemmelsene komme og gå uten å holde fast.'],
      ['Følelser som bølger', 'Legg merke til hvordan en følelse endrer intensitet og form, som en bølge som bygger seg opp og avtar.'],
      ['Sanselig kroppsskanning', 'Utforsk varme, kulde, trykk, tekstur og bevegelse i kroppen uten å vurdere det du kjenner.'],
      ['Kreativ visualisering', 'Se for deg en farge, bevegelse eller mulighet du ønsker å gi mer rom, uten krav om et bestemt resultat.'],
      ['Bølgepust', 'La pusten bevege seg som en bølge fra mage til ribbein og ut til siden og rolig tilbake igjen.'],
      ['Bekkenklokke', 'Vipp og sirkle bekkenet som om det hviler på en urskive.'],
      ['Hoftevugging', 'Vugg hoftene rolig fra side til side eller frem og tilbake.'],
      ['Fri dans', 'Beveg kroppen fritt til rytme eller musikk og la uttrykket være viktigere enn formen.']],
    sekvenser: [['Fokus', '5–10 min', ['Bølgepust', 'Hoftesirkler', 'ett minutts stillhet.']], ['Ro', '5–10 min', ['Bekkenklokke', 'Rolig sammenhengende pust', 'Flytmeditasjon.']], ['Energi', '5–15 min', ['Fri dans', 'Katt–ku', 'valgfri lyd.']]] },
  { id: 'mage', num: 'III', c: '#E0C25A', name: 'Magesenteret', short: 'indre sol og handling', when: 'mai–jul', period: 'Forsommer · 10 uker', scene: 'forest', quote: '«Ild kan varme eller brenne.»',
    subtitle: 'Indre sol, styrke og handling',
    tema: 'Personlig kraft, vilje, identitet, selvtillit, retning og sunne grenser.',
    sesong: 'Senvår og forsommer — mai til juli. Solen står høyt, veksten er intens.',
    farge: 'Gul', element: 'Ild',
    anatomi: 'Diafragma, øvre mage, kjernemuskulatur, magesekk, lever, galleblære, milt, tynntarm og bukspyttkjertel.',
    filosofi: 'Magesenteret handler om transformasjon og om å definere hvem vi er i møte med verden. Ild kan varme eller brenne. Den indre kraften trenger derfor både retning og regulering: nok intensitet til å handle, nok bevissthet til å unngå utbrenthet.',
    patterns: ['Lav selvfølelse', 'Maktesløshet', 'Undertrykt sinne', 'Overkontroll', 'Prestasjonspress', 'Utbrenthet'],
    praksis: [
      ['Den indre solen', 'Visualiser et varmt gyllent lys i magen som symbol på retning, verdighet og handlekraft.'],
      ['Grensemeditasjon', 'Kjenn kroppens yttergrenser og reflekter over hva du ønsker å slippe inn, holde ute eller si nei til.'],
      ['Ja/nei-refleksjon', 'Kjenn etter hvordan kroppen reagerer når du tenker eller sier et tydelig ja og et tydelig nei.'],
      ['Handlingsmeditasjon', 'Velg én konkret handling og se for deg at du gjennomfører den rolig og tydelig.'],
      ['Kraftfull HA-utpust', 'Pust inn rolig og slipp luften tydelig ut med «HA» for å kombinere pust, lyd og kraft.'],
      ['Kraft-sjøstjerne', 'Stå bredt med åpne armer og kjenn plass, styrke og tydelig kroppslig grense.'],
      ['Press mot vegg', 'Press hendene gradvis inn i en vegg og slipp langsomt for å kjenne kraft og avgrensning.'],
      ['Krigerstillinger', 'Utfør bevegelsen kontrollert og smertefritt, med oppmerksomhet på støtte, pust og egne grenser.']],
    sekvenser: [['Fokus', '5–10 min', ['Kraftfull HA-utpust', 'Planke', 'ett minutts stillhet.']], ['Ro', '5–10 min', ['Diafragma-slipp uten dypt press', 'Rolig pust etter aktivitet', 'Den indre solen.']], ['Energi', '5–15 min', ['Krigerstillinger', 'Knebøy', 'valgfri lyd.']]] },
  { id: 'hjerte', num: 'IV', c: '#8BB88E', name: 'Hjertesenteret', short: 'kjærlighet og relasjon', when: 'aug–sep', period: 'Høysommer · 8 uker', scene: 'forest', quote: '«Et åpent hjerte trenger også beskyttelse og gode grenser.»',
    subtitle: 'Kjærlighet, relasjon og immunhelse',
    tema: 'Medfølelse, tilgivelse, empati, sårbarhet, emosjonell aksept og indre fred.',
    sesong: 'Høysommer og tidlig høst — august til oktober. Tid for innhøsting og takknemlighet.',
    farge: 'Grønn / rosa', element: 'Luft',
    anatomi: 'Bryst, hjerte, lunger, skuldre, armer, hender, kretsløp og brissel.',
    filosofi: 'Hjertet er broen mellom de kroppsnære og de mer refleksive sentrene. Det peker mot enhet og tilhørighet med andre og med naturen. Sårbarhet betyr ikke grenseløshet; et åpent hjerte trenger også beskyttelse og gode grenser.',
    patterns: ['Sorg', 'Bitterhet', 'Sjalusi', 'Ensomhet', 'Frykt for avvisning', 'Emosjonell avstengning'],
    praksis: [
      ['Kjærlig vennlighet', 'Gjenta vennlige ønsker for deg selv og andre for å støtte medfølelse og tilhørighet.'],
      ['Takknemlighet', 'Rett oppmerksomheten mot noe konkret du setter pris på, og legg merke til hvordan kroppen responderer.'],
      ['Hjerterom', 'Kjenn området rundt brystet og forestill deg litt mer plass rundt pust, følelser og behov.'],
      ['Selvmedfølelse', 'Møt en vanskelig opplevelse med samme varme og forståelse som du ville gitt en nær venn.'],
      ['Rolig koherent pust', 'Pust jevnt og uanstrengt, gjerne rundt fem til seks pust i minuttet hvis det føles behagelig.'],
      ['Hjerteomfavnelse', 'Hold rundt skuldrene eller overarmene og vugg eventuelt rolig fra side til side.'],
      ['Ørnens armer', 'Utfør bevegelsen kontrollert med oppmerksomhet på støtte, pust og egne grenser.'],
      ['Åpne og lukke armene', 'Åpne armene ut og samle dem inn igjen i takt med pusten.']],
    sekvenser: [['Fokus', '5–10 min', ['Rolig koherent pust', 'Skuldersirkler', 'ett minutts stillhet.']], ['Ro', '5–10 min', ['Hjerteomfavnelse', 'Forlenget utpust', 'Kjærlig vennlighet.']], ['Energi', '5–15 min', ['Ørnens armer', 'Kaktusarmer', 'valgfri lyd.']]] },
  { id: 'hals', num: 'V', c: '#9AB5C8', name: 'Halssenteret', short: 'stemme og uttrykk', when: 'senhøst', period: 'Senhøst · 6 uker', scene: 'fjord', quote: '«Hva er sant for meg nå?»',
    subtitle: 'Sannhet, stemme og uttrykk',
    tema: 'Kommunikasjon, autentisk stemme, selvuttrykk, dyp lytting og integritet.',
    sesong: 'Senhøst og begynnende mørketid. Den blå timen og lange kvelder inviterer til historiefortelling.',
    farge: 'Lyseblå', element: 'Rom / lyd',
    anatomi: 'Hals, nakke, kjeve, skuldre, ører, stemmebånd, svelg, spiserør og skjoldbruskkjertel.',
    filosofi: 'Halssenteret handler om å oversette indre erfaring til ord, lyd og handling. Sann kommunikasjon rommer både ærlig tale og tilstedeværende lytting. Å bruke stemmen innebærer også å kunne si nei, be om hjelp og tåle pausen før ordene kommer.',
    patterns: ['Usagte ord', 'Frykt for synlighet', 'Vansker med grenser', 'Kjevespenning', 'Overforklaring', 'Manglende lytting'],
    praksis: [
      ['Stillhetsmeditasjon', 'Sitt noen minutter uten å fylle stillheten og registrer lyd, pust og kropp med åpen oppmerksomhet.'],
      ['Dyp lytting', 'Lytt først til fjerne lyder, så lyder i rommet og til slutt lyder nær kroppen.'],
      ['Egen sannhet', 'Still spørsmålet «hva er sant for meg nå?» og lytt før du forsøker å formulere et svar.'],
      ['Stemme og resonans', 'Lag en behagelig tone og kjenn vibrasjonen i bryst, hals, ansikt eller hode.'],
      ['Løvepust', 'Åpne munnen, strekk tungen frem og slipp ut luften med en tydelig «haa»-lyd.'],
      ['Nynning', 'Nynn en enkel tone på utpust og la innpusten komme naturlig mellom hver runde.'],
      ['Kjeveslipp', 'La tennene være adskilt og masser tyggemuskulaturen med små, rolige sirkler.'],
      ['Rolige hodebevegelser', 'Utfør bevegelsen kontrollert med oppmerksomhet på støtte, pust og egne grenser.']],
    sekvenser: [['Fokus', '5–10 min', ['Humlepust', 'Rolige hodebevegelser', 'ett minutts stillhet.']], ['Ro', '5–10 min', ['Kjeveslipp', 'Rolig nesepust', 'Stillhetsmeditasjon.']], ['Energi', '5–15 min', ['Skuldersirkler', 'Lett dobbelthake', 'valgfri lyd.']]] },
  { id: 'oye', num: 'VI', c: '#8E6FD0', name: 'Øyenbrynssenteret', alias: 'Det indre øyet', short: 'intuisjon og indre syn', when: 'desember', period: 'Vintermørket · 6 uker', scene: 'aurora', quote: '«Når du ser innover uten å gripe, får det du trenger tid til å vise seg.»',
    subtitle: 'Intuisjon, innsikt og indre syn',
    tema: 'Intuisjon, indre visdom, fantasi, refleksjon og mental klarhet.',
    sesong: 'Høst- og vintermørket, særlig desember og tiden rundt vintersolverv.',
    farge: 'Indigo', element: 'Lys',
    anatomi: 'Panne, området mellom øyenbrynene, øyne, hjerne og sentralnervesystem.',
    filosofi: 'Dette senteret inviterer oss til å se forbi automatiske mønstre og overfladiske inntrykk. Intuisjon forstås ikke som en erstatning for fakta, men som evnen til å registrere erfaring, kroppssignaler og helhet før alt kan formuleres logisk.',
    patterns: ['Tankekjør', 'Mental forvirring', 'Tåkehjerne', 'Overanalyse', 'Mareritt', 'Digital overstimulering'],
    praksis: [
      ['Trataka med forsiktighet', 'Hvil blikket kort på en flamme eller et fast punkt, lukk øynene og observer etterbildet uten å presse.'],
      ['Indre visualisering', 'La et enkelt indre bilde, en farge eller et landskap få tre frem og endre seg fritt.'],
      ['Observasjon av tanker', 'Se tanker som mentale hendelser som kommer og går, uten å måtte følge eller stoppe dem.'],
      ['Mørkemeditasjon', 'Sitt i dempet lys og la øyne og sinn hvile fra sterke inntrykk og skjermer.'],
      ['Vekselvis neseborpust uten hold', 'Pust vekselvis gjennom høyre og venstre nesebor i rolig tempo uten pustehold.'],
      ['Humlepust', 'Lukk leppene og lag en rolig summetone på utpust som minner om en humle.'],
      ['Varme håndflater over øynene', 'Gni hendene varme og hold dem som kopper over lukkede øyne uten trykk.'],
      ['Perifert syn', 'Hvil blikket fremover og registrer samtidig det som finnes i ytterkantene av synsfeltet.']],
    sekvenser: [['Fokus', '5–10 min', ['Rolig nesepust', 'Balanseøvelser', 'ett minutts stillhet.']], ['Ro', '5–10 min', ['Varme håndflater over øynene', 'Pust med mykt blikk', 'Trataka med forsiktighet.']], ['Energi', '5–15 min', ['Kryssbevegelser', 'Øye–hånd-koordinasjon', 'valgfri lyd.']]] },
  { id: 'krone', num: 'VII', c: '#B090C8', name: 'Kronesenteret', short: 'bevissthet og helhet', when: 'nyttår', period: 'Midtvinter · 6 uker', scene: 'aurora', quote: '«Bevegelsen fullføres først når innsikt bringes tilbake til kroppen, relasjonene og hverdagen.»',
    subtitle: 'Bevissthet, mening og helhet',
    tema: 'Åndelig forbindelse, universell bevissthet, dyp fred, mening og enhet.',
    sesong: 'Midtvinter og overgangen til et nytt år. Stillheten, det hvite snødekket og det reflekterte lyset.',
    farge: 'Fiolett / hvit', element: 'Bevissthet',
    anatomi: 'Toppen av hodet, hjernen og hjernebarken. Symbolsk forbindes senteret med hypofysen.',
    filosofi: 'Kronesenteret handler om å gå forbi roller og merkelapper og oppleve tilhørighet til noe større. Det er ikke en flukt fra jorden. Bevegelsen fullføres først når innsikt bringes tilbake til kroppen, relasjonene og hverdagen.',
    patterns: ['Eksistensiell meningsløshet', 'Dyp isolasjon', 'Åndelig krise', 'Rigid tenkning', 'Frakobling fra kroppen', 'Flukt inn i det spirituelle'],
    praksis: [
      ['Åpen oppmerksomhet', 'La oppmerksomheten romme pust, kropp, lyd og tanker samtidig uten å velge ett bestemt fokus.'],
      ['Den tusenbladede lotusen', 'Visualiser en hvit eller fiolett lotus over hodet som symbol på åpenhet, mening og helhet.'],
      ['Meditasjon over mening', 'Reflekter rolig over hva som gir livet retning, verdi og tilhørighet akkurat nå.'],
      ['Vitnebevissthet', 'Legg merke til at du kan observere tanker og følelser uten å være identisk med dem.'],
      ['Uanstrengt nesepust', 'La nesepusten være stille, liten og fri for bevisst press.'],
      ['Rolig helkroppspust', 'Se for deg at hele kroppen deltar i pustens utvidelse og mykning.'],
      ['Kronløft', 'Se for deg at toppen av hodet løftes lett opp slik at ryggraden forlenges uten å stivne.'],
      ['Langsom yoga', 'Utfør en rolig sekvens med oppmerksomhet på pust, ledd og egne grenser.']],
    sekvenser: [['Fokus', '5–10 min', ['Uanstrengt nesepust', 'Meditativ gange', 'ett minutts stillhet.']], ['Ro', '5–10 min', ['Hodebunnsmassasje', 'Pust uten telling', 'Åpen oppmerksomhet.']], ['Energi', '5–15 min', ['Langsom yoga', 'Qi gong', 'valgfri lyd.']]] },
];
const FC_BY = Object.fromEntries(FC_CENTERS.map(c => [c.id, c]));
/* hjulet = naturens år (oktober nå). Tre sentre er gått; Halssenteret — senhøst og begynnende mørketid — er nå. */
const FC_YEAR = [['sakral', 'done'], ['mage', 'done'], ['hjerte', 'done'], ['hals', 'active'], ['rot', 'next'], ['oye', 'soon'], ['krone', 'soon']].map(([id, state]) => ({ ...FC_BY[id], state }));
const FC_NOW = FC_YEAR.find(p => p.state === 'active');
const FC_WEEK = 1, FC_WEEKS = 6;            // Halssenteret: 1. okt – 15. nov
const FC_SEQ_C = { Fokus: '#4F6BD0', Ro: '#4FA3B5', Energi: '#E3A857' };
const FC_SEQ_IC = { Fokus: 'target', Ro: 'waves', Energi: 'sun' };
const FC_SCENE = { rot: 'forest', sakral: 'fjord', mage: 'forest', hjerte: 'forest', hals: 'fjord', oye: 'aurora', krone: 'aurora' };

/* monoline-glyfer for hvert senter (øyet bruker det levende LsEye) */
function FcGlyph({ id, size = 16, color = '#fff', op = .85 }) {
  const s = { stroke: color, strokeWidth: 1.5, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round', opacity: op };
  const P = {
    rot: <path d="M12 3v8M12 11c-3 1-5 4-6 8M12 11c3 1 5 4 6 8M12 11v10M9 16l-2 1M15 16l2 1" {...s} />,
    sakral: <path d="M3 10c2-3 4-3 6 0s4 3 6 0 4-3 6 0M3 15c2-3 4-3 6 0s4 3 6 0 4-3 6 0" {...s} />,
    mage: <g {...s}><circle cx="12" cy="12" r="4" /><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6" /></g>,
    hjerte: <path d="M12 19.5s-7-4.3-7-9.6A3.9 3.9 0 0 1 12 7.6a3.9 3.9 0 0 1 7 2.3c0 5.3-7 9.6-7 9.6z" {...s} />,
    hals: <g {...s}><circle cx="7.5" cy="12" r="1.6" /><path d="M11 8.5a5 5 0 0 1 0 7M14.2 6a8.5 8.5 0 0 1 0 12M17.4 3.6a12 12 0 0 1 0 16.8" /></g>,
    oye: <g {...s}><path d="M3.5 12c2.6-3.6 5.4-5.4 8.5-5.4s5.9 1.8 8.5 5.4c-2.6 3.6-5.4 5.4-8.5 5.4S6.1 15.6 3.5 12z" /><circle cx="12" cy="12" r="2.4" /></g>,
    krone: <g {...s}><path d="M12 19c-3.8 0-6.8-1.7-8-4.6 3.3-.3 6 1.3 8 4.6zM12 19c3.8 0 6.8-1.7 8-4.6-3.3-.3-6 1.3-8 4.6z" /><path d="M12 19c-2-2.3-2.9-5.2-2.6-8.6 2 1.6 2.9 4.5 2.6 8.6zM12 19c2-2.3 2.9-5.2 2.6-8.6-2 1.6-2.9 4.5-2.6 8.6z" /><path d="M12 19c-1-3.4-.7-7.2 0-11 .7 3.8 1 7.6 0 11z" /></g>,
  };
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>{P[id]}</svg>;
}

/* levende symbol — øyet blunker (LsEye); de andre puster rolig, og halsens lydbuer bølger utover */
(() => { if (typeof document === 'undefined' || document.getElementById('fc-kf')) return; const st = document.createElement('style'); st.id = 'fc-kf';
  st.textContent = '@keyframes fcArc{0%,100%{opacity:.35}50%{opacity:1}}@keyframes fcBreathe{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}@media (prefers-reduced-motion: reduce){.fc-live,.fc-live *{animation:none!important}}';
  document.head.appendChild(st); })();
function FcLive({ id, size = 34, color, eyeLevel = 3 }) {
  if (id === 'oye' && typeof LsEye !== 'undefined') return <LsEye level={eyeLevel} size={size} glow={false} />;
  const col = color || (FC_BY[id] && FC_BY[id].c) || '#8E6FD0';
  if (id === 'hals') { const s = { stroke: col, strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round' };
    return <svg className="fc-live" viewBox="0 0 24 24" width={size * .62} height={size * .62} aria-hidden><circle cx="7.5" cy="12" r="1.7" fill={col} />
      {['M11 8.5a5 5 0 0 1 0 7', 'M14.2 6a8.5 8.5 0 0 1 0 12', 'M17.4 3.6a12 12 0 0 1 0 16.8'].map((d, k) => <path key={k} d={d} {...s} style={{ animation: `fcArc 3.2s ease-in-out ${k * .45}s infinite` }} />)}</svg>; }
  return <span className="fc-live" style={{ display: 'grid', animation: 'fcBreathe 6s ease-in-out infinite' }}><FcGlyph id={id} size={size * .6} color={col} op={1} /></span>;
}

/* ÅRSHJULET med de syv sentrene — dreies med fingeren, lander på nærmeste senter i pustetempo. Trykk på et senter åpner det. */
function FcWheel({ size = 236, eyeLevel = 3, onPick, style }) {
  const reduce = typeof LS_REDUCE === 'function' ? LS_REDUCE() : false;
  const Y = FC_YEAR, N = Y.length, SEG = 360 / N;
  const activeIdx = Y.findIndex(p => p.state === 'active');
  const rotFor = (i) => -90 - (i + .5) * SEG;
  const [rot, setRot] = React.useState(rotFor(activeIdx));
  const [sel, setSel] = React.useState(activeIdx);
  const [drag, setDrag] = React.useState(false);
  const ref = React.useRef(null), g = React.useRef({ last: 0, moved: 0, rot: rotFor(activeIdx) });
  const angleOf = (e) => { const r = ref.current.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
  const norm = (a) => ((a % 360) + 360) % 360;
  const idxUnderMark = (r) => Math.min(N - 1, Math.floor(norm(-90 - r) / SEG));
  const snap = (r) => { const i = idxUnderMark(r); const target = rotFor(i); const k = Math.round((r - target) / 360); return { i, rot: target + k * 360 }; };
  const down = (e) => { e.preventDefault(); setDrag(true); g.current.last = angleOf(e); g.current.moved = 0; try { ref.current.setPointerCapture(e.pointerId); } catch (x) {} };
  const move = (e) => { if (!drag) return; const a = angleOf(e); let d = a - g.current.last; if (d > 180) d -= 360; if (d < -180) d += 360; g.current.last = a; g.current.moved += Math.abs(d);
    g.current.rot += d; setRot(g.current.rot); setSel(idxUnderMark(g.current.rot)); };
  const up = (e) => { if (!drag) return; setDrag(false); const { i, rot: r } = snap(g.current.rot); g.current.rot = r; setRot(r); setSel(i); try { ref.current.releasePointerCapture(e.pointerId); } catch (x) {} };
  const tap = (i) => { if (g.current.moved > 5) return; const target = rotFor(i); const k = Math.round((g.current.rot - target) / 360); g.current.rot = target + k * 360; setRot(g.current.rot); setSel(i); onPick && onPick(Y[i]); };
  const R = size / 2, ring = 26, rr = R - ring / 2 - 4, gap = 2.4;
  const arc = (i) => { const a0 = (i * SEG + gap) * Math.PI / 180, a1 = ((i + 1) * SEG - gap) * Math.PI / 180;
    return `M${R + Math.cos(a0) * rr} ${R + Math.sin(a0) * rr} A${rr} ${rr} 0 0 1 ${R + Math.cos(a1) * rr} ${R + Math.sin(a1) * rr}`; };
  const P = Y[sel];
  const stateTxt = P.state === 'done' ? tr('fullført', 'completed') : P.state === 'active' ? tr('nå', 'now') : P.state === 'next' ? tr('neste', 'next') : tr('kommer', 'upcoming');
  const tr_ = drag || reduce ? 'none' : `transform 1.1s ${FC_EASE}`;
  return (
    <div ref={ref} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      style={Object.assign({ position: 'relative', width: size, height: size, touchAction: 'none', cursor: drag ? 'grabbing' : 'grab', userSelect: 'none', WebkitUserSelect: 'none' }, style)}>
      <span aria-hidden style={{ position: 'absolute', left: '50%', top: -3, transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderTop: '8px solid rgba(255,255,255,.9)', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,.3))', zIndex: 3 }} />
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={{ position: 'absolute', inset: 0, transform: `rotate(${rot}deg)`, transition: tr_, transformOrigin: '50% 50%' }} aria-hidden>
        <circle cx={R} cy={R} r={rr} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth={ring} />
        {Y.map((p, i) => { const lit = p.state === 'done' || p.state === 'active', isSel = i === sel;
          return <path key={p.id} d={arc(i)} fill="none" stroke={p.c} strokeWidth={isSel ? ring : ring - 6} strokeLinecap="round" opacity={lit ? (isSel ? 1 : .8) : (isSel ? .62 : .3)} style={{ transition: `stroke-width .6s ${FC_EASE}, opacity .6s` }} />; })}
      </svg>
      {Y.map((p, i) => {
        const a = (rot + (i + .5) * SEG) * Math.PI / 180;
        const x = R + Math.cos(a) * rr, y = R + Math.sin(a) * rr;
        const done = p.state === 'done', act = p.state === 'active', isSel = i === sel;
        const d = act ? 44 : 30;
        return (
          <button key={p.id} onPointerUp={() => tap(i)} aria-label={p.name} tabIndex={-1}
            style={{ position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: '50%', border: 'none', outline: 'none', padding: 0, cursor: 'pointer', display: 'grid', placeItems: 'center',
              transition: drag || reduce ? 'none' : `left 1.1s ${FC_EASE}, top 1.1s ${FC_EASE}, box-shadow .6s`,
              background: act ? 'rgba(255,255,255,.2)' : done ? `radial-gradient(circle at 35% 30%, #fff, ${p.c})` : 'rgba(20,16,40,.55)',
              backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
              boxShadow: (act ? `0 0 0 1px rgba(255,255,255,.65), 0 10px 26px -10px ${p.c}, 0 0 22px ${p.c}77` : done ? `0 6px 16px -6px ${p.c}aa, inset 0 1px 0 rgba(255,255,255,.9)` : 'inset 0 0 0 1px rgba(255,255,255,.3)') + (isSel ? ', 0 0 0 3px rgba(255,255,255,.35)' : ''),
              animation: act && !reduce ? 'lsBreathe 10s ease-in-out infinite' : 'none' }}>
            {act ? <FcLive id={p.id} size={38} color="#fff" eyeLevel={eyeLevel} />
              : <FcGlyph id={p.id} size={act ? 22 : done ? 16 : 14} color={done ? '#2A2340' : act ? '#fff' : 'rgba(255,255,255,.72)'} op={done ? .85 : .85} />}
          </button>);
      })}
      <div key={P.id} style={{ position: 'absolute', inset: ring + 14, borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 8, pointerEvents: 'none',
        background: `radial-gradient(circle, ${P.c}26, transparent 70%)`, animation: reduce ? 'none' : `lsFade .6s ${FC_EASE} both` }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 9.5, fontWeight: 700, letterSpacing: '.2em', textTransform: 'uppercase', color: P.c, filter: 'brightness(1.3)', whiteSpace: 'nowrap' }}>{stateTxt} · {P.num}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: P.name.length > 14 ? 15 : 17, lineHeight: 1.1, color: '#fff', marginTop: 5, whiteSpace: 'nowrap' }}>{P.name}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, color: 'rgba(255,255,255,.64)', marginTop: 4, whiteSpace: 'nowrap' }}>{P.short}</div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 9.5, fontWeight: 600, letterSpacing: '.06em', color: 'rgba(255,255,255,.5)', marginTop: 6, whiteSpace: 'nowrap' }}>{P.when}</div>
      </div>
    </div>
  );
}

/* en kort VIBE-sekvens som kan startes — Fokus · Ro · Energi */
function FcSeqRow({ c, s, onPlay, compact }) {
  const [label, tid, steps] = s; const col = FC_SEQ_C[label];
  return (
    <div onClick={onPlay} className="vibe-press" role="button" tabIndex={0} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', borderRadius: 22, padding: compact ? '10px 12px 10px 10px' : '12px 12px 12px 12px',
      background: 'color-mix(in srgb, var(--surface) 80%, transparent)', border: '1px solid rgba(255,255,255,.78)',
      boxShadow: `0 18px 30px -20px ${col}, 0 6px 12px -8px rgba(16,28,60,.16), inset 0 1.5px 0 rgba(255,255,255,.92), inset 0 -2px 4px rgba(120,150,200,.12)` }}>
      <span style={{ width: 38, height: 38, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
        background: `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, ${col} 10%, #fff) 52%, color-mix(in srgb, ${col} 28%, #fff) 100%)`,
        boxShadow: `0 8px 16px -8px ${col}, inset 0 1.5px 0 #fff, inset 0 -3px 6px color-mix(in srgb, ${col} 20%, transparent)` }}><Icon name={FC_SEQ_IC[label]} size={17} color={col} /></span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{label}</span>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11.5, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{tid}</span>
        </div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, lineHeight: 1.45, color: 'var(--ink-2)', marginTop: 3 }}>
          {steps.map((st, k) => <React.Fragment key={k}>{k > 0 && <span style={{ color: col, fontWeight: 700, margin: '0 5px' }}>+</span>}<span style={{ whiteSpace: 'nowrap' }}>{st}</span> </React.Fragment>)}</div>
      </div>
      {typeof FiPlay !== 'undefined' && <FiPlay size={32} c={col} />}
    </div>
  );
}

/* SENTERET — hele kompendiet for ett senter, i glassark */
function FcCenterSheet({ center, state, onClose, onPlay }) {
  const [leaving, setLeaving] = React.useState(false);
  const close = (then) => { if (leaving) return; setLeaving(true); setTimeout(() => { onClose && onClose(); then && then(); }, 320); };
  const c = center, col = c.c;
  const rise = (d) => ({ animation: `fshRise .7s ${FC_EASE} ${d}s both` });
  const h3 = { fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ink-3)', whiteSpace: 'nowrap' };
  const cell = { borderRadius: 18, padding: '12px 14px', background: 'color-mix(in srgb, var(--surface) 72%, transparent)', border: '1px solid rgba(255,255,255,.7)', boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,.85), 0 10px 20px -16px rgba(70,90,160,.5)' };
  const p = { margin: '6px 0 0', fontFamily: 'var(--font-ui)', fontSize: 13.5, lineHeight: 1.5, color: 'var(--ink)', textWrap: 'pretty' };
  const label = (t, n) => <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '22px 2px 10px' }}><span style={h3}>{t}</span><span style={{ flex: 1, height: 1, background: `linear-gradient(90deg, color-mix(in srgb, ${col} 40%, transparent), transparent)` }} /><span style={{ ...h3, letterSpacing: '.08em', fontWeight: 600, textTransform: 'none' }}>{n}</span></div>;
  const stTxt = state === 'done' ? tr('Fullført', 'Completed') : state === 'active' ? tr('Nå', 'Now') : state === 'next' ? tr('Neste', 'Next') : tr('Kommer', 'Upcoming');
  return (
    <FiSheetShell leaving={leaving} onScrim={() => close()} maxH="88%">
      <div className="vibe-scroll" style={{ position: 'relative', overflowY: 'auto', padding: '14px 18px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, ...rise(.04) }}>
          <span style={{ position: 'relative', width: 62, height: 62, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center',
            background: `radial-gradient(120% 120% at 32% 24%, #FFFFFF 0%, color-mix(in srgb, ${col} 12%, #fff) 52%, color-mix(in srgb, ${col} 34%, #fff) 100%)`,
            boxShadow: `0 14px 26px -10px ${col}, 0 3px 6px rgba(20,28,48,.12), inset 0 1.5px 0 #fff, inset 0 -4px 8px color-mix(in srgb, ${col} 24%, transparent)` }}>
            {c.id === 'oye' && typeof LsEye !== 'undefined' ? <LsEye level={3} size={46} glow={false} /> : <FcGlyph id={c.id} size={28} color={`color-mix(in srgb, ${col} 70%, #1A2540)`} op={1} />}
            <span style={{ position: 'absolute', right: -4, bottom: -2, minWidth: 24, height: 20, padding: '0 6px', borderRadius: 10, display: 'grid', placeItems: 'center', background: '#fff', boxShadow: `0 4px 10px -4px ${col}`, fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 500, color: `color-mix(in srgb, ${col} 70%, #1A2540)` }}>{c.num}</span>
          </span>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10.5, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: `color-mix(in srgb, ${col} 72%, #1A2540)`, whiteSpace: 'nowrap' }}>{stTxt}{c.alias ? ' · ' + c.alias : ''}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 25, lineHeight: 1.08, color: 'var(--ink)', marginTop: 3, whiteSpace: 'nowrap' }}>{c.name}</div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', marginTop: 3 }}>{c.subtitle}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap', ...rise(.1) }}>
          {[[tr('Farge', 'Colour'), c.farge], [tr('Element', 'Element'), c.element]].map(([k, v]) => (
            <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 12px 6px 8px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', background: 'color-mix(in srgb, var(--surface) 80%, transparent)', border: '1px solid rgba(255,255,255,.8)', boxShadow: `0 6px 12px -8px ${col}, inset 0 1px 0 #fff`, fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink)' }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: col, boxShadow: `0 0 8px ${col}` }} /><span style={{ color: 'var(--ink-3)', fontWeight: 600 }}>{k}</span>{v}</span>))}
        </div>
        <p style={{ margin: '18px 2px 0', fontFamily: 'var(--font-display)', fontSize: 16.5, lineHeight: 1.5, color: 'var(--ink)', textWrap: 'pretty', ...rise(.16) }}>{c.filosofi}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 8, marginTop: 18, ...rise(.22) }}>
          <div style={cell}><div style={h3}>{tr('Tema', 'Theme')}</div><p style={p}>{c.tema}</p></div>
          <div style={cell}><div style={h3}>{tr('Nordisk sesong', 'Nordic season')}</div><p style={p}>{c.sesong}</p></div>
          <div style={{ ...cell, gridColumn: '1 / -1' }}><div style={h3}>{tr('Anatomi og fysiologi', 'Anatomy and physiology')}</div><p style={p}>{c.anatomi}</p></div>
        </div>
        <div style={rise(.28)}>{label(tr('Følelser og mønstre', 'Feelings and patterns'), c.patterns.length + ' ' + tr('temaer', 'themes'))}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, ...rise(.3) }}>
          {c.patterns.map(t => <span key={t} style={{ padding: '6px 12px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', fontFamily: 'var(--font-ui)', fontSize: 12.5, color: 'var(--ink)', background: `color-mix(in srgb, ${col} 13%, rgba(255,255,255,.72))`, border: '1px solid rgba(255,255,255,.85)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.9)' }}>{t}</span>)}
        </div>
        <div style={rise(.34)}>{label(tr('Korte VIBE-sekvenser', 'Short VIBE sequences'), 'Fokus · Ro · Energi')}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, ...rise(.36) }}>
          {c.sekvenser.map(s => <FcSeqRow key={s[0]} c={c} s={s} onPlay={() => close(() => onPlay && onPlay(c, s))} />)}
        </div>
        <div style={rise(.4)}>{label(tr('Praksisbank', 'Practice bank'), c.praksis.length + ' ' + tr('øvelser', 'exercises'))}</div>
        <div style={{ ...cell, padding: '4px 14px', ...rise(.42) }}>
          {c.praksis.map(([n, d], k) => (
            <div key={n} style={{ display: 'flex', gap: 11, padding: '11px 0', borderTop: k ? '1px solid color-mix(in srgb, var(--ink) 7%, transparent)' : 'none' }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', marginTop: 6, flex: '0 0 auto', background: col, boxShadow: `0 0 0 3px color-mix(in srgb, ${col} 18%, transparent)` }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13.5, fontWeight: 600, color: 'var(--ink)' }}>{n}</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12.5, lineHeight: 1.45, color: 'var(--ink-2)', marginTop: 2, textWrap: 'pretty' }}>{d}</div>
              </div>
            </div>))}
        </div>
        <p style={{ margin: '18px 4px 0', fontFamily: 'var(--font-ui)', fontSize: 11.5, lineHeight: 1.5, color: 'var(--ink-3)', textWrap: 'pretty' }}>
          {tr('Kompendiet er støtte til egenomsorg og læring. Det erstatter ikke medisinsk utredning eller behandling. Ved vedvarende symptomer, graviditet eller legemiddelbruk — søk kvalifisert helsehjelp.', 'The compendium supports self-care and learning. It does not replace medical assessment or treatment. With persistent symptoms, pregnancy or medication — seek qualified health care.')}</p>
        <button onClick={() => close()} className="vibe-press" style={{ display: 'block', margin: '16px auto 0', height: 44, padding: '0 22px', border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>{tr('Lukk', 'Close')}</button>
      </div>
    </FiSheetShell>
  );
}


/* SESONGFOKUS-KORTET — samme form som Launch-kortet, men viser senteret som faktisk er nå */
function FiCenterBanner({ onOpen, minimal }) {
  const C = FC_NOW, v = C.c;
  const night = typeof glNight === 'function' && glNight();
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ink = `color-mix(in srgb, ${v} 62%, #1A2540)`;
  return (
    <div onClick={onOpen} className="vibe-press lh-rise" style={{ animationDelay: '.25s', marginTop: 14, padding: 1.5, cursor: 'pointer', borderRadius: 26, position: 'relative', overflow: 'hidden',
      background: `linear-gradient(135deg, ${v}88, #C0B0F555 40%, #96E8D244 70%, ${v}66)`, boxShadow: `0 22px 46px -24px ${v}, 0 4px 12px rgba(43,42,106,.08)` }}>
      <div style={{ position: 'relative', borderRadius: 25, overflow: 'hidden', padding: minimal ? '14px 14px' : '15px 14px 13px', ...glass('auto'),
        background: night ? 'linear-gradient(140deg, rgba(26,30,52,.92), rgba(20,22,42,.92))'
          : `radial-gradient(120% 130% at 0% 100%, ${v}33, transparent 62%), radial-gradient(90% 120% at 100% 0%, #C0B0F522, transparent 60%), var(--surface)` }}>
        {!reduce && <span aria-hidden className="lh-seasonsweep" style={{ position: 'absolute', top: '-40%', bottom: '-40%', width: '45%', pointerEvents: 'none', background: `linear-gradient(100deg, transparent, ${night ? 'rgba(200,220,255,.14)' : 'rgba(255,255,255,.55)'}, transparent)` }} />}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 13 }}>
          <div style={{ position: 'relative', width: 62, height: 62, flex: '0 0 auto', display: 'grid', placeItems: 'center' }}>
            <span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', padding: 1.2, background: `conic-gradient(from 0deg, ${v}, #B6D4F4, #C0B0F5, #96E8D2, ${v})`,
              WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', maskComposite: 'exclude',
              opacity: .8, animation: reduce ? 'none' : 'lsOrbit 26s linear infinite' }} />
            <span aria-hidden style={{ position: 'absolute', inset: 4, borderRadius: '50%', background: night ? 'rgba(255,255,255,.07)' : `radial-gradient(circle at 50% 28%, #fff, color-mix(in srgb, ${v} 10%, #fff) 70%)`,
              border: `1px solid ${night ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.9)'}`, boxShadow: `0 10px 22px -12px ${v}, inset 0 1px 0 rgba(255,255,255,.9)` }} />
            <span style={{ position: 'relative', display: 'grid', placeItems: 'center' }}><FcLive id={C.id} size={50} color={night ? '#DCE8F2' : ink} /></span>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 9.5, fontWeight: 700, letterSpacing: '.2em', textTransform: 'uppercase', color: night ? '#CFE0EE' : ink, whiteSpace: 'nowrap' }}>{tr('Sesongfokus', 'Season focus')} · {C.num}</span>
              {!minimal && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap', background: `color-mix(in srgb, ${v} 16%, transparent)`, border: `1px solid color-mix(in srgb, ${v} 30%, transparent)`,
                fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, color: night ? '#CFE0EE' : ink }}>{C.when}</span>}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 23, color: 'var(--ink)', margin: '4px 0 3px', lineHeight: 1.05, whiteSpace: 'nowrap' }}>{C.name}</div>
            <p style={{ margin: 0, fontFamily: 'var(--font-ui)', fontSize: 12.5, lineHeight: 1.45, color: 'var(--ink-3)' }}>{C.subtitle}</p>
          </div>
          <span style={{ width: 32, height: 32, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', alignSelf: 'center', background: 'var(--grad-brand)', boxShadow: '0 10px 22px -10px #8E6FD0cc' }}>
            <Icon name="chevron-right" size={15} color="#fff" /></span>
        </div>
        {!minimal && <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 5, marginTop: 12 }}>
          {Array.from({ length: FC_WEEKS }, (_, i) => { const past = i < FC_WEEK - 1, now = i === FC_WEEK - 1;
            return <span key={i} style={{ flex: 1, height: now ? 5 : 3.5, borderRadius: 3, background: now ? 'var(--grad-brand)' : past ? `color-mix(in srgb, ${v} 55%, transparent)` : 'color-mix(in srgb, var(--ink-3) 16%, transparent)', boxShadow: now ? `0 0 12px ${v}` : 'none' }} />; })}
          <span style={{ marginLeft: 4, fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 600, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{tr(`uke ${FC_WEEK}/${FC_WEEKS}`, `week ${FC_WEEK}/${FC_WEEKS}`)}</span>
        </div>}
      </div>
    </div>
  );
}

const fcStart = (go, c, s) => go('video', { title: `${c.name} · ${s[0]}`, scene: FC_SCENE[c.id] || 'aurora', cat: tr('Sekvens', 'Sequence'), dur: s[1], instr: 'Malin R. Olsen' });

Object.assign(window, { FC_CENTERS, FC_YEAR, FC_BY, FC_NOW, FcGlyph, FcLive, FcWheel, FcSeqRow, FcCenterSheet, FiCenterBanner, fcStart });
