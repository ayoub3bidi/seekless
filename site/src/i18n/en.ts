import type { Messages } from './types'

const en: Messages = {
  themeLabel: 'Toggle light and dark theme',
  navPrivacy: 'Privacy',
  navHome: 'Home',
  langLabel: 'Language',
  github: 'GitHub',
  ctaChrome: 'Add to Chrome',
  ctaFirefox: 'Add to Firefox',
  meta: {
    homeTitle: 'SeekLess – Lock YouTube seeking',
    homeDesc:
      'Lock YouTube’s seek bar and seek keys so you never lose your place. Play, pause and volume keep working. Free and open source.',
    privacyTitle: 'Privacy policy – SeekLess',
    privacyDesc:
      'SeekLess collects nothing. It stores whether the lock is on, in your own browser.',
    welcomeTitle: 'Welcome to SeekLess',
    welcomeDesc:
      'SeekLess is installed. Find the lock button in the YouTube player, next to captions and settings.',
  },
  heroTitle: 'Keep your place in long videos.',
  heroSub:
    'SeekLess locks YouTube’s seek bar and seek keys with one click. Stray arrow keys, number keys and progress-bar clicks stop doing anything. Play, pause and volume keep working.',
  heroMeta: 'Free · Open source (MIT) · Collects nothing',
  demoLabel:
    'Demo: with SeekLess locked, the right arrow key, a number key and a click on the progress bar all leave the video where it was, and a hint reads “Seeking locked”.',
  demoHint: 'Seeking locked',
  painsTitle: 'Sound familiar?',
  pains: [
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
  ],
  scopeTitle: 'What it blocks, what it leaves alone',
  blockedTitle: 'Blocked while locked',
  blocked: [
    { keys: ['←', '→', 'J', 'L'], text: 'Skip back and forward' },
    { keys: ['0–9', 'Home', 'End'], text: 'Jump to a percentage, the start or the end' },
    { keys: [',', '.'], text: 'Frame steps' },
    { keys: ['Shift+N', 'Shift+P'], text: 'Next and previous video' },
    { text: 'Clicks and drags on the progress bar' },
    { text: 'Timestamp links, chapters and media keys, reverted the moment they fire' },
  ],
  allowedTitle: 'Still works',
  allowed: [
    { keys: ['Space', 'K'], text: 'Play and pause' },
    { keys: ['M', '↑', '↓'], text: 'Mute and volume' },
    { keys: ['F', 'C'], text: 'Fullscreen and captions' },
    { keys: ['<', '>'], text: 'Playback speed' },
    { text: 'Typing in search and comments' },
    { text: 'Everything, the moment you unlock' },
  ],
  howTitle: 'How it works',
  steps: [
    {
      title: 'Add it to your browser',
      body: 'A lock button appears in the YouTube player, next to captions and settings.',
    },
    {
      title: 'Lock it',
      body: 'Click the button or press {shortcut}. The progress bar turns amber.',
    },
    {
      title: 'Watch',
      body: 'The lock stays on across videos and tabs until you turn it off. Want to jump? Unlock first.',
    },
  ],
  privTitle: 'Nothing leaves your browser',
  privBody:
    'SeekLess asks for one permission, storage, to remember whether the lock is on. It runs only on youtube.com. No servers, no analytics, no account.',
  privLink: 'Read the privacy policy',
  videoTitle: 'See it in action',
  videoLabel: 'Watch the SeekLess video on YouTube',
  ossTitle: 'Free and open source',
  ossBody:
    'MIT licensed. Read the code, open an issue, or send a fix. YouTube changes its player from time to time; reports help keep the lock working.',
  ossCode: 'View on GitHub',
  ossSponsor: 'Sponsor',
  sister: {
    kicker: 'Also by me',
    title: 'Awqat',
    body: 'The next prayer, one glance away. Awqat puts a countdown to the next prayer in your browser toolbar.',
    cta: 'Learn more',
  },
  footMade: 'Made by',
  footCopy: '© 2026 SeekLess · Not affiliated with YouTube or Google',
  welcome: {
    title: 'SeekLess is ready.',
    sub: 'Open any YouTube video. Your lock button sits in the player, next to captions and settings.',
    demoLabel:
      'Demo: the lock button sits in the player controls, next to captions and settings. One click locks it: the button and the progress bar turn amber, and the right arrow key no longer moves the video.',
    buttonTag: 'Your lock button',
    cta: 'Open YouTube',
  },
}

export default en
