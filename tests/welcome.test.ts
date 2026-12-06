import { expect, it } from 'vitest'
import { welcomeUrl } from '../lib/welcome'

it.each([
  ['en', 'https://seekless.ayoub3bidi.me/welcome'],
  ['fr', 'https://seekless.ayoub3bidi.me/fr/welcome'],
  ['ar', 'https://seekless.ayoub3bidi.me/ar/welcome'],
  ['', 'https://seekless.ayoub3bidi.me/welcome'],
  ['xx', 'https://seekless.ayoub3bidi.me/welcome'],
])('opens the welcome page for siteLang %j at %s', (lang, url) => {
  expect(welcomeUrl(lang)).toBe(url)
})
