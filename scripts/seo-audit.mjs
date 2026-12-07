#!/usr/bin/env node
// On-page SEO audit for a running copy of the site.
//
//   node scripts/seo-audit.mjs http://localhost:3000 [--json out.json]
//
// It reads /sitemap.xml (falling back to a built-in route list), fetches every
// page and reports the things search engines and AI crawlers read first:
// title, description, canonical, robots meta, H1, JSON-LD, image alt text,
// landmark structure and word count. No dependencies beyond Node 18+.

const FALLBACK_ROUTES = [
  '/', '/about-us', '/contact-us', '/reviews', '/service-areas',
  '/hvac-services', '/hvac-services/air-conditioning', '/hvac-services/furnace-installation-repair',
  '/hvac-services/ductwork', '/hvac-services/air-purification',
  '/water-heater-services', '/water-heater-services/installation', '/water-heater-services/repair',
  '/water-heater-services/tankless', '/water-heater-services/traditional',
]

const args = process.argv.slice(2)
const base = (args[0] || 'http://localhost:3000').replace(/\/$/, '')
const jsonOut = args.includes('--json') ? args[args.indexOf('--json') + 1] : null

const decode = (s = '') =>
  s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}=("([^"]*)"|'([^']*)')`, 'i'))
  return m ? decode(m[2] ?? m[3]) : null
}

function metaContent(html, key, value) {
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    if ((attr(tag, key) || '').toLowerCase() === value.toLowerCase()) return attr(tag, 'content')
  }
  return null
}

function visibleText(html) {
  return decode(
    html
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  ).replace(/\s+/g, ' ').trim()
}

async function routesFromSitemap() {
  try {
    const res = await fetch(`${base}/sitemap.xml`)
    if (!res.ok) return null
    const xml = await res.text()
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
    return locs.filter((p) => !/\.(txt|md|xml)$/.test(p))
  } catch {
    return null
  }
}

function auditPage(path, status, html, finalUrl) {
  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').trim()
  const description = metaContent(html, 'name', 'description')
  const robots = metaContent(html, 'name', 'robots')
  const canonicalTag = (html.match(/<link\b[^>]*rel="canonical"[^>]*>/i) || [])[0]
  const canonical = canonicalTag ? attr(canonicalTag, 'href') : null
  const ogImage = metaContent(html, 'property', 'og:image')
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => visibleText(m[1]))
  const headings = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]))
  let skipped = 0
  for (let i = 1; i < headings.length; i++) if (headings[i] - headings[i - 1] > 1) skipped++
  const imgs = html.match(/<img\b[^>]*>/gi) || []
  const imgsNoAlt = imgs.filter((t) => attr(t, 'alt') === null).length
  const mains = (html.match(/<main\b/gi) || []).length
  const ld = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1])
  const ldTypes = []
  let ldErrors = 0
  for (const block of ld) {
    try {
      const data = JSON.parse(block)
      const nodes = Array.isArray(data) ? data : data['@graph'] || [data]
      for (const n of nodes) ldTypes.push([].concat(n['@type']).join('/'))
    } catch {
      ldErrors++
    }
  }
  const internalLinks = new Set(
    [...html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/gi)].map((m) => m[1].replace(/\/$/, '') || '/')
  ).size
  const text = visibleText((html.match(/<main\b[\s\S]*<\/main>/i) || [html])[0])
  const words = text ? text.split(' ').length : 0

  const issues = []
  if (status !== 200) issues.push(`status ${status}`)
  if (!title) issues.push('no title')
  else if (title.length > 65) issues.push(`title ${title.length} chars`)
  if (!description) issues.push('no meta description')
  else if (description.length > 160) issues.push(`description ${description.length} chars`)
  if (!canonical) issues.push('no canonical')
  else if (new URL(canonical).pathname.replace(/\/$/, '') !== path.replace(/\/$/, '')) issues.push(`canonical points elsewhere: ${canonical}`)
  if (robots && /noindex/i.test(robots)) issues.push('noindex')
  if (h1s.length !== 1) issues.push(`${h1s.length} H1s`)
  if (skipped) issues.push(`${skipped} skipped heading level(s)`)
  if (imgsNoAlt) issues.push(`${imgsNoAlt} img without alt`)
  if (mains !== 1) issues.push(`${mains} <main> elements`)
  if (!ld.length) issues.push('no JSON-LD')
  if (ldErrors) issues.push(`${ldErrors} JSON-LD block(s) fail to parse`)
  if (!ogImage) issues.push('no og:image')

  return { path, status, finalUrl, title, titleLength: title.length, description, descriptionLength: description?.length || 0, canonical, robots, h1: h1s, jsonLdBlocks: ld.length, jsonLdTypes: ldTypes, ogImage, imgs: imgs.length, imgsNoAlt, mains, internalLinks, words, issues }
}

async function fileCheck(path, expectType) {
  try {
    const res = await fetch(`${base}${path}`)
    const body = await res.text()
    return { path, status: res.status, type: res.headers.get('content-type'), bytes: body.length, ok: res.ok && (!expectType || (res.headers.get('content-type') || '').includes(expectType)), body }
  } catch (e) {
    return { path, status: 0, ok: false, error: String(e) }
  }
}

const routes = (await routesFromSitemap()) || FALLBACK_ROUTES
const pages = []
for (const path of routes) {
  const res = await fetch(`${base}${path}`, { redirect: 'follow' })
  pages.push(auditPage(path, res.status, await res.text(), res.url))
}

const robots = await fileCheck('/robots.txt', 'text/plain')
const sitemap = await fileCheck('/sitemap.xml', 'xml')
const llms = await fileCheck('/llms.txt')
const llmsFull = await fileCheck('/llms-full.txt')
const notFound = await fetch(`${base}/this-page-does-not-exist-${Date.now()}`)

const sitemapDates = [...(sitemap.body || '').matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1])
const summary = {
  base,
  pages: pages.length,
  pagesWithIssues: pages.filter((p) => p.issues.length).length,
  totalIssues: pages.reduce((n, p) => n + p.issues.length, 0),
  avgWords: Math.round(pages.reduce((n, p) => n + p.words, 0) / pages.length),
  jsonLdTypes: [...new Set(pages.flatMap((p) => p.jsonLdTypes))].sort(),
  robots: { status: robots.status, sitemapLine: /^sitemap:\s*(.+)$/im.exec(robots.body || '')?.[1] || null },
  sitemap: { status: sitemap.status, urls: (sitemap.body?.match(/<loc>/g) || []).length, distinctLastmod: new Set(sitemapDates).size },
  llmsTxt: llms.status,
  llmsFullTxt: llmsFull.status,
  notFoundStatus: notFound.status,
}

for (const p of pages) {
  console.log(`\n${p.path}  [${p.status}]  ${p.words} words, ${p.internalLinks} internal links`)
  console.log(`  title (${p.titleLength}): ${p.title}`)
  console.log(`  desc  (${p.descriptionLength}): ${p.description || '-'}`)
  console.log(`  canonical: ${p.canonical || '-'}`)
  console.log(`  h1: ${p.h1.join(' | ') || '-'}`)
  console.log(`  json-ld: ${p.jsonLdTypes.join(', ') || '-'}`)
  console.log(`  issues: ${p.issues.join('; ') || 'none'}`)
}
console.log('\nSUMMARY', JSON.stringify(summary, null, 2))

if (jsonOut) {
  const fs = await import('node:fs')
  fs.writeFileSync(jsonOut, JSON.stringify({ summary, pages }, null, 2))
}
