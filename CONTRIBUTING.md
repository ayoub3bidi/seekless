# Contributing to SeekLess

Thanks for helping. SeekLess is a small side project, maintained on a best-effort basis, so focused issues and small pull requests get the quickest answer.

## What helps most

- **YouTube changed something.** The lock button is gone, or a seek gets through while locked. Use the "YouTube broke SeekLess" issue form. Every YouTube selector lives in [lib/selectors.ts](lib/selectors.ts), so the fix is usually one line there. Update the date in its header comment when you check them.
- **A key that should or shouldn't be blocked.** The rules are in [lib/keys.ts](lib/keys.ts), with tests in [tests/keys.test.ts](tests/keys.test.ts). Include your keyboard layout and browser.
- **Translation fixes or a new language.** Use the translation issue form, or open a pull request against `public/_locales/` (extension) and `site/src/i18n/` (website).
- **Bugs.** Use the bug report form, with your browser and SeekLess version.

Before starting on a new feature, please open an issue first. SeekLess does one thing on purpose: it works on `www.youtube.com` only (no Shorts, embeds, `music.youtube.com` or `m.youtube.com`) and has no settings page, so it's worth agreeing on scope before you write code.

## Development

You need Node 24 and pnpm 10 (`corepack enable` picks the exact pnpm version).

```sh
pnpm install
pnpm dev           # Chrome with the extension loaded, reloads on change
pnpm dev:firefox   # same for Firefox
pnpm check         # lint, typecheck, tests, both builds
```

The website lives in `site/` and has its own `pnpm install`, `pnpm preview`, `pnpm lint` and `pnpm test`.

## Pull requests

- One change per pull request, with a short description of what and why.
- `pnpm check` must pass. CI runs the same checks.
- Code is formatted and linted with Biome (`pnpm format` fixes most issues).
- Changes to the key rules (`lib/keys.ts`) or the seek guard (`lib/guard.ts`) need a test in `tests/`.
- If a change adds a permission, stores something new or sends any data off the device, update the privacy policy (`site/src/pages/privacy-copy.tsx`) and `store/listing.md` in the same pull request.
- For UI changes, add a screenshot in English and Arabic (RTL).

## Code of conduct

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md). By taking part, you agree to uphold it.
