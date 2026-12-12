/* VIBE Final Offline — ÅRSHJULET: data. Tolv måneder (tittel · kjerneord · spørsmål · natur · tema), seks linser,
   sju praksiskategorier, øvelsespool, veiledere. Kun Vibe Final Offline. Velvære-språk: beskriver, lover ingen effekt. */
const FY_EASE = 'cubic-bezier(.42,0,.18,1)';
const FY_REDUCE = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FY_GOLD = '#D8A95A';
const fyHex = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const fyRgba = (h, a) => { const [r, g, b] = fyHex(h); return `rgba(${r},${g},${b},${a})`; };
const fyShade = (h, k) => { const f = (v) => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return '#' + fyHex(h).map(v => f(v).toString(16).padStart(2, '0')).join(''); };

/* ---- tolv måneder — tittel og kjerneord nøyaktig som i bildet; farger etter årstid (vinter blå→lilla, vår turkis→grønn, sommer gul, høst oransje→rød) ---- */
/* kjerneordene står med stor forbokstav i pillene («Indre varme», «Slippe taket»); dataene er små bokstaver fordi de også brukes midt i setninger */
const fyCap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
const FY_MONTHS = [
  { id: 'jan', no: 'Januar', en: 'January', t: 'Stillhet', te: 'Stillness', words: ['slippe taket', 'lytting', 'dyp hvile', 'søvn', 'dagslys'], c: '#4C74E6', season: 'vinter', lenses: ['sovn', 'hvile', 'bevissthet'],
    q: 'Hva blir mulig å høre når jeg gir stillheten plass?', nat: 'Dyp vinter. Energien vender innover og samler seg.', tema: 'Søvn, dyp hvile, dagslys og sanselig stillhet. Kroppsskanning som inngang til å lytte innover.', greet: 'Vi lytter innover.',
    guide: { pust: 'Legg merke til den naturlige pusten. La den få gå rolig.', meditasjon: 'Sitt i stillheten en stund. Lytt, uten å lete etter noe.', dyphvile: 'La kroppen synke. Stillheten er allerede her.' } },
  { id: 'feb', no: 'Februar', en: 'February', t: 'Retning', te: 'Direction', words: ['mening', 'intensjon', 'indre retning', 'tankemønstre'], c: '#52B5EC', season: 'vinter', lenses: ['bevissthet', 'hvile'],
    q: 'Hvilken retning kjennes sann for meg akkurat nå?', nat: 'Lyset kommer tilbake, litt hver dag. Energien begynner å peke fremover.', tema: 'Tankemønstre, oppmerksomhet og intensjon. Pust og fokusøvelser som samler sinnet om én retning.', greet: 'Vi finner retningen.' },
  { id: 'mar', no: 'Mars', en: 'March', t: 'Flyt', te: 'Flow', words: ['følelser', 'skaperglede'], c: '#3FCDBE', season: 'vår', lenses: ['bevegelse', 'bevissthet'],
    q: 'Hva skjer når jeg lar følelsene få bevege seg?', nat: 'Isen løsner. Vann og lys begynner å bevege seg igjen.', tema: 'Følelser, bevegelse og skaperglede. Myk, rytmisk bevegelse og pust som følger kroppens egen flyt.', greet: 'Vi lar det bevege seg.' },
  { id: 'apr', no: 'April', en: 'April', t: 'Takknemlighet', te: 'Gratitude', words: ['åpenhet', 'kontakt', 'selvmedfølelse'], c: '#5FC857', season: 'vår', lenses: ['relasjoner', 'bevissthet'],
    q: 'Hva er allerede godt, her hvor jeg står?', nat: 'Våren åpner seg. Energien vender utover, mot lys og kontakt.', tema: 'Hjerte, pust og kontakt. Øvelser i åpenhet, takknemlighet og selvmedfølelse.', greet: 'Vi åpner opp.' },
  { id: 'mai', no: 'Mai', en: 'May', t: 'Styrke', te: 'Strength', words: ['handling', 'retning', 'grenser'], c: '#A6D83F', season: 'vår', lenses: ['bevegelse', 'kosthold'],
    q: 'Hvor kjenner jeg kraften min, og hva vil jeg bruke den på?', nat: 'Veksten er intens. Energien vil ut i handling.', tema: 'Kjerne, holdning og grenser. Bevegelse som bygger stødighet, og pust som gir retning til handling.', greet: 'Vi står støtt.' },
  { id: 'jun', no: 'Juni', en: 'June', t: 'Glede', te: 'Joy', words: ['livsutfoldelse', 'fellesskap'], c: '#EFD93A', season: 'sommer', lenses: ['relasjoner', 'bevegelse'],
    q: 'Hva gir meg glede uten å kreve noe tilbake?', nat: 'Lyse netter. Energien er åpen, lett og delt med andre.', tema: 'Lek, pust og fellesskap. Øvelser som kan gjøres ute, sammen og med et smil.', greet: 'Vi folder oss ut.' },
  { id: 'jul', no: 'Juli', en: 'July', t: 'Frihet', te: 'Freedom', words: ['sansing', 'egen rytme'], c: '#F3C93A', season: 'sommer', lenses: ['bevegelse', 'kosthold', 'hvile'],
    q: 'Hvordan kjennes min egen rytme når ingen andre bestemmer tempoet?', nat: 'Høysommer. Tiden går saktere, og sansene får plass.', tema: 'Sanser, hud og egen rytme. Sansemeditasjon, bevegelse i naturen og hvile uten klokke.', greet: 'Vi følger egen rytme.' },
  { id: 'aug', no: 'August', en: 'August', t: 'Kommunikasjon', te: 'Communication', words: ['lytting', 'stemme', 'sannhet'], c: '#F0A83A', season: 'sommer', lenses: ['relasjoner', 'bevissthet'],
    q: 'Hva vil jeg si, og hva trenger jeg å høre?', nat: 'Sensommer. Energien samler seg igjen etter sommerens åpenhet.', tema: 'Stemme, pust og lytting. Lyd, nynning og øvelser i å tale og lytte sant.', greet: 'Vi lytter og taler sant.' },
  { id: 'sep', no: 'September', en: 'September', t: 'Balanse', te: 'Balance', words: ['fokus', 'kapasitet', 'resiliens'], c: '#EC873C', season: 'høst', lenses: ['hvile', 'bevegelse', 'kosthold'],
    q: 'Hva holder meg i balanse når hverdagen tar fart?', nat: 'Dagene jevner seg ut. Energien søker rytme og struktur.', tema: 'Nervesystem, fokus og kapasitet. Koherent pust, korte fokusøkter og hvile som del av rytmen.', greet: 'Vi finner balansen.' },
  { id: 'okt', no: 'Oktober', en: 'October', t: 'Fundament', te: 'Foundation', words: ['stabilitet', 'trygghet'], c: '#E0503F', season: 'høst', lenses: ['sovn', 'hvile', 'kosthold'],
    q: 'Hva gir meg trygghet når det blir mørkere?', nat: 'Løvet faller. Energien går ned i røttene.', tema: 'Føtter, bekken og pust mot bakken. Jordende bevegelse og kroppsskanning med tyngde.', greet: 'Vi bygger fundamentet.' },
  { id: 'nov', no: 'November', en: 'November', t: 'Selvomsorg', te: 'Self-care', words: ['indre varme', 'gi litt slipp', 'relasjoner'], c: '#E268A8', season: 'høst', lenses: ['relasjoner', 'hvile', 'sovn'],
    q: 'Hvordan kan jeg ta vare på egne behov og samtidig være i god kontakt med andre?', nat: 'Dagene blir mørkere. Energien vender seg mot varme, omsorg og kontakt.', tema: 'Hud, sanser og nervesystem. Varme, berøring og kroppens signaler om behov for kontakt, egentid og grenser.', greet: 'Vi tar vare på varmen.',
    guide: { pust: 'Lang og dyp pust. La utpusten bli litt lengre enn innpusten.', bevegelse: 'Rolig berøring og små bevegelser. Varmen kommer innenfra.' } },
  { id: 'des', no: 'Desember', en: 'December', t: 'Refleksjon', te: 'Reflection', words: ['observere', 'dyp hvile', 'tilhørighet'], c: '#8A5BE0', season: 'vinter', lenses: ['bevissthet', 'sovn', 'hvile'], sym: 'eye',
    q: 'Hva har året vist meg som jeg vil ta med videre?', nat: 'Mørketid og vintersolverv. Energien hviler og ser tilbake.', tema: 'Dyp hvile, søvn og det indre blikket. Observasjon av tanker og rolig refleksjon over året.', greet: 'Vi ser tilbake, rolig.' },
];
const FY_SEASONS = [['VINTER', 'WINTER', 0], ['VÅR', 'SPRING', 90], ['SOMMER', 'SUMMER', 180], ['HØST', 'AUTUMN', 270]];
const fyMonthName = (m) => tr(m.no, m.en);
const fyTitle = (m) => tr(m.t, m.te);

