import { expect, it } from 'vitest'
import { decide, type GuardState } from '../lib/guard'

const seek = (s: Partial<GuardState>): GuardState => ({
  locked: true,
  armed: true,
  reverting: false,
  isAd: false,
  isLive: false,
  loop: false,
  duration: 3600,
  from: 600,
  to: 60,
  ...s,
})

it('reverts a backward seek while locked and armed', () => expect(decide(seek({}))).toBe('revert'))

it('reverts a forward jump of 5 s', () => expect(decide(seek({ to: 605 }))).toBe('revert'))

it.each<[string, Partial<GuardState>]>([
  ['unlocked', { locked: false }],
  ['not armed (load-time resume seek)', { armed: false }],
  ['our own revert', { reverting: true }],
  ['an ad', { isAd: true }],
  ['a live stream', { isLive: true }],
  ['a loop restart', { loop: true, from: 3599.8, to: 0 }],
  ['a forward gap skip of 1.2 s', { to: 601.2 }],
  ['a seek to where the video already is', { to: 600 }],
])('allows %s', (_, s) => expect(decide(seek(s))).toBe('allow'))
