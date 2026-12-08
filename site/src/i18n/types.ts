export type Lang = 'en' | 'fr' | 'ar'
export type Page = 'home' | 'privacy' | 'welcome'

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
  meta: {
    homeTitle: string
    homeDesc: string
    privacyTitle: string
    privacyDesc: string
    welcomeTitle: string
    welcomeDesc: string
  }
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
  videoTitle: string
  /** Screen-reader name of the thumbnail link to the YouTube video. */
  videoLabel: string
  ossTitle: string
  ossBody: string
  ossCode: string
  ossSponsor: string
  /** Banner promoting the sister extension. */
  sister: { kicker: string; title: string; body: string; cta: string }
  footMade: string
  footCopy: string
  /** The page the extension opens once, right after it's installed. */
  welcome: {
    title: string
    sub: string
    /** Screen-reader description of the welcome animation. */
    demoLabel: string
    /** Tag that points at the lock button in the animation. */
    buttonTag: string
    cta: string
  }
}
