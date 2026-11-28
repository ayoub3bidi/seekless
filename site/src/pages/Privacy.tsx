import { Footer, Header } from '../components/Layout'
import type { Lang } from '../i18n/types'
import { privacyCopy } from './privacy-copy'

export function Privacy({ lang }: { lang: Lang }) {
  const c = privacyCopy[lang]
  return (
    <>
      <div className="border-b border-hero-line bg-hero text-white">
        <div className="mx-auto max-w-[1120px] px-6">
          <Header lang={lang} page="privacy" />
        </div>
      </div>
      <main className="mx-auto flex max-w-[760px] flex-col gap-10 px-6 pt-16 pb-22 text-base leading-[1.7] text-body">
        <div className="flex flex-col gap-2.5">
          <h1
            className={`font-display text-[36px] leading-[1.15] font-semibold text-ink sm:text-[44px] ${lang === 'ar' ? '' : 'tracking-[-0.02em]'}`}
          >
            {c.title}
          </h1>
          <p className="text-[15px] text-muted">{c.updated}</p>
        </div>

        <div className="flex flex-col gap-2 rounded-2xl bg-band p-6">
          <h2 className="text-lg font-semibold text-band-title">{c.shortTitle}</h2>
          <p className="leading-[1.6] text-band-text">{c.short}</p>
        </div>

        {c.sections.map((s, i) => (
          <section key={s.title} className="flex flex-col gap-3">
            <h2 className="flex items-baseline gap-3 text-[22px] font-semibold text-ink">
              <span className="font-display text-base text-muted tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              {s.title}
            </h2>
            {s.body}
          </section>
        ))}
      </main>
      <Footer lang={lang} page="privacy" />
    </>
  )
}
