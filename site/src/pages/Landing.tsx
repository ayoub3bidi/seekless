import { BRANDS, Brand, PATHS, Stroke } from '../components/icons'
import { Footer, Header } from '../components/Layout'
import { PlayerDemo } from '../components/PlayerDemo'
import { CHROME_URL, FIREFOX_URL, href, messages, REPO_URL, SHORTCUT, SPONSOR_URL } from '../i18n'
import type { KeyItem, Lang } from '../i18n/types'

const outlineBtn =
  'flex items-center gap-2 rounded-xl border border-line font-medium text-ink hover:bg-surface'
const card = 'flex flex-col gap-2.5 rounded-2xl border border-line bg-surface p-6'
const section = 'mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pt-22'

const kbdLight = 'border-line bg-bg text-ink'
const kbdDark = 'border-track bg-graphite text-white'

/** A keycap: printed key labels stay Latin and left-to-right in every language. */
function Kbd({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <kbd
      dir="ltr"
      className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-b-2 px-1.5 font-sans text-[13px] leading-none font-semibold ${dark ? kbdDark : kbdLight}`}
    >
      {children}
    </kbd>
  )
}

function KeyList({ items, dark = false }: { items: KeyItem[]; dark?: boolean }) {
  return (
    <ul
      className={`flex flex-col gap-3 text-[15px] leading-normal ${dark ? 'text-[#E4E6EB]' : 'text-body'}`}
    >
      {items.map(({ keys, text }) => (
        <li key={text} className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          {keys && (
            <span className="flex flex-wrap gap-1">
              {keys.map((k) => (
                <Kbd key={k} dark={dark}>
                  {k}
                </Kbd>
              ))}
            </span>
          )}
          <span>{text}</span>
        </li>
      ))}
    </ul>
  )
}

export function Landing({ lang }: { lang: Lang }) {
  const t = messages[lang]
  const ar = lang === 'ar'
  const h2 = `font-display text-[30px] leading-tight font-semibold sm:text-4xl ${ar ? '' : 'tracking-[-0.01em]'}`
  return (
    <>
      <div className="relative isolate overflow-hidden border-b border-hero-line bg-hero text-white">
        <div aria-hidden="true" className="hero-pattern" />
        <div className="mx-auto max-w-[1120px] px-6">
          <Header lang={lang} page="home" />
          <section className="flex flex-wrap items-center gap-14 pt-14 pb-20 sm:pt-18 sm:pb-22">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-6">
              <h1
                className={`font-display text-[40px] leading-[1.08] font-semibold sm:text-[56px] ${ar ? '' : 'tracking-[-0.02em]'}`}
              >
                {t.heroTitle}
              </h1>
              <p className="text-[19px] leading-[1.6] text-[#C9CCD3]">{t.heroSub}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={CHROME_URL}
                  className="flex h-[52px] items-center gap-2.5 rounded-xl bg-amber px-[22px] text-base font-semibold text-ink-tile hover:brightness-105"
                >
                  <Brand d={BRANDS.chrome} size={20} />
                  {t.ctaChrome}
                </a>
                <a
                  href={FIREFOX_URL}
                  className="flex h-[52px] items-center gap-2.5 rounded-xl border border-track px-[22px] text-base font-medium hover:bg-graphite"
                >
                  <Brand d={BRANDS.firefox} size={20} />
                  {t.ctaFirefox}
                </a>
              </div>
              <p className="text-sm text-on-dark-muted">{t.heroMeta}</p>
            </div>
            <div className="min-w-0 flex-[1_1_480px]">
              <PlayerDemo lang={lang} />
            </div>
          </section>
        </div>
      </div>

      <main>
        <section className={section}>
          <h2 className={h2}>{t.painsTitle}</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4">
            {t.pains.map((p) => (
              <div key={p.title} className={card}>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-[15px] leading-[1.6] text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>{t.scopeTitle}</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
            <div className="flex flex-col gap-4 rounded-2xl border border-hero-line bg-hero p-7 text-white">
              <h3 className="text-lg font-semibold text-amber">{t.blockedTitle}</h3>
              <KeyList items={t.blocked} dark />
            </div>
            <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-7">
              <h3 className="text-lg font-semibold">{t.allowedTitle}</h3>
              <KeyList items={t.allowed} />
            </div>
          </div>
        </section>

        <section id="how" className={section}>
          <h2 className={h2}>{t.howTitle}</h2>
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
            {t.steps.map((s, i) => {
              const [before, after] = s.body.split('{shortcut}')
              return (
                <li key={s.title} className={`${card} gap-3`}>
                  <span className="flex size-9 items-center justify-center rounded-full bg-step font-semibold text-step-text">
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="text-[15px] leading-[1.6] text-muted">
                    {before}
                    {after !== undefined && (
                      <>
                        <Kbd>{SHORTCUT}</Kbd>
                        {after}
                      </>
                    )}
                  </p>
                </li>
              )
            })}
          </ol>
        </section>

        <section className="mx-auto max-w-[1120px] px-6 pt-22">
          <div className="flex flex-wrap items-center gap-6 rounded-[20px] bg-band p-7 sm:p-10">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
              <h2 className="font-display text-[30px] leading-tight font-semibold text-band-title">
                {t.privTitle}
              </h2>
              <p className="text-base leading-[1.6] text-band-text">{t.privBody}</p>
            </div>
            <a
              href={href(lang, 'privacy')}
              className="flex h-12 items-center rounded-xl bg-band-btn px-5 text-[15px] font-medium text-band-btn-text hover:brightness-110"
            >
              {t.privLink}
            </a>
          </div>
        </section>

        <section className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-6 px-6 py-22">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2.5">
            <h2 className="font-display text-[28px] font-semibold">{t.ossTitle}</h2>
            <p className="text-base leading-[1.6] text-muted">{t.ossBody}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={REPO_URL} className={`${outlineBtn} h-12 px-5 text-[15px]`}>
              <Stroke d={PATHS.code} size={18} />
              {t.ossCode}
            </a>
            <a href={SPONSOR_URL} className={`${outlineBtn} h-12 px-5 text-[15px]`}>
              <Stroke d={PATHS.heart} size={18} />
              {t.ossSponsor}
            </a>
          </div>
        </section>
      </main>
      <Footer lang={lang} page="home" />
    </>
  )
}
