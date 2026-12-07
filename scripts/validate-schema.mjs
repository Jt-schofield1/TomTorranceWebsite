#!/usr/bin/env node
// Validates every JSON-LD block on a running copy of the site against the
// official schema.org vocabulary, plus the Google structured-data rules this
// site relies on.
//
//   node scripts/validate-schema.mjs http://localhost:3000 path/to/schemaorg-current-https.jsonld
//
// Get the vocabulary file from
// https://github.com/schemaorg/schemaorg/tree/main/data/releases (any recent
// release, file schemaorg-current-https.jsonld). It is 1.5 MB, so it is not
// committed.
//
// Checks:
//   - every JSON-LD block parses
//   - every @type is a real schema.org type
//   - every property exists and is allowed on that type (domainIncludes,
//     walking the type hierarchy)
//   - every internal "@id" reference resolves to a node on the same page
//   - BreadcrumbList / LocalBusiness / FAQPage / Service rules Google documents
//   - no AggregateRating or Review markup about the business itself
//     (Google treats that as self-serving and ineligible)
//   - every FAQ question and answer in the markup is visible on the page
// Exit code 1 when any error is found.

import fs from 'node:fs'

const [baseArg, vocabPath] = process.argv.slice(2)
if (!vocabPath) {
  console.error('usage: node scripts/validate-schema.mjs <baseUrl> <schemaorg-current-https.jsonld>')
  process.exit(2)
}
const base = baseArg.replace(/\/$/, '')

// ---- vocabulary -----------------------------------------------------------
const graph = JSON.parse(fs.readFileSync(vocabPath, 'utf8'))['@graph']
const strip = (id) => id.replace(/^schema:/, '')
const types = new Map() // type -> [supertypes]
const props = new Map() // prop -> Set(domain types)
for (const node of graph) {
  const t = [].concat(node['@type'])
  const id = strip(node['@id'])
  if (t.includes('rdfs:Class')) {
    types.set(id, [].concat(node['rdfs:subClassOf'] || []).map((x) => strip(x['@id'])))
  }
  if (t.includes('rdf:Property')) {
    props.set(id, new Set([].concat(node['schema:domainIncludes'] || []).map((x) => strip(x['@id']))))
  }
}
const ancestors = (type, seen = new Set()) => {
  if (seen.has(type)) return seen
  seen.add(type)
  for (const s of types.get(type) || []) ancestors(s, seen)
  return seen
}

// ---- page helpers ---------------------------------------------------------
const decode = (s = '') =>
  s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
const visibleText = (html) =>
  decode(html.replace(/<script\b[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

async function routes() {
  const xml = await (await fetch(`${base}/sitemap.xml`)).text()
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname).filter((p) => !/\.(txt|md|xml)$/.test(p))
}

// ---- validation -----------------------------------------------------------
const report = []
let errorCount = 0
let warnCount = 0
let nodeCount = 0

for (const path of await routes()) {
  const html = await (await fetch(`${base}${path}`)).text()
  const text = norm(visibleText(html))
  const errors = []
  const warnings = []
  const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1])
  const nodes = []
  const ids = new Set()

  for (const raw of blocks) {
    let data
    try {
      data = JSON.parse(raw)
    } catch (e) {
      errors.push(`JSON-LD does not parse: ${e.message}`)
      continue
    }
    if (!data['@context'] || !String(data['@context']).includes('schema.org')) warnings.push('block without a schema.org @context')
    for (const n of Array.isArray(data) ? data : data['@graph'] || [data]) nodes.push(n)
  }

  // collect every node, including nested ones, and their @ids
  const all = []
  const walk = (v, where) => {
    if (Array.isArray(v)) return v.forEach((x) => walk(x, where))
    if (v && typeof v === 'object') {
      if (v['@type']) {
        all.push({ node: v, where })
        if (v['@id']) ids.add(v['@id'])
      }
      for (const [k, x] of Object.entries(v)) if (!k.startsWith('@')) walk(x, `${where}.${k}`)
    }
  }
  nodes.forEach((n, i) => walk(n, `#${i}`))
  nodeCount += all.length

  for (const { node, where } of all) {
    const nodeTypes = [].concat(node['@type'])
    const lineage = new Set()
    for (const t of nodeTypes) {
      if (!types.has(t)) errors.push(`${where}: unknown type ${t}`)
      else ancestors(t).forEach((a) => lineage.add(a))
    }
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith('@')) continue
      if (!props.has(k)) {
        errors.push(`${where} (${nodeTypes}): unknown property "${k}"`)
        continue
      }
      const domain = props.get(k)
      if (![...domain].some((d) => lineage.has(d))) errors.push(`${where} (${nodeTypes}): "${k}" is not a property of ${nodeTypes}`)
      // references with only an @id must resolve on the page (or be external)
      for (const ref of [].concat(v)) {
        if (ref && typeof ref === 'object' && ref['@id'] && Object.keys(ref).length === 1) {
          const id = ref['@id']
          if (!ids.has(id)) warnings.push(`${where}.${k}: @id ${id} is not defined on this page`)
        }
      }
    }

    // Google rules
    if (nodeTypes.includes('BreadcrumbList')) {
      const items = [].concat(node.itemListElement || [])
      if (items.length < 1) errors.push('BreadcrumbList has no items')
      items.forEach((it, i) => {
        if (it.position !== i + 1) errors.push(`Breadcrumb item ${i} position ${it.position}`)
        if (!it.name) errors.push(`Breadcrumb item ${i} has no name`)
        if (!it.item && i !== items.length - 1) errors.push(`Breadcrumb item ${i} has no item URL`)
      })
    }
    const topLevel = /^#\d+$/.test(where)
    if (topLevel && lineage.has('LocalBusiness')) {
      if (!node.address) errors.push(`${nodeTypes}: LocalBusiness without address`)
      if (!node.telephone) warnings.push(`${nodeTypes}: no telephone`)
      if (!node.url) warnings.push(`${nodeTypes}: no url`)
    }
    if (nodeTypes.includes('AggregateRating') || nodeTypes.includes('Review')) {
      errors.push(`${where}: ${nodeTypes} markup present. Reviews of the business on its own site are self-serving and ineligible.`)
    }
    if (nodeTypes.includes('Question')) {
      const q = norm(node.name || '')
      const a = norm(node.acceptedAnswer?.text || '')
      if (!q || !text.includes(q)) errors.push(`FAQ question not visible on page: "${node.name}"`)
      if (!a || !text.includes(a)) errors.push(`FAQ answer not visible on page for: "${node.name}"`)
    }
    if (topLevel && nodeTypes.includes('Service') && !node.provider) warnings.push('Service without provider')
  }

  errorCount += errors.length
  warnCount += warnings.length
  report.push({ path, blocks: blocks.length, nodes: all.length, types: [...new Set(all.flatMap((x) => [].concat(x.node['@type'])))], errors, warnings })
}

for (const r of report) {
  console.log(`${r.errors.length ? 'FAIL' : 'PASS'}  ${r.path}  (${r.blocks} block(s), ${r.nodes} nodes: ${r.types.join(', ')})`)
  for (const e of r.errors) console.log(`   error: ${e}`)
  for (const w of r.warnings) console.log(`   warn:  ${w}`)
}
console.log(`\n${report.length} pages, ${nodeCount} nodes, ${errorCount} errors, ${warnCount} warnings`)
process.exit(errorCount ? 1 : 0)
