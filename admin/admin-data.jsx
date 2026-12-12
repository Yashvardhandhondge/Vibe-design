/* ============================================================
   VIBE Admin — dummy data + shared helpers
   Standalone internal ops tool. No real backend; realistic
   Norwegian seed data so the prototype feels demonstrable.
   ============================================================ */
const { useState: aUseState, useEffect: aUseEffect, useRef: aUseRef, useMemo: aUseMemo } = React;

/* ---------- i18n (NO default · EN toggle) ---------- */
let adLang = 'no';
const adLangSubs = new Set();
function setAdLang(l) { adLang = l; adLangSubs.forEach(fn => fn()); }
function getAdLang() { return adLang; }
function useLang() {
  const [, force] = aUseState(0);
  aUseEffect(() => { const fn = () => force(x => x + 1); adLangSubs.add(fn); return () => adLangSubs.delete(fn); }, []);
  return adLang;
}
const DICT = {
  // nav groups
  'Innhold': 'Content', 'Vekst & salg': 'Growth & sales', 'App-oppsett': 'App setup', 'System': 'System', 'Fellesskap': 'Community',
  // nav items
  'Økter & serier': 'Sessions & series', 'Instruktører': 'Instructors', 'Stemninger': 'Moods', 'Eventer': 'Events',
  'Lynkurset': 'Crash course', 'Lynkurset: helhetlig helse': 'Crash course: holistic health',
  'Et kort introkurs som gir nye brukere fundamentet i VIBE — pust, bevegelse, søvn og ro.': 'A short intro course giving new users the VIBE foundation — breath, movement, sleep and calm.',
  'Seksjoner i lynkurset': 'Crash course sections', 'Dra for å endre rekkefølge. Hver seksjon vises som et eget steg i appen.': 'Drag to reorder. Each section appears as its own step in the app.',
  'Legg til seksjon': 'Add section', 'Ny seksjon': 'New section', 'Rediger seksjon': 'Edit section', 'Kursdetaljer': 'Course details',
  'Kurstittel': 'Course title', 'Kort beskrivelse': 'Short description', 'Overskrift (tema)': 'Heading (theme)', 'Bakgrunnsbilde': 'Background image',
  'Klikk for å laste opp bilde': 'Click to upload image', 'Eller bilde-URL': 'Or image URL', 'Anbefalt 1080×1350 · JPG/PNG': 'Recommended 1080×1350 · JPG/PNG',
  'Forhåndsvisning': 'Preview', 'Seksjon opprettet': 'Section created', 'Seksjon lagret': 'Section saved', 'Seksjon slettet': 'Section deleted',
  'seksjoner': 'sections', 'Steg': 'Step',
  'Media-bibliotek': 'Media library', 'Medlemskap': 'Membership', 'Utbetalinger': 'Payouts', 'Vibeshop': 'Vibeshop',
  'Innsikt': 'Insights', 'Hjem-skjerm': 'Home screen', 'AI-veiviser': 'AI guide', 'Wearables & innsikt': 'Wearables & insights',
  'Onboarding': 'Onboarding', 'Tekst & språk': 'Text & language', 'Varsler': 'Notifications', 'Brukere & tilgang': 'Users & access', 'Nyhetsbrev': 'Newsletter',
  // chrome
  'Søk…': 'Search…', 'Eier': 'Owner', 'Ny': 'New', 'Ingen nye varsler': 'No new notifications',
  'Ny økt': 'New session', 'Nytt event': 'New event', 'Ny instruktør': 'New instructor', 'Nytt produkt': 'New product', 'Ny plan': 'New plan',
  // common actions
  'Lagre': 'Save', 'Avbryt': 'Cancel', 'Lukk': 'Close', 'Endre': 'Edit', 'Slett': 'Delete', 'Eksporter': 'Export', 'Last opp': 'Upload',
  'Arkivér': 'Archive', 'Dupliser': 'Duplicate', 'Lagre utkast': 'Save draft', 'Planlegg': 'Schedule', 'Bilde': 'Image', 'Video': 'Video',
  'Legg til': 'Add', 'Bytt bilde': 'Change image', 'Last opp bilde': 'Upload image', 'Velg bilde': 'Choose image', 'Last opp banner': 'Upload banner',
  // common filters / status
  'Alle statuser': 'All statuses', 'Alle kategorier': 'All categories', 'Alle typer': 'All types', 'Alle abonnement': 'All plans',
  'Alle segmenter': 'All segments', 'publisert': 'published', 'utkast': 'draft', 'arkivert': 'archived', 'aktiv': 'active', 'aktive': 'active',
  'invitert': 'invited', 'pauset': 'paused', 'avmeldt': 'unsubscribed', 'venter': 'pending', 'utbetalt': 'paid', 'planlagt': 'scheduled',
  'tilkoblet': 'connected', 'kommer': 'coming', 'pilot': 'pilot', 'sendt': 'sent', 'Premium': 'Premium', 'Gratis': 'Free', 'Utbetal': 'Pay out',
  'Aktiv': 'Active', 'Av': 'Off', 'Pauset': 'Paused', 'Sendt': 'Sent', 'Planlagt': 'Scheduled', 'Utkast': 'Draft',
  // table headers
  'Tittel': 'Title', 'Beskrivelse': 'Description', 'Kategori': 'Category', 'Instruktør': 'Instructor', 'Varighet': 'Duration',
  'Tilgang': 'Access', 'Status': 'Status', 'Avspillinger': 'Plays', 'Navn': 'Name', 'Økter': 'Sessions', 
  'Inntekt (mnd)': 'Revenue (mo)', 'Serie': 'Series', 'Nivå': 'Level', 'Episoder': 'Episodes', 'Type': 'Type', 'Lengde': 'Length',
  'Stemning': 'Mood', 'Teknikk': 'Technique', 'Rytme (inn·hold·ut·hvil)': 'Pattern (in·hold·out·rest)', 'Søvnreise': 'Sleep journey',
  'Forteller': 'Narrator', 'Event': 'Event', 'Vert': 'Host', 'Påmeldt': 'Signed up', 'Samling': 'Collection', 'Innhold': 'Content',
  'Organisasjon': 'Organization', 'Plan': 'Plan', 'Lisenser': 'Licenses', 'Innholdstype': 'Content type', 'Produkt': 'Product',
  'Pris': 'Price', 'Lager': 'Stock', 'Bruker': 'User', 'Abonnement': 'Subscription', 'Medlem siden': 'Member since', 'Rolle': 'Role',
  'Person': 'Person', 'Mal': 'Template', 'Utløser': 'Trigger', 'Modell': 'Model', 'Grunnlag': 'Basis', 'Kontonr.': 'Account no.',
  'Beløp': 'Amount', 'Emne': 'Subject', 'Målgruppe': 'Audience', 'Mottakere': 'Recipients', 'Åpning': 'Open', 'Klikk': 'Click',
  'Sendt / planlagt': 'Sent / scheduled', 'Abonnent': 'Subscriber', 'Segment': 'Segment', 'Kilde': 'Source', 'Rabatt': 'Discount',
  'Brukt': 'Used', 'Kode': 'Code', 'Nøkkel': 'Key', 'Norsk': 'Norwegian', 'English': 'English', 'Forfaller': 'Due',
  // content section
  'Kjerneinnholdet i VIBE — guidede økter, serier, kategorier, lyd, pust og søvn.': 'The core content in VIBE — guided sessions, series, categories, sound, breath and sleep.',
  'Kurs / serier': 'Courses / series', 'Kategorier': 'Categories', 'Lydlandskap': 'Soundscapes', 'Pust': 'Breath', 'Søvn': 'Sleep', 'Bibliotek': 'Library',
  'Søk i økter…': 'Search sessions…', 'Søk i serier…': 'Search series…', 'Søk i lydlandskap…': 'Search soundscapes…',
  'Søk i pusteøvelser…': 'Search breath exercises…', 'Søk i søvnreiser…': 'Search sleep journeys…', 'Søk…': 'Search…',
  'Rediger økt': 'Edit session', 'Scene / stemning': 'Scene / mood', 'Medietype': 'Media type', 'Mediefil': 'Media file', 'Lyd': 'Audio',
  'Velg fra media-biblioteket': 'Choose from media library', 'Coverbilde': 'Cover image', 'Publiseringsdato': 'Publish date',
  'Premium-innhold': 'Premium content', 'Ny serie': 'New series', 'Rediger serie': 'Edit series', 'Serie opprettet': 'Series created',
  'Serie lagret': 'Series saved', 'Forhåndsvisningsbilde (serie)': 'Preview image (series)', 'Anbefalt 1200×1200 · JPG/PNG': 'Recommended 1200×1200 · JPG/PNG',
  'Episoder · dra for å sortere': 'Episodes · drag to sort', 'Last opp fil': 'Upload file', 'Fil': 'File', 'Ny kategori': 'New category',
  'Rediger kategori': 'Edit category', 'Dra radene for å endre rekkefølgen kategoriene vises i appen.': 'Drag the rows to reorder how categories appear in the app.',
  'Aksentfarge': 'Accent color', 'Ikon (lucide-navn)': 'Icon (lucide name)', 'Bakgrunn-farge': 'Background color', 'Aksent-farge': 'Accent color', 'Tekst-farge': 'Text color',
  'Nytt spor': 'New track', 'Rediger lydspor': 'Edit track', 'Nytt lydspor': 'New track', 'Tilknyttet stemning': 'Linked mood', 'Lengde / loop': 'Length / loop',
  'Ny øvelse': 'New exercise', 'Rediger pusteøvelse': 'Edit breath exercise', 'Ny pusteøvelse': 'New breath exercise', 'Rytme (sekunder)': 'Pattern (seconds)',
  'Inn': 'In', 'Hold': 'Hold', 'Ut': 'Out', 'Hvil': 'Rest', 'Total lengde': 'Total length', 'Ny søvnreise': 'New sleep journey',
  'Rediger søvnreise': 'Edit sleep journey', 'Lydspor': 'Audio track', 'Nedlastinger': 'Downloads', 'Hva brukere kan laste ned for offline-bruk.': 'What users can download for offline use.',
  'Favoritter & bibliotek': 'Favorites & library', 'Logikk for hvordan brukerens bibliotek bygges.': 'Logic for how the user library is built.',
  'Maks nedlastinger (gratis)': 'Max downloads (free)', 'Maks nedlastinger (premium)': 'Max downloads (premium)', 'Auto-legg til i bibliotek': 'Auto-add to library',
  // instructors
  'Profiler, kreditering og avregningsdetaljer. Kompensasjon: 30 %-potten, se Utbetalinger.': 'Profiles, credentials and settlement details. Compensation: the 30 % pool, see Payouts.', 'Inviter instruktør': 'Invite instructor',
  'Alle': 'All', 'Inviterte': 'Invited', 'Søk instruktør…': 'Search instructor…', 'Kreditering': 'Credentials', 'Rolle / tittel': 'Role / title',
  'Bio': 'Bio', 'Sitat': 'Quote', 'Personlig sitat vist på instruktørprofilen': 'Personal quote shown on the instructor profile',
  'E-post': 'Email', 'Telefon': 'Phone', 'Kontonummer': 'Account number', 'For utbetaling fra potten': 'For payouts from the pool',
  'Marketplace': 'Marketplace', 'Økter publisert': 'Sessions published', 'Krediterte timer': 'Credited hours', 'Andel av pott': 'Share of pool',
  'Instruktør invitert': 'Instructor invited', 'Profil lagret': 'Profile saved',  'Velg bilde …': 'Choose image …',
  // moods
  'De seks modusene som retoner hele appen — farger, scener, lyd og partikler.': 'The six modes that retint the whole app — colors, scenes, sound and particles.',
  'Globale innstillinger': 'Global settings', 'Standard-stemning': 'Default mood', 'Vises for nye brukere': 'Shown to new users',
  'Automatisk bytte': 'Automatic switching', 'Følg tid på døgnet & årstid': 'Follow time of day & season', 'STANDARD': 'DEFAULT',
  'Undertittel': 'Subtitle', 'Scene / naturbilde': 'Scene / nature image', 'Partikkeleffekt': 'Particle effect', 'Lyd-tone': 'Sound tone',
  'Stemning lagret': 'Mood saved', 'Bakgrunn': 'Background', 'Aksent': 'Accent', 'Tekst': 'Text',
  // events
  'Live-samlinger og kuraterte collections.': 'Live gatherings and curated collections.', 'Live-eventer': 'Live events', 'Samlinger': 'Collections',
  'Søk i eventer…': 'Search events…', 'Søk i samlinger…': 'Search collections…', 'Ny samling': 'New collection', 'Rediger event': 'Edit event',
  'Dato & tid': 'Date & time', 'Kapasitet (antall plasser)': 'Capacity (seats)', 'Pris (NOK)': 'Price (NOK)', '0 = gratis': '0 = free',
  'Forhåndsvisning (bilde eller video)': 'Preview (image or video)', 'Vises i appen før eventet starter': 'Shown in the app before the event starts',
  'Adresse': 'Address', 'By': 'City', 'Gate og nr.': 'Street and no.', 'Kun for medlemmer (Sirkel)': 'Members only (Sirkel)', 'Event opprettet': 'Event created',
  'Event lagret': 'Event saved', 'Rediger samling': 'Edit collection', 'Antall økter': 'Number of sessions', 'Økter i samlingen': 'Sessions in collection',
  'Velg fra biblioteket': 'Choose from library', 'Samling opprettet': 'Collection created', 'Samling lagret': 'Collection saved',
  // membership
  'Medlemskap (Sirkel) & abonnement': 'Membership (Sirkel) & subscriptions', 'Planer, priser, paywall-regler og bedriftsavtaler.': 'Plans, prices, paywall rules and corporate agreements.',
  'Planer & pris': 'Plans & price', 'Paywall': 'Paywall', 'Bedrift (B2B)': 'Corporate (B2B)', 'Periode': 'Period', 'Prøveperiode (dager)': 'Trial period (days)',
  'Notat': 'Note', 'Rediger plan': 'Edit plan', 'Plan opprettet': 'Plan created', 'Plan lagret': 'Plan saved', 'Gratis vs. Premium': 'Free vs. Premium',
  'Hva som er tilgjengelig på hvert nivå.': 'What is available at each tier.', 'Søk organisasjon…': 'Search organization…', 'Ny avtale': 'New agreement',
  'Sirkel-fordeler': 'Sirkel benefits', 'Hva medlemskap låser opp.': 'What membership unlocks.', 'dagers prøveperiode': 'day trial',
  // payouts
  'Fullstendig oversikt over utbetalinger til instruktører.': 'Complete overview of payouts to instructors.', 'Eksporter utbetalingsrapport …': 'Exporting payout report …',
  'Utbetal alle ventende': 'Pay out all pending', 'Totalt denne mnd': 'Total this month', 'Utbetalt': 'Paid out', 'Venter': 'Pending',
  'Neste utbetaling': 'Next payout', 'ferdig': 'done', 'instruktører': 'instructors', 'Utbetalinger per instruktør': 'Payouts per instructor',
  'Utbetalt per måned (tNOK)': 'Paid out per month (kNOK)', 'Utbetalingsoppsett': 'Payout settings', 'Utbetalingsdag': 'Payout day',
  'Den 1. hver måned': 'The 1st each month', 'Den 15. hver måned': 'The 15th each month', 'Metode': 'Method', 'Bankoverføring': 'Bank transfer',
  'Minste utbetaling (NOK)': 'Minimum payout (NOK)', 'Markert som utbetalt': 'Marked as paid out', 'Alle ventende utbetalinger gjennomført': 'All pending payouts completed',
  'Grunnlag (t)': 'Basis (h)', 'Kval. avsp.': 'Qual. plays', 'Unike lyttere': 'Unique listeners', 'Andel': 'Share', 'Beløp': 'Amount', 'Overført': 'Carried', 'Til utbetaling': 'To pay', 'Godkjenn og lås': 'Approve and lock', 'Beregn på nytt': 'Recalculate', 'Eksporter CSV': 'Export CSV', 'Send alle avregninger': 'Send all settlements', 'Innstillinger': 'Settings', 'Jobber': 'Jobs', 'Inntektsregistrering': 'Revenue entry', 'Anomalier å vurdere': 'Anomalies to review', 'Instruktører': 'Instructors', 'Netto inntekt': 'Net revenue', 'Totalt krediterte timer': 'Total credited hours', 'Antall instruktører': 'Number of instructors', 'Kilde': 'Source', 'Brutto': 'Gross', 'MVA': 'VAT', 'Gebyrer': 'Fees', 'Refusjoner': 'Refunds', 'Kampanjerabatter': 'Promo discounts', 'Netto': 'Net', 'Godkjent': 'Approved', 'Sendt': 'Sent', 'Fakturert': 'Invoiced', 'Ekskluder': 'Exclude', 'Behold': 'Keep', 'Firmanavn': 'Company name', 'Organisasjonsnummer': 'Organization number', 'E-post for avregning': 'Settlement email',
  // media
  'Lyd (R2), bilder og video. Sentral erstatning av assets.': 'Audio (R2), images and video. Central asset store.', 'Søk i media…': 'Search media…',
  'Velg filer å laste opp …': 'Choose files to upload …',
  // shop
  'Produkter, lager, checkout og kampanjer.': 'Products, stock, checkout and campaigns.', 'Produkter': 'Products', 'Checkout & frakt': 'Checkout & shipping',
  'Kampanjekoder': 'Campaign codes', 'Søk produkt…': 'Search product…', 'Rediger produkt': 'Edit product', 'Varianter': 'Variants',
  'Produktbilder': 'Product images', 'Første bilde brukes som hovedbilde': 'First image is used as the main image', 'HOVED': 'MAIN',
  'Produkt opprettet': 'Product created', 'Produkt lagret': 'Product saved', 'Valuta': 'Currency', 'Fri frakt over': 'Free shipping over',
  'Standard frakt (NOK)': 'Standard shipping (NOK)', 'Leveringstid': 'Delivery time', 'Betalingsmetoder': 'Payment methods', 'Vipps, kort, Klarna': 'Vipps, card, Klarna',
  // analytics
  'Innsikt for drift': 'Operational insights', 'Innholds-ytelse, konvertering, eventer og salg.': 'Content performance, conversion, events and sales.',
  'Siste 7 dager': 'Last 7 days', 'Siste 30 dager': 'Last 30 days', 'Siste 90 dager': 'Last 90 days', 'Aktive økter per dag': 'Active sessions per day',
  'Konverteringstrakt': 'Conversion funnel', 'Mest spilte økter': 'Most played sessions', 'Økt': 'Session', 'Fullføring': 'Completion',
  'Aktive brukere (30d)': 'Active users (30d)', 'Betalende': 'Paying', 'Konvertering': 'Conversion', 'Fullføringsrate': 'Completion rate', 'Churn (mnd)': 'Churn (mo)',
  'Besøk': 'Visits', 'Registrert': 'Registered', 'Aktivert': 'Activated',
  // home
  'Hjem-skjerm & oppsett': 'Home screen & layout', 'Rekkefølge og synlighet på moduler, anbefalinger og tab-bar.': 'Order and visibility of modules, recommendations and tab bar.',
  'Moduler på hjem': 'Home modules', 'Dra for å endre rekkefølge. Slå av/på synlighet.': 'Drag to reorder. Toggle visibility.', 'Daglig hilsen': 'Daily greeting',
  'Morgen': 'Morning', 'Kveld': 'Evening', 'Fremhevet': 'Featured', 'Dagens økt': "Today's session", 'Banner-kampanje': 'Banner campaign',
  'Founders-pris': 'Founders price', 'Ingen': 'None', 'Tab-bar': 'Tab bar', 'Hjem': 'Home', 'Utforsk': 'Explore', 'Veiviser': 'Guide', 'Profil': 'Profile',
  'Daglig hilsen': 'Daily greeting', 'Stemnings-velger': 'Mood picker', 'Fortsett der du slapp': 'Continue where you left off', 'Anbefalt for deg': 'Recommended for you',
  'Live nå / kommende eventer': 'Live now / upcoming events',
  // ai
  'Hurtigforslag, tilstand→innhold-mapping, persona og seed-meldinger.': 'Quick prompts, state→content mapping, persona and seed messages.',
  'Hurtigforslag (quick prompts)': 'Quick prompts', 'Forslagene brukeren ser i veiviseren.': 'The prompts the user sees in the guide.', 'Legg til forslag': 'Add prompt',
  'Persona & tone': 'Persona & tone', 'Tone': 'Tone', 'Varm & støttende': 'Warm & supportive', 'Rolig & nøktern': 'Calm & sober', 'Energisk': 'Energetic',
  'Velkomstmelding (seed)': 'Welcome message (seed)', 'Tilstand → innhold': 'State → content', 'Hvilken kategori AI anbefaler for hver tilstand.': 'Which category the AI recommends for each state.',
  'Tilstand': 'State', 'Anbefaler': 'Recommends',
  // wearables
  'Støttede enheter og hvilke metrikker innsikt-dashboardet viser.': 'Supported devices and which metrics the insights dashboard shows.', 'Støttede enheter': 'Supported devices',
  'Innsikt-metrikker': 'Insight metrics', 'Hva som vises i appens innsikt-dashboard.': "What is shown in the app's insights dashboard.", 'mål': 'goal',
  'tilkoblet': 'connected', 'ikke lansert': 'not launched',
  // onboarding
  'Onboarding & nye brukere': 'Onboarding & new users', 'Onboarding-steg, splash-tekster, velkomstvideo og innlogging.': 'Onboarding steps, splash texts, welcome video and login.',
  'Onboarding-steg': 'Onboarding steps', 'Dra for å endre rekkefølge.': 'Drag to reorder.', 'Splash & intro': 'Splash & intro', 'Wordmark-tagline': 'Wordmark tagline',
  'Intro-undertittel': 'Intro subtitle', 'Velkomstvideo': 'Welcome video', 'Kilde-URL (founder-hilsen)': 'Source URL (founder greeting)', 'Vis for nye brukere': 'Show to new users',
  'Etter onboarding': 'After onboarding', 'Innlogging': 'Login',
  'Videoen og teksten som vises i pop-upen for nye brukere.': 'The video and text shown in the pop-up for new users.',
  'Videofil': 'Video file', 'MP4 eller WebM · maks 1080p anbefalt': 'MP4 or WebM · 1080p max recommended', 'Klikk for å laste opp video': 'Click to upload video',
  'Ingen fil valgt': 'No file selected', 'Eller kilde-URL': 'Or source URL', 'Brukes hvis ingen fil er lastet opp.': 'Used if no file is uploaded.',
  'Overskrift': 'Heading', 'Vises øverst i pop-upen.': 'Shown at the top of the pop-up.', 'Vises under overskriften i pop-upen.': 'Shown below the heading in the pop-up.',
  'Skriv en kort velkomsthilsen…': 'Write a short welcome greeting…', 'Forhåndsvisning av pop-up': 'Pop-up preview',
  // copy
  'Redigerbar UI-copy side om side (norsk / engelsk).': 'Editable UI copy side by side (Norwegian / English).', 'Ny streng': 'New string', 'Søk i tekststrenger…': 'Search text strings…',
  // notify
  'Varsler & livssyklus': 'Notifications & lifecycle', 'Påminnelser, streak-varsler, e-postmaler og nyhetsbrev.': 'Reminders, streak alerts, email templates and newsletter.',
  'Push-varsler': 'Push notifications', 'Daglig påminnelse': 'Daily reminder', 'Streak i fare': 'Streak at risk', 'Nytt innhold': 'New content',
  'Live-event starter snart': 'Live event starting soon', 'Ukentlig oppsummering': 'Weekly summary', 'E-postmaler (Resend)': 'Email templates (Resend)',
  'Velkommen': 'Welcome', 'Ny bruker': 'New user', 'Kvittering': 'Receipt', 'Kjøp': 'Purchase', 'Prøveperiode slutter': 'Trial ending', 'Vi savner deg': 'We miss you',
  'Inaktiv 14d': 'Inactive 14d', 'Integrasjon': 'Integration', 'Abonnenter': 'Subscribers', 'Dobbel opt-in': 'Double opt-in', 'Krev bekreftelse på e-post': 'Require email confirmation',
  // access
  'Brukerliste, admin-roller og personvern.': 'User list, admin roles and privacy.', 'Brukere': 'Users', 'Admin-roller': 'Admin roles', 'Personvern': 'Privacy',
  'Søk bruker eller e-post…': 'Search user or email…', 'Personvern (GDPR)': 'Privacy (GDPR)', 'Dataeksport': 'Data export', 'Last ned all data for en bruker': 'Download all data for a user',
  'Slett bruker': 'Delete user', 'Permanent sletting (rett til å bli glemt)': 'Permanent deletion (right to be forgotten)', 'Oppbevaringstid': 'Retention period',
  'Inaktive kontoer': 'Inactive accounts', 'Alt': 'All', 'Økter, kurs, kategorier, media': 'Sessions, courses, categories, media',
  'Innhold (godkjenning), instruktører': 'Content (approval), instructors', 'Medlemskap, shop, innsikt': 'Membership, shop, insights',
  // newsletter
  'Oversikt over alle nyhetsbrev-eposter — sendte, planlagte og utkast.': 'Overview of all newsletter emails — sent, scheduled and drafts.',
  'Utsendelser': 'Campaigns', 'Nytt nyhetsbrev': 'New newsletter', 'Sendt totalt': 'Sent total', 'Snitt åpningsrate': 'Avg. open rate', 'Snitt klikkrate': 'Avg. click rate',
  'Søk i nyhetsbrev…': 'Search newsletters…', 'Rediger nyhetsbrev': 'Edit newsletter', 'Send / planlagt': 'Send / scheduled', 'Forhåndstekst (preview)': 'Preview text',
  'Vises i innboksen ved siden av emnet': 'Shown in the inbox next to the subject', 'Innhold': 'Content', 'Skriv nyhetsbrevets innhold…': 'Write the newsletter content…',
  'Bilde / banner': 'Image / banner', 'Send test til meg': 'Send test to me', 'Nyhetsbrev opprettet': 'Newsletter created', 'Nyhetsbrev lagret': 'Newsletter saved',
  'Nyhetsbrev planlagt for sending': 'Newsletter scheduled to send', 'Duplisert som utkast': 'Duplicated as draft', 'Søk navn eller e-post…': 'Search name or email…',
  'Totalt': 'Total', 'Avmeldt (30d)': 'Unsubscribed (30d)', 'Ny abonnent': 'New subscriber', 'Abonnent fjernet': 'Subscriber removed', 'Påmeldt': 'Joined',
  'Alle abonnenter': 'All subscribers', 'Nye brukere': 'New users', 'Gratis-brukere': 'Free users', 'Premium-medlemmer': 'Premium members', 'B2B-brukere': 'B2B users',
  'tilbake': 'back', 'Ingen rader.': 'No rows.', 'din e-postadresse': 'your email address', 'snart tilgjengelig som app': 'coming soon as an app',
  'last ned på': 'download on', 'få den på': 'get it on', 'App Store': 'App Store', 'Google Play': 'Google Play',
  'Natur': 'Nature', 'Musikk': 'Music', 'Nybegynner': 'Beginner', 'Alle nivå': 'All levels', 'Viderekommen': 'Advanced',
  // community / forum / live
  'Vibe Community': 'Vibe Community', 'Forum': 'Forum', 'Premium-låst lag for Sirkel- og Founder-medlemmer.': 'Premium-locked layer for Sirkel and Founder members.',
  'Aktive i community': 'Active in community', 'Venneforespørsler (30d)': 'Friend requests (30d)', 'Delinger (30d)': 'Shares (30d)', 'Rapporter (åpne)': 'Reports (open)',
  'Tilgangsregel': 'Access rule', 'Community er låst til Sirkel & Founder': 'Community is locked to Sirkel & Founder',
  'Kun betalende medlemmer (Sirkel/Founder) får tilgang til venner, søk og deling. Gratisbrukere ser oppgraderings-skjermen.': 'Only paying members (Sirkel/Founder) get friends, search and sharing. Free users see the upgrade screen.',
  'Rapporterte & blokkerte': 'Reported & blocked', 'Brukernavn': 'Username', 'Rapportert av': 'Reported by', 'Grunn': 'Reason', 'Kontekst': 'Context', 'Tid': 'Time', 'Handling': 'Action',
  'Behold': 'Keep', 'Fjern': 'Remove', 'Blokker': 'Block', 'Opphev blokkering': 'Unblock', 'Se kontekst': 'See context', 'Behandlet': 'Resolved', 'åpen': 'open', 'blokkert': 'blocked', 'behandlet': 'resolved',
  'Rapport': 'Report', 'Blokkering': 'Block', 'rapport': 'report', 'blokkering': 'block', 'Ingen åpne rapporter': 'No open reports', 'Rapport behandlet': 'Report resolved', 'Bruker blokkert': 'User blocked', 'Bruker beholdt': 'User kept',
  // forum admin
  'Administrer det premium-låste forumet — kanaler, tråder og moderering.': 'Manage the premium-locked forum — channels, threads and moderation.',
  'Kanaler': 'Channels', 'Tråder': 'Threads', 'Moderering': 'Moderation', 'Retningslinjer': 'Guidelines',
  'Kanaladministrasjon': 'Channel management', 'Opprett, sorter og aktiver/skjul kanaler.': 'Create, sort and activate/hide channels.', 'Ny kanal': 'New channel', 'Rediger kanal': 'Edit channel',
  'Kanalnavn': 'Channel name', 'Ikon (lucide)': 'Icon (lucide)', 'Synlig i appen': 'Visible in app', 'tråder': 'threads', 'Kanal opprettet': 'Channel created', 'Kanal lagret': 'Channel saved', 'Kanal skjult': 'Channel hidden', 'Kanal aktivert': 'Channel activated',
  'Trådoversikt': 'Thread overview', 'Alle kanaler': 'All channels', 'Søk i tråder…': 'Search threads…', 'Tråd': 'Thread', 'Forfatter': 'Author', 'Svar': 'Replies', 'Fest': 'Pin', 'Løsne': 'Unpin', 'Lukk': 'Close', 'Åpne': 'Reopen',
  'Festet': 'Pinned', 'Lukket': 'Closed', 'Tråd festet': 'Thread pinned', 'Tråd løsnet': 'Thread unpinned', 'Tråd lukket': 'Thread closed', 'Tråd åpnet': 'Thread reopened', 'Tråd fjernet': 'Thread removed', 'Innstruktør': 'Instructor', 'Instruktør': 'Instructor',
  'Modereringskø': 'Moderation queue', 'Rapporterte innlegg og tråder — med grunn og brukernavn.': 'Reported posts and threads — with reason and username.', 'Mål': 'Target', 'Utdrag': 'Excerpt', 'Utesteng bruker': 'Ban user', 'innlegg': 'post', 'tråd': 'thread',
  'Fellesskapsretningslinjer': 'Community guidelines', 'Teksten som vises til medlemmer ved første besøk.': 'The text shown to members on first visit.', 'Overskrift': 'Heading', 'Introtekst': 'Intro text', 'Retningslinje': 'Guideline', 'Retningslinjer lagret': 'Guidelines saved', 'Legg til retningslinje': 'Add guideline',
  // live courses
  'Live-kurs': 'Live courses', 'Digitale live-kurs med Q&A. Planlegging, tilgang og moderering — strømmen håndteres eksternt.': 'Digital live courses with Q&A. Scheduling, access and moderation — the stream is handled externally.',
  'Nytt live-kurs': 'New live course', 'Rediger live-kurs': 'Edit live course', 'Instruktør / vert': 'Instructor / host', 'Varighet (min)': 'Duration (min)', 'Kapasitet': 'Capacity', 'Tilgangsnivå': 'Access level', 'Tilstandskobling': 'Outcome link',
  'Live nå': 'Live now', 'Planlagt': 'Scheduled', 'Fullført': 'Completed', 'Opptak tilgjengelig': 'Recording available', 'Lagre som opptak i biblioteket': 'Save as recording in library', 'Tilgang på opptak': 'Recording access',
  'Live-kurs opprettet': 'Live course created', 'Live-kurs lagret': 'Live course saved', 'Q&A-moderering': 'Q&A moderation', 'Innsendte spørsmål': 'Submitted questions', 'Løft frem': 'Highlight', 'Senk': 'Lower', 'Marker besvart': 'Mark answered', 'Fjernet': 'Removed', 'løftet': 'highlighted', 'besvart': 'answered', 'ny': 'new', 'Utpek moderator/vert': 'Assign moderator/host',
  'Spørsmål løftet frem': 'Question highlighted', 'Spørsmål markert besvart': 'Question answered', 'Spørsmål fjernet': 'Question removed', 'Strømmen håndteres via ekstern strømmetjeneste — admin styrer planlegging, tilgang og moderering.': 'The stream is handled by an external service — admin controls scheduling, access and moderation.',
  'Fysiske eventer': 'Physical events', 'Påmeldte': 'Signed up',
  // lynkurs additions
  'Tilgangsnivå (kurs)': 'Access level (course)', 'Coverbilde (forside)': 'Cover image (front)', '«Prøv nå»-praksis': '«Try now» practice', 'Lenke til en økt eller praksis': 'Link to a session or practice', 'Ingen lenke': 'No link', 'Fortellerstemme (TTS)': 'Narration (TTS)', 'Kommer — synkroniseres mot animert logo senere': 'Coming — syncs with the animated logo later',
  'Leksjoner': 'Lessons', 'Leksjon': 'Lesson', 'Brødtekst': 'Body text', 'publisert': 'published', 'utkast': 'draft', 'Automatisk fortellerstemme': 'Automatic narration',
  // instructors additions
  'Kan holde live-kurs': 'Can host live courses', 'Kan delta i forum': 'Can take part in forum', 'Rolle & tillatelser': 'Role & permissions', 'Live & forum': 'Live & forum',
  // access / usernames
  'Vis & endre brukernavn': 'View & edit username', 'Brukernavn-historikk': 'Username history', 'Nullstill brukernavn': 'Reset username', 'Nytt brukernavn': 'New username', 'Søkbar': 'Searchable', 'Ikke søkbar': 'Not searchable', 'Søkbarhet': 'Discoverability', 'Speiler brukerens personverninnstilling': 'Mirrors the user’s privacy setting',
  'Brukernavn endret': 'Username changed', 'Brukernavn nullstilt': 'Username reset', 'Tidligere brukernavn': 'Previous usernames', 'Ingen tidligere': 'None previously',
  // growth analytics
  'Vekstmekanikk (deling)': 'Growth mechanics (sharing)', 'App-mekanikker uten innhold å administrere — kun måling.': 'App mechanics with no content to manage — measurement only.', 'Sendte «pust» (30d)': 'Breaths sent (30d)', 'Delte øyeblikk (30d)': 'Moments shared (30d)', '«Pust sammen»-økter': '«Breathe together» sessions', 'Nye brukere via deling': 'New users via sharing',
  'Natur': 'Nature',
  'App': 'App', 'Nettside': 'Website', 'B2B': 'B2B', 'Bedrift': 'Corporate', 'Bedrift Pluss': 'Corporate Plus',
  'Månedlig': 'Monthly', 'Årlig': 'Yearly', 'Founders': 'Founders', 'loop': 'loop',
  // toasts
  'Økt opprettet': 'Session created', 'Endringer lagret': 'Changes saved', 'Økt arkivert': 'Session archived',
  'Forhåndsvisningsbilde lastet opp': 'Preview image uploaded', 'Bilde lastet opp': 'Image uploaded', 'Video lastet opp': 'Video uploaded',
  'Eksporterer innholdskatalog …': 'Exporting content catalog …', 'Eksporterer brukerliste (CSV) …': 'Exporting user list (CSV) …',
  'Eksporterer abonnenter (CSV) …': 'Exporting subscribers (CSV) …', 'Eksporterer utbetalingsrapport …': 'Exporting payout report …',
  'Velg banner …': 'Choose banner …', 'Sender testmail til deg …': 'Sending test email to you …', 'Legg til abonnent': 'Add subscriber',
  'Ny tekststreng lagt til': 'New text string added', 'Rediger rolle-tilgang': 'Edit role access', 'Genererer dataeksport …': 'Generating data export …',
  'Sletteforespørsel registrert': 'Deletion request registered', 'Ny bedriftsavtale — kontakt salg': 'New corporate agreement — contact sales',
  '8 420 aktive abonnenter': '8,420 active subscribers', 'Markert som utbetalt': 'Marked as paid out',
  // avspillinger
  'Kvalifiserte avspillinger': 'Qualified plays', 'Timer': 'Hours', 'Lyttere': 'Listeners', 'Snitt per innhold': 'Average per item', 'Endring': 'Change',
  'Alle avspillinger': 'All plays', 'Teller i oppgjøret': 'Counts in settlement', 'Foreløpig': 'Preliminary', 'Utenfor potten': 'Outside the pool', 'I potten': 'In the pool',
  'Plass video': 'Rank video', 'Plass lyd': 'Rank audio', 'Åpne avregning': 'Open statement', 'Åpne statistikk': 'Open statistics', 'Statistikk': 'Statistics', 'Åpne Utbetalinger': 'Open Payouts',
  'Aktive instruktører': 'Active instructors', 'Rangering': 'Ranking', 'Rangér etter': 'Rank by', 'Utvikling': 'Trend', 'Mest spilt innhold': 'Most played content',
  'Alle instruktører': 'All instructors', 'Utbetalingshistorikk': 'Payout history', 'Andel av potten': 'Share of the pool', 'Uendret': 'Unchanged', 'Format': 'Format',
  'Måned': 'Month', 'Kvartal': 'Quarter', 'År': 'Year', 'Egendefinert': 'Custom', 'Redaktør': 'Editor', 'Vis som': 'View as', 'Per innhold': 'Per content item', 'Pott': 'Pool',
  'Ingen tidligere periode': 'No earlier period', 'Ingen avspillinger i perioden': 'No plays in the period', 'Topp 10 etter avspillinger': 'Top 10 by plays',
  'Hvor mye hver instruktørs innhold spilles, rangert for video og lyd hver for seg.': 'How much each instructor’s content is played, ranked separately for video and audio.',
  'Alle medlemmer og alt innhold. Viser hvem som spilles mest.': 'All members and all content. Shows who is played the most.',
  'Betalende medlemmer, innhold i potten, kvalifiserte avspillinger. Forklarer utbetalingen.': 'Paying members, content in the pool, qualified plays. Explains the payout.',
  'Rangeringen viser hvem som spilles mest. Utbetalingene følger oppgjørsreglene og påvirkes ikke av plasseringen.': 'The ranking shows who is played the most. Payouts follow the settlement rules and are not affected by rank.',
  'Video og lyd rangeres hver for seg. En instruktør kan stå i begge.': 'Video and audio are ranked separately. An instructor can appear in both.',
  'Avspillinger per dag, video og lyd.': 'Plays per day, video and audio.', 'Én rad per instruktør. Klikk en kolonne for å sortere.': 'One row per instructor. Click a column to sort.',
  'Per måned, med lenke til hver avregning.': 'Per month, with a link to each statement.', 'Sortert etter avspillinger.': 'Sorted by plays.',
  'Rediger': 'Edit', 'Opprett': 'Create', 'Send test til meg': 'Send test to me',
};
function t(s) { if (adLang === 'no' || s == null) return s; return DICT[s] !== undefined ? DICT[s] : s; }

