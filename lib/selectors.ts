// Every YouTube selector lives here, so a YouTube DOM change is a one-line fix.
// Checked on youtube.com 6 Dec 2026 on a normal video and a live stream; `ad` not yet seen live.
export const SELECTORS = Object.freeze({
  player: '#movie_player',
  video: '#movie_player video',
  rightControls: '.ytp-right-controls',
  progressBar: '.ytp-progress-bar-container',
  next: '.ytp-next-button',
  prev: '.ytp-prev-button',
  volumePanel: '.ytp-volume-panel',
  ad: '#movie_player.ad-showing',
  live: '.ytp-live',
})

export type SelectorName = keyof typeof SELECTORS

const reported = new Set<SelectorName>()

/** The element, or null. A missing selector is logged once per page load and never throws. */
export function q(name: SelectorName, root: ParentNode = document): Element | null {
  const el = root.querySelector(SELECTORS[name])
  if (!el && !reported.has(name)) {
    reported.add(name)
    console.debug('[seekless] selector missing:', name)
  }
  return el
}
