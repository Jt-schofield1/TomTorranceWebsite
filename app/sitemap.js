import { routes } from '../lib/routes'
import { absoluteUrl } from '../lib/site'

// sitemap.xml built from lib/routes.js. lastModified is the real date each
// page's content last changed (set by hand in lib/routes.js), not the build
// date: search engines stop trusting lastmod that changes on every deploy.
// changefreq and priority are omitted because Google and Bing ignore them.
export default function sitemap() {
  return routes.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: new Date(`${r.lastModified}T00:00:00Z`),
  }))
}
