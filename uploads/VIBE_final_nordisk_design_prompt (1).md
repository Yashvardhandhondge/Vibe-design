# Følgetekst (lim inn øverst, før selve prompten)

Hei! Jeg vil at du lager en **ny prototype, «Vibe Final Nordisk»**, bygget som en kopi av **«Vibe Final Offline»** og oppgradert etter VIBEs nye designspesifikasjon av 26. november 2026.

**«Vibe Final Offline» skal ikke røres.** Den skal se ut og oppføre seg nøyaktig som i dag når du er ferdig. Det samme gjelder Vibe MVP, Vibe Future, Vibe New, Vibe Launch, Vibe Final og Admin panel. Alt arbeid skjer i den nye kopien.

**Vedlegg:**

1. **«Vibe app design 26.11.2026»** (38 sider). Dette er den gjeldende designspesifikasjonen og erstatter alle tidligere.
2. **«Vibe symboler»**. Siste godkjente symbolbilde for Fokus, Ro og Energi.
3. **Fire årstidsbilder** til bakgrunnene: vinter (snødekte fjelltopper under lys blå og rosa himmel), vår (en liten spire i mørk jord), sommer (gule blomster mot blå himmel) og høst (oransje og røde blader i motlys).
4. **Referansebilde med fire skjermer** (Hjem, Utforsk, Live og Meg). Det viser retningen for tekststørrelse, luft og hvor få symboler vi vil ha. Det er en skisse, ikke en fasit. Del 2.1 sier hva som ikke skal følges.
5. Eventuelle andre bilder jeg legger ved (nattlandskap til Søvn, portretter av fagpersonene). Mangler et bilde, gjelder teksten i dokumentet, og du bruker en nøytral plassholder. Ikke generer naturbilder eller ansikter.

Prototypen du starter fra har all struktur, alt innhold og alle flyter vi vil beholde. Det som skal byttes ut, er **formspråket**: fra glass, pucker, glød og 3D til et matt, rolig og nordisk uttrykk, med ny typografi, nye bakgrunner, nye symboler og ny bunnmeny med Søvn som femte side.

To ting er ekstra viktige for oss: **større tekst og større symboler**, og **færre symboler**. Appen skal være rolig å se på og lett å lese. Alt som bare er pynt, skal bort.

Dette er en stor jobb. Gjør den i rekkefølgen i del 13, og ta deg tid til underskjermene. De skal ikke henge igjen i det gamle uttrykket.

Full spesifikasjon følger:

---

# MASTERPROMPT — «Vibe Final Nordisk»: ny prototype bygget fra «Vibe Final Offline»

## 0. Oppdraget

- Lag en ny, selvstendig prototype som er en full kopi av «Vibe Final Offline».
- Behold **struktur, innhold, flyter, tilstander og tweaks**. Ingenting av funksjon eller innhold fjernes med mindre det står uttrykkelig i designdokumentet eller her.
- Bytt ut **designsystemet** i hele prototypen etter designdokumentet, og bygg om de fem hovedsidene (Hjem, Utforsk, Søvn, Live, Meg) slik dokumentet beskriver.
- Bytt hovedsymbolene for Fokus, Ro og Energi til de godkjente fra symbolreferansen.
- Gjør teksten og symbolene **større**, og bruk **færre symboler**. Mindre visuell støy er et mål i seg selv (4.1 og 4.4).
- Bruk de fire vedlagte årstidsbildene som dagbakgrunner (4.2).

## 1. Slik lager du kopien

Dette er det viktigste kravet i hele oppdraget.

1. Opprett en ny prototype med navnet **«Vibe Final Nordisk»** (egen side/fil, egen tittel, egen overskrift over telefonen).
2. «Vibe Final Offline» er bygget av rundt sytti skriptmoduler pluss stilark, og flere av dem deles med de andre prototypene. **Kopier alle filene den laster til nye filer** som bare «Vibe Final Nordisk» bruker. Det gjelder også delte grunnmoduler (felles primitiver, glass, atmosfære, språk, tweaks-panelet) og stilarkene med farger og typografi.
3. **Rediger aldri en fil som «Vibe Final Offline» eller en annen prototype laster.** Trenger du å endre noe, endrer du kopien.
4. Bilder, fonter og logoer kan deles, så lenge du bare leser dem.
5. Eldre moduler som ligger i prototypen uten å være synlige (butikk, community, forum, enheter, tidligere hjemskjermer) kopieres med, men trenger ikke nytt design. Ikke slett dem og ikke gjør dem synlige.
6. Til slutt: bekreft i oppsummeringen at ingen fil som de eksisterende prototypene laster er endret, og list filene du har opprettet.

## 2. Hva som gjelder når kilder er uenige

1. **Designdokumentet av 26.11.2026** gjelder foran alt annet, med de få unntakene for størrelse som står i 2.1. For Fokus, Ro og Energi gjelder symbolreferansen.
2. **Denne prompten** forklarer hvordan dokumentet skal brukes på akkurat denne prototypen, og avgjør det dokumentet ikke sier noe om.
3. **Dagens prototype** gjelder for alt som ikke er nevnt: funksjoner som mangler i referansebildene, skal beholdes og få nytt design.

Tidligere regler i prototypen som strider mot dokumentet, utgår. Det gjelder blant annet glass- og puckspråket, modusfarger som sterke fyll, typeikoner på øvelseskort og hilsenen «Hei» om natten.

### 2.1 Referansebildet med fire skjermer

Bildet viser Hjem, Utforsk, Live og Meg i kveldsuttrykket. Bruk det for å se retningen:

- hvor stor og tydelig teksten skal oppleves
- hvor mye luft det er mellom elementene
- hvor få symboler som trengs
- rekkefølgen og kortformene på sidene