/* ---- seks linser — livsområder, perspektiver (ikke innholdskategorier). Rekkefølge = indre ring med klokka fra kl. 12 ---- */
const FY_LENSES = {
  hvile: { no: 'Hvile', en: 'Rest', tint: '#EBDFF8', c: '#8E6FD0', words: ['ro', 'restitusjon', 'nervesystem'] },
  bevegelse: { no: 'Bevegelse', en: 'Movement', tint: '#E4F4D3', c: '#5FAE4C', words: ['somatisk', 'mobilitet', 'styrke', 'energi'] },
  kosthold: { no: 'Kosthold', en: 'Nutrition', tint: '#F8F2CC', c: '#B39A2A', words: ['sesongmat', 'næring', 'energi'] },
  bevissthet: { no: 'Bevissthet', en: 'Awareness', tint: '#FBDFE6', c: '#D9507A', words: ['tilstedeværelse', 'refleksjon', 'mening'] },
  relasjoner: { no: 'Relasjoner', en: 'Relationships', tint: '#FCE5DA', c: '#E2654F', words: ['selvomsorg', 'nærhet', 'fellesskap'] },
  sovn: { no: 'Søvn', en: 'Sleep', tint: '#DCE6FA', c: '#5B7BD5', words: ['søvnkvalitet', 'døgnrytme', 'restitusjon'] },
};
const FY_LENS_ORDER = ['hvile', 'bevegelse', 'kosthold', 'bevissthet', 'relasjoner', 'sovn'];
const fyLensName = (id) => { const L = FY_LENSES[id]; return L ? tr(L.no, L.en) : ''; };

