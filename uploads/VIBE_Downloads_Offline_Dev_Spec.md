# VIBE — Downloads and Offline Use

«Nedlastet» in Bibliotek. Developer specification.

4 December 2026 · Version 1.0 · Confidential · Builds on «Content Lock at Launch» (30 Nov 2026), «Background Playback» and «Listening Format». Design prototype: «Vibe Final Offline», tweak «Nedlasting». Questions: Didrik Angell.

## 1. What this is

Members can download sessions, courses and sounds to their phone and use them without a connection, the way Spotify and YouTube do it. There is a download button on everything that can be played, a third tab «Nedlastet» in Bibliotek, and the app keeps working when the phone is offline.

It is more than a download button. Four things have to be true:

- **The app works offline:** Start-up, the signed-in state and Bibliotek must work with no network. Today they depend on it.
- **Offline plays count:** Fagpersonene are paid by listening time. A session played on a plane must count like any other.
- **Downloads follow the membership:** A download is only usable while the person is a member. The app checks this when it is online and locks the downloads if it has not been online for 30 days.
- **Video is big:** A long video can be hundreds of megabytes. Video needs a smaller download version, a size shown up front, and Wi-Fi by default.

> The membership screen already promises «Ubegrensede nedlastinger». This spec delivers that promise. Recommended order: audio first, video right after (D8).

## 2. What can be downloaded

| Content                    | What is stored on the phone                                                                        | Notes                                                                                                                                      |
|-------------------------------|-------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------|
| Listening session, meditation | The voice file, the image and the text. Background music and nature sounds are stored once and shared | Plays offline in the variant the member chose last                                                                                            |
| Video session                 | The download version of the video, subtitles, the image and the text                                  | Quality Standard or Høy (section 4.4)                                                                                                         |
| Course or series              | The course page and every lesson                                                                      | One button for the whole course, and one per lesson. New lessons added later are downloaded automatically when the whole course is downloaded |
| Søvnreise                     | The audio file, the image and the text                                                                |                                                                                                                                               |
| Lydlandskap                   | The audio file and the image                                                                          | Loops as it does online                                                                                                                       |
| Recording of a live session   | As a video session                                                                                    |                                                                                                                                               |
| Pusteteknikk                  | Nothing to download                                                                                   | Must always work offline. S0 confirms what it needs today                                                                                     |

- Not downloadable: Innblikk clips, live sessions while they are live, and Veiviseren.
- An admin switch «Kan lastes ned» on each content item, on by default, for the cases where rights do not allow it.

## 3. Rules

| Rule         | What applies                                                                                                                               |
|-----------------|-----------------------------------------------------------------------------------------------------------------------------------------------|
| Who             | Members, including an active gift pass. Anyone else who taps the button meets the membership gate from the content-lock spec                  |
| Network         | Wi-Fi only by default. A setting allows mobile data                                                                                           |
| Device          | A download lives on the phone it was made on. It does not follow the account to another phone. Up to 3 devices per account can hold downloads |
| Licence         | The app must be online at least once every 30 days. After that the downloads are locked until it is online again                              |
| Membership ends | Downloads are locked as soon as the app learns it. They are kept for 30 days in case the person comes back, then deleted                      |
| Sign-out        | Downloads are deleted, after a warning                                                                                                        |
| Space           | A download does not start if it would leave the phone with less than 500 MB free                                                              |
| Files           | Stay inside the app. They cannot be opened, shared or exported from outside it                                                                |

## 4. What the member sees

### 4.1 The download button

One component, used everywhere, with these states:

| State          | Shows                                                   | A tap does                                         |
|-------------------|------------------------------------------------------------|-------------------------------------------------------|
| Not downloaded    | The download symbol                                        | Starts or queues the download                         |
| Queued            | «I kø»                                                     | Removes it from the queue                             |
| Waiting for Wi-Fi | «Venter på Wi-Fi»                                          | Offers to download now on mobile data, this once      |
| Downloading       | Progress as a ring or bar, with percent for screen readers | Cancels, after a confirmation for large files         |
| Downloaded        | The downloaded mark                                        | Asks «Fjern nedlastingen?»                            |
| Failed            | A retry mark and the short error line                      | Tries again                                           |
| Locked            | A lock on the downloaded mark                              | Explains why: needs a connection, or needs membership |

### 4.2 Where the button sits

