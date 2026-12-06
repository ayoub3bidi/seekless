import { SELECTORS } from './selectors'

type Key = Pick<KeyboardEvent, 'key' | 'code' | 'ctrlKey' | 'shiftKey' | 'altKey' | 'metaKey'>
type Target = { tagName?: string; isContentEditable?: boolean; closest?(s: string): unknown }

const EDITABLE = new Set(['INPUT', 'TEXTAREA', 'SELECT'])
// `,` and `.` are frame steps; with Shift they become < and > (speed), which stay allowed.
const SEEK_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'Home', 'End', ',', '.'])

/** Whether a keydown would seek in YouTube's player. Pure, so it's unit-tested. */
export function classifyKey(e: Key, target: EventTarget | Target | null): 'block' | 'allow' {
  const t = target as Target | null
  if (e.altKey || e.metaKey) return 'allow' // Alt+← is browser Back
  // Ctrl+←/→ jumps chapters; every other Ctrl combo is a browser shortcut (Ctrl+L, Ctrl+1…).
  if (e.ctrlKey && e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return 'allow'
  if (t && (EDITABLE.has(t.tagName ?? '') || t.isContentEditable)) return 'allow'
  if (t?.closest?.(SELECTORS.volumePanel)) return 'allow'

  // `code`, not `key`: AZERTY's unshifted digit row types &é"'( and YouTube still seeks.
  if (/^(Digit|Numpad)[0-9]$/.test(e.code)) return 'block'
  if (SEEK_KEYS.has(e.key)) return 'block'
  const k = e.key.toLowerCase()
  if (k === 'j' || k === 'l') return 'block'
  if (e.shiftKey && (k === 'n' || k === 'p')) return 'block'
  return 'allow'
}
