# Følgetekst (lim inn øverst, før selve prompten — legg ved de tre bildene og utviklerspecen)

Hei! Jeg vil at du legger til et nytt **lytteformat** i **«Vibe Final Offline»**-prototypen: egne sider og en egen spiller for guidet lydinnhold (typisk meditasjon), med **bakgrunnslyder** og **lyttetid**. Vibe MVP, Vibe Future, Vibe New, Vibe Launch og Admin panel skal forbli helt urørte.

Problemet i dag er at guidet lyd vises med oppsettet for videokurs. Det er ikke video, og det er heller ikke lydlandskap fra Lyd-seksjonen. Det trenger sitt eget format.

Vedleggene:

1. **Utkast med tre skjermer** (hjem, øktside, spiller). Øktsiden og spilleren viser oppsettet vi vil ha. Hjemskjermen er bare kontekst og skal ikke brukes.
2. **Utkast av «Lyttetid»**. Viser oppsettet for lyttetid-arket.
3. **Skjermbilde av appen i dag**. Dette er problemet, ikke et forbilde.
4. **Utviklerspecen** («Listening Format»). Bakgrunn og regler i detalj.

Utkastene bestemmer **oppsettet**. Utseende og animasjoner bestemmer du selv ut fra prototypens eksisterende designsystem og bevegelsesspråk. Utkastene sier på noen punkter imot seg selv. Det er ryddet opp i del 9, og der utkast og prompt er uenige, gjelder prompten.

Full spesifikasjon følger:

---

# MASTERPROMPT — Lytteformat: lytteøkter og lyttekurs (kun «Vibe Final Offline»)

## 0. Rammer

- Følg utkastene for oppsett og rekkefølge på elementene. Følg prototypens designsystem for alt visuelt. Gjenbruk eksisterende komponenter der de finnes (veilederkort, «Neste i serien», piller, ark, kort).
- Overganger, ark som åpnes og tilstander som skifter skal være myke og i prototypens bevegelsesspråk.
- Prototypen trenger ikke spille ekte lyd. Simuler avspilling, tid og tilstander.
- **Ikke endre** hjemskjermen, navigasjonen, hilsenen, bunnlinjen eller andre skjermer ut fra utkastet. Bare det som gjelder lytteformatet skal inn.
- Videoøkter og videokurs beholder dagens oppsett. Lydlandskap i Lyd-seksjonen beholder sitt.

## 1. Prototype-tweaks (må finnes)

- **Lytteinnhold:** `enkeltøkt` (standard) · `leksjon i lyttekurs`
- **Opptak:** `kun stemme` (standard) · `ferdig mikset`
- **Fase:** `veiledning` (standard) · `etter veiledningen`

Hva de gjør:

- **Lytteinnhold** bytter mellom en frittstående økt og en leksjon som ligger i et kurs (del 4).
- **Opptak:** med `kun stemme` finnes varianter og musikkvalg. Med `ferdig mikset` ligger musikken allerede i opptaket: ingen varianter på øktsiden og ingen «Musikk»-del i bakgrunnslyder (del 6).
- **Fase** hopper spilleren til tilstanden etter at veiledningen er ferdig, mens lyttetiden fortsatt går (del 8).

## 2. Hvilket innhold får lytteformatet

- Alt guidet lydinnhold som i dag vises med videokurs-oppsettet: meditasjon, hypnose, guidet pust, søvnreiser og lydbaserte kurs.
- Formatet følger hver enkelt økt eller leksjon, ikke kurset.
- Kurs der alle leksjoner er lytteøkter, merkes **«Lyttekurs»**. Kurs med bare video merkes **«Videokurs»**.

## 3. Øktsiden (midtre skjerm i utkastet)

Fra topp til bunn:

1. **Bilde** med tilbake, hjerte og mer-meny.
2. **Typeetikett** (f.eks. «MEDITASJON»), **tittel**, **«Med [fullt navn]»**.
3. **Beskrivelse:** øktens egen tekst.
4. **Veilederkort** (eksisterende komponent).
5. **Hovedknapp: «Lytt nå»**. Finnes det en lagret posisjon: **«Fortsett å lytte»**.
6. **«Velg variant»** med én rad per variant: ikon, navn og varighet.

Regler:

