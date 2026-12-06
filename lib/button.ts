import { q } from './selectors'

/** The bracketed-knob glyph without its tile, drawn in currentColor. Parsed, not innerHTML: AMO flags it. */
const glyph = (viewBox: string, size: string) => () =>
  new DOMParser().parseFromString(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${size}" height="${size}" fill="none" aria-hidden="true">` +
      '<path d="M22 32h20" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="32" cy="32" r="6.5" fill="currentColor"/>' +
      '<path d="M23 21h-3v22h3M41 21h3v22h-3" stroke="currentColor" stroke-width="3.5"/></svg>',
    'image/svg+xml',
  ).documentElement

/** Tight crop for the hint pill. */
export const HINT_GLYPH = glyph('14 15 36 34', '100%')
/** 24 px like YouTube's own control icons: its player CSS pads every control svg around that size. */
const BUTTON_GLYPH = glyph('15 15 34 34', '24')

export const BUTTON_ID = 'seekless-btn'

/** Adds the lock button to the player controls once. False while the controls don't exist yet. */
export function ensureButton(onToggle: () => void): boolean {
  if (document.getElementById(BUTTON_ID)) return true
  const controls = q('rightControls')
  if (!controls) return false
  const button = document.createElement('button')
  button.id = BUTTON_ID
  button.className = 'ytp-button'
  button.append(BUTTON_GLYPH())
  button.addEventListener('click', (e) => {
    e.stopPropagation() // the player would take it as play/pause
    onToggle()
  })
  controls.prepend(button)
  return true
}

export function updateButton(locked: boolean, shortcut: string) {
  const button = document.getElementById(BUTTON_ID)
  if (!button) return
  const label = browser.i18n.getMessage(locked ? 'unlockSeeking' : 'lockSeeking')
  button.setAttribute('aria-pressed', String(locked))
  button.setAttribute('aria-label', label)
  button.title = shortcut ? `${label} (${shortcut})` : label
}