/* reverse map for restoring NO, and a DOM sweep that translates literal text
   nodes the editor wraps (which the component-level t() can't reach) */
const DICT_REV = {};
Object.keys(DICT).forEach(k => { if (DICT[k] && DICT_REV[DICT[k]] === undefined) DICT_REV[DICT[k]] = k; });
let _adSweepObs = null;
function adTranslateDOM(root) {
  if (!root) return;
  if (_adSweepObs) _adSweepObs.disconnect();
  const fwd = adLang === 'en' ? DICT : DICT_REV;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const jobs = [];
  let n;
  while ((n = walker.nextNode())) {
    const raw = n.nodeValue; if (!raw) continue;
    const key = raw.trim(); if (!key) continue;
    const rep = fwd[key];
    if (rep && rep !== key) jobs.push([n, raw.replace(key, rep)]);
  }
  jobs.forEach(([node, val]) => { node.nodeValue = val; });
  if (_adSweepObs) _adSweepObs.observe(root, { childList: true, subtree: true, characterData: true });
}
function adInstallSweep(root) {
  if (!root || _adSweepObs) { adTranslateDOM(root); return; }
  let pending = false;
  _adSweepObs = new MutationObserver(() => { if (pending) return; pending = true; requestAnimationFrame(() => { pending = false; adTranslateDOM(root); }); });
  adTranslateDOM(root);
  _adSweepObs.observe(root, { childList: true, subtree: true, characterData: true });
}