Bildet er en skisse, ikke en fasit. Dokumentet retter flere ting i det. Følg derfor **ikke** bildet på disse punktene:

| I bildet | Det som gjelder |
|---|---|
| Symbolene for Fokus, Ro og Energi | Symbolreferansen (4.5) |
| Hjem slutter med «I dag» | «Siste økter» og «Live-økter» skal med (del 6) |
| «Grunnkurs 7 dager» under tittelen | «Grunnkurs» og «Start her med VIBE» (del 6) |
| «Video · 17 min» som første linje på kort | Kategori og varighet som tekst, medietype som symbol (4.6) |
| Underteksten «Øvelser, serier og fagpersoner» på Utforsk | Fjernes |
| «Lyd» | «Lydlandskap» |
| «MÅNEDENS TEMA · NOVEMBER» og «LIVE · DIGITALT» i versaler | Vanlig skrivemåte |
| «Se alle tidligere live økter» | «Se alle tidligere live-økter» |
| Sirkler rundt søk, kalender, blyant og avspilling | Symbolene står fritt (4.4) |
| Meg: liten tekst, bokser og symboler ved tallene, ingen logo, ingen innstillinger | Del 10 |
| Rader på Meg som ikke finnes i prototypen | Legges ikke til |
| Ansikter og navn på fagpersonene, og bildene i kortene | Prototypens egne fagpersoner og bilder |
| Skog i bakgrunnen om kvelden | Kveld og natt følger 4.2 |

Der bildet viser **større** tekst eller symboler enn tabellene i dokumentet, gjelder det største. Det gjelder hilsenen og «Hva trenger du nå?» på Hjem (del 6) og symbolene for Fokus, Ro og Energi (4.5).

## 3. Det du starter fra

Et kart over «Vibe Final Offline», så du vet hva som finnes og skal med videre.

**Fire faner i dag:** Hjem · Utforsk · Live · Min profil. Bunnmenyen er en flytende pille der én «pebble» med fargering glir mellom plassene, og bare aktiv fane har tekst.

**Hjem i dag, ovenfra:** språkvelger NO/EN og dag-/nattbryter · pillen «… minutter med VIBE i dag» (eller gavepillen) · VIBE-merket inne i en glassorb (trykk åpner kategoriene, hold inne åpner Veiviseren) · ordmerket VIBE · dato · hilsen · «Hva trenger du nå?» · tre pucker for Fokus, Ro og Energi med animerte glyfer · «Grunnkurs 7 dager» med sju prikker · «Anbefalt til deg» · «I dag» · Årshjulet-kort · «Dine siste økter» · «Neste live-økt». Bak alt ligger en levende himmel med sol, måne, skyer, vær og nordlys.

**Flyter og underskjermer som skal med:**

- Behovsflyten: behov → tid og type → liste → økt.
- Øktsider og spillere: videospiller, lytteøkt med varianter, lyttespilleren med «Bakgrunnslyder», «Lyttetid» og minispiller, pustespilleren, lydspilleren, Innblikk-klipp.
- Kurs: kursliste, kursside, leksjoner, «Grunnleggende» (sju steg), introkurset.
- Pust (teknikker) og Lyd (Natur og Musikk).
- Søvn-skjermen («God natt»), som i dag åpnes fra andre steder og ikke er en fane.
- Årshjulet: hjulet, månedsskjermen, månedens spørsmål, «Denne uken», kategorier, linser.
- Fagpersoner: liste og profil.
- Live: oversikt, «Se alle» med kommende og tidligere, detalj, påmelding, live-rom.
- Meg: profilkort, «Din tid med VIBE», medlemskap og planvelger, Vibe-brukernavn, Bibliotek, Mine kurs, Påminnelser, Eventer & billetter, gaveflyten «Gi VIBE i gave», «Har du fått en gave?», «Vilkår og personvern», «Hjelp & støtte».
- Veiviseren: inngang, samtale, hukommelse og nærvær.
- Rundt appen: splash og landing, onboarding «Finn din VIBE», godkjenning av vilkår, lasting og skeleton, «Økten er fullført», «Likte du økten?», låst skjerm med «Spilles nå».
- Søk og Bibliotek.

**Tweaks i dag** (alle skal fortsatt finnes, med endringene i del 12): Splash · Snarvei · Din tid med VIBE · Gave · Søvn · Lytteformat · Låst skjerm · Praksistyper · Årshjulet · Lasting · Etter økten · Live · Vilkår og personvern · Prototype · Himmel · Tidsstyrt hjem · Veiviseren.

**Formspråket i dag**, som er det som byttes ut:

- To skrifter (Montserrat til overskrifter, Poppins til resten), vekter fra 200 til 700, over førti ulike skriftstørrelser, versaler i etiketter og kursiv enkelte steder.
- Kort som frostet glass: kantlinje, uskarphet, flere lag skygge, lys kant øverst, farget glød under.
- Ikoner i pucker og sirkler, bilder i glassrammer, kort som vipper i 3D, lyssveip over bilder, pulserende glød, konfetti.
- Liten tekst og små symboler: rundt fire av ti tekster er mindre enn 13 px, og rundt ni av ti symboler er mindre enn 22 px. Over hundre ulike symboler er i bruk.

## 4. Felles designsystem

Gjelder **hele** prototypen, også skjermene som ikke er nevnt i dokumentet. Tallene under er hentet fra designdokumentet (DEL 1).

### 4.1 Typografi

- **Kun Poppins.** Montserrat utgår, også i overskrifter. Ordmerket VIBE er en del av den originale logoen og beholdes som i originalen.
- **To vekter:** Regular 400 og Medium 500. Ingen 300, 600 eller 700.
- **Fire størrelser, med faste linjehøyder:**

