<p align="center">
  <img src="site/public/favicon.svg" width="96" height="96" alt="SeekLess icon: a playhead held in place by two brackets">
</p>

<h1 align="center">SeekLess</h1>

<p align="center">
  Lock YouTube's seek bar and seek keys so you never lose your place. Play, pause and volume keep working.
</p>

## What it does

SeekLess adds a lock button to the YouTube player. While it's on, nothing can move your position in the video: no stray arrow or number key, no click on the progress bar, no timestamp link, no media key. Play/pause, volume, captions and fullscreen still work. It's made for long videos, lectures and podcasts.

## Privacy

SeekLess collects nothing. It stores whether the lock is on, in your own browser, and asks for one permission: `storage`. The full policy is at [seekless.ayoub3bidi.me/privacy](https://seekless.ayoub3bidi.me/privacy).

## Repository layout

| Path | What's in it |
| --- | --- |
| `site/` | The website: a landing page and a privacy policy. It's built with React and Tailwind, prerendered to static HTML, and deployed to Cloudflare. |
| _root_ | The extension (WXT, TypeScript). Not released yet. |

### Run the extension locally

You need Node 24 and pnpm 10.

```sh
pnpm install
pnpm dev       # opens Chrome with the extension loaded
pnpm check     # lint, typecheck, test, build
pnpm icons     # regenerate public/icon/ after changing scripts/icons.ts
```

To try a build unpacked: `pnpm build`, then load `.output/chrome-mv3` from `chrome://extensions` with Developer mode on.

### Run the website locally

You need Node 24 and pnpm 10.

```sh
cd site
pnpm install
pnpm preview   # build, then serve on http://localhost:4321
pnpm lint      # Biome
pnpm test      # checks the built pages (run `pnpm build` first)
```

Pushes to `main` that touch `site/` deploy the site automatically once lint, build and tests pass.

## License

[MIT](LICENSE) © 2026 Ayoub Abidi. Not affiliated with YouTube or Google. This is a side project, maintained on a best-effort basis.