/* Lucide icon helper */
function Icon({ name, size = 18, color, sw = 1.9, style }) {
  aUseEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  return (
    <span className="ad-ic" style={{ width: size, height: size, color, ...style }}
      dangerouslySetInnerHTML={{ __html: `<i data-lucide="${name}" style="width:${size}px;height:${size}px;stroke-width:${sw}"></i>` }} />
  );
}

const NOK = (n) => n.toLocaleString('no-NO');

/* ---------- NAV (15 areas, grouped) ---------- */
const NAV = [
  { group: 'Innhold', items: [
    { id: 'content', label: 'Økter & serier', icon: 'layers' },
    { id: 'lynkurs', label: 'Lynkurset', icon: 'graduation-cap' },
    { id: 'people', label: 'Instruktører', icon: 'users' },
    { id: 'moods', label: 'Stemninger', icon: 'palette' },
    { id: 'events', label: 'Eventer', icon: 'calendar-days' },
    { id: 'media', label: 'Media-bibliotek', icon: 'image' },
  ] },
  { group: 'Fellesskap', items: [
    { id: 'community', label: 'Vibe Community', icon: 'users-round' },
    { id: 'forum', label: 'Forum', icon: 'messages-square' },
  ] },
  { group: 'Vekst & salg', items: [
    { id: 'membership', label: 'Medlemskap', icon: 'gem' },
    { id: 'payouts', label: 'Utbetalinger', icon: 'wallet' },
    { id: 'plays', label: 'Avspillinger', icon: 'circle-play' },
    { id: 'shop', label: 'Vibeshop', icon: 'shopping-bag' },
    { id: 'analytics', label: 'Innsikt', icon: 'bar-chart-3' },
  ] },
  { group: 'App-oppsett', items: [
    { id: 'home', label: 'Hjem-skjerm', icon: 'layout-dashboard' },
    { id: 'ai', label: 'AI-veiviser', icon: 'sparkles' },
    { id: 'wearables', label: 'Wearables & innsikt', icon: 'watch' },
    { id: 'onboarding', label: 'Onboarding', icon: 'rocket' },
  ] },
  { group: 'System', items: [
    { id: 'newsletter', label: 'Nyhetsbrev', icon: 'mail' },
    { id: 'copy', label: 'Tekst & språk', icon: 'languages' },
    { id: 'notify', label: 'Varsler', icon: 'bell' },
    { id: 'access', label: 'Brukere & tilgang', icon: 'shield-check' },
  ] },
];
const NAV_FLAT = NAV.reduce((a, g) => a.concat(g.items), []);

