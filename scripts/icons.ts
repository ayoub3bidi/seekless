// Generates the extension icons. Geometry: Notion › SeekLess › Design › Icon (64×64 grid).
// Run with `pnpm icons` after changing anything below, then commit the PNGs.
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'

const INK = '#14161C'
const TRACK = '#4A4E5A'
const AMBER = '#F2A93B'
const OUT = 'public/icon'
const SIZES = [16, 32, 48, 128]

function svg(size: number) {
  // The outline keeps the ink tile visible on dark toolbars: 1 device pixel at every size.
  const o = 64 / size
  const tile = `<rect x="${o / 2}" y="${o / 2}" width="${64 - o}" height="${64 - o}" rx="${14 - o / 2}" fill="${INK}" stroke="${TRACK}" stroke-width="${o}"/>`
  // Toolbar and extensions-page sizes drop the unplayed track, thicken the rest and scale it up
  // to fill the tile: on a dark toolbar the ink tile vanishes and only the glyph reads.
  const body =
    size <= 48
      ? `<g transform="translate(32 32) scale(1.4) translate(-32 -32)"><path d="M16 32h16" stroke="${AMBER}" stroke-width="7" stroke-linecap="round"/><circle cx="32" cy="32" r="9" fill="${AMBER}"/><path d="M22 18h-4v28h4M42 18h4v28h-4" fill="none" stroke="#fff" stroke-width="6"/></g>`
      : `<path d="M10 32h44" stroke="${TRACK}" stroke-width="4" stroke-linecap="round"/><path d="M10 32h22" stroke="${AMBER}" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="32" r="6.5" fill="${AMBER}"/><path d="M23 21h-3v22h3M41 21h3v22h-3" fill="none" stroke="#fff" stroke-width="3.5"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${tile}${body}</svg>`
}

mkdirSync(OUT, { recursive: true })
for (const size of SIZES) {
  const png = new Resvg(svg(size), { fitTo: { mode: 'width', value: size } }).render().asPng()
  writeFileSync(`${OUT}/${size}.png`, png)
  console.log(`${OUT}/${size}.png`)
}

const count = readdirSync(OUT).filter((f) => f.endsWith('.png')).length
if (count !== SIZES.length)
  throw new Error(`Expected ${SIZES.length} icons in ${OUT}, found ${count}`)
