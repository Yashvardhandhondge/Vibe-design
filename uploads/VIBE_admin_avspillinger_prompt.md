# Følgetekst (lim inn øverst, før selve prompten — legg gjerne ved utviklerspecen)

Hei! Jeg vil at du legger til en ny seksjon i **Admin panel**-prototypen: **«Avspillinger»**. Den viser statistikk over avspillingene til alle instruktørene og rangerer dem visuelt, med **video og lyd i hver sin liste**. Vibe MVP, Vibe Future, Vibe New, Vibe Launch, Vibe Final og Vibe Final Offline skal forbli helt urørte.

Seksjonen skal henge sammen med det som allerede finnes under **Utbetalinger**: fra en instruktør i rangeringen kan man åpne avregningen, og fra avregningen kan man åpne statistikken. Tallene kommer fra samme kilde som utbetalingene, så de to stedene skal aldri vise ulike tall.

Én ting er viktig å få riktig: **rangeringen viser hvem som spilles mest. Den bestemmer ikke hvem som får betalt.** Alle instruktører får sin andel av potten etter reglene som allerede gjelder.

Behold det rene, profesjonelle dashboard-uttrykket og gjenbruk eksisterende tabeller, kort, filtre, badges og grafer. Hvordan rangeringen ser ut bestemmer du selv, så lenge den er visuell og lett å lese med ett blikk. Bruk realistiske norske dummy-data (del 9).

Full spesifikasjon følger:

---

# MASTERPROMPT — Admin panel: «Avspillinger» med rangering for video og lyd

## 0. Rammer

- Ny seksjon i sidemenyen: **«Avspillinger»**, plassert ved siden av «Utbetalinger».
- Ingen stjerner, karakterer eller poeng. Avspillinger måler rekkevidde, ikke kvalitet. Rangeringen består av plassering, søyler, andeler og endring.
- Ingen medlemsnavn, e-poster eller bruker-ID-er noe sted i seksjonen. Bare summer.
- Reglene for potten og utbetalingene endres ikke. Eksisterende sider under Utbetalinger beholdes, med tilleggene i del 7.

## 1. Tilstander som må kunne vises

- **Rolle:** `Eier` (standard) · `Redaktør`. Redaktør ser avspillinger, timer og lyttere, men ingen beløp eller pottandeler.
- **Periode:** måned (standard: inneværende måned), kvartal, år og egendefinert.
- **Visning:** «Alle avspillinger» (standard) · «Teller i oppgjøret».

## 2. Toppen av siden

- Periodevelger.
- Bryter mellom **«Alle avspillinger»** og **«Teller i oppgjøret»**, med en kort forklaring ved hver:
  - *Alle avspillinger:* alle medlemmer og alt innhold. Viser hvem som spilles mest.
  - *Teller i oppgjøret:* betalende medlemmer, innhold i potten, kvalifiserte avspillinger. Forklarer utbetalingen.
- Merket **«Foreløpig»** når perioden ikke er godkjent i Utbetalinger.
- **«Eksporter CSV»**.

## 3. Nøkkeltall

Fire tall, hvert delt i video og lyd, med endring fra forrige periode:

**Avspillinger · Timer · Lyttere · Aktive instruktører**

## 4. Rangeringen (hoveddelen)

To lister side om side: **«Video»** og **«Lyd»**. De slås aldri sammen. En instruktør kan stå i begge.

**Over listene:** et valg for hva det rangeres etter: **Avspillinger** (standard) · **Timer** · **Lyttere**. I visningen «Teller i oppgjøret» også **Krediterte timer**.

**Hver rad viser:**

- Plassering
- Portrett og navn
- En søyle relativ til nummer én i listen, og selve tallet
- **Andel** av totalen i listen
- **Endring** i plassering fra forrige periode: opp, ned, uendret eller «Ny»
- **Snitt per innhold** (avspillinger delt på antall innhold)
- **Andel av potten og beløp** for perioden, som lenke til instruktørens avregning. Merket «Foreløpig» når perioden ikke er godkjent.

**Regler:**

- De tre øverste i hver liste framheves visuelt.
- Når plasseringen etter avspillinger og plasseringen etter utbetaling spriker med to plasser eller mer, vises et lite merke på raden. Ved hover forklares hvorfor: kortere innhold, flere avspillinger utenfor potten, eller flere lyttere som ikke betaler.
- Innhold utenfor potten (lydlandskap og pusteøvelser) vises bare i «Alle avspillinger», merket **«Utenfor potten»**.
- Instruktører uten avspillinger i perioden står nederst uten plassering.
- Har en liste under 10 avspillinger totalt, vises tallene uten søyler.

## 5. Utvikling og mest spilt

- **Utvikling:** avspillinger per dag i perioden, video og lyd som to serier.
- **Mest spilt innhold:** topp 10 for video og topp 10 for lyd, med tittel, instruktør og avspillinger.

## 6. Alle instruktører (tabell) og instruktørdetalj

**Tabellen** har én rad per instruktør, kan sorteres og søkes i:

