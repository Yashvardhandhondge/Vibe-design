# Følgetekst (lim inn øverst, før selve prompten — legg ved skjermbildene fra appen og utviklerspecen)

Hei! Jeg vil at du gjør **nedlasting** til en ferdig funksjon i **«Vibe Final Offline»**-prototypen. Medlemmer skal kunne laste ned økter, kurs og lyd til telefonen og bruke dem uten nett, slik man gjør i Spotify og med nedlastede videoer i YouTube.

Prototypen har allerede en begynnelse: enkle nedlastingsknapper i noen av spillerne, og fanen «Nedlastet» i Bibliotek med eksempelinnhold. Nå skal det henge sammen. Samme knapp og samme tilstander overalt, hele kurs og enkeltøkter, lagring, og hvordan appen oppfører seg når telefonen er uten nett.

Jeg legger ved skjermbilder av appen slik den er i dag: Bibliotek, lyttespilleren, kurssiden, videosiden, lydspilleren og pustespilleren. Bruk dem for å se hvor knappene skal inn.

Vibe MVP, Vibe Future, Vibe New, Vibe Launch, Vibe Final, Vibe Final Nordisk og Admin panel skal forbli helt urørte.

Utseende og animasjoner følger prototypens eksisterende designsystem og bevegelsesspråk. Jeg beskriver hva som skal finnes, hvilke tilstander det har og hva som skal stå. Hvordan det ser ut, bestemmer du.

Utviklerspecen ligger ved som bakgrunn. Der den og masterprompten er ulike, gjelder masterprompten.

Full spesifikasjon følger:

---

# MASTERPROMPT — Nedlasting og bruk uten nett (kun «Vibe Final Offline»)

## 0. Rammer

- Én nedlastingsknapp, samme komponent overalt. Den erstatter de enkle knappene som finnes i dag.
- Nedlasting er for medlemmer. Den som ikke er medlem og trykker på knappen, kommer til planvelgeren («Lås opp hele VIBE») med linjen «Nedlasting er en del av medlemskapet.»
- Nedlastingene er simulert i prototypen: et trykk starter en nedlasting med synlig fremdrift, noen sekunder for lyd og litt lenger for video.
- Rolig tone. Ingen feilmeldinger som roper, og ingenting som spinner uten slutt.
- Ingenting annet i prototypen endres.

## 1. Prototype-tweaks

Ny seksjon **«Nedlasting»**:

- **Nett:** `Wi-Fi` (standard) · `mobildata` · `uten nett`
- **Lagring:** `god plass` (standard) · `nesten full`
- **Lisens:** `gyldig` (standard) · `utløpt`. Utløpt betyr at appen ikke har vært på nett på 30 dager.
- Knapper: **«Åpne Nedlastet»**, **«Åpne Nedlastinger»** (innstillingene), **«Start en eksempelnedlasting»** og **«Nullstill nedlastinger»**.

Medlemstilstanden styres av tweakene som finnes fra før.

## 2. Nedlastingsknappen

| Tilstand | Viser | Et trykk gjør |
|---|---|---|
| Ikke lastet ned | Nedlastingssymbolet | Starter nedlastingen, eller legger den i kø |
| I kø | «I kø» | Tar den ut av køen |
| Venter på Wi-Fi | «Venter på Wi-Fi» | Tilbyr å laste ned nå med mobildata, denne ene gangen |
| Laster ned | Fremdrift | Avbryter |
| Lastet ned | Merket for lastet ned | Spør «Fjern nedlastingen?» |
| Feilet | Prøv igjen-merke | Prøver på nytt |
| Låst | Lås på merket | Forklarer hvorfor (del 7) |

- Én nedlasting går om gangen. Resten står i kø.
- Med «Nett» på `mobildata` står nye nedlastinger på «Venter på Wi-Fi», så lenge innstillingen «Last ned kun på Wi-Fi» er på.
- Fremdriften skal kunne leses, ikke bare ses: prosent for skjermlesere.

## 3. Hvor knappen står

| Sted | Plassering |
|---|---|
| Øktside, video og lytting | Ved siden av hjertet og del-knappen |
| Kursside | **«Last ned hele kurset»** ved hovedknappen, og én knapp på hver rad under «Øktene» |
| Lyttespilleren, lydspilleren og søvnspilleren | Ved siden av hjertet |
| Bibliotek | På hver rad i Favoritter og Historikk |
| Kort på Hjem, Utforsk og i lister | Ingen knapp. Bare et lite merke på det som er lastet ned |

