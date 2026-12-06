import { Footer, Header } from '../components/Layout'
import { PlayerDemo } from '../components/PlayerDemo'
import { Steps } from '../components/Steps'
import { messages } from '../i18n'
import type { Lang } from '../i18n/types'

const YOUTUBE_URL = 'https://www.youtube.com/'

/** Opened by the extension once, right after install: shows where the lock button is. */
export function Welcome({ lang }: { lang: Lang }) {
  const t = messages[lang]
  const ar = lang === 'ar'
  return (
    <>
      <div className="relative isolate overflow-hidden border-b border-hero-line bg-hero text-white">
        <div aria-hidden="true" className="hero-pattern" />
        <div aria-hidden="true" className="hero-light" />
        <div className="mx-auto max-w-[1120px] px-6">
          <Header lang={lang} page="welcome" />
          <section className="mx-auto flex max-w-[760px] flex-col items-center gap-6 pt-12 pb-18 text-center sm:pt-16">
            <h1
              className={`font-display text-[40px] leading-[1.08] font-semibold sm:text-[52px] ${ar ? '' : 'tracking-[-0.02em]'}`}
            >
              {t.welcome.title}
            </h1>
            <p className="max-w-[600px] text-[19px] leading-[1.6] text-[#C9CCD3]">
              {t.welcome.sub}
            </p>
            <div className="mt-4 w-full">
              <PlayerDemo lang={lang} variant="welcome" />
            </div>
          </section>
        </div>
      </div>

      <main className="mx-auto flex max-w-[760px] flex-col items-center gap-10 px-6 py-16">
        <Steps
          steps={t.steps.slice(1)}
          className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4"
        />
        <a
          href={YOUTUBE_URL}
          className="flex h-[52px] items-center rounded-xl bg-amber px-[22px] text-base font-semibold text-ink-tile hover:brightness-105"
        >
          {t.welcome.cta}
        </a>
      </main>
      <Footer lang={lang} page="welcome" />
    </>
  )
}