- **Session page, video and listening:** Beside favourite and share.
- **Course page:** «Last ned hele kurset» by the main button, and one button on each row under «Øktene». The course button shows «5 av 7 økter lastet ned» while it is partial.
- **Players:** In the listening player, the sound player and the sleep player, beside favourite.
- **Bibliotek:** On every row in Favoritter and Historikk.
- **Cards on Hjem, Utforsk and in lists:** No button. Only a small downloaded mark on items that are on the phone.

### 4.3 The «Nedlastet» tab in Bibliotek

- A third tab between Favoritter and Historikk. The four shortcuts and the filter chips work as on the other tabs.
- At the top, one line: how much space the downloads use and how many there are. Tapping it opens the settings in 4.4.
- Downloads in progress are listed first, with progress. Then the finished ones, newest first.
- A course is one row with its lesson count. Tapping it opens the course page.
- Each row can be removed. Removing a download never removes the favourite.
- Empty state with one line of explanation (section 10).

### 4.4 Settings: «Nedlastinger»

Opened from the line at the top of the tab, and from Meg.

| Setting                       | Choices                                                       | Default  |
|----------------------------------|------------------------------------------------------------------|-------------|
| «Last ned kun på Wi-Fi»          | On, off                                                          | On          |
| «Videokvalitet»                  | Standard (smaller files), Høy (takes more space)                 | Standard    |
| «Last ned favoritter automatisk» | On, off. When on, a new favourite is queued under the same rules | Off         |
| «Lagring»                        | Space used by VIBE and free space on the phone                   |             |
| «Slett alle nedlastinger»        | With a confirmation                                              |             |

### 4.5 When the phone is offline

- A calm line at the top of the app says so (section 10). No error pop-ups and no endless spinners.
- If the app is started offline, it opens on Bibliotek, tab «Nedlastet».
- Downloaded content plays exactly as online, including background playback, the lock screen and Lyttetid.
- Content that is not downloaded is shown with «Krever nett» and cannot be started.
- Parts of the app that need the network show a short offline message with a button to the downloads.
- The person stays signed in. Favourites, progress and plays made offline are kept and sent later (section 7).

### 4.6 Large files

- When a download is larger than 200 MB, the size is shown and the person confirms before it starts.

## 5. How it works in the app

- **One download manager:** One module owns everything: the queue, the state of every download in SQLite, and the files. No screen talks to the file system itself.
- **One source rule:** Before anything is played, the player asks the manager. If the file is complete and the licence is valid, it plays the local file, also when the phone is online. Otherwise it streams as today.
- **Queue:** One download at a time. The queue survives a restart. A lost connection pauses and resumes. Three tries with growing waits, then Failed.
- **Storage:** In the app's document storage, not in the cache, because the system may empty the cache. File names carry no titles. Files are kept out of iCloud and Google backup.
- **A snapshot:** With each download the app stores what it needs to show it offline: title, professional, length, image, text, lesson list and version.
- **Whole files only:** The server gives the size of each file, and a checksum where it has one. A file is only marked Downloaded when it matches.
- **Updates:** When the server says a file has a new version, it is downloaded again on Wi-Fi. The old one is used until the new one is complete.
- **Licence:** The date the licence runs to is the last successful check plus 30 days. If the phone's clock is earlier than the last time the server was seen, the downloads are locked until the app is online.

### 5.1 What Expo gives us (checked against the SDK 56 documentation)

- File.createDownloadTask gives progress, pause and resume, and a state that can be saved and continued later.
- On iOS the transfer may continue after the app is suspended. The task is not restored if the app is killed, so on every start the manager compares the files on disk with what it expects and continues or restarts.
- On Android the documentation does not promise that a download continues in the background. Assume it runs while the app is open, and report in S0 what happens in practice. Do not add a native module without asking.
- Paths.document is safe from deletion by the system, Paths.cache is not. Paths.availableDiskSpace gives the free space.
- The documentation does not say how to keep files out of backup. Find out in S0.

## 6. Backend

### 6.1 The download manifest

```
POST /v1/downloads/{contentId}        body: { deviceId, quality }
200 {
  "version": 7,
  "files": [ { "role": "video", "url": "<short-lived address>",
               "bytes": 412000000, "checksum": "..." },
             { "role": "subtitle", ... }, { "role": "image", ... } ],
  "snapshot": { title, professional, duration, text, lessons }
}
403 { "state": "needs_membership" }     409 { "reason": "device_limit" }
```

- Runs the access rule from the content-lock spec. Members only.
- Roles: video, voice, audio, background, subtitle, image.
- Addresses are short-lived. When a download is resumed after the address has expired, the app asks for the manifest again and continues from where it stopped. Confirm in S0 that ranged requests work with our R2 addresses.
- For a course: one call that returns the lesson ids and versions, so the app can queue them and notice new lessons.

