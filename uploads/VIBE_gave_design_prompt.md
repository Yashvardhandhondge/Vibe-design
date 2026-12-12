# Følgetekst (lim inn øverst, før selve prompten — legg ved skjermbildet av profilen og utviklerspecen)

Hei! Jeg vil at du bygger hele flyten bak **«Gi VIBE i gave»** i **«Vibe Final Offline»**-prototypen: det som skjer når et medlem trykker «Del VIBE», og det mottakeren opplever når gaven åpnes og tas imot. Vibe MVP, Vibe Future, Vibe New, Vibe Launch og Admin panel skal forbli helt urørte.

Kortet på profilen finnes allerede (se skjermbildet). Det skal beholdes som det er. Det som mangler er alt etter trykket, og animasjonene som gjør dette til en gave og ikke en delingsknapp.

**Hva dette er:** et medlem gir noen 14 dager med VIBE. Ingen betaling, ingenting fornyes, og giveren får ingenting igjen. Det skal kjennes som å gi noe til en du er glad i, ikke som verving.

Utseende og animasjoner bestemmer du selv ut fra prototypens eksisterende designsystem og bevegelsesspråk. Denne prompten styrer flyt, tilstander, tekst og hva animasjonene skal uttrykke. Utviklerspecen («Gift Pass») er vedlagt som bakgrunn.

Full spesifikasjon følger:

---

# MASTERPROMPT — «Gi VIBE i gave»: full deleflyt og animasjon (kun «Vibe Final Offline»)

## 0. Rammer

- Gjenbruk eksisterende komponenter (ark, kort, knapper, lister, innloggingsflyt, medlemskapsside).
- Animasjonene er hoveddelen av oppgaven. De skal være rolige og i prototypens bevegelsesspråk og pustetempo. Ingen konfetti, fyrverkeri, lydeffekter, tellere eller belønningsgrafikk.
- Med «reduced motion» erstattes animasjonene av en rolig overtoning.
- Systemets deleark tegnes som telefonens eget, ikke i VIBEs formspråk.
- Ingenting annet på profilen eller i navigasjonen endres.

## 1. Prototype-tweaks (må finnes)

- **Gave: rolle:** `giver` (standard) · `mottaker`
- **Gaver igjen:** `3` (standard) · `1` · `0`
- **Mottaker:** `ny bruker` (standard) · `har gratiskonto` · `er allerede medlem` · `gaven er brukt eller utløpt`
- **Gaveperiode:** `ikke startet` (standard) · `aktiv` · `over`
- **Gavekort på profilen:** `vist` (standard) · `lukket`

## 2. Innganger (giver)

- **Kortet på profilen** står som i skjermbildet: «Gi VIBE i gave», «Gi noen du er glad i 14 dager gratis VIBE», knappen «Del VIBE» og et kryss.
- Krysset lukker kortet. Med «Gaver igjen: 0» vises ikke kortet.
- I tillegg en fast rad **«Gi VIBE i gave»** inne på Medlemskap, som alltid er der og leder til det samme.

## 3. Giverflyten

1. **Trykk «Del VIBE».** Gaven løftes fram fra kortet og blir til en egen gaveskjerm (animasjon i del 4).
2. **Gaveskjermen** viser gaven slik mottakeren vil se den:
   - **«14 dager med VIBE»**
   - **«Fra Malin»** (giverens fornavn)
   - **«Uten betaling. Ingenting fornyes.»**
   - Hovedknapp: **«Send gaven»**
3. **Trykk «Send gaven».** Gaven lukkes og sendes av gårde (del 4), og telefonens deleark åpnes med denne teksten ferdig utfylt:
   **«Jeg vil gi deg 14 dager med VIBE. Ta imot gaven her: https://vibe.no/gave/VIBE-7K3M-Q9TX»**
4. **Etter delearket** er brukeren tilbake i appen med en stille bekreftelse: **«Gaven er klar. Du finner den under Mine gaver.»**
5. Avbrytes delearket, finnes gaven fortsatt under «Mine gaver» og kan deles på nytt.

VIBE spør aldri om mottakerens navn, telefonnummer eller e-post. Giveren velger selv hvem og hvordan i sin egen meldingsapp.

## 4. Animasjon: å gi

Tre øyeblikk, i denne rekkefølgen:

1. **Gaven tar form.** Gaveikonet på kortet er utgangspunktet. Det vokser rolig fram til en gave som fyller gaveskjermen, mens resten av profilen trer tilbake.
2. **Gaven hviler.** På gaveskjermen puster gaven svakt, i appens pustetempo. Den skal kjennes levende, ikke urolig.
3. **Gaven sendes.** Ved «Send gaven» lukker gaven seg, løfter seg og forsvinner oppover før delearket kommer. Etterpå lander en liten versjon av den på plass i «Mine gaver».

Det skal uttrykke omtanke og ro. Ikke fart, ikke jubel.

## 5. «Mine gaver»

En enkel liste under Medlemskap. Hver gave viser dato og status:

- **«Ikke tatt imot»** med handlingene **«Del igjen»** og **«Trekk tilbake»**
- **«Tatt imot»**
- **«Utløpt»**
- **«Trukket tilbake»**

