import { beforeEach, expect, it } from 'vitest'
import { fakeBrowser } from 'wxt/testing/fake-browser'

beforeEach(() => fakeBrowser.reset())

it('runs against the fake browser API', async () => {
  await browser.storage.local.set({ locked: true })
  expect(await browser.storage.local.get('locked')).toEqual({ locked: true })
})
