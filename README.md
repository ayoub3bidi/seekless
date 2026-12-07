<p align="center">
  <img src="site/public/favicon.svg" width="96" height="96" alt="SeekLess icon: a playhead held in place by two brackets">
</p>

<h1 align="center">SeekLess</h1>

<p align="center">
  Lock YouTube's seek bar and seek keys so you never lose your place. Play, pause and volume keep working.
</p>

<p align="center">
  <img src="store/demo.gif" width="720" alt="With SeekLess locked, arrow keys, number keys and clicks on the progress bar leave the video where it was, while Space still pauses it">
</p>

## Install

- **Chrome:** [Chrome Web Store](https://chromewebstore.google.com/detail/seekless/jgjheoeegpiafodjjaoadammllkhkcdg)
- **Firefox:** [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/seekless/)
- **From a release:** download the zip for your browser from [Releases](https://github.com/ayoub3bidi/seekless/releases). In Chrome, unzip it, open `chrome://extensions`, turn on Developer mode and choose **Load unpacked**.

## How to use

Open any YouTube video. The lock button sits in the player controls, next to captions and settings. Click it, or press **Alt+Shift+L**: the button and the progress bar turn amber, and your position in the video stays put until you unlock.

The lock is one switch for every tab. It stays on across videos until you turn it off.

To change the shortcut, go to `chrome://extensions/shortcuts` in Chrome, or **Manage Extension Shortcuts** in the gear menu of `about:addons` in Firefox.

## What's blocked

While locked:

- `←` `→` `J` `L`: skip back and forward, including `Ctrl+←` `Ctrl+→` chapter jumps
- `0`–`9`, `Home`, `End`: jump to a percentage, the start or the end (top row and numpad, any keyboard layout)
- `,` `.`: frame steps
- `Shift+N` `Shift+P`: next and previous video
- Clicks, drags and taps on the progress bar, and the next and previous buttons
- Timestamp links, the chapters panel, media keys and the browser's media controls: put back the moment they fire

A short "Seeking locked" hint shows in the player whenever something is blocked.

## What's never blocked

- `Space` `K` play and pause, `M` `↑` `↓` mute and volume, `F` fullscreen, `C` captions, `<` `>` speed
- Typing in search, comments or any other text field
- The volume slider's own keys
- Browser shortcuts: anything with `Ctrl` (except the chapter jumps), `Alt` or `Cmd`

## How it works

SeekLess stops a seek in two layers.

1. **Input blocking.** Capture-phase `keydown` and pointer listeners on `window`, registered at `document_start`, see every key and click before YouTube does. A seek key or a click on the progress bar is dropped right there, so the video never moves and nothing flickers. This catches almost everything.
2. **Seek guard.** For seeks that don't come from a key or a click on the bar (timestamp links, chapters, media keys), a listener on the `<video>` element notices the jump and puts the playback position back. It leaves alone the seeks YouTube makes itself: ads, live streams, loop restarts, small gap skips while buffering, and resuming where you left off.

The key rules ([lib/keys.ts](lib/keys.ts)) and the guard's decision ([lib/guard.ts](lib/guard.ts)) are pure functions with unit tests. Every YouTube selector lives in one file, [lib/selectors.ts](lib/selectors.ts).

## Privacy

SeekLess collects nothing. It stores whether the lock is on, the shortcut label and whether you've seen the first-run tip, in your own browser. It asks for one permission, `storage`, and runs only on `www.youtube.com`. The full policy is at [seekless.ayoub3bidi.me/privacy](https://seekless.ayoub3bidi.me/privacy).

## Limitations

- Works on `www.youtube.com` only: not on Shorts, embedded players on other sites, `music.youtube.com` or `m.youtube.com`.
- YouTube changes its player from time to time. If the button disappears, the lock still works through the shortcut; please [open an issue](https://github.com/ayoub3bidi/seekless/issues).

## Build from source

| Path | What's in it |
| --- | --- |
| _root_ | The extension (WXT, TypeScript). |
| `site/` | The website: landing, privacy and welcome pages. Built with React and Tailwind, prerendered to static HTML, and deployed to Cloudflare. |

### Extension

You need Node 24 and pnpm 10.

```sh
pnpm install
pnpm dev            # opens Chrome with the extension loaded
pnpm dev:firefox    # same in Firefox
pnpm check          # lint, typecheck, test, build for Chrome and Firefox
pnpm zip            # store zip in .output/ (zip:firefox for Firefox + sources)
pnpm icons          # regenerate public/icon/ after changing scripts/icons.ts
```

Pushing a `v*` tag that matches `package.json`'s version builds the zips and attaches them to a GitHub release.

### Website

```sh
cd site
pnpm install
pnpm preview   # build, then serve on http://localhost:4321
pnpm lint      # Biome
pnpm test      # checks the built pages (run `pnpm build` first)
```

Pushes to `main` that touch `site/` deploy the site automatically once lint, build and tests pass.

## Contributing

Bug reports, YouTube breakages and translation fixes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) to get started, [SUPPORT.md](SUPPORT.md) for help, and [SECURITY.md](SECURITY.md) to report a vulnerability privately.

## License

[MIT](LICENSE) © 2026 Ayoub Abidi. Not affiliated with YouTube or Google. This is a side project, maintained on a best-effort basis: issues and fixes are welcome, but replies may take a while.
