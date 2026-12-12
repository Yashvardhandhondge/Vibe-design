# Følgetekst (lim inn øverst, før selve prompten — legg gjerne ved utviklerspecen)

Hei! Jeg vil at du legger til en **innholdslås** i **«Vibe Final Offline»**-prototypen. Vi går mot lansering, og innholdet skal bare kunne spilles av dem som har tilgang:

- **Uten bruker:** alt kan ses, ingenting kan spilles. Appen ber deg opprette bruker.
- **Med bruker, uten medlemskap:** et lite gratisutvalg kan spilles. Resten er låst, og appen ber deg bli medlem.
- **Medlem:** alt er åpent.

Vibe MVP, Vibe Future, Vibe New, Vibe Launch, Vibe Final, Vibe Final Nordisk og Admin panel skal forbli helt urørte.

Hele funksjonen skal ligge bak **én tweak som jeg kan skru av og på**. Når den er av, skal prototypen se ut og oppføre seg nøyaktig som i dag.

Det viktigste: **låst betyr aldri skjult.** Alle bilder, titler, fagpersoner, beskrivelser og leksjonslister vises som før. Folk skal se nøyaktig hva de går glipp av, og få lyst på det. Låsen sitter bare på avspillingen. Det låste innholdet skal se verdifullt ut, ikke ødelagt.

Utseende og animasjoner følger prototypens eksisterende designsystem og bevegelsesspråk. Jeg beskriver hva som skal skje og hva det skal oppnå. Hvordan det ser ut, bestemmer du.

Full spesifikasjon følger:

---

# MASTERPROMPT — Innholdslås: bruker først, så medlemskap (kun «Vibe Final Offline»)

## 0. Rammer

- Alt ligger bak tweaken «Innholdslås». Med den av er prototypen uendret.
- Gjenbruk det som finnes: innloggingsvalgene («Fortsett med Vipps», Apple, Google, e-post), medlemskapssiden og planvelgeren («Lås opp hele VIBE»), Founding-telleren, velkomstøyeblikket («Velkommen inn»), ark, knapper og kort.
- Porten kommer bare når brukeren trykker på noe låst. Aldri ved oppstart, aldri på tid.
- «Ikke nå» er alltid like synlig som hovedvalget.
- Tallene som vises, er prototypens egne (priser, Founding-plasser, antall økter). Ikke dikt opp nye.
- Ingenting annet i prototypen endres.

## 1. Prototype-tweaks

Ny seksjon **«Innholdslås»** (ikke det samme som «Låst skjerm», som gjelder telefonens låseskjerm):

- **Innholdslås:** `av` (standard) · `på`
- **Bruker:** `gjest` · `registrert` · `tidligere medlem` · `medlem`
- **Gratis med bruker:** `smakebiter` (standard) · `ingenting`
- Knapp: **«Vis opplåsingen»**. Spiller av opplåsingen på skjermen som vises.

Samspill med det som finnes:

- Når «Innholdslås» er `på`, er det «Bruker» her som bestemmer. `medlem` er samme medlemstilstand som resten av prototypen bruker («Brukertilstand» under Årshjulet, medlemskortet på profilen), slik at alt henger sammen.
- En aktiv gaveperiode (tweaken «Gaveperiode») teller som `medlem`.
- Når brukeren oppretter bruker eller starter medlemskap inne i prototypen, flytter «Bruker» seg til `registrert` eller `medlem`.

## 2. De tre tilstandene

| Bruker | Kan se | Kan spille av | Møter |
|---|---|---|---|
| **Gjest** | Alt | Bare Innblikk-klippene | Porten «Opprett bruker» |
| **Registrert** | Alt | Smakebitene (del 3) | Porten «Bli medlem» |
| **Medlem** | Alt | Alt | Ingen lås, ingen merking |

`tidligere medlem` følger samme regler som `registrert`, men får egne ord i porten (del 6).

