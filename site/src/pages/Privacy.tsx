import type { ReactNode } from 'react'
import { Footer, Nav } from '../components/Layout'
import { CONTACT_EMAIL, REPO_URL } from '../site'

const UPDATED = '28 November 2026'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2.5">
      <h2 className="text-[22px] font-semibold text-ink">{title}</h2>
      {children}
    </section>
  )
}

export function Privacy() {
  return (
    <>
      <div className="border-b border-hero-line bg-hero text-white">
        <div className="mx-auto max-w-[1120px] px-6">
          <Nav page="privacy" />
        </div>
      </div>
      <main className="mx-auto flex max-w-[760px] flex-col gap-9 px-6 pt-16 pb-22 text-base leading-[1.65] text-body">
        <div className="flex flex-col gap-2.5">
          <h1 className="font-display text-[36px] leading-[1.1] font-semibold tracking-[-0.02em] text-ink sm:text-[44px]">
            Privacy policy
          </h1>
          <p className="text-[15px] text-muted">Last updated: {UPDATED}</p>
        </div>

        <div className="flex flex-col gap-2 rounded-2xl bg-band p-6">
          <h2 className="text-lg font-semibold text-band-title">The short version</h2>
          <p className="leading-[1.6] text-band-text">
            Seekless collects nothing. It stores whether the lock is on, in your own browser, and
            never sends anything anywhere.
          </p>
        </div>

        <Section title="What is stored">
          <p>
            Two values in Chrome's extension storage on your device: whether the lock is on, and the
            label of your keyboard shortcut (for the button's tooltip). Nothing about the videos you
            watch, your account or your history is read or stored.
          </p>
        </Section>

        <Section title="What leaves your device">
          <p>
            Nothing. Seekless has no servers, makes no network requests and includes no analytics,
            crash reporting or third-party code.
          </p>
        </Section>

        <Section title="Permissions">
          <ul className="flex list-disc flex-col gap-2 ps-5">
            <li>
              <strong className="font-semibold text-ink">storage</strong>: remembers whether the
              lock is on.
            </li>
            <li>
              <strong className="font-semibold text-ink">Access to www.youtube.com</strong>: needed
              to add the lock button to the player and block seek keys and clicks. Seekless runs on
              no other site.
            </li>
          </ul>
        </Section>

        <Section title="Deleting your data">
          <p>Uninstalling Seekless removes everything it stored.</p>
        </Section>

        <Section title="Changes and contact">
          <p>
            If this policy changes, the new version is published here and in the{' '}
            <a href={REPO_URL} className="text-ink underline">
              GitHub repository
            </a>
            , where you can see every change. Questions:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </Section>
      </main>
      <Footer page="privacy" />
    </>
  )
}