| Størrelse / linjehøyde | Brukes til | Vekt |
|---|---|---|
| 30 / 38 px | Hovedoverskrifter og sidetitler. Hilsenen på Hjem. Aktivitetstallene på Meg | 500 (hilsen og tall: 400) |
| 20 / 28 px | Seksjonsoverskrifter. Hilsenen på Søvn. Selve månedstemaet | 500 (hilsen: 400) |
| 16 / 24 px | Øvelsestitler, Fokus · Ro · Energi, korttitler, knappetekst | 500 |
| 16 / 24 px | Menyvalg, «Hva trenger du nå?», løpende tekst som leses over flere linjer | 400 |
| 13 / 20 px | Korte beskrivelser, kategori, fagperson, varighet | 400 |
| 13 / 20 px | Navigasjon og sekundære lenker | 500 |

**Større tekst er et hovedmål:**

- **Ingen tekst under 13 px**, heller ikke i merker, piller, tidsangivelser, spillere, skjemaer eller bunnmenyen.
- Ved tvil mellom to størrelser velges den største.
- Titler, knappetekst og menyvalg som i dag er 13–15 px, løftes til 16 px.
- Løpende tekst (vilkår, lengre beskrivelser, samtalen med Veiviseren) settes i 16 px. 13 px er for korte linjer.
- Tekst krympes aldri for å få plass. Den går over flere linjer, kortet blir høyere, eller mindre viktig informasjon tas ut.

**Ellers:**

- Alle andre størrelser i prototypen legges om til én av de fire.
- Ingen kursiv. Ingen etiketter i versaler («MEDITASJON», «VELG VARIANT», «NESTE I SERIEN» og tilsvarende skrives med vanlig stor forbokstav).
- Lange titler går over flere linjer i stedet for å kuttes.
- Kort og menyrader skal tåle større tekst uten å sprekke (se tweaken i del 12).

### 4.2 Farger og bakgrunner

Appen får **seks visuelle uttrykk**. De deler alt annet; bare bakgrunn, lys og stemning varierer.

| Uttrykk | Bakgrunnsbilde | Gradient ovenfra og ned |
|---|---|---|
| Vinter (dag) | Vedlagt: snødekte fjelltopper under lys blå og rosa himmel | #C2B2CC · #9A99BE · #7185AB · #465C80 |
| Vår (dag) | Vedlagt: en liten spire i mørk jord mot uskarp grønn bakgrunn | #D5DEC2 · #A9BB91 · #819D80 · #576F60 |
| Sommer (dag) | Vedlagt: gule blomster mot blå himmel | #F5EBD1 · #E6D6A5 · #D4BE83 · #B6A16F |
| Høst (dag) | Vedlagt: oransje og røde blader i motlys | #DFC1B0 · #C38E73 · #AB7464 · #80545F |
| Kveld og natt | Ingen. Lik hele året | Prototypens eksisterende mørkeste nattblå har prioritet. Veiledende: #343F60 · #293451 · #1E2843 · #151D35. Referanser: midnattsblå #10162A, dyp natt #1B243D |
| Søvn | Eget nattlandskap hvis det er vedlagt | Veiledende: #2C3C56 · #23334C · #19283E · #111C30. Uavhengig av årstid og klokkeslett |

**Slik brukes årstidsbildene:**

- Bildet er dagbakgrunnen for sin årstid på Hjem, Utforsk, Live og Meg. Underskjermer bruker årstidens gradient uten bilde. Mangler et bilde, brukes bare gradienten.
- Bildet ligger øverst og toner mykt over i årstidens gradient lenger ned. Ingen hard kant der bildet slutter. Bildet blir gradvis mykere og mer uskarpt nedover.
- Bakgrunnen står stille mens innholdet ruller.
- Velg utsnitt slik at den rolige delen av bildet ligger bak logo og hilsen. Den detaljerte delen (fjell, blomster, blader, spire) skal ikke ligge rett bak tekst uten at et kort eller overgangen til gradienten sikrer lesbarheten.
- Bruk bildenes naturlige lys og farger, uten kraftige fargefiltre. Dokumentet ber samtidig om duse toner på store flater. Der et bilde er så sterkt eller urolig at innholdet taper, dempes det forsiktig i metning og kontrast. Det gjelder særlig høstbildet og blomstene i sommerbildet.
- Bildet skinner forsiktig gjennom kortene. Naturen skal støtte innholdet, ikke konkurrere med det.
- Bildene brukes bare som bakgrunn. Ikke lag nye naturbilder, og behold innholdsbildene i kortene som de er.
- Kveld og natt bruker ikke årstidsbildene.

**Lesbarhet (krav):**

- Tekst på 13 og 16 px har kontrast på minst 4,5:1 mot det som ligger bak. Tekst på 20 og 30 px har minst 3:1. Kontroller i alle seks uttrykk, både øverst og nederst på siden.
- Tekst- og symbolfarge velges etter bakgrunnen. På lyse dagbakgrunner (vinterhimmelen, vår og sommer) brukes en mørk, dus farge der lys tekst ikke gir nok kontrast.
- Løs lesbarhet med utsnitt, overgang og kortenes transparens. Aldri med skygge eller glød på teksten, og aldri ved å gjøre teksten mindre.

**Ellers:**

- **Den levende himmelen utgår** i denne prototypen (sol, måne, skyer, vær, nordlys).
- Matte flater. Ingen glans, perlemor, lysende kanter eller refleksjoner.
- **Automatikk:** årstid etter måned (vinter desember–februar, vår mars–mai, sommer juni–august, høst september–november). Dag og kveld etter lokal tid, slik tidsrommene i prototypen allerede gjør. Søvn-siden har alltid sitt eget uttrykk.
- **Tekst på mørk bakgrunn:** primær #F5F5FA, sekundær #C4CBDE, aksent #C9C3EF. Kortflater på natt er transparente; #252D49 er en visuell referanse, ikke en heldekkende farge.
- **Aksenter:** månedens eller årstidens farge kan brukes diskret på aktivt navigasjonspunkt, valgte elementer, aktivitetsoversikten, progresjonslinjer og Månedens tema. Sparsomt og konsekvent.
- Fokus, Ro og Energi har ikke lenger egne sterke farger som fyll, glød eller gradient. Trengs en markering, er den dus.