## 3. Hva som er låst, og hva som er gratis

**Låst** er alt som spilles av:

- økter (video og lytting)
- kurs med leksjoner, og serier
- søvnreiser og lydlandskap
- pusteteknikker
- øvelsene i Årshjulet
- opptak av live-økter, og påmelding til live-økter

**Åpent for alle:** å se alt (del 4), søk, fagpersonprofiler, Innblikk-klippene og onboardingen.

**Smakebitene** er det en registrert bruker får gratis når «Gratis med bruker» står på `smakebiter`:

- grunnkurset på Hjem
- tre korte økter, én under hver av Fokus, Ro og Energi
- én pusteteknikk og ett lydlandskap
- første leksjon i ett kurs

Velg blant innholdet som finnes, og bruk samme utvalg overalt.

**Merking av smakebitene:**

- Gjest ser **«Gratis med bruker»**.
- Registrert ser **«Gratis»**.
- Medlem ser ingen merking.

Med `ingenting` finnes det ingen smakebiter, og en registrert bruker møter medlemsporten på alt.

## 4. Slik møter brukeren låsen

### 4.1 På kortene

- Bildet og all tekst vises som i dag. Låst innhold skal ikke være grått, uskarpt eller nedtonet.
- Der avspillingssymbolet ellers står, står et lite låsmerke. Ett symbol per kort.
- Gjelder alle steder kort vises: Hjem, Utforsk, lister, søk, Søvn, Lyd, Pust, kurs, fagpersonprofiler, Årshjulet, Bibliotek og «Dine siste økter».

### 4.2 På innholdssiden

- Trykk på et låst kort åpner innholdssiden som vanlig, i forhåndsvisning. Bilde, tittel, beskrivelse, fagperson, varighet, variantlisten og hele leksjonslisten kan leses.
- Hovedknappen er byttet ut med portknappen, med låsmerket: **«Opprett bruker»** for gjest, **«Bli medlem»** for registrert.
- Én rolig linje ved knappen sier hvorfor: «Denne er en del av medlemskapet.» eller «Denne er gratis med bruker.»
- Hver låst leksjon har låsmerke. En gratis leksjon er merket.

### 4.3 Innhold som starter direkte

- Lydlandskap, pusteteknikker og andre steder der et trykk i dag starter avspilling med en gang (for eksempel «Anbefalt til deg»): trykket åpner innholdssiden i forhåndsvisning der den finnes, ellers porten.

## 5. Porten for gjest: «Opprett bruker»

Et ark som stiger opp. Innhold, i denne rekkefølgen:

1. Låsmerket.
2. Tittel: **«Opprett bruker for å fortsette»**
3. Det brukeren trykket på: bilde, tittel og «Med [navn] · [tid]».
4. Én av to:
   - **Gratis innhold:** «Denne er gratis med bruker.»
   - **Medlemsinnhold:** «Denne er en del av medlemskapet.» og to steg: **«1 Opprett bruker · gratis»** og **«2 Velg medlemskap»**. Når det finnes smakebiter, også linjen «Med bruker får du grunnkurset og et utvalg økter gratis.»
5. Innloggingsvalgene direkte i arket, «Fortsett med Vipps» først. De samme knappene logger inn en som har bruker fra før.
6. **«Ikke nå»**

Gjesten skal aldri opprette bruker i den tro at innholdet åpner seg, hvis det ikke gjør det. Derfor de to stegene.

## 6. Porten for registrert: «Bli medlem»

1. Låsmerket.
2. Tittel: **«En del av medlemskapet»**
3. Det brukeren trykket på: bilde, tittel og «Med [navn] · [tid]».
4. **«Medlemskapet gir deg»** og de samme fordelene som planvelgeren viser i dag. Ikke skriv nye.
5. Korte linjer, én per linje:
   - «Fra kr 146 per måned ved årlig betaling» (Founding, 1 749 kr per år)
   - «743 Founding-plasser igjen» (prototypens teller)
   - «Over [antall] økter fra [antall] fagpersoner», talt opp fra prototypens eget innhold og rundet ned til nærmeste ti
   - «Avslutt når du vil · 14 dagers angrerett»
