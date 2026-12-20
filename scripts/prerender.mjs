import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { applyPageMetadata, pages, render } from '../dist-ssr/entry-server.js'

const buildDirectory = resolve(process.cwd(), 'dist')
const rootMarker = '<div id="root"></div>'
const template = await readFile(join(buildDirectory, 'index.html'), 'utf8')

if (!template.includes(rootMarker)) {
  throw new Error('Unable to locate the application root in the built HTML.')
}

for (const [page, { path }] of Object.entries(pages)) {
  const directory = join(buildDirectory, path)
  const document = applyPageMetadata(template, page)
    .replace(rootMarker, () => `<div id="root">${render(page)}</div>`)

  await mkdir(directory, { recursive: true })
  await writeFile(join(directory, 'index.html'), document)
}
