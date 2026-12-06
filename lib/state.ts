import { storage } from 'wxt/utils/storage'

/** Global lock, shared by every tab. Unlocked on install. */
export const lockedItem = storage.defineItem<boolean>('local:locked', { fallback: false })

/** The toggle-lock binding, written by the background: content scripts can't read commands. */
export const shortcutItem = storage.defineItem<string>('local:shortcut', {
  fallback: 'Alt+Shift+L',
})

/** Whether the one-time tip pointing at the lock button was dismissed or acted on. */
export const coachSeenItem = storage.defineItem<boolean>('local:coachSeen', { fallback: false })

export const toggleLock = async () => lockedItem.setValue(!(await lockedItem.getValue()))
