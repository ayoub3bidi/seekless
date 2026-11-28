import { AUTHOR_URL, CHROME_URL, type Page, REPO_URL } from '../site'
import { Logo, PATHS, Stroke } from './icons'

const navLink = 'text-[15px] text-on-dark hover:text-white'

function ThemeToggle() {
  return (
    <button
      type="button"
      data-theme-toggle
      aria-label="Switch between light and dark mode"
      title="Switch between light and dark mode"
      className="flex size-11 cursor-pointer items-center justify-center rounded-[10px] border border-graphite-line text-on-dark hover:bg-graphite"
    >
      <span className="theme-moon">
        <Stroke d={PATHS.moon} size={20} width={1.8} />
      </span>
      <span className="theme-sun text-amber">
        <Stroke d={PATHS.sun} size={20} width={1.8} />
      </span>
    </button>
  )
}

/** Dark nav bar. On the landing page it sits inside the dark hero band. */
export function Nav({ page }: { page: Page }) {
  return (
    <nav
      aria-label="Main"
      className="flex min-h-[72px] flex-wrap items-center gap-x-3 gap-y-3 py-3 sm:gap-x-5"
    >
      <a href="/" className="flex items-center gap-2.5 text-white">
        <Logo size={32} />
        <span className="font-display text-xl font-semibold">Seekless</span>
      </a>
      <div className="ms-auto flex flex-wrap items-center gap-x-3 gap-y-3 sm:gap-x-5">
        {page === 'home' && (
          <>
            <a href="#how" className={`${navLink} max-sm:hidden`}>
              How it works
            </a>
            <a href="/privacy" className={`${navLink} max-sm:hidden`}>
              Privacy
            </a>
          </>
        )}
        <a href={REPO_URL} className={`${navLink} max-sm:hidden`}>
          GitHub
        </a>
        <ThemeToggle />
        <a
          href={CHROME_URL}
          className="flex h-11 items-center rounded-[10px] bg-amber px-4 text-[15px] font-semibold text-ink-tile hover:brightness-105"
        >
          Add to Chrome
        </a>
      </div>
    </nav>
  )
}

export function Footer({ page }: { page: Page }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-x-6 gap-y-4 px-6 py-7 text-sm text-muted">
        <span>
          Made by{' '}
          <a href={AUTHOR_URL} className="text-ink underline">
            @ayoub3bidi
          </a>
        </span>
        <a href={page === 'home' ? '/privacy' : '/'} className="text-ink underline">
          {page === 'home' ? 'Privacy' : 'Home'}
        </a>
        <a href={REPO_URL} className="text-ink underline">
          GitHub
        </a>
        <div className="flex-1" />
        <span>Not affiliated with YouTube or Google. © 2026</span>
      </div>
    </footer>
  )
}
