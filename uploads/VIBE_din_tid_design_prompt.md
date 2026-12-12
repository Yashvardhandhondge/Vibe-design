# Følgetekst (lim inn øverst, før selve prompten — legg ved de to utkastene og utviklerspecen)

Hei! Jeg vil at du legger til **«Din tid med VIBE»** i **«Vibe Final Offline»**-prototypen: en rolig oversikt over brukerens egen tid i appen, vist to steder. Vibe MVP, Vibe Future, Vibe New, Vibe Launch og Admin panel skal forbli helt urørte.

De to vedlagte utkastene viser hva som skal inn:

1. **Profil:** et nytt kort, «Din tid med VIBE», med tre tall, uken dag for dag og linjen «Hver pause teller».
2. **Hjem:** en liten pille øverst, «8 minutter med VIBE i dag», som leder til kortet på profilen.

Utkastene bestemmer **oppsettet** av kortet og pillen. Utseende og animasjoner bestemmer du selv ut fra prototypens eksisterende designsystem og bevegelsesspråk. Alt annet i utkastene er bare kontekst: ikke fjern rader fra profilen, og ikke endre noe annet på hjemskjermen.

Dette er tall, og VIBE har ellers ingen tellere. Derfor er det viktig at oversikten er **stille**: den skal aldri mase, aldri vise en null som kjennes som et nederlag, og aldri feire. Reglene for det står i del 0.

Utviklerspecen («Din tid med VIBE») er vedlagt som bakgrunn.

Full spesifikasjon følger:

---

# MASTERPROMPT — «Din tid med VIBE»: innsikt på Hjem og Profil (kun «Vibe Final Offline»)

## 0. Rammer

- **Oppsøkt, ikke påtrengende.** Kortet ligger på brukerens egen profil. Pillen på Hjem vises først når brukeren har gjort noe i dag.
- **Aldri en null som refser.** Ingen «0 minutter» på Hjem, ingen «0 dager på rad», ingen røde eller varslende farger på tomme dager.
- **Ingen mål.** Ingen dagsmål, fremdriftsring, prosent eller «x minutter igjen».
- **Ingen feiring.** Ingen milepæler, merker, konfetti eller rekorder.
- **Privat.** Bare brukeren selv ser tallene. Ingen sammenligning med andre.
- Gjenbruk eksisterende komponenter. Bevegelser skal være myke og i prototypens bevegelsesspråk, og respektere «reduced motion».
- Pillen og kortet viser alltid samme tall for «i dag».

## 1. Prototype-tweaks (må finnes)

- **Tid i dag:** `0 min` · `8 min` (standard) · `45 min`
- **Midtfelt:** `dager på rad` (standard) · `dager denne uken`
- **Dager på rad:** `3` (standard) · `1` · `0`
- **Bruker:** `aktiv` (standard) · `helt ny`
- **Dag i dag:** `tirsdag` (standard) · `søndag`

## 2. Pillen på Hjem

- **Innhold:** ikon, **«8 minutter med VIBE i dag»** (tallet og «minutter» framhevet) og en pil.
- **Entall:** «1 minutt med VIBE i dag».
- **Plassering:** øverst på Hjem, som i utkastet. Den ruller med siden.
- **Vises bare** når brukeren har minst 1 minutt i dag. Med `0 min` finnes ikke pillen, og den etterlater ikke noe tomrom. Hjem åpner like rolig som før.
- **Trykk:** åpner Profil med kortet «Din tid med VIBE» i syne.
- **Oppdatering:** når brukeren kommer tilbake til Hjem etter en økt, teller tallet rolig opp til den nye verdien. Første gang i dag kommer pillen mykt til syne.
- Pillen følger stemningen på Hjem (dag, natt, årstid).
- Ingenting annet på Hjem flyttes eller endres.

## 3. Kortet på Profil

**Plassering:** rett under navnekortet, over listen. Alle eksisterende rader, gavekortet, «Logg ut» og «Slett konto» står som før.

**Innhold, fra topp til bunn:**

