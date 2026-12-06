export type GuardState = {
  locked: boolean
  /** False from a new video or ad loading until its first `playing`: skips YouTube's resume seek. */
  armed: boolean
  /** Our own revert is in flight. */
  reverting: boolean
  isAd: boolean
  isLive: boolean
  loop: boolean
  duration: number
  from: number
  to: number
}

/** Below this, a forward jump is the player skipping a buffer gap. */
const GAP_SKIP_S = 1.5

/** Whether the seek guard lets a seek through or puts the video back. Pure, so it's unit-tested. */
export function decide(s: GuardState): 'allow' | 'revert' {
  if (!s.locked || !s.armed || s.reverting || s.isAd || s.isLive) return 'allow'
  if (s.loop && s.to < 1 && s.from > s.duration - 1) return 'allow'
  // 0 included: a seek to where we already are (our own revert landing) must never loop.
  const jump = s.to - s.from
  if (jump >= 0 && jump < GAP_SKIP_S) return 'allow'
  return 'revert'
}