/* ---------- PER-AREA THEME ----------
   Each nav group gets a brand-family hue + gradient so page headers and
   active areas are gently colour-coded (calm VIBE violet family). */
const GROUP_THEME = {
  'Innhold':      { accent: '#6E73C0', grad: 'linear-gradient(135deg,#9AA1DB,#C0B0F5)' },
  'Fellesskap':   { accent: '#5F8FA8', grad: 'linear-gradient(135deg,#7FB0C0,#9AA1DB)' },
  'Vekst & salg': { accent: '#9B6BBE', grad: 'linear-gradient(135deg,#C0B0F5,#E6B7E0)' },
  'App-oppsett':  { accent: '#7A6BC2', grad: 'linear-gradient(135deg,#A8A4E3,#C0B0F5)' },
  'System':       { accent: '#5B57A6', grad: 'linear-gradient(135deg,#9AA1DB,#6F69BE)' },
};
const SECTION_THEME = {};
NAV.forEach(g => g.items.forEach(it => { SECTION_THEME[it.id] = { ...GROUP_THEME[g.group], icon: it.icon, group: g.group }; }));
const sectionTheme = (id) => SECTION_THEME[id] || { accent: 'var(--ad-accent)', grad: 'var(--ad-accent-grad)', icon: 'circle', group: '' };

