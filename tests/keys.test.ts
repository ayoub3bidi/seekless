import { describe, expect, it } from 'vitest'
import { classifyKey } from '../lib/keys'

const key = (key: string, code = '', mods: Partial<Record<string, boolean>> = {}) => ({
  key,
  code,
  ctrlKey: false,
  shiftKey: false,
  altKey: false,
  metaKey: false,
  ...mods,
})
const page = { tagName: 'DIV', isContentEditable: false, closest: () => null }

describe('blocks seek keys', () => {
  it.each([
    ['ArrowLeft', 'ArrowLeft'],
    ['ArrowRight', 'ArrowRight'],
    ['j', 'KeyJ'],
    ['J', 'KeyJ'],
    ['l', 'KeyL'],
    ['Home', 'Home'],
    ['End', 'End'],
    [',', 'Comma'],
    ['.', 'Period'],
  ])('%s', (k, code) => expect(classifyKey(key(k, code), page)).toBe('block'))

  it('Ctrl+arrow chapter jumps', () =>
    expect(classifyKey(key('ArrowLeft', 'ArrowLeft', { ctrlKey: true }), page)).toBe('block'))

  it.each([...'0123456789'])('digit %s, top row and numpad', (d) => {
    expect(classifyKey(key(d, `Digit${d}`), page)).toBe('block')
    expect(classifyKey(key(d, `Numpad${d}`), page)).toBe('block')
  })

  it('AZERTY digit row by code', () => {
    expect(classifyKey(key('&', 'Digit1'), page)).toBe('block')
    expect(classifyKey(key('é', 'Digit2'), page)).toBe('block')
  })

  it('Shift+N and Shift+P', () => {
    expect(classifyKey(key('N', 'KeyN', { shiftKey: true }), page)).toBe('block')
    expect(classifyKey(key('P', 'KeyP', { shiftKey: true }), page)).toBe('block')
  })
})

describe('allows everything else', () => {
  it.each([
    [' ', 'Space'],
    ['k', 'KeyK'],
    ['m', 'KeyM'],
    ['f', 'KeyF'],
    ['c', 'KeyC'],
    ['ArrowUp', 'ArrowUp'],
    ['ArrowDown', 'ArrowDown'],
    ['n', 'KeyN'],
    ['p', 'KeyP'],
  ])('%j', (k, code) => expect(classifyKey(key(k, code), page)).toBe('allow'))

  it('Shift+< and Shift+> (speed)', () => {
    expect(classifyKey(key('<', 'Comma', { shiftKey: true }), page)).toBe('allow')
    expect(classifyKey(key('>', 'Period', { shiftKey: true }), page)).toBe('allow')
  })

  it('Alt and Meta combos', () => {
    expect(classifyKey(key('ArrowLeft', 'ArrowLeft', { altKey: true }), page)).toBe('allow')
    expect(classifyKey(key('ArrowLeft', 'ArrowLeft', { metaKey: true }), page)).toBe('allow')
  })

  it.each([
    ['l', 'KeyL'],
    ['j', 'KeyJ'],
    ['1', 'Digit1'],
    ['Home', 'Home'],
    ['End', 'End'],
  ])('Ctrl+%s (browser shortcuts)', (k, code) =>
    expect(classifyKey(key(k, code, { ctrlKey: true }), page)).toBe('allow'),
  )

  it.each([
    ['input', { tagName: 'INPUT' }],
    ['textarea', { tagName: 'TEXTAREA' }],
    ['contenteditable', { tagName: 'DIV', isContentEditable: true }],
    ['the volume slider', { tagName: 'DIV', closest: (s: string) => s === '.ytp-volume-panel' }],
  ])('typing in %s', (_, target) => {
    expect(classifyKey(key('ArrowRight', 'ArrowRight'), target)).toBe('allow')
    expect(classifyKey(key('5', 'Digit5'), target)).toBe('allow')
  })
})