### 6.2 The check

```
POST /v1/downloads/check      body: { deviceId, items: [ { contentId, version } ] }
200 { serverTime, entitlement, items: [ { contentId, state } ] }
     state: ok | update | removed | locked
```

- One call when the app starts or comes to the foreground with a connection. It renews the licence, and tells the app what to update, remove or lock.

### 6.3 A download version of each video

- Report in S0 the format, bitrate and size of the videos we have, with the largest ones named.
- Recommended: one smaller version per video, made when the video is uploaded and once for the existing ones. Around 720p at 1.5 Mbit/s, where a 44-minute video is roughly 500 MB. «Høy» is the version the app streams today.
- If the files we have are already that small, skip this and say so.

### 6.4 Devices and records

- The server keeps which device holds which download: user, device, content, version, bytes, time. This gives support, statistics and the 3-device limit.
- Removing a download tells the server, now or when the phone is next online.
- Admin: the «Kan lastes ned» switch, and download counts next to the play statistics.

## 7. Counting what happens offline

This decides whether fagpersonene are paid correctly. Treat it as part of the feature, not as a follow-up.

- A play made offline is stored on the phone with the same fields as an online play, plus its own unique id, its start and end time, and a mark that it was offline.
- When the phone is online the plays are sent in order. The server accepts each id once, so a retry never counts twice.
- The server accepts offline plays up to 35 days old. Older ones are dropped and logged.
- Whether the play was by a paying member is decided from the membership at the time of the play, not at the time it arrives.
- The daily and repeat limits are applied by the date of the play.
- A play that arrives after its month has been approved is credited in the open month (D6).
- «Din tid med VIBE» counts the play at once on the phone and is corrected against the server on the next sync.
- Favourites, saved position, finished lessons and «Likte du økten?» are queued and sent the same way.

## 8. Together with the content lock

- The download endpoint uses the same access rule as playback. A person who is not a member meets the membership gate with the line «Nedlasting er en del av medlemskapet.»
- Free items that a registered person may play are not downloadable for them (D1).
- When the membership or a gift pass ends, downloads go to Locked. When the person becomes a member again within 30 days, they unlock without downloading again.
- If the content-lock endpoints are not live yet, say so in S0. This feature needs the entitlement check.

## 9. Edge cases

| Situation                                                 | What happens                                                                                               |
|--------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------|
| The connection drops during a download                       | It pauses and continues when the connection is back                                                           |
| The app is killed during a download                          | On the next start the manager checks the file and continues or restarts                                       |
| The phone runs out of space                                  | The download stops with a clear message. Partial files are removed                                            |
| The same lesson is downloaded alone and as part of a course  | It is stored once. It stays as long as one of the two wants it                                                |
| The content is updated                                       | Downloaded again on Wi-Fi, silently                                                                           |
| The content is unpublished or «Kan lastes ned» is turned off | Removed at the next check, with one line telling the person                                                   |
| The clock on the phone is set back                           | Downloads are locked until the app has been online                                                            |
| The sign-in token expires while offline                      | The person stays signed in. It is renewed when the phone is online. No network is never treated as signed out |
| First start after install with no network                    | Sign-in needs a connection. The app says so plainly                                                           |
| The app is reinstalled                                       | The downloads are gone. The server's record is cleaned at the next check                                      |
| A background sound was never downloaded                      | The voice plays. The sound is shown as unavailable offline, as in the Listening Format spec                   |
| A fourth device tries to download                            | A message says the limit is reached and where to remove a device                                              |

## 10. Texts

Use the Norwegian exactly as written. Malin approves copy.

