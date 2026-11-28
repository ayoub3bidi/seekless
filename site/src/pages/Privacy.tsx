import type { ReactNode } from 'react'
import { Footer, Header } from '../components/Layout'
import type { Lang } from '../i18n/types'
import { privacyCopy } from './privacy-copy'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2.5">
      <h2 className="text-[22px] font-semibold text-ink">{title}</h2>
      {children}
    </section>
  )
}

export function Privacy({ lang }: { lang: Lang }) {
  const c = privacyCopy[lang]
  // French sets a narrow no-break space before a colon.
  const colon = lang === 'fr' ? '\u202f: ' : ': '
  return (
    <>
      <div className="border-b border-hero-line bg-hero text-white">
        <div className="mx-auto max-w-[1120px] px-6">
          <Header lang={lang} page="privacy" />
        </div>
      </div>
      <main className="mx-auto flex max-w-[760px] flex-col gap-9 px-6 pt-16 pb-22 text-base leading-[1.65] text-body">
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

        <Section title={c.storedTitle}>
          <p>{c.stored}</p>
        </Section>

        <Section title={c.leavesTitle}>
          <p>{c.leaves}</p>
        </Section>

        <Section title={c.permsTitle}>
          <ul className="flex list-disc flex-col gap-2 ps-5">
            <li>
              <strong dir="ltr" className="font-semibold text-ink">
                storage
              </strong>
              {colon}
              {c.perms.storage}
            </li>
            <li>
              <strong className="font-semibold text-ink">{c.youtubeLabel}</strong>
              {colon}
              {c.perms.youtube}
            </li>
          </ul>
        </Section>

        <Section title={c.deleteTitle}>
          <p>{c.deleteBody}</p>
        </Section>

        <Section title={c.contactTitle}>
          <p>{c.contactBody}</p>
        </Section>
      </main>
      <Footer lang={lang} page="privacy" />
    </>
  )
}