- Én variant er alltid valgt og tydelig markert. Trykk på en rad velger den, men starter ikke avspilling. «Lytt nå» starter den valgte varianten med en gang.
- Forhåndsvalgt er varianten brukeren brukte sist, ellers øktens standard.
- Med bare én variant, og med `ferdig mikset`, vises ikke «Velg variant».
- Ingen videoramme, og ingen tekst som omtaler økten som video.
- Sikkerhetslinjen «Ta det i ditt eget tempo. Stopp hvis du kjenner deg uvel.» beholdes på øktsiden der den allerede finnes i prototypen.

## 4. Lyttekurs

**Leksjon i et lyttekurs** bruker øktsiden i del 3, med to tillegg:

- En **kurslinje** under tittelen: kursets navn og **«Økt 1 av 7»**, som lenke til kurset. Den erstatter dagens avkortede kursnavn over tittelen.
- **«Neste i serien»** nederst (eksisterende liste): nummer, tittel, type og minutter, og tilstand («Spilles nå», fullført, låst).

**Kurssiden** bruker eksisterende kursside, med disse forskjellene:

- Merket **«Lyttekurs»** og en oppsummeringslinje, f.eks. **«7 økter · 52 min»**.
- Ingen videoforhåndsvisning.
- Hovedknappen går til neste økt som ikke er fullført.
- Neste leksjon starter aldri av seg selv.

Kurskort i lister viser «Lyttekurs» eller «Videokurs».

## 5. Spilleren (høyre skjerm i utkastet)

- **Øverst:** lukk/minimer, hjerte, mer-meny.
- **Bilde, typeetikett, tittel, «Med [navn]».**
- **Fremdriftslinje** med tid spilt og total tid.
- **Kontroller:** 15 sekunder tilbake · info · spill/pause · 15 sekunder fram. Info åpner beskrivelse og veileder.
- **To piller:** **«Bakgrunnslyder»** (åpner arket i del 6) og **«Lyttetid»** (viser gjeldende valg og åpner arket i del 7).

Regler:

- Spoling flytter bare veiledningen. Bakgrunnslydene fortsetter uforstyrret.
- Minimer går tilbake til skjermen under mens avspillingen fortsetter, med en minispiller (bruk eksisterende hvis den finnes, ellers en enkel med tittel og spill/pause).
- Tweaken «Widget lyd» (`guidet økt`) fra forrige runde skal vise en lytteøkt. I fasen etter veiledningen har widgeten bare spill/pause.

## 6. Bakgrunnslyder (arket)

- **Tittel:** «Bakgrunnslyder». **Linje under:** «Begge kan spilles samtidig.»
- **Musikk:** volumregulator og valgene **«Fokus»**, **«Ro»**, **«Energi»**. Ett valg om gangen. Trykk på det valgte igjen slår musikken av.
- **Naturlyder:** volumregulator og valgene **«Hav»**, **«Regn»**, **«Skog»**, **«Bekk»**, **«Fuglesang»**. Ett valg om gangen. Trykk på det valgte igjen slår lyden av.

Regler:

- Musikk og naturlyd kan være på samtidig, hver med sitt volum. Endringer virker med en gang.
- Variantene på øktsiden er startpunkter for dette arket: **«Med musikk»** = musikk på, naturlyd av. **«Med naturlyd»** = naturlyd på, musikk av. **«Kun stemme»** = begge av.
- Valg og volum huskes til neste økt.
- Med `ferdig mikset` vises ikke «Musikk»-delen. «Naturlyder» står igjen.

## 7. Lyttetid (arket, følger lyttetid-utkastet)

- **Tittel:** «Lyttetid». **Etikett:** «Mer lyd. Mindre skjerm.»
- **Spørsmål:** «Hvor lenge ønsker du at lyden skal spille?»
- **Liste** med ett valg markert, og knappen **«Start lyttetid»**.

Valgene, i denne rekkefølgen, for en økt på 10 minutter:

«Til jeg stopper den» · **«Øktens lengde · 10 min»** (standard) · «15 minutter» · «30 minutter» · «45 minutter» · «60 minutter» · «90 minutter» · «120 minutter»

Regler:

- Standard er alltid «Øktens lengde». Lyttetiden går tilbake til standard for hver ny økt.
- Valg som er kortere enn det som gjenstår av veiledningen, vises ikke.
- Lengre lyttetid krever en bakgrunnslyd. Er både musikk og naturlyd av, vises bare «Øktens lengde» sammen med linjen **«Slå på musikk eller naturlyd for å lytte lenger.»**
- «Lyttetid»-pillen i spilleren viser alltid det gjeldende valget.

## 8. Etter veiledningen

Når veiledningen er ferdig og lyttetiden fortsatt går:

- Bakgrunnslydene fortsetter alene.
- Fremdriftslinjen erstattes av **«Lyttetid · 42 min igjen»**.
- Bare spill/pause er tilgjengelig. Begge pillene står.
- Økten regnes som fullført i det veiledningen slutter. Ingen avslutningsskjerm avbryter.
- Når lyttetiden er ute, toner lyden rolig ut, og prototypens eksisterende avslutning for en fullført økt vises.
- Slås alle bakgrunnslyder av i denne fasen, avsluttes avspillingen på samme måte.

## 9. Bevisste avvik fra utkastene

| I utkastet | I prototypen |
|---|---|
| Pillene «Musikk» og «Bakgrunnslyder» | **«Bakgrunnslyder»** og **«Lyttetid»**. Musikk ligger inne i bakgrunnslyder |
| Lyttetid som nedtrekksliste inne i bakgrunnslyd-arket | Eget ark, åpnet fra «Lyttetid»-pillen |
| Hjerte på hver variant og bokmerke i spilleren | Fjernes. Ett hjerte per økt, øverst |
| «5 minutter» som valg på en økt på 10 minutter | Kortere valg enn økten vises ikke. «Øktens lengde» er standard |
| Hjemskjerm, bunnlinje, språk- og dagbryter | Brukes ikke. Prototypens egne står urørt |

## 10. Eksempelinnhold

**Enkeltøkt:** «Bli kjent med pusten» · Meditasjon · Med Malin R. Olsen
Beskrivelse: «En guidet øvelse for å finne ro, senke tempoet og lande i kroppen – med pusten som anker.»
Varianter: «Med musikk · 10 min» · «Med naturlyd · 10 min» · «Kun stemme · 8 min»

**Lyttekurs:** «Bli kjent med tilstedeværelsen – 7 dager grunnkurs»
1. Introduksjon til tilstedeværelse
2. Finn en grunnstilling · 5 min
3. Tilstede i kroppen · 7 min

Bruk veilederdata, bilder og øvrige leksjoner som allerede finnes i prototypen. Ikke dikt opp nye titler.

## 11. Tekster

- Alle tekster i del 3 til 8 brukes nøyaktig som skrevet.
- Appens språkregler gjelder: «Med [navn] · [tid]» på kort, «·» som skilletegn, ingen utropstegn, ingen emojier, stor forbokstav i titler.

## 12. Sluttkontroll (gjør dette før du er ferdig)

- Guidet lydinnhold bruker lytteformatet overalt. Ingen lytteøkt har videoramme eller tekst om video.
- Videoøkter, videokurs og Lyd-seksjonen er uendret.
- De tre tweakene finnes og virker som beskrevet.
- «Lytt nå» starter med en gang med den valgte varianten.
- Musikk og naturlyd kan være på samtidig, og variantene setter riktig startpunkt.
- Lyttetid-arket skjuler valg som er kortere enn økten, og viser bare «Øktens lengde» når ingen bakgrunnslyd er på.
- Fasen etter veiledningen viser «Lyttetid · … igjen» og bare spill/pause.
- Hjemskjermen og navigasjonen er ikke endret.

Avslutt med en kort oppsummering av hva som ble bygget, hvor det ligger i prototypen, og hvilket innhold som ble flyttet over til lytteformatet.

## Krav

- Nytt lytteformat for guidet lyd: øktside, lyttekurs og spiller, etter oppsettet i utkastene.
- Bakgrunnslyder med musikk og naturlyd samtidig, hver med sitt volum.
- Lyttetid som eget ark, med «Øktens lengde» som standard og lyd som kan fortsette etter veiledningen.
- Avvikene i del 9 gjelder foran utkastene.
- Lever kun i «Vibe Final Offline». De øvrige prototypene forblir urørte.
