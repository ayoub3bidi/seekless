import { BUTTON_ID, HINT_GLYPH } from './button'
import { q } from './selectors'

const ID = 'seekless-coach'
/** Distance from the bubble's right edge to the middle of its arrow, as drawn in player.css. */
const ARROW_INSET = 24
/** Clicks on the tip must not reach the player, which would take them as play/pause. */
const SWALLOW = ['pointerdown', 'mousedown', 'click', 'dblclick']

let resize: ResizeObserver | undefined

/**
 * One-time tip inside the player, with its arrow on the lock button and a pulse around the button.
 * Inside the player so it shows in fullscreen; player.css hides it whenever the controls are hidden.
 */
export function showCoach(shortcut: string, onDismiss: () => void) {
  const player = q('player')
  const button = document.getElementById(BUTTON_ID)
  if (!player || !button || document.getElementById(ID)) return

  const coach = document.createElement('div')
  coach.id = ID
  coach.setAttribute('role', 'note')
  coach.dir = browser.i18n.getMessage('@@bidi_dir')
  const text = document.createElement('span')
  text.textContent = `${browser.i18n.getMessage('coachTip')} `
  if (shortcut) {
    const kbd = document.createElement('kbd')
    kbd.dir = 'ltr' // a shortcut reads left to right even inside Arabic text
    kbd.textContent = shortcut
    text.append(kbd)
  }
  const ok = document.createElement('button')
  ok.type = 'button'
  ok.textContent = browser.i18n.getMessage('coachDismiss')
  ok.addEventListener('click', onDismiss)
  coach.append(HINT_GLYPH(), text, ok)
  for (const type of SWALLOW) coach.addEventListener(type, (e) => e.stopPropagation())

  // Above the progress bar (never over it), arrow on the button's centre; re-placed on theater
  // mode, fullscreen and window resizes.
  const place = () => {
    const p = player.getBoundingClientRect()
    const b = button.getBoundingClientRect()
    if (!b.width) return // player or controls not laid out yet
    const top = Math.min(b.top, q('progressBar')?.getBoundingClientRect().top ?? b.top)
    coach.style.right = `${Math.max(8, p.right - (b.left + b.width / 2) - ARROW_INSET)}px`
    coach.style.bottom = `${p.bottom - top + 10}px`
  }
  resize = new ResizeObserver(place)
  resize.observe(player)
  player.append(coach)
  place()
  document.documentElement.setAttribute('data-seekless-coach', '')
}

export function hideCoach() {
  resize?.disconnect()
  resize = undefined
  document.getElementById(ID)?.remove()
  document.documentElement.removeAttribute('data-seekless-coach')
}