/* ---- sju praksiskategorier i fast rekkefølge, med månedens veiledningslinje (én setning) ---- */
const FY_CATS = [
  { id: 'pust', no: 'Pust', en: 'Breath', ic: 'wind', scene: 'fjord', line: 'Legg merke til den naturlige pusten. La den få gå rolig.' },
  { id: 'meditasjon', no: 'Meditasjon', en: 'Meditation', ic: 'brain', scene: 'aurora', line: 'Sitt en stund uten å måtte komme noe sted.' },
  { id: 'indre', no: 'Indre liv', en: 'Inner life', ic: 'sparkles', scene: 'forest', line: 'Et kort møte med det som rører seg i deg nå.' },
  { id: 'bevegelse', no: 'Bevegelse', en: 'Movement', ic: 'person-standing', scene: 'mountain', line: 'Beveg deg rolig, innenfor det som kjennes godt.' },
  { id: 'dyphvile', no: 'Dyp hvile', en: 'Deep rest', ic: 'feather', scene: 'rest', line: 'Legg deg ned. Kroppen vet hvordan den hviler.' },
  { id: 'sovn', no: 'Søvn', en: 'Sleep', ic: 'moon', scene: 'aurora', line: 'Rolige innganger mot natten.' },
  { id: 'lyd', no: 'Lyd', en: 'Sound', ic: 'audio-lines', scene: 'bowl', line: 'Lytt. Det er alt som trengs.' },
];
const FY_CAT = Object.fromEntries(FY_CATS.map(c => [c.id, c]));
const fyCatName = (c) => tr(c.no, c.en);
const FY_TIMES = [['morgen', 'Morgen', 'Morning', 'sunrise'], ['dag', 'Dag', 'Day', 'sun'], ['kveld', 'Kveld', 'Evening', 'moon']];
const fyNow = () => { const h = new Date().getHours(); return h < 11 ? 'morgen' : h < 17 ? 'dag' : 'kveld'; };