/* ---------- CATEGORIES ---------- */
const CATS = [
  { id: 'presence', name: 'Tilstedeværelse', icon: 'sparkles', color: '#6E73C0', desc: 'Vær her nå. Møt deg selv.', n: 12, order: 1 },
  { id: 'breath', name: 'Pust', icon: 'wind', color: '#8167C2', desc: 'Finn ro gjennom pusten.', n: 16, order: 2 },
  { id: 'rest', name: 'Restitusjon', icon: 'moon', color: '#5B57A6', desc: 'Sov dypere. Lev bedre.', n: 18, order: 3 },
  { id: 'move', name: 'Bevegelse', icon: 'activity', color: '#7A6BC2', desc: 'Styrk kroppen. Balansér energi.', n: 15, order: 4 },
  { id: 'sound', name: 'Lyd', icon: 'audio-lines', color: '#9B6BBE', desc: 'Helende toner for ro.', n: 24, order: 5 },
  { id: 'guide', name: 'AI-veiviser', icon: 'compass', color: '#6F69BE', desc: 'Din personlige guide.', n: 0, order: 6 },
];
const catName = (id) => (CATS.find(c => c.id === id) || {}).name || id;

/* ---------- LYNKURSET (helhetlig helse) ---------- */
const LYNKURS_META = {
  title: 'Lynkurset: helhetlig helse',
  subtitle: 'Et kort introkurs som gir nye brukere fundamentet i VIBE — pust, bevegelse, søvn og ro.',
  access: 'gratis',  // VIBEs introløp «Start med VIBE» — åpent for alle
  cover: '', coverGrad: 'linear-gradient(135deg,#9AA1DB,#C0B0F5)',
};
/* 13 lesson screens — one per screen in the app. status: publisert/utkast.
   practice = linked «Prøv nå»-økt (session/breath id). tts forberedt («kommer»). */
const LYNKURS = [
  { id: 'lk1', tema: 'Velkommen til helhetlig helse', text: 'Helse er mer enn trening. Her møter du byggesteinene VIBE bygger på — og hvordan små grep skaper stor ro.', img: '', grad: 'linear-gradient(135deg,#9AA1DB,#C0B0F5)', status: 'publisert', practice: '', tts: 'kommer' },
  { id: 'lk2', tema: 'Pusten som anker', text: 'Pusten er den raskeste veien til et roligere nervesystem. Lær én enkel rytme du kan bruke når som helst.', img: '', grad: 'linear-gradient(135deg,#D9C4ED,#9AA1DB)', status: 'publisert', practice: 'b3', tts: 'kommer' },
  { id: 'lk3', tema: 'Pust deg rolig', text: 'Prøv en kort, beroligende rytme. Kjenn hvordan lange utpust senker skuldrene.', img: '', grad: 'linear-gradient(135deg,#B7C4EC,#9AA1DB)', status: 'publisert', practice: 'b1', tts: 'kommer' },
  { id: 'lk4', tema: 'Bevegelse hver dag', text: 'Kroppen er laget for å bevege seg. Rolig, jevnlig bevegelse løfter både energi og humør.', img: '', grad: 'linear-gradient(135deg,#C0B0F5,#8E94D6)', status: 'publisert', practice: 's5', tts: 'kommer' },
  { id: 'lk5', tema: 'En liten energiøkt', text: 'Fem minutter er nok. La en kort økt vekke kroppen midt i en travel dag.', img: '', grad: 'linear-gradient(135deg,#CDB6EC,#9AA1DB)', status: 'publisert', practice: 's5', tts: 'kommer' },
  { id: 'lk6', tema: 'Tilstedeværelse', text: 'Å være her nå er en ferdighet du kan øve på. Møt tankene uten å dømme dem.', img: '', grad: 'linear-gradient(135deg,#A8A4E3,#C0B0F5)', status: 'publisert', practice: 's1', tts: 'kommer' },
  { id: 'lk7', tema: 'Møt tankene dine', text: 'Tankene kommer og går som skyer. Lær å la dem passere uten å feste deg.', img: '', grad: 'linear-gradient(135deg,#9AA1DB,#B79AD6)', status: 'publisert', practice: 's7', tts: 'kommer' },
  { id: 'lk8', tema: 'Søvn som fundament', text: 'God søvn er grunnmuren for alt annet. Få kveldsrutinen som hjelper deg å sovne lettere.', img: '', grad: 'linear-gradient(135deg,#A8A4E3,#3B3C51)', status: 'publisert', practice: 's3', tts: 'kommer' },
  { id: 'lk9', tema: 'Kveldsro', text: 'Slipp dagen. En rolig nedtrapping signaliserer til kroppen at det er trygt å hvile.', img: '', grad: 'linear-gradient(135deg,#8E94D6,#3B3C51)', status: 'publisert', practice: 's8', tts: 'kommer' },
  { id: 'lk10', tema: 'Næring & balanse', text: 'Maten påvirker hvordan du tenker og føler. Enkle, varige vaner — ingen strenge regler.', img: '', grad: 'linear-gradient(135deg,#C0B0F5,#E6B7E0)', status: 'publisert', practice: '', tts: 'kommer' },
  { id: 'lk11', tema: 'Stress & nervesystemet', text: 'Forstå hva stress gjør med kroppen — og hvordan pust og hvile henter deg tilbake.', img: '', grad: 'linear-gradient(135deg,#B79AD6,#9AA1DB)', status: 'publisert', practice: 's11', tts: 'kommer' },
  { id: 'lk12', tema: 'Din daglige rytme', text: 'Sett sammen små vaner til en rytme som bærer deg gjennom dagen.', img: '', grad: 'linear-gradient(135deg,#C0B0F5,#A8A4E3)', status: 'utkast', practice: '', tts: 'kommer' },
  { id: 'lk13', tema: 'Veien videre med VIBE', text: 'Du har fundamentet. Her er hvordan du fortsetter reisen — i ditt eget tempo.', img: '', grad: 'linear-gradient(135deg,#9AA1DB,#E6B7E0)', status: 'utkast', practice: '', tts: 'kommer' },
];

/* ---------- INSTRUCTORS ---------- */
const INSTRUCTORS = [
  { id: 'i1', name: 'Malin R. Olsen', role: 'CEO & grunnlegger', cred: '', bio: 'Daglig leder. Eier stemme, innholdskvalitet og partnerrelasjoner.', sessions: 8, status: 'aktiv' },
  { id: 'i2', name: 'Ellen Wikenius', role: 'Faglig leder', cred: 'MD PhD', company: 'Wikenius Helse AS', orgnr: '925431870', setEmail: 'faktura@wikenius.no', bio: 'Lege og forsker. Forankrer Vibes kliniske troverdighet og innholdsvitenskap.', sessions: 14, status: 'aktiv', email: 'ellen@vibe.no', phone: '+47 412 33 901', account: '1503 22 18847' },
  { id: 'i3', name: 'Annette Meiltoft', role: 'Pust & fysiologi', cred: '', company: 'Meiltoft Pust AS', orgnr: '931208455', setEmail: 'avregning@meiltoft.no', account: '1210 44 90213', bio: 'Kreditert ekspert på respiratoriske og nervesystem-protokoller.', sessions: 11, status: 'aktiv' },
  { id: 'i4', name: 'Kine Lønnum', role: 'Mindfulness & teknikk', cred: '', bio: 'Norsk instruktør som forankrer tilstedeværelses-innhold.', sessions: 9, status: 'aktiv' },
  { id: 'i5', name: 'Sofie Birkeland', role: 'Søvnveileder', cred: '', bio: 'Spesialist på innsovning og guidede søvnreiser.', sessions: 7, status: 'aktiv' },
  { id: 'i6', name: 'Jonas Five', role: 'Bevegelse & yoga', cred: '', bio: 'Yogainstruktør med fokus på rolig bevegelse og balanse.', sessions: 6, status: 'invitert' },
  { id: 'i7', name: 'Tuva Aas', role: 'Lydlandskap', cred: '', bio: 'Komponist for naturlyder og funksjonell musikk.', sessions: 10, status: 'invitert' },
];
const instrName = (id) => (INSTRUCTORS.find(i => i.id === id) || {}).name || '—';

/* ---------- SESSIONS ---------- */
const MOODS_SHORT = ['Dag', 'Vår', 'Sommer', 'Høst', 'Vinter', 'Natt'];
const SESSIONS = [
  { id: 's1', title: 'Morgenfokus', cat: 'presence', instr: 'i1', dur: '10 min', premium: false, access: 'gratis', status: 'publisert', date: '2026-05-12', mood: 'Dag', plays: 4210 },
  { id: 's2', title: 'Pust deg rolig', cat: 'breath', instr: 'i3', dur: '8 min', premium: false, access: 'gratis', status: 'publisert', date: '2026-05-18', mood: 'Dag', plays: 3880 },
  { id: 's3', title: 'Kveldsro før søvn', cat: 'rest', instr: 'i5', dur: '20 min', premium: true, access: 'standard', status: 'publisert', date: '2026-04-30', mood: 'Natt', plays: 5120 },
  { id: 's4', title: 'Kroppsskanning', cat: 'presence', instr: 'i4', dur: '15 min', premium: true, access: 'standard', status: 'publisert', date: '2026-05-02', mood: 'Vinter', plays: 2640 },
  { id: 's5', title: 'Energiboost', cat: 'move', instr: 'i6', dur: '5 min', premium: false, access: 'gratis', status: 'publisert', date: '2026-05-21', mood: 'Sommer', plays: 3015 },
  { id: 's6', title: 'Dyp fordypning: stress', cat: 'presence', instr: 'i4', dur: '32 min', premium: true, access: 'premium', status: 'utkast', date: '2027-01-10', mood: 'Høst', plays: 0 },
  { id: 's7', title: 'Møt tankene dine', cat: 'presence', instr: 'i2', dur: '14 min', premium: true, access: 'standard', status: 'publisert', date: '2026-03-28', mood: 'Dag', plays: 1920 },
  { id: 's8', title: 'Dyp avspenning', cat: 'rest', instr: 'i5', dur: '25 min', premium: true, access: 'standard', status: 'publisert', date: '2026-04-11', mood: 'Natt', plays: 2280 },
  { id: 's9', title: 'Gåtur-meditasjon', cat: 'move', instr: 'i4', dur: '18 min', premium: false, access: 'gratis', status: 'publisert', date: '2026-05-09', mood: 'Vår', plays: 1640 },
  { id: 's10', title: 'Sommerkampanje: takknemlighet', cat: 'presence', instr: 'i1', dur: '7 min', premium: false, access: 'bonus', status: 'publisert', date: '2026-06-03', mood: 'Sommer', plays: 612 },
  { id: 's11', title: 'Stresslandring', cat: 'breath', instr: 'i3', dur: '9 min', premium: true, access: 'standard', status: 'publisert', date: '2026-04-22', mood: 'Vinter', plays: 2760 },
  { id: 's12', title: 'Nordlys-søvn', cat: 'rest', instr: 'i5', dur: '30 min', premium: true, access: 'skjult', status: 'arkivert', date: '2026-02-14', mood: 'Natt', plays: 980 },
];