6. Knapp **«Bli medlem»**. Åpner planvelgeren («Lås opp hele VIBE») som i dag.
7. **«Ikke nå»**

**Tidligere medlem** får i stedet tittelen «Velkommen tilbake. Medlemskapet ditt er avsluttet.», linjen «Alt du har gjort, er tatt vare på.» og knappen **«Bli medlem igjen»**.

## 7. Etter porten

Prototypen husker hva brukeren trykket på, hele veien.

| Situasjon | Det som skjer |
|---|---|
| Gjest, gratis innhold | Etter innlogging: arket forsvinner, brukeren står på innholdet, låsen åpner seg og innholdet starter |
| Gjest, medlemsinnhold | Etter innlogging kommer medlemsporten med en gang, med samme innhold. Aldri tilbake til en liste |
| Registrert | «Bli medlem» → planvelgeren → «Start medlemskap» → velkomstøyeblikket som i dag → tilbake til innholdet → låsen åpner seg og innholdet starter |
| «Ikke nå» | Arket lukkes. Brukeren står der de var |

- Mellom betalingen og opplåsingen vises ett kort øyeblikk: «Bekrefter medlemskapet …»
- En ny bruker går gjennom godkjenning av vilkår som i dag. Det de trykket på, huskes gjennom det steget.

## 8. Animasjonene

Målet: det låste skal se ut som noe verdifullt som venter, og opplåsingen skal kjennes som en belønning. Følg prototypens bevegelsesspråk.

| Øyeblikk | Det som skjer |
|---|---|
| I ro | Låsmerket står stille. Ingen animasjon går i løkke på kortene |
| En skjerm åpnes | Én myk bevegelse går over de synlige låste kortene, én gang per besøk. Ikke ved rulling |
| Trykk på noe låst | Låsen svarer kort, som om den holder igjen, før arket stiger |
| Ett innhold låses opp | Låsen åpner seg og blir til avspillingsknappen. Deretter starter innholdet |
| Medlemskapet starter | Tilbake i en liste slipper de synlige låsene taket i én rolig bølge, én gang |
| Redusert bevegelse | Bare myk overtoning |

Ingen blinking, ingen pulsering, ingen nedtelling.

## 9. Rolige påminnelser utenfor portene

- **Hjem:** ett kort. Gjest: «Grunnkurset er gratis med bruker.» og knappen «Opprett bruker». Registrert: «Lås opp hele VIBE» og knappen «Bli medlem». Kortet kan lukkes. Aldri mer enn ett, og aldri over hilsenen og Fokus · Ro · Energi. Medlemmer ser det ikke.
- **Etter en gratis økt:** «Økten er fullført» får ett kort, **«Neste steg»**, med ett beslektet, låst innhold: samme serie, ellers samme fagperson. Trykk åpner innholdssiden i forhåndsvisning.
- **Profilen:** viser tilstanden. Gjest: «Gjest» og «Opprett bruker». Registrert og medlem: som i dag.
- Ingen pop-up ved oppstart. Ingen ny påminnelse rett etter «Ikke nå».

## 10. Det som skal få folk til å ville inn

| Grep | Hvor |
|---|---|
| Alt kan ses, så nysgjerrigheten har noe å se på | Kort og innholdssider (del 4) |
| Noe gratis med bruker, så det lønner seg å registrere seg | Smakebitene og merkingen (del 3) |
| Ærlige steg, så ingen føler seg lurt | Porten for gjest (del 5) |
| Porten viser akkurat det brukeren ville ha | Begge portene |
| Rett tilbake til innholdet, og det åpner seg | Etter porten (del 7) og opplåsingen (del 8) |
| Ekte knapphet | Founding-plassene |
| Trygghet | «Avslutt når du vil · 14 dagers angrerett» |
| Én vei videre når man nettopp har hatt en god opplevelse | «Neste steg» (del 9) |

