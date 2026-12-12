# Følgetekst (lim inn øverst, før selve prompten — legg gjerne ved utviklerspecen)

Hei! Jeg vil at du oppdaterer **Søvn-seksjonen** i **«Vibe Final Offline»**-prototypen, slik at den kan vise **videoøkter for søvn** ved siden av søvnreisene. Vibe MVP, Vibe Future, Vibe New, Vibe Launch og Admin panel skal forbli helt urørte.

Bakgrunnen: søvnreiser er lyd, laget for å lytte med skjermen av. Nå skal Søvn også kunne romme videoøkter man følger med på før man legger seg, for eksempel rolig kveldsbevegelse. Søvnreisene endres ikke. Videoøktene er vanlige videoøkter som i tillegg vises i Søvn.

Dette er en liten utvidelse. Det skal ikke lages nye sider eller spillere. Utseende og animasjoner følger prototypens eksisterende designsystem og bevegelsesspråk.

Full spesifikasjon følger:

---

# MASTERPROMPT — Søvn: videoøkter og søvnreiser side om side (kun «Vibe Final Offline»)

## 0. Rammer

- Gjenbruk eksisterende komponenter: kort, seksjonsoverskrifter, lengdefilter, øktsider og spillere.
- Søvn skal fortsatt kjennes rolig og ha en slutt. Ingen uendelig rulling.
- Søvnreisene, spilleren deres og alt annet i Søvn står som det er.
- Ingenting annet i prototypen endres.

## 1. Prototype-tweaks

Legg til:

- **Søvn-innhold:** `begge grupper` (standard) · `bare søvnreiser`

Med `bare søvnreiser` skal Søvn se ut akkurat som i dag.

## 2. To grupper i Søvn

1. **«Søvnreiser»** — som i dag. Lyd, laget for å lytte med skjermen av.
2. **«Før leggetid»** — ny gruppe med økter som er valgt ut for søvn. Her ligger videoøktene, og eventuelt lytteøkter som passer før man legger seg.

Regler:

- «Søvnreiser» står først, «Før leggetid» under.
- En gruppe uten innhold vises ikke, heller ikke overskriften.
- Rekkefølgen i hver gruppe er redaksjonens.

## 3. Kortene

- Bruk de eksisterende kortene: tittel og **«Med [navn] · [tid]»**.
- **Videoøkter får et lite formatmerke**, slik at brukeren ser med ett blikk hva som krever skjermen. Merket er diskret og står sammen med et kort ord, ikke ikon alene.
- Søvnreiser og lytteøkter får ikke noe nytt merke.
- Låste kort oppfører seg som ellers i appen.

## 4. Når et kort åpnes

- **Videoøkt:** åpner prototypens eksisterende videoøktside og videospiller.
- **Lytteøkt:** åpner lyttesiden.
- **Søvnreise:** åpner som i dag.

En økt som vises i Søvn, finnes fortsatt på de vanlige stedene sine i appen. Den er ikke flyttet.

## 5. Lengdefilteret

- Det eksisterende lengdefilteret i Søvn gjelder begge gruppene.
- Gir filteret ingen treff i en gruppe, skjules gruppen. Gir det ingen treff i noen av dem, vises den eksisterende tomlinjen.

## 6. Eksempelinnhold

Bruk søvnreiser, videoøkter, bilder og fagpersoner som allerede finnes i prototypen. Velg to til fire rolige videoøkter til «Før leggetid», gjerne bevegelse med Anette. Ikke dikt opp nye titler der prototypen har nok innhold.

## 7. Tekster

- «Søvnreiser» og «Før leggetid» brukes nøyaktig som skrevet.
- Appens språkregler gjelder: «Med [navn] · [tid]», «·» som skilletegn, ingen utropstegn, ingen emojier.

## 8. Sluttkontroll (gjør dette før du er ferdig)

- Søvn viser to grupper med `begge grupper`, og ser ut som før med `bare søvnreiser`.
- Videokortene har formatmerke. Søvnreisene har det ikke.
- En videoøkt fra Søvn åpner den eksisterende videosiden og spilleren.
- Søvnreisene åpner og spiller akkurat som før.
- Lengdefilteret virker på begge gruppene.
- Ingenting annet i prototypen er endret.

Avslutt med en kort oppsummering av hva som ble endret.

## Krav

- Søvn rommer både søvnreiser og økter valgt ut for søvn, i to grupper.
- Videoøkter er tydelig merket, og åpner i det som allerede finnes.
- Søvnreisene er uendret.
- Lever kun i «Vibe Final Offline». De øvrige prototypene forblir urørte.