/* ---------- COURSES / SERIES ---------- */
const COURSES = [
  { id: 'c1', title: '21 dager med tilstedeværelse', cat: 'presence', instr: 'i4', level: 'Nybegynner', status: 'publisert', episodes: [
    { n: 1, title: 'Komme til ro', dur: '8 min' }, { n: 2, title: 'Pusten som anker', dur: '9 min' },
    { n: 3, title: 'Kroppsskanning', dur: '12 min' }, { n: 4, title: 'Møte tanker', dur: '10 min' },
    { n: 5, title: 'Mykne skuldrene', dur: '7 min' } ] },
  { id: 'c2', title: 'Pusteskolen', cat: 'breath', instr: 'i3', level: 'Alle nivå', status: 'publisert', episodes: [
    { n: 1, title: 'Grunnleggende pust', dur: '6 min' }, { n: 2, title: 'Bokspust', dur: '8 min' },
    { n: 3, title: 'Koherent pust', dur: '10 min' } ] },
  { id: 'c3', title: 'Bedre søvn på 2 uker', cat: 'rest', instr: 'i5', level: 'Nybegynner', status: 'utkast', episodes: [
    { n: 1, title: 'Kveldsrutinen', dur: '12 min' }, { n: 2, title: 'Slipp dagen', dur: '15 min' } ] },
  { id: 'c4', title: 'Stressmestring for hverdagen', cat: 'breath', instr: 'i2', level: 'Viderekommen', status: 'publisert', episodes: [
    { n: 1, title: 'Forstå stress', dur: '11 min' }, { n: 2, title: 'Akutt nedtrapping', dur: '6 min' },
    { n: 3, title: 'Langsiktig ro', dur: '14 min' }, { n: 4, title: 'Tilbakefall', dur: '9 min' } ] },
];

/* ---------- SOUND ---------- */
const SOUNDS = [
  { id: 'so1', title: 'Regn på tak', kind: 'Natur', dur: 'loop', mood: 'Natt', status: 'publisert' },
  { id: 'so2', title: 'Skogsbekk', kind: 'Natur', dur: 'loop', mood: 'Vår', status: 'publisert' },
  { id: 'so3', title: 'Bølgeskvulp', kind: 'Natur', dur: 'loop', mood: 'Sommer', status: 'publisert' },
  { id: 'so4', title: 'Vind i furu', kind: 'Natur', dur: 'loop', mood: 'Vinter', status: 'publisert' },
  { id: 'so5', title: 'Dyp ro', kind: 'Musikk', dur: '45 min', mood: 'Natt', status: 'publisert' },
  { id: 'so6', title: 'Fokusflyt', kind: 'Musikk', dur: '60 min', mood: 'Dag', status: 'publisert' },
  { id: 'so7', title: 'Nattseilas', kind: 'Musikk', dur: '50 min', mood: 'Natt', status: 'utkast' },
];

/* ---------- BREATH ---------- */
const BREATH = [
  { id: 'b1', title: '4-7-8 Pust', inn: 4, hold: 7, ut: 8, hvil: 0, dur: '5 min', desc: 'Beroligende rytme for innsovning.', status: 'publisert' },
  { id: 'b2', title: 'Bokspust', inn: 4, hold: 4, ut: 4, hvil: 4, dur: '6 min', desc: 'Balansert fokus og ro.', status: 'publisert' },
  { id: 'b3', title: 'Koherent pust', inn: 5, hold: 0, ut: 5, hvil: 0, dur: '8 min', desc: 'Jevn 5-5 for hjertevariabilitet.', status: 'publisert' },
  { id: 'b4', title: 'Havpust', inn: 4, hold: 2, ut: 6, hvil: 2, dur: '7 min', desc: 'Lang utpust for nedtrapping.', status: 'utkast' },
];

/* ---------- SLEEP ---------- */
const SLEEP = [
  { id: 'sl1', title: 'Reisen til fjorden', dur: '28 min', instr: 'i5', status: 'publisert' },
  { id: 'sl2', title: 'Nordlysnatten', dur: '35 min', instr: 'i5', status: 'publisert' },
  { id: 'sl3', title: 'Stille skog', dur: '22 min', instr: 'i4', status: 'utkast' },
];

/* ---------- EVENTS ---------- */
const EVENTS = [
  { id: 'e1', title: 'Live morgenmeditasjon', date: '2026-06-15 07:30', host: 'i1', cap: 200, signed: 142, memberOnly: false, status: 'publisert', desc: 'Start dagen sammen – 20 min guidet tilstedeværelse.' },
  { id: 'e2', title: 'Pust & bevegelse – søndagssamling', date: '2026-06-21 10:00', host: 'i6', cap: 120, signed: 88, memberOnly: false, status: 'publisert', desc: 'Rolig flyt kombinert med pusteteknikk.' },
  { id: 'e3', title: 'Søvnworkshop med Ellen', date: '2026-06-28 19:00', host: 'i2', cap: 80, signed: 80, memberOnly: true, status: 'publisert', desc: 'Klinisk gjennomgang av søvn og restitusjon.' },
  { id: 'e4', title: 'Sirkel medlemskveld', date: '2026-07-05 20:00', host: 'i4', cap: 60, signed: 34, memberOnly: true, status: 'utkast', desc: 'Eksklusiv samling for Sirkel-medlemmer.' },
];
const COLLECTIONS = [
  { id: 'col1', title: 'Lange, lyse kvelder', n: 8, status: 'publisert' },
  { id: 'col2', title: 'Tilbake til fokus', n: 6, status: 'publisert' },
  { id: 'col3', title: 'Vinterro', n: 5, status: 'utkast' },
];

/* ---------- MEMBERSHIP ---------- */
/* ---------- MEMBERSHIP — full Vibe Future tier model ---------- */
/* visibility: 'aktiv' (live i app) · 'kommer' (skjult til jan 2027) · 'skjult' */
const PLANS = [
  { id: 'pl_free', name: 'Gratis', tier: 'Gratis', price: 0, period: 'mnd', trial: 0, visibility: 'aktiv', note: 'Smakebiter, introløp & åpent redaksjonelt' },
  { id: 'pl_std_m', name: 'Standard månedlig', tier: 'Standard', price: 249, period: 'mnd', trial: 7, visibility: 'aktiv', note: 'Løpende månedlig abonnement' },
  { id: 'pl_std_y', name: 'Standard årlig', tier: 'Standard', price: 2490, period: 'år', trial: 7, visibility: 'aktiv', note: 'Spar 498 kr/år vs månedlig' },
  { id: 'pl_found', name: 'Founding Standard årlig', tier: 'Founding', price: 1749, period: 'år', trial: 7, visibility: 'aktiv', note: 'Kun de første 1000 · ~30% rabatt' },
  { id: 'pl_prem_m', name: 'Premium månedlig', tier: 'Premium', price: 399, period: 'mnd', trial: 7, visibility: 'kommer', note: 'Skjult til jan 2027' },
  { id: 'pl_prem_y', name: 'Premium årlig', tier: 'Premium', price: 3490, period: 'år', trial: 7, visibility: 'kommer', note: 'Skjult til jan 2027' },
  { id: 'pl_prem_up', name: 'Founding Premium-oppgradering', tier: 'Premium', price: 2490, period: 'år', trial: 0, visibility: 'kommer', note: '2490 kr første Premium-år · for founders' },
];
const perMonthOf = (p) => p.period === 'år' ? Math.round(p.price / 12) : p.price;

const FOUNDING = {
  cap: 1000, used: 257, discountType: 'fast', fastPrice: 1749, percent: 30,
  annualOnly: true, keepWhileActive: true, loseOnCancel: true,
  premiumUpgrade: { price: 2490, status: 'planlagt', note: '2490 kr første Premium-år' },
};

const PROMOS = [
  { id: 'c1', code: 'VELKOMMEN20', type: 'prosent', value: 20, max: 1000, used: 342, from: '2026-01-01', to: '2026-12-31', tier: 'Standard', status: 'aktiv' },
  { id: 'c2', code: 'SOMMER249', type: 'fast', value: 199, max: 500, used: 88, from: '2026-06-01', to: '2026-08-31', tier: 'Standard', status: 'aktiv' },
  { id: 'c3', code: 'LANSERING', type: 'fast', value: 1490, max: 1000, used: 510, from: '2025-11-01', to: '2026-02-01', tier: 'Founding', status: 'arkivert' },
];

/* paywall matrix — what each tier unlocks per content type (matches Vibe Future) */
const PAYWALL = [
  { type: 'Mikrokurs', free: 'Ett introløp (5 dager)', standard: 'Alle mikrokurs', premium: 'Fordypningsprogrammer' },
  { type: '«Her og nå»-praksiser', free: 'Noen få smakebiter', standard: 'Alle praksiser', premium: 'Lengre løp (7/14/21 d)' },
  { type: 'Pust · ro · fokus · energi', free: 'Smakebiter', standard: 'Alt', premium: 'Fagfordypninger' },
  { type: 'Søvn & bevegelse', free: 'Smakebiter', standard: 'Alt', premium: 'Lengre programmer' },
  { type: 'Tema (stress, hormoner, ernæring)', free: '—', standard: 'Utvalgte temaer', premium: 'Fagpersonserier' },
  { type: 'Nytt innhold/mnd', free: 'Åpent redaksjonelt', standard: 'Alt nytt', premium: '+ bonusinnhold' },
  { type: 'Real world events', free: 'Åpne', standard: 'Medlemstilgang', premium: 'Prioritert' },
];
const ACCESS_LEVELS = [
  { id: 'gratis', label: 'Gratis', c: '#3E8E5A', bg: '#E4F4EC', desc: 'Åpent for alle' },
  { id: 'standard', label: 'Standard', c: '#6A5BD4', bg: '#EEEBFB', desc: 'Standard + Premium' },
  { id: 'premium', label: 'Premium', c: '#A9740E', bg: '#FAF0DA', desc: 'Kun Premium · skjult til 2027' },
  { id: 'bonus', label: 'Bonus', c: '#2D67CE', bg: '#E7EEFC', desc: 'Kampanje / spesifikk tilgang' },
  { id: 'skjult', label: 'Skjult', c: '#6B7280', bg: '#EEF0F3', desc: 'Ikke publisert' },
];
const accessMeta = (id) => ACCESS_LEVELS.find(a => a.id === id) || ACCESS_LEVELS[0];

const ORGS = [
  { id: 'o1', name: 'Helse Bergen HF', seats: 250, used: 188, plan: 'Bedrift Pluss', status: 'aktiv' },
  { id: 'o2', name: 'Tromsø Kommune', seats: 120, used: 64, plan: 'Bedrift', status: 'aktiv' },
  { id: 'o3', name: 'Equinor ASA', seats: 500, used: 0, plan: 'Bedrift Pluss', status: 'pilot' },
];
const SUBS = [
  { id: 'su1', name: 'Ingrid Sande', tier: 'Founding', billing: 'år', renew: '2027-01-12', founding: true, method: 'Vipps', status: 'aktiv' },
  { id: 'su2', name: 'Markus Lie', tier: 'Standard', billing: 'mnd', renew: '2026-07-04', founding: false, method: 'Kort', status: 'aktiv' },
  { id: 'su3', name: 'Sara Holm', tier: 'Standard', billing: 'år', renew: '2027-02-20', founding: false, method: 'B2B', status: 'aktiv' },
  { id: 'su4', name: 'Ola Nordmann', tier: 'Founding', billing: 'år', renew: '2027-05-01', founding: true, method: 'Vipps', status: 'aktiv' },
  { id: 'su5', name: 'Kari Berg', tier: 'Gratis', billing: '—', renew: '—', founding: false, method: '—', status: 'gratis' },
  { id: 'su6', name: 'Per Hansen', tier: 'Standard', billing: 'mnd', renew: '2026-07-10', founding: false, method: 'Kort', status: 'pauset' },
];

