import { expect, it } from 'vitest'
import { welcomeUrl } from '../lib/welcome'

it.each([
  ['en-US', 'https://seekless.ayoub3bidi.me/welcome'],
  ['de', 'https://seekless.ayoub3bidi.me/welcome'],
  ['fr-FR', 'https://seekless.ayoub3bidi.me/fr/welcome'],
  ['fr', 'https://seekless.ayoub3bidi.me/fr/welcome'],
  ['ar', 'https://seekless.ayoub3bidi.me/ar/welcome'],
  ['ar-TN', 'https://seekless.ayoub3bidi.me/ar/welcome'],
])('opens the welcome page for %s at %s', (ui, url) => {
  expect(welcomeUrl(ui)).toBe(url)
})
