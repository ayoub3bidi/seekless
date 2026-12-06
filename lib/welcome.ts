/** Languages the site's welcome page exists in, besides English. */
const SITE_LANGS = ['fr', 'ar']

/** The site's welcome page in the browser's UI language (`fr-FR`, `ar`…), else English. Pure, so it's unit-tested. */
export function welcomeUrl(uiLanguage: string) {
  const [lang = ''] = uiLanguage.split('-')
  const prefix = SITE_LANGS.includes(lang) ? `${lang}/` : ''
  return `https://seekless.ayoub3bidi.me/${prefix}welcome`
}