- Kursknappen viser «5 av 7 økter lastet ned» mens kurset er delvis lastet ned.
- Er hele kurset lastet ned, lastes nye økter i kurset ned av seg selv.
- **Pusteteknikker trenger ikke nedlasting.** De virker alltid uten nett. Ta bort nedlastingsknappen i pustespilleren.

## 4. Fanen «Nedlastet» i Bibliotek

Bibliotek har tre faner: **Favoritter · Nedlastet · Historikk**. De fire snarveiene øverst (Kurs, Lyd, Søvn, Pust) og filtrene virker likt på alle tre.

Innhold i «Nedlastet», ovenfra:

1. Én linje om lagring: «1,2 GB brukt · 14 nedlastinger». Trykk åpner «Nedlastinger» (del 5).
2. Det som lastes ned akkurat nå, og det som står i kø, med fremdrift.
3. Det som er lastet ned, nyeste først.

Regler:

- Et kurs er én rad, med antall økter. Trykk åpner kurssiden.
- Hver rad kan fjernes. Å fjerne en nedlasting fjerner aldri favoritten.
- Tom fane viser «Ingen nedlastinger ennå» og linjen «Last ned økter, kurs og lyd, så har du dem med deg uten nett.»
- Innholdet i fanen er det brukeren faktisk har lastet ned i prototypen, pluss noen eksempler fra innholdet som finnes.

## 5. «Nedlastinger»: innstillinger og lagring

Åpnes fra lagringslinjen i fanen, og fra raden «Nedlastinger» på profilen.

| Valg | Innhold | Standard |
|---|---|---|
| «Last ned kun på Wi-Fi» | Av eller på | På |
| «Videokvalitet» | «Standard · mindre filer» eller «Høy · tar mer plass» | Standard |
| «Last ned favoritter automatisk» | Av eller på | Av |
| «Lagring» | Hvor mye VIBE bruker, og hvor mye som er ledig på telefonen | |
| «Slett alle nedlastinger» | Med bekreftelse | |

## 6. Når telefonen er uten nett

Med «Nett» på `uten nett`:

- Øverst i appen står en rolig linje: «Du er uten nett. Nedlastingene dine virker som vanlig.»
- Åpnes appen uten nett, starter den i Bibliotek på fanen «Nedlastet».
- Nedlastet innhold spilles av akkurat som ellers.
- Innhold som ikke er lastet ned, er merket **«Krever nett»** og kan ikke startes.
- Hjem, Utforsk, Live og andre sider som trenger nett, viser en kort melding og knappen **«Gå til nedlastinger»**.
- Brukeren er fortsatt innlogget. Hjertet virker som vanlig.
- Nedlastingsknappen på innhold som ikke er lastet ned, står på «Venter på Wi-Fi».

## 7. Spesielle tilfeller

| Tilfelle | Det som skjer |
|---|---|
| Stor fil (video) | Før nedlastingen starter: «Denne er 480 MB. Vil du laste den ned?» |
| «Lagring» på `nesten full` | Nedlastingen starter ikke: «Det er ikke nok plass på telefonen. Frigjør plass og prøv igjen.» |
| «Lisens» på `utløpt` | Alle nedlastinger er låst: «Koble til nett for å fortsette å bruke nedlastingene dine.» |
| Medlemskapet er avsluttet | Nedlastingene er låst: «Nedlastingene dine venter på deg. Bli medlem igjen for å bruke dem.» |
| Fjerne en nedlasting | «Fjern nedlastingen?» med linjen «Den blir liggende i biblioteket, men trenger nett for å spilles av.» |
| Slette alle | «Slette alle nedlastinger? Du kan laste dem ned igjen når som helst.» |
| Logge ut | «Logger du ut, slettes nedlastingene fra denne telefonen.» |

## 8. Bevegelse

- Fremdriften beveger seg rolig og jevnt.
- Når en nedlasting er ferdig, får brukeren en liten, stille bekreftelse der knappen står.
- Ingen konfetti og ingen varsler som dekker innholdet.
- Med redusert bevegelse: bare myk overtoning.

## 9. Tekster

Brukes nøyaktig som skrevet, med engelsk i språkvelgeren:

| Norsk | Engelsk |
|---|---|
| Last ned | Download |
| I kø | Queued |
| Venter på Wi-Fi | Waiting for Wi-Fi |
| Laster ned … | Downloading… |
| Lastet ned | Downloaded |
| Nedlastingen feilet. Prøv igjen. | The download failed. Try again. |
| Last ned hele kurset | Download the whole course |
| {n} av {m} økter lastet ned | {n} of {m} sessions downloaded |
| Fjern nedlastingen? | Remove the download? |
| Den blir liggende i biblioteket, men trenger nett for å spilles av. | It stays in your library, but needs a connection to play. |
| Nedlastet | Downloaded |
| {x} brukt · {n} nedlastinger | {x} used · {n} downloads |
| Ingen nedlastinger ennå | No downloads yet |
| Last ned økter, kurs og lyd, så har du dem med deg uten nett. | Download sessions, courses and sounds to have them with you offline. |
| Du er uten nett. Nedlastingene dine virker som vanlig. | You're offline. Your downloads work as usual. |
| Krever nett | Needs a connection |
| Gå til nedlastinger | Go to downloads |
| Denne er {x}. Vil du laste den ned? | This one is {x}. Download it? |
| Det er ikke nok plass på telefonen. Frigjør plass og prøv igjen. | There is not enough space on the phone. Free up space and try again. |
| Koble til nett for å fortsette å bruke nedlastingene dine. | Connect to the internet to keep using your downloads. |
| Nedlastingene dine venter på deg. Bli medlem igjen for å bruke dem. | Your downloads are waiting for you. Become a member again to use them. |
| Nedlasting er en del av medlemskapet. | Downloads are part of the membership. |
| Logger du ut, slettes nedlastingene fra denne telefonen. | Signing out deletes the downloads from this phone. |
| Slette alle nedlastinger? Du kan laste dem ned igjen når som helst. | Delete all downloads? You can download them again at any time. |
| Nedlastinger | Downloads |
| Last ned kun på Wi-Fi | Download on Wi-Fi only |
| Videokvalitet | Video quality |
| Standard · mindre filer | Standard · smaller files |
| Høy · tar mer plass | High · takes more space |
| Last ned favoritter automatisk | Download favourites automatically |
| Lagring | Storage |
| Slett alle nedlastinger | Delete all downloads |

Appens språkregler gjelder: «·» som skilletegn, ingen utropstegn, ingen emojier.

## 10. Sluttkontroll (gjør dette før du er ferdig)

- Nedlastingsknappen er den samme på øktsider, kurssider, i spillerne og i Bibliotek, og har alle tilstandene i del 2.
- Et trykk starter en nedlasting med synlig fremdrift, og innholdet dukker opp i fanen «Nedlastet».
- «Last ned hele kurset» legger alle øktene i kø, og knappen viser antallet underveis.
- Bibliotek har fanene Favoritter, Nedlastet og Historikk.
- Lagringslinjen åpner «Nedlastinger», og alle fem valgene finnes.
- Med `mobildata` står nye nedlastinger på «Venter på Wi-Fi».
- Med `uten nett`: linjen øverst vises, nedlastet innhold spilles av, resten er merket «Krever nett», og Hjem, Utforsk og Live viser knappen «Gå til nedlastinger».
- Med `nesten full` og `utløpt` vises riktige meldinger.
- Den som ikke er medlem, kommer til planvelgeren med linjen om medlemskap.
- Pustespilleren har ingen nedlastingsknapp.
- Å fjerne en nedlasting fjerner ikke favoritten.
- Alle tekstene skifter med språkvelgeren.
- Ingenting annet i prototypen er endret.

Avslutt med en kort oppsummering av hva som ble bygget og hvor det ligger.

## Krav

- Én nedlastingsknapp med tydelige tilstander, på alt som kan spilles av: lyd, lytteøkter, video, søvnreiser, og kurs både samlet og per økt.
- Fanen «Nedlastet» i Bibliotek, med lagring, kø og alt som er lastet ned.
- Innstillinger for Wi-Fi, videokvalitet, automatisk nedlasting av favoritter og lagring.
- Appen virker uten nett: nedlastet innhold spilles av, og resten sier rolig at det krever nett.
- Nedlasting er for medlemmer.
- Lever kun i «Vibe Final Offline». De øvrige prototypene forblir urørte.
