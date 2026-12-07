# Security policy

## Supported versions

Only the latest release, as published on the Chrome Web Store and Firefox Add-ons, receives fixes.

## Reporting a vulnerability

Please report security issues privately, not in a public issue:

- through GitHub's [private vulnerability reporting](https://github.com/ayoub3bidi/seekless/security/advisories/new), or
- by email to contact@ayoub3bidi.me.

Include what you found, how to reproduce it, and which browser and SeekLess version you used. You'll get a reply within a week. Once a fix is released, the report can be credited in the release notes if you wish.

SeekLess has no server, account, analytics or network requests. The relevant surface is the extension itself: its one permission (`storage`), the content script that runs on `www.youtube.com`, and the background worker that toggles the lock, as described in the [privacy policy](https://seekless.ayoub3bidi.me/privacy).
