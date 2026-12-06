# Store listings

Copy for the Chrome Web Store and addons.mozilla.org. Paste field by field. Every claim here matches
`lib/keys.ts`, `lib/state.ts` and the privacy policy at https://seekless.ayoub3bidi.me/privacy.

The listing name comes from the manifest (`SeekLess`). "YouTube" stays out of the name and only appears
in the description, to describe what the extension works on.

## Shared description

Use this on both stores.

```text
SeekLess locks YouTube's seek bar and seek keys so you never lose your place in a long video, lecture or podcast. Play, pause and volume keep working.

Click the lock button in the player, or press Alt+Shift+L. The progress bar turns amber, and from then on nothing can move your position in the video until you unlock it.

Blocked while locked:
• ← → J L: skip back and forward, including Ctrl+← → chapter jumps
• 0–9, Home, End: jump to a percentage, the start or the end (top row and numpad, any keyboard layout)
• , and . frame steps
• Shift+N and Shift+P: next and previous video
• Clicks and drags on the progress bar, and the next and previous buttons
• Timestamp links, chapters and media keys, put back the moment they fire

Still works:
• Space and K to play and pause
• M, ↑ and ↓ for mute and volume
• F and C for fullscreen and captions
• < and > for playback speed
• Typing in search and comments, and every browser shortcut

The lock stays on across videos and tabs until you turn it off. A short "Seeking locked" hint shows in the player whenever something is blocked. You can change the shortcut in your browser's extension shortcut settings.

Privacy: SeekLess collects nothing. It asks for one permission, storage, to remember whether the lock is on, and runs only on www.youtube.com. No servers, no analytics, no account.

Free and open source (MIT): https://github.com/ayoub3bidi/seekless

Not affiliated with YouTube or Google.
```

## Chrome Web Store

### Store listing tab

| Field            | Value                                                                                                                                           |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Summary          | Comes from the manifest: "Lock YouTube's seek bar and seek keys so you never lose your place. Play, pause and volume keep working." (104 chars) |
| Description      | Shared description above                                                                                                                        |
| Category         | Productivity › Tools                                                                                                                            |
| Language         | English                                                                                                                                         |
| Store icon       | `assets/store/icon-128.png`                                                                                                                     |
| Screenshots      | `assets/store/screenshot-*.png` (1280×800)                                                                                                      |
| Small promo tile | `assets/store/promo-440x280.png`                                                                                                                |
| Official URL     | none                                                                                                                                            |
| Homepage URL     | https://seekless.ayoub3bidi.me                                                                                                                  |
| Support URL      | https://github.com/ayoub3bidi/seekless/issues                                                                                                   |

### Privacy practices tab

**Single purpose**

```text
Locks seeking in the YouTube player so accidental keys or clicks can't change your position in the video.
```

**storage justification**

```text
Stores three values on the user's device: whether seeking is locked, the label of the lock's keyboard shortcut (shown in the button's tooltip), and whether the one-time tip pointing at the lock button has been seen. Nothing is synced or sent anywhere.
```

**Host permission justification** (the content script on `*://www.youtube.com/*`)

```text
The extension has to run in YouTube's player to do its single purpose: it checks key presses and clicks to block the ones that would move the video, and puts the playback position back if something else moves it while seeking is locked. It runs on www.youtube.com only, at document start, because YouTube is a single-page app and moving from the home page to a video never reloads the page.
```

**Remote code:** No, I am not using remote code.

**Data usage:** tick none of the data types. Certify all three statements:

- I do not sell or transfer user data to third parties, outside of the approved use cases
- I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- I do not use or transfer user data to determine creditworthiness or for lending purposes

**Privacy policy URL:** https://seekless.ayoub3bidi.me/privacy

### Distribution tab

Visibility: Public. Regions: all. Then submit with **deferred publishing** to pick the launch moment.

## addons.mozilla.org

| Field                 | Value                                                                                                                                                            |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                  | SeekLess (from the manifest)                                                                                                                                     |
| Add-on URL slug       | `seekless`                                                                                                                                                       |
| Summary (≤ 250 chars) | Lock YouTube's seek bar and seek keys so you never lose your place in long videos, lectures and podcasts. Play, pause and volume keep working. Collects nothing. |
| Description           | Shared description above                                                                                                                                         |
| Categories            | Photos, Music & Videos                                                                                                                                           |
| Tags                  | youtube, video, keyboard, accessibility                                                                                                                          |
| Support email         | contact@ayoub3bidi.me                                                                                                                                            |
| Support website       | https://github.com/ayoub3bidi/seekless/issues                                                                                                                    |
| Homepage              | https://seekless.ayoub3bidi.me                                                                                                                                   |
| License               | MIT License                                                                                                                                                      |
| Privacy policy        | Paste the text from https://seekless.ayoub3bidi.me/privacy                                                                                                       |
| Screenshots           | `assets/store/screenshot-*.png`                                                                                                                                  |

**Source code:** yes, upload `seekless-<version>-sources.zip` from the GitHub release.

**Notes to reviewer**

```text
The add-on is built with WXT (Vite) and TypeScript, so the shipped files are bundled. To rebuild the exact package from the attached sources zip:

1. Node 24 and pnpm 10 (corepack enable)
2. pnpm install --frozen-lockfile
3. pnpm zip:firefox

The output is .output/seekless-<version>-firefox.zip. No remote code, no network requests, no data collection (data_collection_permissions: none). To test: open any YouTube video, press Alt+Shift+L (or click the bracket icon in the player controls), then press → or a digit key: the video does not move and a "Seeking locked" hint appears.
```
