import { Footer, Nav } from '../components/Layout'
import { PlayerDemo } from '../components/PlayerDemo'
import { CHROME_URL, REPO_URL, SHORTCUT } from '../site'

const h2 = 'font-display text-[30px] leading-tight font-semibold tracking-[-0.01em] sm:text-4xl'
const card = 'flex flex-col gap-2.5 rounded-2xl border border-line bg-surface p-6'
const section = 'mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pt-22'

const PAINS = [
  {
    title: 'A number key jumps to 40%',
    body: 'The player still has focus, you type a digit meant for something else, and an hour of podcast is gone.',
  },
  {
    title: 'A stray click on the bar',
    body: 'You go for the volume or the captions and clip the progress bar on the way.',
  },
  {
    title: 'Small hands, curious paws',
    body: 'A kid or a cat walks across the keyboard. The number row is right there.',
  },
]

const BLOCKED = [
  '← → and J / L, skip back and forward',
  '0–9, Home and End, jump to a percentage, the start or the end',
  'Comma and period, frame steps',
  'Shift+N and Shift+P, next and previous video',
  'Clicks and drags on the progress bar',
  'Timestamp links, chapters and media keys, reverted the moment they fire',
]

const ALLOWED = [
  'Space and K, play and pause',
  'M and ↑ ↓, mute and volume',
  'F and C, fullscreen and captions',
  '< and >, playback speed',
  'Typing in search and comments',
  'Everything, the moment you unlock',
]

const STEPS = [
  {
    title: 'Add it to Chrome',
    body: 'A lock button appears in the YouTube player, next to captions and settings.',
  },
  {
    title: 'Lock it',
    body: `Click the button or press ${SHORTCUT}. The progress bar turns amber.`,
  },
  {
    title: 'Watch',
    body: 'The lock stays on across videos and tabs until you turn it off. Want to jump? Unlock first.',
  },
]

export function Landing() {
  return (
    <>
      <div className="border-b border-hero-line bg-hero text-white">
        <div className="mx-auto max-w-[1120px] px-6">
          <Nav page="home" />
          <section
            id="top"
            className="flex flex-wrap items-center gap-14 pt-14 pb-20 sm:pt-18 sm:pb-22"
          >
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-6">
              <h1 className="font-display text-[42px] leading-[1.05] font-semibold tracking-[-0.02em] sm:text-[56px]">
                Keep your place in long videos.
              </h1>
              <p className="text-[19px] leading-[1.55] text-[#C9CCD3]">
                Seekless locks YouTube's seek bar and seek keys with one click. Stray arrow keys,
                number keys and progress-bar clicks stop doing anything. Play, pause and volume keep
                working.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={CHROME_URL}
                  className="flex h-[52px] items-center rounded-xl bg-amber px-[22px] text-base font-semibold text-ink-tile hover:brightness-105"
                >
                  Add to Chrome, it's free
                </a>
                <a
                  href={REPO_URL}
                  className="flex h-[52px] items-center rounded-xl border border-track px-[22px] text-base font-medium hover:bg-graphite"
                >
                  View on GitHub
                </a>
              </div>
              <p className="text-sm text-on-dark-muted">
                Free · Open source (MIT) · Collects nothing
              </p>
            </div>
            <div className="min-w-0 flex-[1_1_480px]">
              <PlayerDemo />
            </div>
          </section>
        </div>
      </div>

      <main>
        <section className={section}>
          <h2 className={h2}>Sound familiar?</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4">
            {PAINS.map((p) => (
              <div key={p.title} className={card}>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-[15px] leading-[1.55] text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>What it blocks, what it leaves alone</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
            <div className="flex flex-col gap-4 rounded-2xl border border-hero-line bg-hero p-7 text-white">
              <h3 className="text-lg font-semibold text-amber">Blocked while locked</h3>
              <ul className="flex list-disc flex-col gap-2.5 ps-5 text-[15px] leading-normal text-[#E4E6EB]">
                {BLOCKED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-7">
              <h3 className="text-lg font-semibold">Still works</h3>
              <ul className="flex list-disc flex-col gap-2.5 ps-5 text-[15px] leading-normal text-body">
                {ALLOWED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="how" className={`${section} scroll-mt-6`}>
          <h2 className={h2}>How it works</h2>
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className={`${card} gap-3`}>
                <span className="flex size-9 items-center justify-center rounded-full bg-step font-semibold text-step-text">
                  {i + 1}
                </span>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="text-[15px] leading-[1.55] text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto max-w-[1120px] px-6 pt-22">
          <div className="flex flex-wrap items-center gap-6 rounded-[20px] bg-band p-7 sm:p-10">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
              <h2 className="font-display text-[30px] leading-tight font-semibold text-band-title">
                Nothing leaves your browser
              </h2>
              <p className="text-base leading-[1.6] text-band-text">
                Seekless asks for one permission, storage, to remember whether the lock is on. It
                runs only on youtube.com. No servers, no analytics, no account.
              </p>
            </div>
            <a
              href="/privacy"
              className="flex h-12 items-center rounded-xl bg-band-btn px-5 text-[15px] font-medium text-band-btn-text hover:brightness-110"
            >
              Read the privacy policy
            </a>
          </div>
        </section>

        <section className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-6 px-6 py-22">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
            <h2 className="font-display text-[30px] leading-tight font-semibold">
              Open source, MIT licensed
            </h2>
            <p className="text-base leading-[1.6] text-muted">
              Read the code, open an issue, or send a fix. YouTube changes its player from time to
              time; reports help keep the lock working.
            </p>
          </div>
          <a
            href={REPO_URL}
            className="flex h-12 items-center rounded-xl border border-ink px-5 text-[15px] font-medium hover:bg-surface"
          >
            View on GitHub
          </a>
        </section>
      </main>
      <Footer page="home" />
    </>
  )
}
