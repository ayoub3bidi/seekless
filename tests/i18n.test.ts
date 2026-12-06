import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const dir = join(import.meta.dirname, '..', 'public', '_locales')
type Messages = Record<string, { message: string }>
const load = (lang: string): Messages =>
  JSON.parse(readFileSync(join(dir, lang, 'messages.json'), 'utf8'))

const en = load('en')
const langs = readdirSync(dir)

it('ships the same languages as the website', () => {
  expect(langs.sort()).toEqual(['ar', 'en', 'fr'])
})

describe.each(langs)('%s', (lang) => {
  const messages = load(lang)

  it('has exactly the English keys, none empty', () => {
    expect(Object.keys(messages).sort()).toEqual(Object.keys(en).sort())
    for (const [key, { message }] of Object.entries(messages))
      expect(message.trim(), key).not.toBe('')
  })

  it('fits the store description limit', () => {
    expect(messages.extDescription?.message.length).toBeLessThanOrEqual(132)
  })

  it('opens the welcome page in its own language', () => {
    expect(messages.siteLang?.message).toBe(lang)
  })

  it.skipIf(lang === 'en')('translates every message', () => {
    for (const key of Object.keys(en).filter((k) => k !== 'siteLang')) {
      expect(messages[key]?.message, key).not.toBe(en[key]?.message)
    }
  })
})
