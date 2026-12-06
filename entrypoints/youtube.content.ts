export default defineContentScript({
  // The whole site, not just /watch: YouTube is an SPA, so opening a video never reloads the page.
  matches: ['*://www.youtube.com/*'],
  runAt: 'document_start',
  allFrames: false,
  main() {
    console.debug('[seekless] loaded', location.pathname)
    window.addEventListener('yt-navigate-finish', () =>
      console.debug('[seekless] navigate', location.pathname),
    )
  },
})