/* ---------- MOODS / SEASONS ---------- */
const MOODS = [
  { id: 'day', label: 'Dag', no: 'dagslys', accent: '#1A5FA8', cream: '#BFDCF4', ink: '#14233F', scene: 'Nordisk skog', particles: 'Ingen', tone: 'Lys & åpen' },
  { id: 'spring', label: 'Vår', no: 'spirende', accent: '#5F8466', cream: '#EAE9EE', ink: '#3E4A56', scene: 'Nordisk skog', particles: 'Pollen/blader', tone: 'Mild & frisk' },
  { id: 'sommer', label: 'Sommer', no: 'lyse netter', accent: '#D9785C', cream: '#F4EEE7', ink: '#38324A', scene: 'Kystpastell', particles: 'Lett dis', tone: 'Varm & drømmende' },
  { id: 'autumn', label: 'Høst', no: 'gyllen ro', accent: '#C56A45', cream: '#F7E8D7', ink: '#5A4638', scene: 'Fjord', particles: 'Fallende løv', tone: 'Jordnær & varm' },
  { id: 'winter', label: 'Vinter', no: 'stille snø', accent: '#54658C', cream: '#E6EDF7', ink: '#1E2537', scene: 'Fjord', particles: 'Snø', tone: 'Klar & kald' },
  { id: 'night', label: 'Natt', no: 'nordlys', accent: '#86C5E6', cream: '#0b1326', ink: '#EAF1FB', scene: 'Aurora', particles: 'Stjerner', tone: 'Dyp & rolig' },
];

/* ---------- WEARABLES ---------- */
const WEARABLES = [
  { id: 'w1', name: 'Apple Watch', glyph: 'watch', status: 'tilkoblet', users: 4120 },
  { id: 'w2', name: 'Oura Ring', glyph: 'circle', status: 'tilkoblet', users: 1880 },
  { id: 'w3', name: 'Garmin', glyph: 'watch', status: 'tilkoblet', users: 960 },
  { id: 'w4', name: 'Whoop', glyph: 'activity', status: 'kommer', users: 0 },
  { id: 'w5', name: 'Fitbit', glyph: 'watch', status: 'kommer', users: 0 },
];
const METRICS = [
  { id: 'm1', name: 'Energi', unit: '/100', target: 75, on: true },
  { id: 'm2', name: 'Fokus', unit: 'min', target: 30, on: true },
  { id: 'm3', name: 'Ro', unit: '/100', target: 70, on: true },
  { id: 'm4', name: 'Søvn', unit: 't', target: 7.5, on: true },
  { id: 'm5', name: 'Streak', unit: 'dager', target: 7, on: true },
  { id: 'm6', name: 'Hvilepuls', unit: 'bpm', target: 58, on: false },
];

/* ---------- SHOP ---------- */
const PRODUCTS = [
  { id: 'pr1', name: 'VIBE Yogamatte', price: 899, stock: 42, cat: 'Utstyr', status: 'publisert', variants: 'Lilla, Teal, Sand' },
  { id: 'pr2', name: 'Meditasjonspute', price: 649, stock: 18, cat: 'Utstyr', status: 'publisert', variants: 'Grå, Sand' },
  { id: 'pr3', name: 'Aroma-diffuser', price: 549, stock: 7, cat: 'Hjem', status: 'publisert', variants: '—' },
  { id: 'pr4', name: 'VIBE Hettegenser', price: 799, stock: 0, cat: 'Klær', status: 'utkast', variants: 'S–XL' },
  { id: 'pr5', name: 'Pusteringen', price: 299, stock: 120, cat: 'Tilbehør', status: 'publisert', variants: '—' },
];

/* ---------- USERS ---------- */
/* username = Vibe-brukernavn · searchable = brukerens egen personverninnstilling
   unameHistory = tidligere brukernavn (for admin-historikk / nullstilling) */
const USERS = [
  { id: 'u1', name: 'Ingrid Sande', username: 'ingrid_s', email: 'ingrid@example.no', sub: 'Premium (årlig)', joined: '2026-01-12', status: 'aktiv', b2b: '', searchable: true, unameHistory: ['ingrid'] },
  { id: 'u2', name: 'Markus Lie', username: 'markus_b', email: 'markus@example.no', sub: 'Gratis', joined: '2026-03-04', status: 'aktiv', b2b: '', searchable: true, unameHistory: [] },
  { id: 'u3', name: 'Sara Holm', username: 'sara_oslo', email: 'sara@helse-bergen.no', sub: 'Premium (B2B)', joined: '2026-02-20', status: 'aktiv', b2b: 'Helse Bergen HF', searchable: false, unameHistory: [] },
  { id: 'u4', name: 'Ola Nordmann', username: 'olanord', email: 'ola@example.no', sub: 'Premium (mnd)', joined: '2026-05-01', status: 'aktiv', b2b: '', searchable: true, unameHistory: ['ola_92', 'ola.n'] },
  { id: 'u5', name: 'Kari Berg', username: 'kari_no', email: 'kari@example.no', sub: 'Gratis', joined: '2026-05-22', status: 'pauset', b2b: '', searchable: true, unameHistory: [] },
  { id: 'u6', name: 'Didrik Hauge', username: 'didrik', email: 'didrik@example.no', sub: 'Premium (årlig)', joined: '2026-02-08', status: 'aktiv', b2b: '', searchable: true, unameHistory: [] },
  { id: 'u7', name: 'Aud Myhre', username: 'aud_92', email: 'aud@example.no', sub: 'Premium (mnd)', joined: '2026-04-19', status: 'aktiv', b2b: '', searchable: false, unameHistory: [] },
];
const ROLES = [
  { id: 'r1', role: 'Eier', who: 'Malin R. Olsen', scope: 'Alt' },
  { id: 'r2', role: 'Innholdsredaktør', who: 'Kine Lønnum', scope: 'Økter, kurs, kategorier, media' },
  { id: 'r3', role: 'Faglig', who: 'Ellen Wikenius', scope: 'Innhold (godkjenning), instruktører' },
  { id: 'r4', role: 'Vekst', who: 'Didrik Angel', scope: 'Medlemskap, shop, innsikt' },
];

/* ---------- COPY / i18n ---------- */
const COPY_ROWS = [
  { key: 'hero.tagline', no: 'finn din flyt.', en: 'find your flow.' },
  { key: 'home.greeting', no: 'god morgen, {navn}', en: 'good morning, {navn}' },
  { key: 'cta.subscribe', no: 'Bli medlem', en: 'Become a member' },
  { key: 'paywall.title', no: 'Lås opp hele VIBE', en: 'Unlock all of VIBE' },
  { key: 'nav.explore', no: 'utforsk', en: 'explore' },
  { key: 'session.start', no: 'Start økt', en: 'Start session' },
  { key: 'breath.inhale', no: 'pust inn', en: 'breathe in' },
];

/* ---------- HOME MODULES ---------- */
const HOME_MODULES = [
  { id: 'hm1', name: 'Daglig hilsen', on: true },
  { id: 'hm2', name: 'Dagens økt', on: true },
  { id: 'hm3', name: 'Stemnings-velger', on: true },
  { id: 'hm4', name: 'Fortsett der du slapp', on: true },
  { id: 'hm5', name: 'Anbefalt for deg', on: true },
  { id: 'hm6', name: 'Kategorier', on: true },
  { id: 'hm7', name: 'Live nå / kommende eventer', on: false },
  { id: 'hm8', name: 'Lydlandskap', on: true },
];
const AI_PROMPTS = ['jeg er sliten', 'trenger fokus', 'vil sove bedre', 'litt stresset', 'kan ikke roe meg', 'lavt energinivå'];

/* ---------- NEWSLETTER ---------- */
const NEWSLETTERS = [
  { id: 'n1', subject: 'Lange, lyse kvelder – ny sommerserie', status: 'sendt', sent: '2026-05-28 09:00', audience: 'Alle abonnenter', recipients: 8420, open: 47.2, click: 8.1, preview: 'Møt sommeren med vår nye serie for lyse netter og dyp ro …' },
  { id: 'n2', subject: 'Velkommen til VIBE 🌿', status: 'sendt', sent: '2026-05-20 10:30', audience: 'Nye brukere', recipients: 1240, open: 62.5, click: 14.3, preview: 'Takk for at du ble med! Her er tre økter for å komme i gang …' },
  { id: 'n3', subject: 'Founders-tilbudet utløper snart', status: 'sendt', sent: '2026-05-12 08:00', audience: 'Gratis-brukere', recipients: 5180, open: 41.0, click: 11.7, preview: 'Sikre deg Founders-prisen før den forsvinner …' },
  { id: 'n4', subject: 'Juni: pust, bevegelse og søvn', status: 'planlagt', sent: '2026-06-03 09:00', audience: 'Alle abonnenter', recipients: 8420, open: 0, click: 0, preview: 'Månedens utvalgte økter og kommende live-eventer …' },
  { id: 'n5', subject: 'Sommerkampanje – 30% på Vibeshop', status: 'utkast', sent: '—', audience: 'Premium-medlemmer', recipients: 3215, open: 0, click: 0, preview: 'Eksklusivt for medlemmer: rabatt på utvalgte produkter …' },
];
const NL_AUDIENCES = ['Alle abonnenter', 'Nye brukere', 'Gratis-brukere', 'Premium-medlemmer', 'B2B-brukere'];
const SUBSCRIBERS = [
  { id: 'sub1', name: 'Ingrid Sande', email: 'ingrid@example.no', segment: 'Premium-medlemmer', joined: '2026-01-12', status: 'aktiv', source: 'App' },
  { id: 'sub2', name: 'Markus Lie', email: 'markus@example.no', segment: 'Gratis-brukere', joined: '2026-03-04', status: 'aktiv', source: 'Nettside' },
  { id: 'sub3', name: 'Sara Holm', email: 'sara@helse-bergen.no', segment: 'B2B-brukere', joined: '2026-02-20', status: 'aktiv', source: 'B2B' },
  { id: 'sub4', name: 'Ola Nordmann', email: 'ola@example.no', segment: 'Premium-medlemmer', joined: '2026-05-01', status: 'aktiv', source: 'App' },
  { id: 'sub5', name: 'Kari Berg', email: 'kari@example.no', segment: 'Gratis-brukere', joined: '2026-05-22', status: 'pauset', source: 'Nettside' },
  { id: 'sub6', name: 'Per Hansen', email: 'per.hansen@example.no', segment: 'Nye brukere', joined: '2026-06-10', status: 'aktiv', source: 'App' },
  { id: 'sub7', name: 'Lise Dahl', email: 'lise@example.no', segment: 'Premium-medlemmer', joined: '2025-11-30', status: 'aktiv', source: 'Nettside' },
  { id: 'sub8', name: 'Tom Eide', email: 'tom@example.no', segment: 'Gratis-brukere', joined: '2026-04-18', status: 'avmeldt', source: 'App' },
  { id: 'sub9', name: 'Nina Aas', email: 'nina@equinor.com', segment: 'B2B-brukere', joined: '2026-06-01', status: 'aktiv', source: 'B2B' },
  { id: 'sub10', name: 'Erik Solberg', email: 'erik@example.no', segment: 'Nye brukere', joined: '2026-06-22', status: 'aktiv', source: 'Nettside' },
  { id: 'sub11', name: 'Hanne Moe', email: 'hanne@example.no', segment: 'Premium-medlemmer', joined: '2026-02-14', status: 'aktiv', source: 'App' },
  { id: 'sub12', name: 'Geir Tangen', email: 'geir@example.no', segment: 'Gratis-brukere', joined: '2026-03-29', status: 'pauset', source: 'Nettside' },
];