### 4.3 Kort, marger og avstander

| Element | Verdi |
|---|---|
| Sidemarg | 20 px |
| Mellom seksjoner | 28 px |
| Mellom kort | 12 px |
| Innvendig luft i kort | 16 px |
| Hjørneradius på kort | 20 px |
| Menyrader på Meg | 52 px |

- Kort er **matte og lett transparente**, så bakgrunnen skinner gjennom. Transparensen justeres der lesbarheten krever det.
- **Fjern** kantlinjer rundt og inne i kort, skillelinjer, lys kant øverst, farget glød under, kraftige skygger og glassrammer rundt bilder.
- Hierarkiet skapes med typografi, transparens, kontrast og plassering, ikke med pynt.

### 4.4 Symboler: større og færre

**Større:**

- **Ingen symboler under 22 × 22 px.** Strek 1,5 px, avrundede ender, samme stil overalt.
- Trykkflaten er minst 44 × 44 px, også når symbolet er mindre.
- **Ingen pucker, sirkler, bokser eller rammer rundt symboler**, heller ikke rundt søk, kalender, innstillinger eller avspilling.

**Færre:**

Et symbol brukes bare når det gjør noe lettere å forstå eller trykke på. Kan det fjernes uten at noe blir uklart, skal det bort.

Disse beholdes:

- Bunnmenyen.
- Fokus, Ro og Energi der brukeren velger mellom dem (4.5).
- Ett funksjonssymbol øverst til høyre på hovedsidene: søk, kalender, innstillinger.
- Navigasjon: tilbake, lukk, og pil på rader og kort som åpner noe.
- Avspilling og kontrollene i spillerne.
- **Medietype på kort:** enkelt videokamera for video, enkelt hodetelefonsymbol for lyd, det eksisterende live-symbolet for live. Øverst til høyre på vanlige øvelseskort, til høyre på horisontale listekort.
- Kalender på kommende live-økter.
- Ett symbol per menyrad på Meg, og ett ved tittelen på de fire hovedkortene på Utforsk.
- Lås på låst innhold, og hjerte der lagring finnes.

Disse fjernes:

- Typeikonene for praksistypene og alle andre kategorisymboler, på kort, i overskrifter og i filtre. Kategorier vises som tekst.
- Symboler foran overskrifter og etiketter.
- Symboler i piller, filtre, faner og merker. Teksten står alene.
- Symboler i knapper der teksten sier det samme.
- Pyntesymboler: stjerner, gnister, kroner, blader, prikker og skilletegn som bare er dekor.
- Symboler ved tallene i «Din tid med VIBE».

Per kort gjelder: høyst ett informasjonssymbol (medietype) og én handling (avspilling eller pil).

### 4.5 Fokus · Ro · Energi

Symbolreferansen gjelder og skal gjengis **nøyaktig**, som SVG:

- **Fokus:** konsentriske, delvis åpne sirkler med et punkt i midten.
- **Ro:** en myk bølge over to horisontale linjer, der den nederste er kortere.
- **Energi:** en halvsirkel over en horisontal linje, med tre solstråler.

| Element | Verdi |
|---|---|
| Symbol | 40 × 40 px, strek 1,5 px, avrundede ender. Dokumentet sier 32 px; referansebildet viser dem større, og det største gjelder |
| Farge | #F5F5FA på mørk bakgrunn. Mørk, dus farge på lys bakgrunn |
| Tekst | Poppins Medium 500, 16 px, bokstavavstand 0,5 px |
| Kort | Tre like store, radius 20 px, matte og lett transparente, uten kantlinje |

- Symbolene står fritt, uten puck eller ramme, med identisk plassering og optisk balanse i de tre kortene.
- **Bytt de gamle glyfene** (tre bølger, sol med åtte stråler, pulserende ringer) der brukeren velger mellom de tre: Hjem, behovsflyten og musikkvalgene i «Bakgrunnslyder».
- Der de gamle glyfene bare er pynt (på kort, i overskrifter, i lister og filtre, i Årshjulet og Lyd), fjernes de, og ordet står alene. Ingen gamle glyfer skal være igjen.
- Symbolene er rolige. Ingen løpende animasjon i dem.

### 4.6 Øvelseskort

Samme oppbygning overalt:

```
Bevegelse · 17 min          (13 px, 400)
Ro ned for kvelden          (16 px, 500)
Med Anette                  (13 px, 400)
```

- Venstrestilt, lik luft til kantene, midtstilt prikk «·» mellom opplysninger.
- På horisontale listekort kan fagperson og varighet stå på samme linje, med kategorien over tittelen.
- Kategorinavn: Pust · Meditasjon · Somatikk · Bevegelse · Hypnose · Dyp hvile · Søvn · Lydlandskap. Typer som finnes i prototypen uten å stå på listen, beholder navnet sitt.
- Medietype hentes fra innholdet, og symbolet følger 4.4. Ordet «Video» eller «Lyd» skrives ikke i tillegg til symbolet.
- Diskrete progresjonslinjer der det er relevant. «Fortsett hvor du slapp» beholdes.
- Eksisterende merking av tilgang (gratis, låst) beholdes i nytt design.

### 4.7 Fagpersoner

