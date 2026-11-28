// Renders every route to static HTML using the client build's index.html as the template,
// then removes the SSR bundle. Output: dist/{index,privacy}.html
import { readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssr = join(root, 'dist-ssr')

const { render, routes } = await import(pathToFileURL(join(ssr, 'entry-server.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')

// Preload the weights the hero renders first, so text doesn't swap visibly.
const fonts = await readdir(join(dist, 'assets'))
const preload = (pattern) => {
  const file = fonts.find((f) => pattern.test(f))
  if (!file) throw new Error(`No font matching ${pattern} in dist/assets`)
  return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin>`
}
const PRELOADS =
  preload(/^space-grotesk-latin-600-normal.*\.woff2$/) +
  preload(/^inter-latin-400-normal.*\.woff2$/)

for (const route of routes) {
  const { head, html } = render(route)
  const page = template.replace('<!--head-->', head + PRELOADS).replace('<!--app-->', html)
  await writeFile(join(dist, route.file), page)
  console.log(`prerendered ${route.file}`)
}

await rm(ssr, { recursive: true })
