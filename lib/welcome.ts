/** Languages the site's welcome page exists in, besides English. */
const SITE_LANGS = ['fr', 'ar']

/**
 * The site's welcome page in `siteLang`, the `siteLang` message of the locale the extension runs
 * in, so the page always matches the extension's own language. Else English. Pure, so it's unit-tested.
 */
export function welcomeUrl(siteLang: string) {
  const prefix = SITE_LANGS.includes(siteLang) ? `${siteLang}/` : ''
  return `https://seekless.ayoub3bidi.me/${prefix}welcome`
}