- Runde profilbilder i samme størrelse og utsnitt, uten ramme. Fornavn under bildet.
- Bruk ekte portretter der de finnes i prosjektet eller er vedlagt. Mangler de, bruk en nøytral rund plassholder. Initialer brukes ikke for fagpersoner.

### 4.8 Bevegelse og effekter

- Myke overganger mellom sider og diskret respons ved trykk beholdes.
- **Fjern eller demp:** kort som vipper i 3D, den kraftige klemmeeffekten ved trykk, lyssveip over bilder, pulserende og blinkende glød, glorier, konfetti og blank såpeboble-effekt.
- Pusteboblen animeres rolig. Respekter «reduced motion».
- Dette gjelder også splash, onboarding og «Økten er fullført». De beholder flyten sin, men får det matte, rolige uttrykket.

### 4.9 Språk

| Tidligere | Nå |
|---|---|
| Hverdagsbevegelse | Bevegelse |
| Nybegynner | Start her med VIBE |
| Årshjul, Årshjulet | Månedens tema |
| Lyd (som samlekategori) | Lydlandskap |
| Søvntimer, sovetimer | Lyttetid |
| Min profil, Profil | Meg |
| Somatisk | Somatikk |
| Abonnement (raden på Meg) | Medlemskap |
| Vibe-brukernavn | VIBE-brukernavn |

- «Lyd» beholdes som navn på medietypen. «Fagpersoner», «Live-økter» og «VIBE» skrives konsekvent slik.
- Hilsen etter lokal tid: «God morgen», «God dag» og «God kveld». «Hei» utgår, og «God kveld» gjelder også om natten.
- Engelsk språkvalg fungerer som før og får tilsvarende endringer.

## 5. Bunnmenyen

Erstatter dagens bunnmeny på alle hovedsider.

| Plass | Menypunkt | Symbol |
|---|---|---|
| 1 | Hjem | Originalt VIBE-logosymbol |
| 2 | Utforsk | Kompass |
| 3 | **Søvn** (ny) | Måne |
| 4 | Live | Live-/kringkastingssymbol |
| 5 | Meg | Person |

- Fem jevnt fordelte punkter. **Tekst under alle fem**, også de inaktive: Poppins Medium 500, 13 px.
- Symboler 22 × 22 px, strek 1,5 px, samme størrelse og balanse. Hvert punkt har en trykkflate på minst 44 × 44 px.
- Aktiv side markeres diskret med en dus blå-lilla bakgrunn. Aktivt punkt er like stort som de andre.
- Ingen glidende «pebble», fargering, sirkler, vertikale skillelinjer, lysende kanter eller glød.
- Halvtransparent bakgrunn, fast ved rulling, med god avstand til telefonens nederste område. På Søvn tilpasses den den mørke bakgrunnen.
- Minispilleren og andre flater som ligger over bunnmenyen i dag, fungerer som før.

## 6. Hjem

**Endelig rekkefølge:** VIBE-logo · personlig hilsen · «Hva trenger du nå?» · Fokus · Ro · Energi · Grunnkurs · Anbefalt til deg · I dag · Siste økter · Live-økter · bunnmeny.

| Del | I dag | Nytt |
|---|---|---|
| Topp | Språkvelger og dag-/nattbryter | **Fjernes.** Flyttes til Meg → Innstillinger |
| Logo | Merket inne i glassorb med glorie og ringer | Original logo, sentrert, **helt fri**: ingen ramme, sirkel, orb eller egen bakgrunn |
| Logoens funksjoner | Trykk åpner kategoriene, hold inne åpner Veiviseren | **Beholdes**, uten orb-effektene |
| Dato | Vises over hilsenen | **Fjernes** |
| Hilsen | Montserrat, stor | «God kveld, Malin», Poppins 400, **30 px**, sentrert. Sidens største tekst |
| Undertekst | «Hva trenger du nå?» | Poppins 400, **16 px**, sentrert, uten kursiv |
| Fokus · Ro · Energi | Pucker med animerte glyfer, valgt får gradient | Tre like kort etter 4.5. Samme funksjon |
| Grunnkurs | «Grunnkurs 7 dager» med sju prikker og vandrende lys | Liten linje «Grunnkurs» (13 px, 400) og tittel **«Start her med VIBE»** (16 px, 500). Bilde til venstre, pil til høyre. Ingen prikker, dato, varighet eller antall episoder |
| Anbefalt til deg | Ett stort kort om gangen | Større øvelseskort i horisontal karusell, «Se alle», diskret indikator. Kort etter 4.6 med medietype. Avspilling og fullskjermsvisning som før |
| I dag | Kort med typeikon og linje over | Mindre øvelseskort i horisontal visning. Kategori som tekst på kortet. Logikken (maks ett per type, haken for gjort) beholdes diskret |
| Årshjulet | Eget kort på Hjem | **Fjernes fra Hjem.** Finnes bare under Utforsk som Månedens tema |
| Dine siste økter | Tre små kort | Overskrift **«Siste økter»**. Kort etter 4.6 med kategori, tittel, varighet, fagperson og medietype |
| Neste live-økt | Én rad | Overskrift **«Live-økter»**. Kommende økter med tittel, fagperson, kategori, varighet, dato, klokkeslett og live-symbol |
| Pillen «… minutter med VIBE i dag» | Øverst etter første økt | **Fjernes fra Hjem.** Tallene bor på Meg |

- Dokumentet sier 20 px for hilsenen og 13 px for underteksten. Referansebildet viser begge større, og det største gjelder.
- Gavepillen i gaveperioden og eventuelle innslag fra Veiviseren på Hjem beholdes, i nytt design og uten å bryte rekkefølgen over.
- Selve grunnkurset, øvelsene og progresjonen beholdes inne i kurset.

## 7. Utforsk