| Norwegian                                                               | English                                                               | Where               |
|----------------------------------------------------------------------------|--------------------------------------------------------------------------|------------------------|
| Last ned                                                                   | Download                                                                 | Button                 |
| I kø                                                                    | Queued                                                                   | Button state           |
| Venter på Wi-Fi                                                            | Waiting for Wi-Fi                                                        | Button state           |
| Laster ned …                                                               | Downloading…                                                             | Button state           |
| Lastet ned                                                                 | Downloaded                                                               | Button state           |
| Nedlastingen feilet. Prøv igjen.                                           | The download failed. Try again.                                          | Button state           |
| Last ned hele kurset                                                       | Download the whole course                                                | Course page            |
| {n} av {m} økter lastet ned                                                | {n} of {m} sessions downloaded                                           | Course page, tab       |
| Fjern nedlastingen?                                                        | Remove the download?                                                     | Confirmation           |
| Den blir liggende i biblioteket, men trenger nett for å spilles av.        | It stays in your library, but needs a connection to play.                | Confirmation           |
| Nedlastet                                                                  | Downloaded                                                               | Tab in Bibliotek       |
| {x} brukt · {n} nedlastinger                                               | {x} used · {n} downloads                                                 | Top of the tab         |
| Ingen nedlastinger ennå                                                    | No downloads yet                                                         | Empty tab              |
| Last ned økter, kurs og lyd, så har du dem med deg uten nett.              | Download sessions, courses and sounds to have them with you offline.     | Empty tab              |
| Du er uten nett. Nedlastingene dine virker som vanlig.                     | You're offline. Your downloads work as usual.                            | Offline line           |
| Krever nett                                                                | Needs a connection                                                       | Content not downloaded |
| Gå til nedlastinger                                                        | Go to downloads                                                          | Offline button         |
| Denne er {x}. Vil du laste den ned?                                        | This one is {x}. Download it?                                            | Large file             |
| Det er ikke nok plass på telefonen. Frigjør plass og prøv igjen.           | There is not enough space on the phone. Free up space and try again.     | No space               |
| Koble til nett for å fortsette å bruke nedlastingene dine.                 | Connect to the internet to keep using your downloads.                    | Licence ran out        |
| Nedlastingene dine venter på deg. Bli medlem igjen for å bruke dem.        | Your downloads are waiting for you. Become a member again to use them.   | Membership ended       |
| Nedlasting er en del av medlemskapet.                                      | Downloads are part of the membership.                                    | Membership gate        |
| Logger du ut, slettes nedlastingene fra denne telefonen.                   | Signing out deletes the downloads from this phone.                       | Sign-out warning       |
| Slette alle nedlastinger? Du kan laste dem ned igjen når som helst.        | Delete all downloads? You can download them again at any time.           | Settings               |
| {tittel} er ikke lenger tilgjengelig og er fjernet fra nedlastingene dine. | {title} is no longer available and has been removed from your downloads. | Removed content        |
| Nedlastinger                                                               | Downloads                                                                | Settings, title        |
| Last ned kun på Wi-Fi                                                      | Download on Wi-Fi only                                                   | Settings               |
| Videokvalitet                                                              | Video quality                                                            | Settings               |
| Standard · mindre filer                                                    | Standard · smaller files                                                 | Settings               |
| Høy · tar mer plass                                                        | High · takes more space                                                  | Settings               |
| Last ned favoritter automatisk                                             | Download favourites automatically                                        | Settings               |
| Lagring                                                                    | Storage                                                                  | Settings               |
| Slett alle nedlastinger                                                    | Delete all downloads                                                     | Settings               |

## 11. Decisions

| #   | Question                                            | Status                                                                                                                                                        |
|--------|--------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| D1  | Who may download?                                      | Recommended: members only. It is a promised membership benefit and a reason to become a member                                                                   |
| D2  | How long may the app be offline before downloads lock? | Recommended: 30 days                                                                                                                                             |
| D3  | How many devices per account?                          | Recommended: 3                                                                                                                                                   |
| D4  | Should favourites download automatically?              | Recommended: a setting, off by default. Automatic download of long videos fills the phone without the person choosing it                                         |
| D5  | A smaller download version of each video               | Recommended, if S0 shows the files are large. Yash proposes after S0                                                                                             |
| D6  | A play that arrives after its month is approved        | Recommended: credited in the open month. Håkon confirms against the settlement model                                                                             |
| D7  | Rights and protection                                  | Open. Files are protected by the app's private storage and the licence check, not by encryption. Confirm that the agreements with fagpersonene cover offline use |
| D8  | Order of delivery                                      | Recommended: audio first (S2, S3), then video and courses (S4)                                                                                                   |
| D9  | Name of the tab                                        | «Nedlastet», as in the design prototype. The settings page is «Nedlastinger»                                                                                     |

## 12. Build order

Work on main. Stop after each step for a test on a physical device, with flight mode.