/* ---- veilederne — Malin, Anette, Stian, Ellen, Adela og «Jan Tore / VIBE Musikk» for lyd ---- */
const FY_GUIDES = {
  malin: { id: 'malin', name: 'Malin R. Olsen', role: 'veileder i pust og meditasjon', genre: 'Meditasjon', city: 'Oslo', scene: 'fjord', specialties: ['Pust', 'Meditasjon', 'Dyp hvile'], quote: 'det som er stille i deg, er aldri borte.', bio: 'Malin leder VIBEs årshjul og veileder i pust, meditasjon og dyp hvile. Øvelsene hennes er korte, rolige og laget for hverdagen.' },
  anette: { id: 'anette', name: 'Anette', role: 'yogalærer', genre: 'Yoga', city: 'Bergen', scene: 'forest', specialties: ['Myk yoga', 'Morgenrutine', 'Pust'], quote: 'start der du står, med det du har.', bio: 'Anette underviser myk, kroppsnær yoga og enkle morgenrutiner, med god tid i hver bevegelse.' },
  stian: { id: 'stian', name: 'Stian', role: 'bevegelsesveileder', genre: 'Bevegelse', city: 'Stavanger', scene: 'mountain', specialties: ['Mobilitet', 'Energiøkter', 'Gange'], quote: 'kroppen liker å bli brukt rolig og ofte.', bio: 'Stian veileder i mobilitet og rolige energiøkter som kan gjøres hjemme, uten utstyr.' },
  ellen: { id: 'ellen', name: 'Ellen', role: 'søvnveileder', genre: 'Søvn', city: 'Tromsø', scene: 'rest', specialties: ['Innsovning', 'Yoga nidra', 'Kveldsrutine'], quote: 'natten begynner lenge før du legger deg.', bio: 'Ellen veileder i innsovning, yoga nidra og rolige kveldsrutiner.' },
  adela: { id: 'adela', name: 'Adela', role: 'meditasjonsveileder', genre: 'Meditasjon', city: 'Oslo', scene: 'lake', specialties: ['Kroppsskanning', 'Kjærlig vennlighet', 'Takknemlighet'], quote: 'oppmerksomhet er en vennlig handling.', bio: 'Adela veileder i kroppsskanning, kjærlig vennlighet og korte takknemlighetsøvelser.' },
  jantore: { id: 'jantore', name: 'Jan Tore / VIBE Musikk', role: 'lyd og musikk', genre: 'Lyd', city: 'Trondheim', scene: 'bowl', specialties: ['Lydbad', '432 Hz', 'Toner'], quote: 'lyd trenger ikke forklares — bare lyttes til.', bio: 'Jan Tore lager VIBEs lydreiser og toner for hvile, fokus og søvn.' },
};
const fyFirst = (id) => id === 'jantore' ? 'Jan Tore' : (FY_GUIDES[id] ? FY_GUIDES[id].name.split(' ')[0] : '');

