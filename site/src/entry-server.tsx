import { renderToStaticMarkup } from 'react-dom/server'
import { Landing } from './pages/Landing'
import { Privacy } from './pages/Privacy'
import { type Page, SITE_URL } from './site'

const META: Record<Page, { title: string; desc: string; path: string }> = {
  home: {
    title: 'Seekless: lock YouTube seeking',
    desc: "Lock YouTube's seek bar and seek keys so you never lose your place. Play, pause and volume keep working.",
    path: '/',
  },
  privacy: {
    title: 'Privacy policy · Seekless',
    desc: 'Seekless collects nothing. It stores whether the lock is on, in your own browser.',
    path: '/privacy',
  },
}

function Head({ page }: { page: Page }) {
  const { title, desc, path } = META[page]
  const url = SITE_URL + path
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta name="theme-color" content="#14161C" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Seekless" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE_URL}/og.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_US" />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  )
}

export type Route = { page: Page; file: string }

export const routes: Route[] = [
  { page: 'home', file: 'index.html' },
  { page: 'privacy', file: 'privacy.html' },
]

export function render({ page }: Route) {
  return {
    head: renderToStaticMarkup(<Head page={page} />),
    html: renderToStaticMarkup(page === 'home' ? <Landing /> : <Privacy />),
  }
}