| Step  | Scope                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Stop and report                                      |
|----------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------|
| S0    | No code. Report: (1) how audio and video are stored and delivered today, with format, bitrate and the largest file sizes, (2) what the app does with no network today, screen by screen, (3) whether a failed token refresh offline signs the person out, (4) what a breathing exercise needs from the network, (5) how plays are sent and whether they can be queued, (6) whether ranged requests work with our R2 addresses, (7) a small test of what happens to a download when the app goes to the background and when it is killed, on iPhone and Android, (8) how to keep files out of backup, (9) whether the content-lock endpoints are live, (10) an estimate in working days per step | The ten answers, and what in this spec you would change |
| S1    | Backend: manifest, check, devices and records, the admin switch, offline plays accepted with their own id and time. The video download version if S0 calls for it                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | API tests T1 to T5                                      |
| S2    | App: the download manager, the button with all states, audio content (listening sessions, søvnreiser, lydlandskap), the «Nedlastet» tab, settings and storage                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Device tests T6 to T14                                  |
| S3    | App: offline use. Start with no network, the offline line, «Krever nett», staying signed in, the offline queue for plays, favourites and progress                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Device tests T15 to T21, in flight mode                 |
| S4    | Video sessions and courses: whole course, per lesson, new lessons, quality, the size confirmation                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Device tests T22 to T26                                 |
| S5    | Licence, membership end, sign-out, device limit, automatic download of favourites, the edge cases in section 9                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Device tests T27 to T32                                 |

## 13. Test checklist

| #    | Do this                                                                        | Expected                                                                                    |
|---------|-----------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------|
| T1   | Ask for a manifest as a member                                                    | Files with sizes and short-lived addresses                                                     |
| T2   | Ask as a registered person who is not a member                                    | 403 with needs_membership                                                                      |
| T3   | Ask from a fourth device                                                          | 409 with device_limit                                                                          |
| T4   | Send the same offline play twice                                                  | Counted once                                                                                   |
| T5   | Send an offline play dated 40 days ago                                            | Dropped and logged                                                                             |
| T6   | Download a listening session on Wi-Fi                                             | Progress, then Downloaded. It is in the «Nedlastet» tab                                        |
| T7   | Play it with Wi-Fi on                                                             | It plays from the phone. No network traffic for the audio                                      |
| T8   | Start a download, then turn Wi-Fi off with mobile data on                         | «Venter på Wi-Fi». It continues when Wi-Fi is back                                             |
| T9   | Turn off «Last ned kun på Wi-Fi»                                                  | It continues on mobile data                                                                    |
| T10  | Queue three downloads                                                             | One at a time, the others show «I kø»                                                          |
| T11  | Close the app completely during a download and open it again                      | It continues or restarts. No broken file is marked Downloaded                                  |
| T12  | Remove a download that is also a favourite                                        | Gone from «Nedlastet», still in Favoritter                                                     |
| T13  | Open settings                                                                     | Space used matches the files. «Slett alle nedlastinger» empties the tab                        |
| T14  | Download a lydlandskap and play it for longer than one loop                       | It loops without a gap, as online                                                              |
| T15  | Start the app in flight mode                                                      | It opens on Bibliotek, «Nedlastet», with the offline line. Still signed in                     |
| T16  | Play a downloaded session in flight mode, lock the phone                          | It keeps playing. Lock-screen controls work                                                    |
| T17  | Tap content that is not downloaded, in flight mode                                | «Krever nett». Nothing spins forever                                                           |
| T18  | Open Hjem, Utforsk and Live in flight mode                                        | A short offline message with «Gå til nedlastinger»                                             |
| T19  | Play two sessions in flight mode, then go online                                  | Both plays reach the server once, with their own times. «Din tid med VIBE» is right            |
| T20  | Favourite something in flight mode, then go online                                | The favourite is on the server                                                                 |
| T21  | Stay in flight mode past the sign-in token's lifetime                             | Still signed in. Renewed when online                                                           |
| T22  | Download a 44-minute video on Standard                                            | The size is shown first. It plays offline with subtitles                                       |
| T23  | Tap «Last ned hele kurset»                                                        | All lessons queue. The button shows the count while it runs                                    |
| T24  | Add a lesson to that course in the admin                                          | It downloads by itself on Wi-Fi                                                                |
| T25  | Download one lesson alone, then the whole course, then remove the course download | The single lesson is still there                                                               |
| T26  | Fill the phone until less than 500 MB is free, then download                      | It does not start. The space message is shown                                                  |
| T27  | Set the licence date to the past in a test build                                  | Downloads are locked with the connect message. They unlock after one online check              |
| T28  | End the membership                                                                | Downloads are locked with the membership message. Renew: they unlock without downloading again |
| T29  | Sign out                                                                          | The warning is shown. The files are gone from the phone                                        |
| T30  | Unpublish a downloaded session                                                    | Removed at the next check, with the message                                                    |
| T31  | Set the phone's clock back two days while offline                                 | Downloads are locked until online                                                              |
| T32  | Look for the files in the Files app and in a backup                               | Not visible, not included                                                                      |
