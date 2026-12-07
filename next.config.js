/** @type {import('next').NextConfig} */

const NEW_SITE = 'https://www.tomtorranceheatingcooling.com'
const LEGACY_HOST = '(?:www\\.)?tomtorranceheatingandcooling\\.com'

// Pages of the old site (tomtorranceheatingandcooling.com) and where each now
// lives. The old site is still indexed with an old phone number, so once that
// domain is attached to this Vercel project these 301s move its rankings and
// visitors here. The same paths also redirect on the new domain in case
// anyone links to them.
const legacyPaths = [
  ['/hvac-services/ac-installation', '/hvac-services/air-conditioning'],
  ['/hvac-services/ac-repair', '/hvac-services/air-conditioning'],
  ['/hvac-services/furnace-installation', '/hvac-services/furnace-installation-repair'],
  ['/hvac-services/furnace-repair', '/hvac-services/furnace-installation-repair'],
  ['/hvac-services/ductwork-installation', '/hvac-services/ductwork'],
  ['/hvac-services/ductwork-repair', '/hvac-services/ductwork'],
  ['/hvac-services/air-purification', '/hvac-services/air-purification'],
  ['/water-heaters', '/water-heater-services'],
  ['/water-heaters/tankless-water-heaters', '/water-heater-services/tankless'],
  ['/water-heaters/instant-hot-water-tanks', '/water-heater-services/traditional'],
  ['/tankless-water-heaters', '/water-heater-services/tankless'],
  ['/instant-hot-water-tanks', '/water-heater-services/traditional'],
  ['/about', '/about-us'],
  ['/contact', '/contact-us'],
]

const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        source: '/:file(llms.txt|llms-full.txt|robots.txt|sitemap.xml)',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ]
  },
  async redirects() {
    const onLegacyHost = legacyPaths.map(([from, to]) => ({
      source: `${from}{/}?`,
      has: [{ type: 'host', value: LEGACY_HOST }],
      destination: `${NEW_SITE}${to}`,
      permanent: true,
    }))
    const onNewHost = legacyPaths
      .filter(([from, to]) => from !== to)
      .map(([from, to]) => ({ source: `${from}{/}?`, destination: to, permanent: true }))
    return [
      ...onLegacyHost,
      // Any other old-domain URL goes to the same path here: pages that exist
      // on both sites (e.g. /reviews) keep their rankings, and anything else
      // gets a real 404 instead of a soft-404 redirect to the home page.
      // Note: Next.js strips a trailing slash first, so a slashed old URL takes
      // two hops (old/x/ -> old/x -> new page). Google follows that fine.
      { source: '/:path*', has: [{ type: 'host', value: LEGACY_HOST }], destination: `${NEW_SITE}/:path*`, permanent: true },
      ...onNewHost,
    ]
  },
}

module.exports = nextConfig
