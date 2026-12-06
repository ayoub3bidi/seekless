import { HINT_GLYPH } from './button'
import { q } from './selectors'

const SHOW_MS = 1200
const MIN_GAP_MS = 2000

let lastShown = -Infinity
let timer: ReturnType<typeof setTimeout> | undefined

/** "Seeking locked" pill inside the player, so it shows in fullscreen. Throttled for key repeat. */
export function showHint(shortcut: string) {
  const now = Date.now()
  if (now - lastShown < MIN_GAP_MS) return
  const player = q('player')
  if (!player) return
  lastShown = now

  let hint = player.querySelector<HTMLElement>('#seekless-hint')
  if (!hint) {
    hint = document.createElement('div')
    hint.id = 'seekless-hint'
    hint.setAttribute('role', 'status')
    hint.setAttribute('aria-live', 'polite')
    hint.dir = browser.i18n.getMessage('@@bidi_dir')
    player.append(hint)
  }
  const text = document.createElement('span')
  const label = browser.i18n.getMessage('seekingLocked')
  text.textContent = shortcut ? `${label} · ${shortcut}` : label
  hint.replaceChildren(HINT_GLYPH(), text)

  hint.classList.add('seekless-on')
  clearTimeout(timer)
  timer = setTimeout(() => hint.classList.remove('seekless-on'), SHOW_MS)
}
