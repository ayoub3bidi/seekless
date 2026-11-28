export type Lang = 'en' | 'fr' | 'ar'
export type Page = 'home' | 'privacy'

export const langs: Lang[] = ['en', 'fr', 'ar']

type Card = { title: string; body: string }
/** A list row: keycaps (printed key labels, shown left-to-right) then what they do. */
export type KeyItem = { keys?: string[]; text: string }

export type Messages = {
  themeLabel: string
  navPrivacy: string
  navHome: string
  langLabel: string
  /** Label of the GitHub links (written in Arabic script in Arabic). */
  github: string
  ctaChrome: string
  ctaFirefox: string
  meta: { homeTitle: string; homeDesc: string; privacyTitle: string; privacyDesc: string }
  heroTitle: string
  heroSub: string
  heroMeta: string
  demoLabel: string
  /** Text of the on-player pill, before the shortcut. */
  demoHint: string
  painsTitle: string
  pains: Card[]
  scopeTitle: string
  blockedTitle: string
  blocked: KeyItem[]
  allowedTitle: string
  allowed: KeyItem[]
  howTitle: string
  /** {shortcut} is replaced with the keyboard shortcut. */
  steps: Card[]
  privTitle: string
  privBody: string
  privLink: string
  ossTitle: string
  ossBody: string
  ossCode: string
  ossSponsor: string
  footMade: string
  footCopy: string
}