**Endelig rekkefølge:** VIBE-logo · «Utforsk» og søk · Fagpersoner og Kurs · Live-økter og Lydlandskap · Månedens tema · Mer å utforske · Pusteboble og øvrig innhold · bunnmeny.

- VIBE-logoen øverst, uten ramme. Sidetittel «Utforsk» i 30 px, 500. Ingen undertekst. Søk øverst til høyre uten ramme rundt symbolet.
- **Fire hovedkort**, to i bredden, like store: Fagpersoner · Kurs · Live-økter · **Lydlandskap** (erstatter «Lyd»). Titler i 16 px, 500. Naturlige bilder der det passer. Ingen kantlinjer, ingen pucker. Ett enkelt symbol ved tittelen, som i referansebildet.
- **Mer å utforske** (20 px, 500): «Pusteboble» med underteksten «Pusteteknikker og guidede økter». Bruk **samme pusteboble som inne i pusteøvelsene**, i matt og dempet utgave, uten ramme og uten blank såpeboble-effekt. Øvrige rader beholdes i nytt design.

### 7.1 Månedens tema

Kortet på Utforsk:

```
Månedens tema · November     (13 px, 400)
Selvomsorg                   (20 px, 500)
```

- Det nye naturhjulet som lite symbol til venstre, pil til høyre. I lite format kan fargefeltene forenkles til rene farger.
- Måned og tema følger datoen (og tweaken for måned).

Når kortet åpnes, vises det store hjulet:

- Overskrift **«Nordiske sesonger»** og teksten «Følg årets rytme. Hver måned inviterer vi deg til små pauser, inspirert av naturens skiftende sesonger.»
- Under hjulet: «Månedens tema · November» og temaet.
- Trykk på en sektor viser den månedens tema og øvelser. Månedsskjermen, månedens spørsmål, «Denne uken», kategoriene og fagpersonene beholdes i nytt design.

### 7.2 Naturhjulet

| Regel | Verdi |
|---|---|
| Form | 12 like sektorer på 30 grader, som SVG. Ingen mellomrom, ingen kantlinjer |
| Midten | Fargefeltene går helt inn. **Ingen logo, orb eller indre ring** |
| Overflate | Matt. Ingen skygge, glans eller 3D |
| Retning | Desember (lilla) og januar (blå) deler toppen. Månedene følger kalenderen med klokken. Juni og juli deler bunnen |
| Årstider | Står **utenfor** hjulet: Vinter øverst, Vår til høyre, Sommer nederst, Høst til venstre. Poppins 400, 13 px. Bare navn, ingen tall |
| Tekst i hjulet | Ingen månedsnavn eller annen tekst inne i hjulet |

Månedsfarger: januar #5278C9 · februar #81A8D8 · mars #6F9796 · april #869F56 · mai #A1B23E · juni #FAD77B · juli #E49C12 · august #E6964F · september #BF592C · oktober #B64454 · november #B64D9E · desember #7144A9.

- Hjulet i dokumentet (side 7) er referansen for proporsjoner og tekstur. Du kan bruke det, beskåret til sirkelen, som midlertidig tekstur under de tolv sektorene. Årstidsnavnene settes som ekte tekst utenfor.
- **Hjulet står stille i fast retning.** Det roteres ikke med fingeren lenger, siden årstidene har faste plasser. Valg skjer ved trykk på en sektor, og valgt måned markeres diskret.
- Dagens gullkanter, stjerner, årstidsmerker, akvarelleffekt og orben i midten utgår.
- **Linsene** (Søvn, Hvile, Bevegelse, Kosthold, Bevissthet, Relasjoner) lå i den indre ringen. De beholdes som et tekstfilter utenfor hjulet.
- Årstidsbakgrunn og månedstema styres hver for seg: tre måneder deler bakgrunn, men har hvert sitt tema.

## 8. Søvn (ny hovedside)

Søvn blir egen side i bunnmenyen. Bygg den på den eksisterende Søvn-skjermen («God natt») og innholdet den allerede har.

**Endelig rekkefølge:** «Søvn» · hilsen · undertekst · øvelser · Lydlandskap · Natur / Musikk · lydlandskapskort · bunnmeny.

- **Bakgrunn:** eget mørkt, nordisk nattlandskap i dype, duse midnattsblå toner. Alltid mørk, uansett årstid og klokkeslett. Bruk vedlagt bilde hvis det finnes, ellers søvngradienten i 4.2.
- **Topp**, venstrestilt, uten tilbakepil:

```
Søvn                                          (30 px, 500)
God natt, Malin                               (20 px, 400)
Lyd og øvelser som følger deg inn i søvn.     (13 px, 400)
```

- **Øvelser for søvn:** horisontale kort, ett per rad. Lite kvadratisk bilde med avrundede hjørner til venstre, kategori øverst, tittel, og «Med [navn] · [varighet]». Video- eller lydsymbol til høyre, og avspillingsknappen beholdes. Ingen bokser rundt symbolene og ingen vertikale skillelinjer.
- Søvnreisene og øktene som er valgt ut for søvn vises nå i **én liste**. Medietypen viser hva som krever skjermen, så den tidligere todelingen i «Søvnreiser» og «Før leggetid» trengs ikke.
- Eksempler på visningen: «Guidet innsovning · Sov godt gode du · Med Stian Sandåker · 30 min» (lyd), «Meditasjon · Ro ned før søvn · Med Malin R. Olsen · 20 min» (lyd), «Pust · Hvile – kanskje inn i søvn · Med Malin R. Olsen · 9 min» (video), «Bevegelse · Myk avspenning før søvn · Med Anette Meiltoft · 10 min» (video). Innholdet hentes ellers fra det prototypen har.
- **Lydlandskap** (20 px, 500) som egen seksjon under øvelsene, med to faner: **Natur | Musikk** (16 px, 500). Aktiv fane har myk, dempet bakgrunn. Ingen kantlinjer og ingen skarp hvit markering.
- Lydlandskapskort i to kolonner, transparente, uten bilder eller symboler inni. Tittel i 16 px, 500 og én linje under i 13 px, 400, for eksempel «Fjellbekken på Ustaoset» / «Ro · Kveld». Bare kort med innhold vises.
- **Lyttetid** brukes som begrep, med valg opptil to timer. Lyden fortsetter med låst skjerm og i bakgrunnen, og stopper når lyttetiden er over. «Mer lyd. Mindre skjerm.»
- God lesbarhet ved lav lysstyrke. Ingen skarpe hvite flater.

