import ar from './ar'
import en from './en'
import fr from './fr'
import type { Lang, Messages, Page } from './types'

export { langs } from './types'

export const messages: Record<Lang, Messages> = { en, fr, ar }

export const BRAND = 'SeekLess'
export const SITE_URL = 'https://seekless.ayoub3bidi.me'
export const REPO_URL = 'https://github.com/ayoub3bidi/seekless'
export const SPONSOR_URL = 'https://github.com/sponsors/ayoub3bidi'
export const AUTHOR_URL = 'https://github.com/ayoub3bidi'
export const CONTACT_EMAIL = 'contact@ayoub3bidi.me'
export const SHORTCUT = 'Alt+Shift+L'
// shortcut: store listings don't exist yet, so both buttons go to the repo. Swap at launch.
export const CHROME_URL = REPO_URL
export const FIREFOX_URL = REPO_URL

export function dir(lang: Lang) {
  return lang === 'ar' ? 'rtl' : 'ltr'
}

/** Root-relative path of a page: /, /fr/, /privacy, /fr/privacy, /welcome, /ar/welcome… */
export function href(lang: Lang, page: Page) {
  const prefix = lang === 'en' ? '' : `/${lang}`
  return page === 'home' ? `${prefix}/` : `${prefix}/${page}`
}