/* ---- øvelsespool per kategori: [tittel, veileder, varighet (min | 'video' | '5/10/15'), tidspunkt[], behov, linser[], låst?] ---- */
const FY_POOL = {
  pust: [
    ['Gi slipp med sukk', 'malin', 4, ['morgen', 'kveld'], 'ro', ['hvile']],
    ['AUM', 'malin', 5, ['kveld'], 'ro', ['hvile', 'bevissthet']],
    ['Lang og dyp pust', 'malin', 7, ['morgen', 'dag', 'kveld'], 'ro', ['hvile']],
    ['Koherent pust', 'anette', 6, ['morgen', 'dag'], 'fokus', ['hvile']],
    ['Energipust', 'stian', 4, ['morgen'], 'energi', ['bevegelse'], true],
    ['Forlenget utpust', 'malin', 5, ['kveld'], 'ro', ['sovn']]],
  meditasjon: [
    ['Stillhetsmeditasjon', 'malin', '5/10/15', ['kveld'], 'ro', ['bevissthet', 'hvile']],
    ['Åpen oppmerksomhet og lytting', 'malin', 10, ['dag'], 'fokus', ['bevissthet']],
    ['Kroppsskanning', 'adela', 12, ['kveld'], 'ro', ['hvile', 'sovn']],
    ['Kjærlig vennlighet', 'adela', 9, ['morgen', 'dag'], 'ro', ['relasjoner'], true],
    ['Fokusmeditasjon', 'ellen', 8, ['morgen', 'dag'], 'fokus', ['bevissthet']]],
  indre: [
    ['Tre ting å takke for', 'adela', 4, ['morgen', 'kveld'], 'ro', ['relasjoner', 'bevissthet']],
    ['Intensjon for dagen', 'anette', 3, ['morgen'], 'fokus', ['bevissthet']],
    ['Skrive deg stille', 'malin', 8, ['kveld'], 'ro', ['bevissthet'], true]],
  bevegelse: [
    ['Barnets posisjon', 'malin', 5, ['kveld'], 'ro', ['bevegelse', 'hvile']],
    ['Beroligende berøring i øret', 'malin', 'video', ['dag', 'kveld'], 'ro', ['hvile', 'relasjoner']],
    ['Myk morgenflyt', 'anette', 12, ['morgen'], 'energi', ['bevegelse']],
    ['Mobilitet for rygg og hofter', 'stian', 10, ['dag'], 'energi', ['bevegelse'], true],
    ['Rolig gange inne', 'stian', 6, ['dag'], 'fokus', ['bevegelse']]],
  dyphvile: [
    ['Dyp hvile inn i søvn', 'malin', 15, ['kveld'], 'ro', ['sovn', 'hvile']],
    ['Yoga nidra', 'ellen', 22, ['dag', 'kveld'], 'ro', ['hvile'], true],
    ['Ti minutter hvile', 'adela', 10, ['dag'], 'ro', ['hvile']]],
  sovn: [
    ['Inn i natten', 'ellen', 18, ['kveld'], 'ro', ['sovn']],
    ['Pust for innsovning', 'ellen', 8, ['kveld'], 'ro', ['sovn', 'hvile'], true],
    ['Kveldens nedtrapping', 'malin', 12, ['kveld'], 'ro', ['sovn']]],
  lyd: [
    ['Dype toner', 'jantore', 30, ['kveld'], 'ro', ['hvile']],
    ['Morgenlys 432 Hz', 'jantore', 20, ['morgen', 'dag'], 'fokus', ['bevissthet'], true],
    ['Nordlys-lytt', 'jantore', 40, ['kveld'], 'ro', ['sovn']]],
};
const fyItem = (cat, a, mi) => ({ id: mi + '-' + cat + '-' + a[0], cat, t: a[0], who: a[1], dur: a[2], tid: a[3], need: a[4], lens: a[5], ex: !!a[6], scene: FY_CAT[cat].scene });
/* månedenes egne, publiserte øvelser (januar fullt, november sparsomt — fra spesifikasjonen) */
const FY_OWN = { 0: ['Gi slipp med sukk', 'AUM', 'Stillhetsmeditasjon', 'Åpen oppmerksomhet og lytting', 'Barnets posisjon', 'Dyp hvile inn i søvn'], 10: ['Lang og dyp pust', 'Beroligende berøring i øret'] };
const fyRot = (arr, k) => arr.length ? arr.slice(k % arr.length).concat(arr.slice(0, k % arr.length)) : arr;

