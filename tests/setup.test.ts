import { beforeEach, expect, it, vi } from 'vitest'
import { fakeBrowser } from 'wxt/testing/fake-browser'
import { lockedItem, shortcutItem, toggleLock } from '../lib/state'

beforeEach(() => fakeBrowser.reset())

it('runs against the fake browser API', async () => {
  await browser.storage.local.set({ locked: true })
  expect(await browser.storage.local.get('locked')).toEqual({ locked: true })
})

it('starts unlocked with the default shortcut', async () => {
  expect(await lockedItem.getValue()).toBe(false)
  expect(await shortcutItem.getValue()).toBe('Alt+Shift+L')
})

it('toggles the lock and tells watchers', async () => {
  const seen = vi.fn()
  const unwatch = lockedItem.watch(seen)
  await toggleLock()
  expect(await lockedItem.getValue()).toBe(true)
  expect(seen).toHaveBeenCalledWith(true, false)
  unwatch()
})
