import '../lib/player.css'
import { ensureButton, updateButton } from '../lib/button'
import { hideCoach, showCoach } from '../lib/coach'
import { decide } from '../lib/guard'
import { showHint } from '../lib/hint'
import { classifyKey } from '../lib/keys'
import { q, SELECTORS } from '../lib/selectors'
import { coachSeenItem, lockedItem, shortcutItem, toggleLock } from '../lib/state'

const SEEK_CONTROLS = [SELECTORS.progressBar, SELECTORS.next, SELECTORS.prev].join(',')
const POINTER_EVENTS = ['pointerdown', 'mousedown', 'click', 'touchstart']

export default defineContentScript({
  // The whole site, not just /watch: YouTube is an SPA, so opening a video never reloads the page.
  matches: ['*://www.youtube.com/*'],
  runAt: 'document_start',
  allFrames: false,
  main() {
    console.debug('[seekless] loaded', location.pathname)

    // Mirrors of storage: event handlers can't await. Unlocked until storage answers.
    let locked = false
    let shortcut = shortcutItem.fallback
    const apply = () => {
      document.documentElement.toggleAttribute('data-seekless-locked', locked)
      updateButton(locked, shortcut)
    }
    const setLocked = (v: boolean) => {
      locked = v
      apply()
    }
    const setShortcut = (v: string) => {
      shortcut = v
      apply()
    }
    lockedItem.getValue().then(setLocked)
    shortcutItem.getValue().then(setShortcut)
    lockedItem.watch(setLocked)
    shortcutItem.watch(setShortcut)

    // First-run tip on the lock button. Seen until storage says otherwise, so it never flashes.
    let coachSeen = true
    const dismissCoach = () => void coachSeenItem.setValue(true)
    const coach = () => (coachSeen ? hideCoach() : showCoach(shortcut, dismissCoach))
    const setCoachSeen = (v: boolean) => {
      coachSeen = v
      coach()
    }
    coachSeenItem.getValue().then(setCoachSeen)
    coachSeenItem.watch(setCoachSeen) // "Got it" in one tab hides it in all of them
    // Locking either way (button or shortcut) shows the tip did its job.
    lockedItem.watch(() => {
      if (!coachSeen) dismissCoach()
    })

    const hint = () => showHint(shortcut)
    const block = (e: Event) => {
      e.preventDefault() // otherwise the arrows scroll the page
      e.stopImmediatePropagation()
    }
    // A hidden player stays in the DOM after leaving a watch page; the miniplayer is visible.
    const playerShown = () => (q('player')?.getClientRects().length ?? 0) > 0

    // Layer 1: window capture listeners, added once at document_start, run before YouTube's own
    // and survive every re-render and SPA navigation.
    window.addEventListener(
      'keydown',
      (e) => {
        if (!locked || !playerShown()) return
        // composedPath: the real target, even inside a shadow root.
        if (classifyKey(e, e.composedPath()[0] ?? null) === 'allow') return
        block(e)
        hint()
      },
      true,
    )
    for (const type of POINTER_EVENTS) {
      window.addEventListener(
        type,
        (e) => {
          if (!locked || !(e.target as Element | null)?.closest?.(SEEK_CONTROLS)) return
          block(e)
          if (type === 'pointerdown') hint()
        },
        { capture: true, passive: false },
      )
    }

    // Layer 2: revert any seek layer 1 didn't see (timestamp links, chapters, media keys).
    const guarded = new WeakSet<HTMLVideoElement>()
    const ensureGuard = () => {
      const video = q('video') as HTMLVideoElement | null
      if (!video) return false
      if (guarded.has(video)) return true
      guarded.add(video)
      let lastGoodTime = video.currentTime
      let armed = !video.paused
      let reverting = false
      video.addEventListener('timeupdate', () => {
        if (!video.seeking) lastGoodTime = video.currentTime
      })
      video.addEventListener('seeking', () => {
        const from = lastGoodTime
        const to = video.currentTime
        const verdict = decide({
          locked,
          armed,
          reverting,
          isAd: !!q('ad'),
          isLive: !!q('live'),
          loop: video.loop,
          duration: video.duration,
          from,
          to,
        })
        if (verdict === 'allow') return
        if (import.meta.env.DEV) console.debug(`[seekless] guard caught seek from ${from} to ${to}`)
        reverting = true
        video.currentTime = from
        hint()
      })
      video.addEventListener('seeked', () => {
        reverting = false
      })
      // A new video or ad: skip its load-time resume seek until it actually plays.
      const disarm = () => {
        armed = false
      }
      video.addEventListener('emptied', disarm)
      video.addEventListener('loadstart', disarm)
      video.addEventListener('playing', () => {
        if (armed) return
        armed = true
        lastGoodTime = video.currentTime
      })
      return true
    }

    const ensure = () => {
      const button = ensureButton(() => void toggleLock())
      apply()
      if (button) coach()
      return ensureGuard() && button
    }
    window.addEventListener('yt-navigate-finish', () => {
      console.debug('[seekless] navigate', location.pathname)
      ensure()
    })
    const observer = new MutationObserver(() => {
      if (ensure()) observer.disconnect()
    })
    observer.observe(document, { childList: true, subtree: true })
  },
})
