// Writes each page's HTML into the build, so it can be read without JavaScript.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const { pages } = await import('../.ssr/prerender.js')
for (const [file, render] of Object.entries(pages)) {
  const path = `dist/${file}`
  const html = readFileSync(path, 'utf8')
  if (!html.includes('<!--app-->')) throw new Error(`No <!--app--> marker in ${path}`)
  writeFileSync(path, html.replace('<!--app-->', () => render()))
}
rmSync('.ssr', { recursive: true })
