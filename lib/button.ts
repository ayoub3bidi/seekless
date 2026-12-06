import { q } from './selectors'

/** The bracketed-knob glyph without its tile, drawn in currentColor. */
const glyph = (viewBox: string) =>
  `<svg viewBox="${viewBox}" width="100%" height="100%" fill="none" aria-hidden="true">` +
  '<path d="M22 32h20" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' +
  '<circle cx="32" cy="32" r="6.5" fill="currentColor"/>' +
  '<path d="M23 21h-3v22h3M41 21h3v22h-3" stroke="currentColor" stroke-width="3.5"/></svg>'

/** Tight crop for the hint pill. */
export const HINT_GLYPH = glyph('14 15 36 34')
/** Padded like YouTube's own control icons. */
const BUTTON_GLYPH = glyph('6 6 52 52')

const ID = 'seekless-btn'

/** Adds the lock button to the player controls once. False while the controls don't exist yet. */
export function ensureButton(onToggle: () => void): boolean {
  if (document.getElementById(ID)) return true
  const controls = q('rightControls')
  if (!controls) return false
  const button = document.createElement('button')
  button.id = ID
  button.className = 'ytp-button'
  button.innerHTML = BUTTON_GLYPH
  button.addEventListener('click', (e) => {
    e.stopPropagation() // the player would take it as play/pause
    onToggle()
  })
  controls.prepend(button)
  return true
}

export function updateButton(locked: boolean, shortcut: string) {
  const button = document.getElementById(ID)
  if (!button) return
  const label = locked ? 'Unlock seeking' : 'Lock seeking'
  button.setAttribute('aria-pressed', String(locked))
  button.setAttribute('aria-label', label)
  button.title = shortcut ? `${label} (${shortcut})` : label
}
