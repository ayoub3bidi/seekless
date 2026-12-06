import { expect, it, vi } from 'vitest'
import { q, SELECTORS } from '../lib/selectors'

const root = (found: Element | null) => ({ querySelector: () => found }) as unknown as ParentNode

it('returns the element when it exists', () => {
  const el = {} as Element
  expect(q('player', root(el))).toBe(el)
})

it('returns null and logs a missing selector only once', () => {
  const log = vi.spyOn(console, 'debug').mockImplementation(() => {})
  expect(q('next', root(null))).toBeNull()
  expect(q('next', root(null))).toBeNull()
  expect(log).toHaveBeenCalledTimes(1)
  expect(log).toHaveBeenCalledWith('[seekless] selector missing:', 'next')
  log.mockRestore()
})

it('cannot be changed at runtime', () => {
  expect(Object.isFrozen(SELECTORS)).toBe(true)
})
