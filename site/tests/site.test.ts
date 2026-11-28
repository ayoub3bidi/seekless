// Checks the prerendered output in dist/. Run `pnpm build` first.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const dist = join(import.meta.dirname, '..', 'dist')
const SITE = 'https://seekless.ayoub3bidi.me'

const pages = [
  { file: 'index.html', url: '/' },
  { file: 'privacy.html', url: '/privacy' },
]

// Links visitors can follow. Nothing on these pages may be *loaded* from another origin.
const ALLOWED_LINKS = ['https://github.com/ayoub3bidi']

describe.each(pages)('$file', ({ file, url }) => {
  const html = readFileSync(join(dist, file), 'utf8')

  it('sets lang and a canonical URL', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain(`<link rel="canonical" href="${SITE}${url}"/>`)
  })

  it('ships only the inline theme script', () => {
    const scripts = html.match(/<script[^>]*>/g) ?? []
    expect(scripts).toEqual(['<script>'])
  })

  it('loads nothing from other origins', () => {
    // canonical is a reference, not a load; og:image is fetched by link previews only.
    const tags = (html.match(/<(?:link|img|source)[^>]*>/g) ?? []).filter(
      (tag) => !/rel="canonical"/.test(tag),
    )
    expect(tags.length).toBeGreaterThan(0)
    for (const tag of tags) expect(tag.match(/(?:href|src)="([^"]+)"/)?.[1], tag).toMatch(/^\//)
  })

  it('only links out to known places', () => {
    const links = [...html.matchAll(/<a [^>]*href="(https?:[^"]+)"/g)].map((m) => m[1])
    for (const link of links) {
      expect(
        ALLOWED_LINKS.some((ok) => link.startsWith(ok)),
        link,
      ).toBe(true)
    }
  })

  it('has no unfilled placeholders', () => {
    expect(html).not.toMatch(/\[(DATE|YOUR EMAIL)\]/)
  })
})

describe('privacy page', () => {
  it('names every permission and the contact address', () => {
    const html = readFileSync(join(dist, 'privacy.html'), 'utf8')
    for (const perm of ['storage', 'www.youtube.com']) expect(html).toContain(perm)
    expect(html).toContain('contact@ayoub3bidi.me')
  })
})
