#!/usr/bin/env node
// Tells IndexNow engines (Bing, which also feeds Copilot, plus Yandex, Naver,
// Seznam, Yep and Amazon) that pages changed, so they recrawl in hours instead
// of weeks. Google does not use IndexNow; it reads the sitemap.
//
//   node scripts/indexnow.mjs                  # submit every URL in the live sitemap
//   node scripts/indexnow.mjs /reviews /       # submit specific paths
//   node scripts/indexnow.mjs --dry-run        # print what would be sent
//
// Run it after a production deploy that changed content. The key below is
// public by design: IndexNow checks it by fetching /<key>.txt from the site.
// To rotate it, create a new public/<newkey>.txt containing only the key,
// update KEY here, deploy, then delete the old file.

const SITE = 'https://www.tomtorranceheatingcooling.com'
const KEY = '653b316143e07a3880751c8335230c29'

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
let paths = args.filter((a) => a.startsWith('/'))

let urls
if (paths.length) {
  urls = paths.map((p) => `${SITE}${p === '/' ? '' : p}`)
} else {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text()
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
}

const body = { host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }
if (dryRun) {
  console.log(JSON.stringify(body, null, 2))
  process.exit(0)
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
})
console.log(`IndexNow: HTTP ${res.status} for ${urls.length} URL(s)`)
// 200 and 202 mean accepted. 403 means the key file is not reachable yet.
process.exit(res.status === 200 || res.status === 202 ? 0 : 1)
