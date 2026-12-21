import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'

const root = new URL('../dist/', import.meta.url)
const html = await readFile(new URL('index.html', root), 'utf8')
const sitemap = await readFile(new URL('sitemap.xml', root), 'utf8')
const robots = await readFile(new URL('robots.txt', root), 'utf8')
const order = ['home', 'about', 'projects', 'skills', 'experience', 'education', 'contact']
let last = -1
for (const id of order) {
  const index = html.indexOf(`id="${id}"`)
  assert.ok(index > last, `Missing or out of order section: ${id}`)
  last = index
}
assert.match(html, /<h1[^>]*>Ankit <span>Joshi<\/span>/)
assert.match(html, /<img[^>]+alt="Portrait of Ankit Joshi"/)
assert.match(html, /<img[^>]+alt="University of Louisiana at Lafayette official logo"/)
assert.match(html, /Register Report, Client Project/)
assert.doesNotMatch(html, /GPA:|337-832-8283/i)
assert.match(html, /<link rel="canonical" href="https:\/\/ankit-joshi\.com\.np\/"/)
const jsonLd = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1]
assert.ok(jsonLd, 'Missing structured data')
const graph = JSON.parse(jsonLd)['@graph']
assert.equal(graph.find(node => node['@type'] === 'Person')?.name, 'Ankit Joshi')
assert.equal(graph.find(node => node['@type'] === 'WebSite')?.url, 'https://ankit-joshi.com.np/')
assert.match(sitemap, /<image:loc>https:\/\/ankit-joshi\.com\.np\/images\/ankit-joshi-1122\.webp<\/image:loc>/)
assert.match(robots, /Sitemap: https:\/\/ankit-joshi\.com\.np\/sitemap\.xml/)
for (const asset of ['images/ankit-joshi-1122.webp', 'ull-lafayette-logo.svg', 'favicon.ico', 'favicon-16.png', 'favicon-32.png', 'favicon-48.png', 'favicon-96.png', 'apple-touch-icon.png', 'site.webmanifest']) {
  assert.ok((await stat(new URL(asset, root))).size > 0, `Missing asset: ${asset}`)
}
console.log('Verified static HTML, section order, identity data, sitemap, and portrait assets.')