/* ============================================================
   VIBE COMMUNITY · FORUM · LIVE-KURS — admin datasets
   Premium-låst lag (Sirkel/Founder). Moderering innebygd.
   ============================================================ */

/* ---------- 3 · VIBE COMMUNITY ---------- */
const COMM_KPIS = [
  { label: 'Aktive i community', val: '2 940', delta: '+6,1%', up: true },
  { label: 'Venneforespørsler (30d)', val: '1 812', delta: '+11,3%', up: true },
  { label: 'Delinger (30d)', val: '964', delta: '+18,0%', up: true },
  { label: 'Rapporter (åpne)', val: '5', delta: '−2', up: true },
];
/* blokkerte / rapporterte i community (moderering) */
const COMM_REPORTS = [
  { id: 'cr1', user: 'noisy_bot', reporter: 'sara_oslo', reason: 'Spam / reklame i venneforespørsler', context: 'Sendte 40+ forespørsler på 1 time med lenke til ekstern shop.', time: '2t siden', state: 'åpen', kind: 'rapport' },
  { id: 'cr2', user: 'troll_92', reporter: 'maritlien', reason: 'Upassende meldingsnavn', context: 'Brukernavn inneholder støtende ord.', time: '1d siden', state: 'åpen', kind: 'rapport' },
  { id: 'cr3', user: 'spam_link', reporter: 'didrik', reason: 'Spam / reklame', context: 'Delte gjentatte eksterne lenker.', time: '3d siden', state: 'blokkert', kind: 'blokkering' },
];

/* ---------- 5 · FORUM ---------- */
const FORUM_CHANNELS_ADMIN = [
  { id: 'pust', name: 'Pust', icon: 'wind', threads: 42, on: true, order: 1 },
  { id: 'sovn', name: 'Søvn', icon: 'moon', threads: 31, on: true, order: 2 },
  { id: 'bevegelse', name: 'Bevegelse', icon: 'activity', threads: 24, on: true, order: 3 },
  { id: 'ro', name: 'Ro & stress', icon: 'heart', threads: 38, on: true, order: 4 },
  { id: 'helse', name: 'Helhetlig helse', icon: 'leaf', threads: 19, on: true, order: 5 },
  { id: 'sirkelen', name: 'Sirkelen', icon: 'sparkles', threads: 56, on: true, order: 6 },
  { id: 'instr_ingrid', name: 'Følg Ingrid (pust)', icon: 'award', threads: 7, on: false, order: 7 },
];
const forumChName = (id) => (FORUM_CHANNELS_ADMIN.find(c => c.id === id) || {}).name || id;
const FORUM_THREADS_ADMIN = [
  { id: 'ft1', channel: 'pust', title: 'Oppfølging: Morgenpust – live (Q&A)', author: 'ingrid', instr: true, replies: 18, reacts: 34, pinned: true, closed: false, time: '2d siden', status: 'publisert' },
  { id: 'ft2', channel: 'pust', title: 'Hvordan holde pusterytmen når tankene flyr?', author: 'jonas_b', instr: false, replies: 6, reacts: 11, pinned: false, closed: false, time: '5t siden', status: 'publisert' },
  { id: 'ft3', channel: 'sovn', title: 'Yoga nidra vs. vanlig meditasjon før leggetid?', author: 'kari_no', instr: false, replies: 9, reacts: 7, pinned: false, closed: false, time: 'i går', status: 'publisert' },
  { id: 'ft4', channel: 'ro', title: 'Et lite vindu med ro midt i arbeidsdagen', author: 'sara_oslo', instr: false, replies: 12, reacts: 18, pinned: false, closed: false, time: '2d siden', status: 'publisert' },
  { id: 'ft5', channel: 'bevegelse', title: 'Stive hofter etter mye sitting – øvelser?', author: 'tomasberg', instr: false, replies: 3, reacts: 5, pinned: false, closed: true, time: '6t siden', status: 'publisert' },
  { id: 'ft6', channel: 'sirkelen', title: 'Presenter deg for Sirkelen 👋', author: 'ingrid', instr: true, replies: 64, reacts: 120, pinned: true, closed: false, time: '1u siden', status: 'publisert' },
];
/* moderation queue — reported posts/threads */
const FORUM_REPORTS = [
  { id: 'fr1', target: 'innlegg', thread: 'Stive hofter etter mye sitting – øvelser?', author: 'spam_user', reporter: 'maritlien', reason: 'Spam eller reklame', excerpt: 'Kjøp mine kosttilskudd her → …', time: '1t siden', state: 'åpen' },
  { id: 'fr2', target: 'innlegg', thread: 'Yoga nidra vs. vanlig meditasjon?', author: 'rude_guy', reporter: 'kari_no', reason: 'Upassende eller sårende', excerpt: 'Dette er bare tull, dere aner ikke …', time: '4t siden', state: 'åpen' },
  { id: 'fr3', target: 'tråd', thread: 'Mirakelkur mot søvnløshet!', author: 'health_quack', reporter: 'didrik', reason: 'Feilinformasjon om helse', excerpt: 'Slutt med medisinene dine og bruk …', time: '1d siden', state: 'åpen' },
  { id: 'fr4', target: 'innlegg', thread: 'Et lite vindu med ro', author: 'noisy_bot', reporter: 'sara_oslo', reason: 'Spam eller reklame', excerpt: 'Følg meg for flere tips →', time: '2d siden', state: 'behandlet' },
];
const FORUM_GUIDELINES = {
  title: 'Velkommen til Sirkelen',
  intro: 'Et trygt, støttende rom. Noen enkle retningslinjer:',
  rules: [
    'Møt hverandre med vennlighet — vi er her for å støtte, ikke dømme.',
    'Trygt og privat — ingen medisinske råd som erstatter helsehjelp.',
    'Si fra hvis noe skurrer — rapporter innlegg, en moderator ser på det.',
  ],
};

/* ---------- 4 · LIVE-KURS (digitale, under Eventer) ---------- */
const LIVE_COURSES = [
  { id: 'lc1', title: 'Morgenpust – live', host: 'i3', date: '2026-06-30 08:00', dur: 30, cap: 500, signed: 214, access: 'standard', outcome: 'Mindre stress', status: 'live', recording: false, recAccess: 'standard', desc: 'Rolig morgenøkt med coherence-pust. Q&A underveis.' },
  { id: 'lc2', title: 'Yin & nervesystemet – live workshop', host: 'i6', date: '2026-07-01 19:00', dur: 45, cap: 300, signed: 142, access: 'standard', outcome: 'Indre ro', status: 'planlagt', recording: true, recAccess: 'standard', desc: 'Live yin-workshop. Lange hold som roer nervesystemet. Q&A mot slutten.' },
  { id: 'lc3', title: 'Innsovning – live nattlytt', host: 'i5', date: '2026-07-04 21:30', dur: 40, cap: 400, signed: 88, access: 'premium', outcome: 'Bedre søvn', status: 'planlagt', recording: true, recAccess: 'premium', desc: 'Yoga nidra guidet live inn i natten.' },
  { id: 'lc4', title: 'Pusten som anker – live (opptak)', host: 'i3', date: '2026-06-24 08:00', dur: 35, cap: 500, signed: 412, access: 'standard', outcome: 'Mindre stress', status: 'opptak', recording: true, recAccess: 'standard', desc: 'Forrige live-økt. Q&A oppsummert i forumet.' },
];
/* innsendte Q&A-spørsmål for live-moderering */
const LIVE_QA = [
  { id: 'q1', course: 'lc1', user: 'maritlien', text: 'Hvor ofte bør jeg gjøre coherence-pust i uka?', state: 'løftet', reacts: 12 },
  { id: 'q2', course: 'lc1', user: 'jonas_b', text: 'Merker litt svimmelhet når jeg puster dypt – er det normalt?', state: 'besvart', reacts: 8 },
  { id: 'q3', course: 'lc1', user: 'aud_92', text: 'Finnes det en kortere versjon for travle morgener?', state: 'ny', reacts: 5 },
  { id: 'q4', course: 'lc1', user: 'spam_user', text: 'Sjekk ut min nettside for billige kurs →', state: 'ny', reacts: 0 },
  { id: 'q5', course: 'lc1', user: 'henrik.dahl', text: 'Takk Ingrid, akkurat det jeg trengte i dag ♥', state: 'ny', reacts: 21 },
];
const liveStatusTone = (s) => s === 'live' ? 'aktiv' : s === 'planlagt' ? 'invitert' : s === 'opptak' ? 'muted' : 'utkast';
const liveStatusLabel = (s) => s === 'live' ? 'Live nå' : s === 'planlagt' ? 'Planlagt' : s === 'opptak' ? 'Opptak tilgjengelig' : 'Fullført';

/* ---------- 6 · VEKSTMEKANIKK-KPIer (Analytics) ---------- */
const GROWTH_KPIS = [
  { label: 'Sendte «pust» (30d)', val: '3 420', delta: '+22,4%', up: true, icon: 'gift' },
  { label: 'Delte øyeblikk (30d)', val: '1 156', delta: '+14,8%', up: true, icon: 'image' },
  { label: '«Pust sammen»-økter', val: '2 088', delta: '+9,7%', up: true, icon: 'wind' },
  { label: 'Nye brukere via deling', val: '512', delta: '+31,0%', up: true, icon: 'user-plus' },
];

const KPIS = [
  { label: 'Aktive brukere (30d)', val: '12 480', delta: '+8,2%', up: true },
  { label: 'Betalende', val: '3 215', delta: '+12,4%', up: true },
  { label: 'MRR', val: 'NOK 318k', delta: '+9,1%', up: true },
  { label: 'Konvertering', val: '6,4%', delta: '+0,7pp', up: true },
  { label: 'Fullføringsrate', val: '71%', delta: '-1,3pp', up: false },
  { label: 'Churn (mnd)', val: '3,1%', delta: '-0,4pp', up: true },
];
const TOP_SESSIONS = SESSIONS.slice().sort((a, b) => b.plays - a.plays).slice(0, 6);

Object.assign(window, {
  Icon, NOK, NAV, NAV_FLAT, GROUP_THEME, SECTION_THEME, sectionTheme, CATS, catName, LYNKURS, LYNKURS_META, INSTRUCTORS, instrName, SESSIONS, COURSES,
  SOUNDS, BREATH, SLEEP, EVENTS, COLLECTIONS, PLANS, perMonthOf, FOUNDING, PROMOS, PAYWALL, ACCESS_LEVELS, accessMeta, ORGS, SUBS, MOODS, WEARABLES,
  METRICS, PRODUCTS, USERS, ROLES, COPY_ROWS, HOME_MODULES, AI_PROMPTS, KPIS, TOP_SESSIONS,
  MOODS_SHORT, aUseState, aUseEffect, aUseRef, aUseMemo, NEWSLETTERS, NL_AUDIENCES, SUBSCRIBERS,
  COMM_KPIS, COMM_REPORTS, FORUM_CHANNELS_ADMIN, forumChName, FORUM_THREADS_ADMIN, FORUM_REPORTS, FORUM_GUIDELINES,
  LIVE_COURSES, LIVE_QA, liveStatusTone, liveStatusLabel, GROWTH_KPIS,
  t, useLang, setAdLang, getAdLang, adTranslateDOM, adInstallSweep,
});