## 9. Live

**Endelig rekkefølge:** VIBE-logo · «Live-økter» og kalender · fremhevet live-økt · Fagpersoner · Kommende økter · «Se alle tidligere live-økter» · bunnmeny.

- Sidetittel «Live-økter» i 30 px, 500. Kalender øverst til høyre uten ramme. Dagens undertekst under tittelen er ikke med i dokumentets oppsett og tas ut.
- **Fremhevet live-økt:** stort bildekort med diskret gradient bak teksten.

```
Live · Digitalt
Ro ned før leggetid               (20 px, 500)
Med Anette · 30 min               (13 px, 400)
Fre 12. februar · 20:00
Se detaljer
```

  Vis om økten er digital eller fysisk. Dus blå-lilla markering, ingen glød eller kantlinjer.
- **Fagpersoner** (20 px, 500): horisontal rad etter 4.7, med «Se alle». Bare fornavn under bildet.
- **Kommende økter** (20 px, 500): horisontale kort med bilde til venstre, tittel i 16 px, 500, og «Med Anette · 30 min» / «Fre 12. februar · 20:00 · Bevegelse» i 13 px, 400. Kalendersymbol til høyre uten ramme. Dato og klokkeslett vises alltid. «Se alle» beholdes.
- **«Se alle tidligere live-økter»:** egen rad, halvtransparent, 16 px, 500, pil til høyre. Tidligere økter følger 4.6, med video- eller lydsymbol der opptak finnes.
- Tilstandene «en økt er live nå» og «ingen kommende økter» beholdes i nytt design.

## 10. Meg

**Endelig rekkefølge:** VIBE-logo · «Meg» og innstillinger · personlig profil · Din tid med VIBE · Denne uken · «Hver pause teller.» · Medlemskap · VIBE-brukernavn · Bibliotek · Eventer & billetter · øvrige rader · bunnmeny.

- Sidetittel **«Meg»** i 30 px, 500. Innstillingssymbol øverst til høyre uten ramme.
- **Profilkort:** profilbilde, eller brukerens initial når bilde mangler. Navn i 16 px, 500, status i 13 px, 400, pil til høyre. Halvtransparent, uten kantlinjer.
- **Din tid med VIBE** (20 px, 500) med «Små pauser som støtter deg i hverdagen.» (13 px, 400). VIBE-logosymbolet som diskret del av kortet, uten ramme. Tre tall i 30 px, 400 med beskrivelse i 13 px, 400: Minutter i dag · Dager på rad · Dager med VIBE. Ingen skillelinjer, ingen belønningssymboler, duse blå-lilla toner.
- **Denne uken** (20 px, 500): Man · Tir · Ons · Tor · Fre · Lør · Søn med minutter per dag i 13 px, 400. Enkle, duse blå-lilla søyler, dagens dag diskret markert. Dager uten aktivitet viser null minutter. Under: «Hver pause teller.»
- **Menyrader:** 52 px høye, tekst i 16 px, 400, sekundær info i 13 px, 400. Tynt linjesymbol (22 px, 1,5 px) uten ramme, diskret pil, ingen skillelinjer. Hver rad har sitt eget symbol; samme symbol brukes ikke på flere rader. Først Medlemskap · VIBE-brukernavn · Bibliotek · Eventer & billetter. Deretter radene prototypen ellers har (Mine kurs, Påminnelser, «Har du fått en gave?», «Vilkår og personvern», «Hjelp & støtte») og gavekortet «Gi VIBE i gave», i samme design.
- Tweakene for «Din tid med VIBE» og gaveflyten virker som før.

### 10.1 Innstillinger

Prototypen har ingen egen innstillingsside i dag, så dette er en ny, enkel side. Den åpnes fra symbolet øverst til høyre på Meg.

- **Språk:** Norsk · English (språkvelgeren som lå på Hjem).
- **Visning:** Automatisk · Dag · Kveld (bryteren som lå på Hjem). Automatisk er standard.
- Samme raddesign som på Meg.

## 11. Alle andre skjermer

Dokumentet beskriver de fem hovedsidene. **Resten av prototypen skal følge det samme designsystemet** (del 4), med struktur og funksjon som i dag:

- Behovsflyten, lister, typelister og filtre. Filtre er tekstpiller uten ikoner.
- Øktsider, kurssider og leksjoner. Avspillingsknapper uten puck.
- Videospilleren, lyttespilleren med «Bakgrunnslyder» og «Lyttetid», minispilleren, pustespilleren og lydspilleren. Spillerne er mørke flater og følger nattpaletten.
- Fagpersonliste og fagpersonprofil.
- Medlemskap, planvelger, gaveflyten, «Vilkår og personvern». Den juridiske teksten endres ikke.
- Veiviseren. Tilstedeværelsen er VIBE-logosymbolet i matt utgave, uten glasskuppel, glorie eller stråler.
- Splash, landing, onboarding, lasting, «Økten er fullført» og «Likte du økten?».
- Søk og Bibliotek.

Låst skjerm med «Spilles nå» er telefonens egen flate og endres ikke.

## 12. Tweaks

Alle eksisterende tweaks beholdes og skal virke i den nye prototypen, med disse endringene:

