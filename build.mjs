import { build } from 'vite'
import { readFile, writeFile, mkdir, cp, rm } from 'node:fs/promises'
await build()
await build({ build: { ssr: 'src/prerender.tsx', outDir: '.ssr', minify: false } })
const { render } = await import('./.ssr/prerender.js')
const template = await readFile('dist/index.html', 'utf8')
for (const lang of ['es', 'en']) {
  let html = template.replace('<!--app-->', render(lang)).replace('<html lang="es">', `<html lang="${lang}">`)
  if (lang === 'en') html = html.replace('Sistemas de IA en producción. Agentes, herramientas y código que verifica. El portfolio de Alejandro Muñoz de la Morena.', 'Production AI systems. Agents, tools and code that verifies. Alejandro Muñoz de la Morena’s portfolio.')
  await writeFile(`dist/${lang === 'es' ? 'index' : 'english'}.html`, html)
}
// Reproducible static release for anonymous hosting, separate from Pages.
await rm('release', { recursive: true, force: true })
await mkdir('release', { recursive: true })
await cp('dist', 'release', { recursive: true })