Regler:

- Ingen navn og ingen opplysninger om mottakeren, bare status og dato.
- Når en gave blir tatt imot, får giveren én stille melding i appen: **«Gaven din er tatt imot»**. Statusen skifter med en rolig bevegelse.
- Ingen teller over hvor mange gaver som er gitt, og ingen oppfordring til å gi flere.
- Med «Gaver igjen: 0»: **«Du har gitt bort gavene dine. Nye gaver kommer 16. november 2027.»**

## 6. Mottakerflyten

Vises når tweaken «Gave: rolle» står på `mottaker`.

1. **Gavesiden (nettside på telefonen).** VIBEs egen side, enkel og rolig:
   - **«Malin har gitt deg 14 dager med VIBE»**
   - **«Uten betaling. Ingenting fornyes.»**
   - Hovedknapp: **«Ta imot gaven»**
   - Koden **VIBE-7K3M-Q9TX** og hvor lenge lenken gjelder
2. **Inn i appen.** «Ta imot gaven» åpner VIBE på gaveskjermen. Samme skjerm kan nås ved å skrive inn koden under **«Har du fått en gave?»** på innloggingsskjermen og i profilen (feltet heter **«Skriv inn koden»**).
3. **Gaveskjermen i appen.** Gaven lander og åpnes (animasjon i del 7). Knapp: **«Ta imot gaven»**.
4. **Konto.** Med `ny bruker` går flyten gjennom prototypens vanlige innlogging og godkjenning av vilkår. Med `har gratiskonto` hoppes dette over.
5. **Velkomst.** **«Gaven varer til 30. november. Du betaler ingenting, og ingenting fornyes.»** Deretter hjem, med medlemsinnholdet åpent.

## 7. Animasjon: å ta imot

Tre øyeblikk:

1. **Gaven lander.** Den kommer rolig inn og legger seg til ro midt på skjermen.
2. **Ett pust.** Gaven hviler gjennom ett pust før noe skjer. Ventingen er en del av opplevelsen.
3. **Gaven åpner seg.** Den løser seg opp og viser «14 dager med VIBE» og «Fra Malin». Når brukeren trykker «Ta imot gaven», går gavens lys over i appen, som en myk overgang til velkomsten.

Dette er mottakerens første møte med VIBE. Det skal være det vakreste øyeblikket i flyten.

## 8. I gaveperioden og etterpå

Styres av tweaken «Gaveperiode».

- **`aktiv`:** medlemsinnhold er åpent. Profil → Medlemskap viser **«Gave · til 30. november»**. Mottakeren ser ikke gavekortet på profilen og kan ikke gi gaver selv.
- **`over`:** kontoen er på gratisnivå. Ingen nedtelling og ingen bannere underveis. Første gang brukeren trykker på medlemsinnhold etterpå, vises prototypens eksisterende, rolige medlemskapsvalg. Ingenting er trukket, og alt brukeren har lagret, står der.

## 9. Når gaven ikke kan tas imot

Styres av tweaken «Mottaker». Rolige meldinger på gaveskjermen, uten feilfarger eller varselikoner:

| Tilfelle | Tekst |
|---|---|
| `er allerede medlem` | «Du er allerede medlem. Gaven kan gis til en annen.» |
| `gaven er brukt eller utløpt` | «Denne gaven er allerede tatt imot.» eller «Denne gaven er utløpt.» |
| Har fått gave før | «Du har fått VIBE i gave før. En gave kan tas imot én gang.» |

## 10. Tekster

- Alle tekster i del 2 til 9 brukes nøyaktig som skrevet.
- Appens språkregler gjelder: ingen utropstegn, ingen emojier, «·» som skilletegn, stor forbokstav i titler.
- Tallet 14 og datoene er eksempler. Fornavnet er giverens.

## 11. Sluttkontroll (gjør dette før du er ferdig)

- Kortet på profilen er uendret, og krysset lukker det.
- Hele giverflyten virker: kort → gaveskjerm → «Send gaven» → deleark → bekreftelse → «Mine gaver».
- Hele mottakerflyten virker: gaveside → gaveskjerm → konto → velkomst → hjem.
- Begge animasjonene har sine tre øyeblikk, og «reduced motion» gir overtoning.
- Alle fem tweakene finnes og gir tilstandene beskrevet over.
- Ingen tellere, belønninger, konfetti eller oppfordringer til å gi flere.
- Mottakerens navn eller kontaktinformasjon etterspørres ingen steder.
- Ingenting annet i prototypen er endret.

Avslutt med en kort oppsummering av hva som ble bygget og hvordan tweakene brukes.

## Krav

- Full flyt for både giver og mottaker, med kortet på profilen som start.
- To animasjoner: å gi og å ta imot. Rolige, i pustetempo, uten jubel.
- Ingen betaling, ingen fornyelse og ingen belønning til giveren, og det skal framgå av tekstene.
- Giveren ser bare status, aldri hvem mottakeren er.
- Lever kun i «Vibe Final Offline». De øvrige prototypene forblir urørte.