## 11. Tekster

Brukes nøyaktig som skrevet, med engelsk i språkvelgeren:

| Norsk | Engelsk |
|---|---|
| Opprett bruker | Create account |
| Bli medlem | Become a member |
| Bli medlem igjen | Become a member again |
| Ikke nå | Not now |
| Gratis | Free |
| Gratis med bruker | Free with an account |
| Opprett bruker for å fortsette | Create an account to continue |
| Denne er gratis med bruker. | This one is free with an account. |
| Denne er en del av medlemskapet. | This one is part of the membership. |
| 1 Opprett bruker · gratis | 1 Create account · free |
| 2 Velg medlemskap | 2 Choose membership |
| Med bruker får du grunnkurset og et utvalg økter gratis. | With an account you get the foundation course and a selection of sessions for free. |
| En del av medlemskapet | Part of the membership |
| Medlemskapet gir deg | The membership gives you |
| Avslutt når du vil · 14 dagers angrerett | Cancel anytime · 14-day right of withdrawal |
| Velkommen tilbake. Medlemskapet ditt er avsluttet. | Welcome back. Your membership has ended. |
| Alt du har gjort, er tatt vare på. | Everything you have done is kept. |
| Bekrefter medlemskapet … | Confirming your membership… |
| Neste steg | Next step |
| Grunnkurset er gratis med bruker. | The foundation course is free with an account. |

Appens språkregler gjelder: «Med [navn] · [tid]», «·» som skilletegn, ingen utropstegn, ingen emojier.

## 12. Det vi ikke gjør

- Ingen nedtellinger eller «bare i dag».
- Ingen oppdiktede tall, og ingen «så mange ser på dette nå».
- Ingen skyldfølelse i avslaget. Det heter «Ikke nå».
- Ingen pop-up ved oppstart.
- Ingen skjult eller forsinket «Ikke nå».

## 13. Sluttkontroll (gjør dette før du er ferdig)

- Med «Innholdslås» `av` er prototypen nøyaktig som før.
- Som `gjest`: alt kan ses, bare Innblikk-klippene kan spilles, og portknappen heter «Opprett bruker».
- Som `registrert`: smakebitene kan spilles og er merket «Gratis». Alt annet har låsmerke og «Bli medlem».
- Som `medlem`: ingen lås og ingen merking noe sted.
- Med `ingenting`: ingen smakebiter, ingen gratismerking.
- Låst innhold viser bilder og tekst like klart som åpent innhold.
- Et låst kort åpner innholdssiden i forhåndsvisning, med hele leksjonslisten.
- Gjest som trykker på medlemsinnhold ser de to stegene, og får medlemsporten rett etter innlogging.
- Etter «Start medlemskap» havner brukeren tilbake på innholdet, låsen åpner seg og innholdet starter.
- «Ikke nå» finnes i begge portene og fører tilbake dit brukeren var.
- «Vis opplåsingen» spiller av opplåsingen.
- En aktiv gaveperiode gir full tilgang.
- Ingenting annet i prototypen er endret.

Avslutt med en kort oppsummering av hva som ble bygget og hvor det ligger.

## Krav

- Innholdslås i tre tilstander: gjest, registrert og medlem, bak én tweak som kan skrus av og på.
- Alt innhold kan ses i alle tilstander. Låsen sitter på avspillingen.
- To porter med hvert sitt mål: opprette bruker, og bli medlem. Begge viser det brukeren ville ha, og begge har «Ikke nå».
- Etter porten åpner innholdet seg der brukeren står. Aldri tilbake til en liste.
- Låst innhold ser verdifullt ut, og opplåsingen kjennes som en belønning.
- Lever kun i «Vibe Final Offline». De øvrige prototypene forblir urørte.