Plassering video · Plassering lyd · Avspillinger · Kvalifiserte avspillinger · Timer · Krediterte timer · Lyttere · Innhold · Andel av potten · Beløp

**Instruktørdetalj** åpnes fra navnet, i rangeringen eller tabellen:

- Nøkkeltall for instruktøren, delt i video og lyd.
- Utvikling per dag.
- Tabell per innhold: tittel, format, avspillinger, kvalifiserte, timer, lyttere, og om det er i eller utenfor potten.
- **Utbetalingshistorikk** per måned, med lenke til hver avregning.
- Knapp **«Åpne avregning»** for valgt periode.

## 7. Koblingen til Utbetalinger

- **Utbetalinger-tabellen** får to nye kolonner: **«Plass video»** og **«Plass lyd»** for måneden, og en lenke på hver rad til instruktørens statistikk for samme måned.
- **Instruktøravregningen** viser krediterte timer og kvalifiserte avspillinger også **delt i video og lyd**, og «Per innhold» får en formatkolonne.
- Tallene i «Teller i oppgjøret» for en godkjent måned er alltid identiske med Utbetalinger og avregningene.

## 8. Tekster

- Bruk etikettene nøyaktig som skrevet: «Avspillinger», «Kvalifiserte avspillinger», «Timer», «Krediterte timer», «Lyttere», «Innhold», «Snitt per innhold», «Andel», «Endring», «Alle avspillinger», «Teller i oppgjøret», «Foreløpig», «Utenfor potten», «Plass video», «Plass lyd», «Åpne avregning».
- Beløp i NOK med to desimaler, timer med én desimal, andeler med to desimaler.
- Et sted på siden, i liten tekst: **«Rangeringen viser hvem som spilles mest. Utbetalingene følger oppgjørsreglene og påvirkes ikke av plasseringen.»**

## 9. Dummy-data

Bruk instruktørene som allerede finnes i prototypen, og tallene for **oktober 2026** som alt står under Utbetalinger (netto inntekt NOK 200 000,00, pott NOK 60 000,00, 1 000,0 krediterte timer). Instruktør A er den samme som i Utbetalinger.

**Visningen «Teller i oppgjøret», oktober 2026 (Foreløpig):**

| Instruktør | Krediterte timer (video · lyd) | Kvalifiserte avspillinger (video · lyd) | Andel av potten | Beløp |
|---|---|---|---|---|
| A | 312,5 (212,5 · 100,0) | 2 140 (1 290 · 850) | 31,25 % | NOK 18 750,00 |
| B | 300,0 (60,0 · 240,0) | 2 460 (380 · 2 080) | 30,00 % | NOK 18 000,00 |
| C | 200,0 (20,0 · 180,0) | 1 150 (90 · 1 060) | 20,00 % | NOK 12 000,00 |
| D | 110,0 (90,0 · 20,0) | 610 (470 · 140) | 11,00 % | NOK 6 600,00 |
| E | 77,5 (77,5 · 0,0) | 420 (420 · 0) | 7,75 % | NOK 4 650,00 |

Dette gir rekkefølgen **Video:** A, D, E, B, C og **Lyd:** B, C, A, D. Instruktør A er nummer tre i lyd etter avspillinger, men nummer én i utbetaling. Vis merket fra del 4 på den raden.

**Visningen «Alle avspillinger»:** bruk tall som ligger rundt 40 % høyere enn tabellen over. Legg i tillegg til **«VIBE Musikk»** i Lyd-listen med 3 900 avspillinger av lydlandskap, merket «Utenfor potten» og uten beløp, slik at den står øverst i lyd uten å få utbetaling. Legg til én instruktør uten avspillinger nederst.

**September 2026** vises som godkjent periode uten «Foreløpig».

## 10. Sluttkontroll (gjør dette før du er ferdig)

- «Avspillinger» finnes i sidemenyen og åpner siden med nøkkeltall, rangering, utvikling, mest spilt og tabell.
- Video og lyd står i hver sin liste, og rangeringsvalget endrer rekkefølge, søyler og andeler.
- Bryteren mellom «Alle avspillinger» og «Teller i oppgjøret» endrer tallene, og «Utenfor potten» vises bare i den første.
- Tallene i «Teller i oppgjøret» stemmer med Utbetalinger: 1 000,0 timer og NOK 60 000,00 for oktober.
- Lenkene virker begge veier mellom rangering, instruktørdetalj, Utbetalinger og avregning.
- Som Redaktør vises ingen beløp eller pottandeler.
- Ingen stjerner, karakterer eller medlemsopplysninger noe sted.
- Reglene og beregningene under Utbetalinger er uendret.

Avslutt med en kort oppsummering av hva som ble bygget og hvor det ligger.

## Krav

- Ny seksjon «Avspillinger» med visuell rangering av instruktørene, video og lyd hver for seg.
- To visninger av samme data: alle avspillinger, og det som teller i oppgjøret.
- Koblet til Utbetalinger og avregningene i begge retninger, med identiske tall.
- Rangeringen påvirker aldri utbetalingene, og det står tydelig på siden.
- Lever kun i Admin panel. De øvrige prototypene forblir urørte.
