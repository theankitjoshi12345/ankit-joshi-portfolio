import { readFile, writeFile } from 'node:fs/promises'

const { render } = await import('../.ssr-build/entry-server.js')
const path = new URL('../dist/index.html', import.meta.url)
const html = await readFile(path, 'utf8')
const marker = '<div id="root"></div>'
if (!html.includes(marker)) throw new Error('Missing root element in production HTML')
await writeFile(path, html.replace(marker, `<div id="root">${render()}</div>`))