| Tweak | Endring |
|---|---|
| **Uttrykk** (ny) | `Auto` (standard) · `Vinter` · `Vår` · `Sommer` · `Høst` · `Kveld og natt`. Med Auto følger årstiden datoen og dag/kveld tidsrommet |
| **Tekststørrelse** (ny) | `Standard` · `Stor`. Brukes til å kontrollere at kort og rader tåler større tekst |
| Himmel · Vær | Fjernes, siden den levende himmelen utgår |
| Tidsstyrt hjem | Beholdes. Styrer hilsen og om det er dag eller kveld |
| Søvn | «Søvn-innhold» fjernes. Knappen åpner Søvn-fanen |
| Årshjulet | Seksjonen heter «Månedens tema». Måned, tetthet, brukertilstand og linse virker som før |
| Praksistyper | Virker som før, men typene vises som tekst |

## 13. Rekkefølge på arbeidet

1. **Kopien.** Opprett «Vibe Final Nordisk» etter del 1, og kontroller at den åpner og oppfører seg som originalen før du endrer noe.
2. **Grunnmuren.** Typografi, farger, de seks uttrykkene, kort, avstander og symbolstil (del 4.1–4.4, 4.8).
3. **Felles komponenter.** Fokus · Ro · Energi, øvelseskort, listekort, live-kort, fagpersonkort, lydlandskapskort, menyrader, bunnmeny (del 4.5–4.7 og 5).
4. **De fem hovedsidene**, én om gangen: Hjem, Utforsk med Månedens tema og naturhjulet, Søvn, Live, Meg med Innstillinger.
5. **Alle andre skjermer** (del 11).
6. **Språk** (del 4.9) og **tweaks** (del 12).
7. **Sluttkontroll** (del 14).

Alle fire årstidsbildene er vedlagt, så alle fire dagsuttrykkene bygges nå. Start med vinter, kveld og natt, og Søvn. Kontroller deretter vår, sommer og høst hver for seg med tweaken «Uttrykk».

## 14. Sluttkontroll (gjør dette før du er ferdig)

**Kopien**
- «Vibe Final Offline» er uendret, og ingen fil de eksisterende prototypene laster er redigert.
- «Vibe Final Nordisk» åpner, og alle flyter fra del 3 virker.

**Designsystemet**
- Bare Poppins, bare vektene 400 og 500, bare størrelsene 30, 20, 16 og 13.
- Ingen kursiv og ingen etiketter i versaler.
- Ingen kantlinjer, skillelinjer, glassrammer, glød, glans eller 3D-vipp på kort.
- Ingen pucker, sirkler eller bokser rundt symboler. Strek 1,5 px.
- Video-, lyd- og live-symbol på relevante kort. Kategorier som tekst.

**Større tekst, større og færre symboler**
- Ingen tekst under 13 px noe sted, heller ikke i merker, piller, spillere og bunnmeny.
- Ingen symboler under 22 px. Trykkflater på minst 44 × 44 px.
- Ingen pyntesymboler igjen: ingen symboler foran overskrifter, i piller, filtre, faner eller merker.
- Høyst ett informasjonssymbol og én handling per kort.
- Fokus, Ro og Energi er gjengitt som i symbolreferansen, i 40 px på Hjem. Ingen gamle glyfer igjen.

**Bakgrunnene**
- Hvert av de fire årstidsbildene vises i sitt uttrykk på Hjem, Utforsk, Live og Meg, og toner mykt over i gradienten.
- Kontrastkravene i 4.2 er oppfylt i alle seks uttrykk, øverst og nederst på siden, og med stor tekst.
- Ingen skygge eller glød på tekst.

**Sidene**
- Bunnmeny med fem punkter og tekst under alle. Søvn er ny side.
- Hjem følger rekkefølgen i del 6. Språkvelger, dag-/nattbryter, dato, Årshjulet-kort og minuttpillen er borte.
- Utforsk har fire hovedkort med «Lydlandskap», Månedens tema og den matte pusteboblen.
- Naturhjulet har tolv like felt, lilla desember og blå januar øverst, årstidene utenfor, ingenting i midten.
- Søvn er alltid mørk, har én liste med medietype, og Lydlandskap med fanene Natur og Musikk.
- Live har fremhevet økt, runde fagpersonbilder, kommende økter med dato og klokkeslett, og inngang til tidligere økter.
- Meg heter «Meg», har Din tid med VIBE, Denne uken og rader på 52 px. Innstillinger inneholder språk og visning.

**Språk**
- «Bevegelse», «Start her med VIBE», «Månedens tema», «Lydlandskap», «Lyttetid», «Meg», «Fagpersoner» er brukt konsekvent.

**Oppsummering til slutt**
- Hva som ble bygget og hvor.
- Filene du opprettet.
- Hvor du brukte plassholder fordi bilde manglet.
- Hva du eventuelt ikke fikk fulgt, og hvorfor.

## Krav

- Ny prototype «Vibe Final Nordisk», bygget fra en full kopi. «Vibe Final Offline» og de andre prototypene forblir urørte.
- Struktur, innhold, flyter og tweaks fra «Vibe Final Offline» beholdes.
- Designsystemet fra designdokumentet av 26.11.2026 er gjennomført i hele prototypen, ikke bare på hovedsidene.
- Fem hovedsider med ny bunnmeny, og Søvn som egen side.
- Nye symboler for Fokus, Ro og Energi, nøyaktig etter symbolreferansen.
- Større tekst og større symboler enn i dag, og færre symboler. Ingenting som bare er pynt.
- De fire årstidsbildene som dagbakgrunner, med lesbar tekst i alle uttrykk.
- Rent, voksent, naturlig og sofistikert, med god lesbarhet og plass til å puste.