1. **Overskrift:** «Din tid med VIBE». **Linje under:** «Små pauser som støtter deg i hverdagen».
2. **Tre felt:**
   - **«Minutter i dag»**
   - **Midtfeltet** (se del 4)
   - **«Dager med VIBE»**
3. **«Denne uken»:** sju kolonner, Man · Tir · Ons · Tor · Fre · Lør · Søn (se del 5).
4. **Avslutning:** «Hver pause teller».

Entall når verdien er 1: «Minutt i dag», «Dag med VIBE».

## 4. Midtfeltet

Styres av tweaken «Midtfelt».

**`dager på rad`** (som i utkastet):

- Viser **«3 Dager på rad»**. Entall: «1 Dag på rad».
- Har brukeren ikke gjort noe ennå i dag, står gårsdagens tall. Tallet faller aldri i løpet av en dag.
- Med «Dager på rad: 0» viser feltet i stedet **«Dager denne uken»** med antall dager brukeren har vært innom denne uken. Teksten «0 dager på rad» skal aldri finnes.
- Ingen varsel om at rekken kan brytes, ingen rekord, ingen feiring ved runde tall.
- Rekken vises bare her. Aldri på Hjem.

**`dager denne uken`:**

- Feltet viser alltid **«Dager denne uken»**, f.eks. «5 Dager denne uken». Entall: «1 Dag denne uken».

## 5. «Denne uken»

- Hver dag som er passert, og dagen i dag, har en søyle og minuttene under: **«8 min»**.
- **Dagen i dag** er framhevet.
- **Dager som ikke har vært ennå** viser bare dagnavnet. Ingen søyle og ingen «0 min».
- **Passerte dager uten aktivitet** viser en lav, nøytral markering og «0 min», i samme fargefamilie som resten. Aldri varselfarge.
- Søylehøyden er relativ til ukens beste dag, men full høyde tilsvarer aldri mindre enn 20 minutter. To minutter skal ikke se ut som en full søyle.
- Første gang kortet kommer til syne, vokser søylene rolig fram.
- Ingen trykk på enkeltdager og ingen blaing til tidligere uker.

Eksempel for `tirsdag`: Man 8 min · Tir 12 min (i dag) · Ons til Søn tomme.
Eksempel for `søndag`: Man 8 · Tir 12 · Ons 5 · Tor 15 · Fre 0 · Lør 9 · Søn 6 (i dag).

## 6. Helt ny bruker

Med tweaken «Bruker: helt ny»:

- Kortet viser overskriften og én linje: **«Her ser du tiden din med VIBE etter den første pausen.»**
- Ingen felt, ingen søyler, ingen nuller.
- Pillen på Hjem vises ikke.

## 7. Tekster

- Alle tekster i del 2 til 6 brukes nøyaktig som skrevet.
- Appens språkregler gjelder: ingen utropstegn, ingen emojier, «·» som skilletegn.
- Tallene er eksempler og følger tweakene.

## 8. Sluttkontroll (gjør dette før du er ferdig)

- Pillen vises ikke ved `0 min` og etterlater ikke tomrom.
- Pillen og «Minutter i dag» viser samme tall.
- Trykk på pillen åpner Profil med kortet i syne.
- «0 dager på rad» finnes ikke noe sted. Feltet bytter til «Dager denne uken».
- Dager som ikke har vært ennå, har verken søyle eller «0 min».
- Helt ny bruker ser én linje, ingen nuller.
- Ingen mål, prosenter, ringer, merker eller feiring.
- Profilen har alle radene sine, og resten av Hjem er uendret.

Avslutt med en kort oppsummering av hva som ble bygget og hvordan tweakene brukes.

## Krav

- Pille på Hjem og kort på Profil, etter oppsettet i utkastene, med samme tall begge steder.
- Stille oversikt: aldri mas, aldri en refsende null, aldri feiring.
- Midtfeltet kan byttes mellom «Dager på rad» og «Dager denne uken» med en tweak.
- Lever kun i «Vibe Final Offline». De øvrige prototypene forblir urørte.