/* innholdet for en måned i en gitt tetthet — grupper per kategori i fast rekkefølge; tomme kategorier finnes ikke */
function fyContent(mi, density) {
  if (density === 'tomt') return [];
  const own = FY_OWN[mi] || [];
  const groups = [];
  FY_CATS.forEach((c, ci) => {
    const pool = FY_POOL[c.id];
    const mine = pool.filter(a => own.includes(a[0]));
    const rest = fyRot(pool.filter(a => !own.includes(a[0])), mi + ci);
    let list;
    if (density === 'fullt') { const n = Math.max(2, Math.min(3, mine.length || 2 + ((mi + ci) % 2))); list = mine.concat(rest).slice(0, Math.max(n, mine.length)); }
    else list = mine.slice(0, 2);
    if (list.length) groups.push({ cat: c, items: list.map(a => fyItem(c.id, a, mi)) });
  });
  if (density === 'sparsomt') {
    if (groups.length) return groups.slice(0, 3);
    const cats = fyRot(['pust', 'meditasjon', 'dyphvile', 'bevegelse'], mi).slice(0, 2 + (mi % 2));
    return FY_CATS.filter(c => cats.includes(c.id)).map(c => ({ cat: c, items: fyRot(FY_POOL[c.id], mi).slice(0, 1 + (mi % 2)).map(a => fyItem(c.id, a, mi)) }));
  }
  return groups;
}
const fyGuides = (groups) => Array.from(new Set(groups.flatMap(g => g.items.map(i => i.who))));
const fyDur = (d) => d === 'video' ? tr('Video', 'Video') : typeof d === 'string' ? d + ' min' : d + ' min';
const fyLine = (m, c) => (m.guide && m.guide[c.id]) || c.line;
const fyGuestWhy = (m, tid) => tr(`Fordi det er ${tid} nå, og måneden handler om ${m.t.toLowerCase()}.`, `Because it is ${tid === 'morgen' ? 'morning' : tid === 'dag' ? 'daytime' : 'evening'}, and this month is about ${m.te.toLowerCase()}.`);

/* profiler for veilederne — åpnes i den vanlige fagperson-skjermen */
(() => {
  if (typeof window === 'undefined' || window.__fyGuidesInstalled) return; window.__fyGuidesInstalled = true;
  const vids = (id) => Object.entries(FY_POOL).flatMap(([cat, L]) => L.filter(a => a[1] === id).map(a => ({ t: a[0], dur: fyDur(a[2]), scene: FY_CAT[cat].scene, genre: FY_CAT[cat].no, ex: !!a[6] })));
  const profiles = Object.fromEntries(Object.values(FY_GUIDES).map(g => [g.id, { ...g, since: 2024, videos: vids(g.id) }]));
  window.FY_PROFILES = profiles;
  const prev = window.FU_INSTR;
  window.FU_INSTR = (id) => (typeof FU_INSTRUCTORS !== 'undefined' && FU_INSTRUCTORS.find(i => i.id === id)) || profiles[id] || (prev ? prev(id) : null);
})();

/* tweaks → konfigurasjon */
const FY_MONTH_OPTS = ['Auto (i dag)'].concat(FY_MONTHS.map(m => m.no));
const FY_LENS_OPTS = ['Ingen'].concat(FY_LENS_ORDER.map(id => FY_LENSES[id].no));
function fyConfig(tw, member) {
  const mi = FY_MONTH_OPTS.indexOf(tw.fyMonth) - 1;
  const li = FY_LENS_OPTS.indexOf(tw.fyLens) - 1;
  return { month: mi >= 0 ? mi : new Date().getMonth(), density: (tw.fyDensity || 'Fullt').toLowerCase(), lens: li >= 0 ? FY_LENS_ORDER[li] : null,
    member: !!member, greeting: tw.fyGreeting !== false, away: !!tw.fyAway };
}

Object.assign(window, { FY_EASE, FY_REDUCE, FY_GOLD, fyRgba, fyShade, FY_MONTHS, FY_SEASONS, fyMonthName, fyTitle, FY_LENSES, FY_LENS_ORDER, fyLensName, FY_CATS, FY_CAT, fyCatName, FY_TIMES, fyNow, FY_GUIDES, fyFirst, FY_POOL, fyContent, fyGuides, fyDur, fyLine, fyGuestWhy, FY_MONTH_OPTS, FY_LENS_OPTS, fyConfig });
