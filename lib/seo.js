// Per-page metadata helper. Next.js merges metadata shallowly, so a page that
// sets openGraph replaces the layout's whole openGraph object. buildMetadata
// always returns complete objects so no page loses its image, site name or
// locale.

import { business } from './site'

export const DEFAULT_OG_IMAGE = { url: '/og', width: 1200, height: 630, alt: `${business.name}, HVAC and water heaters in Erie County, PA` }

export function buildMetadata({ path, title, description, image }) {
  const images = image ? [{ url: image.url, width: image.width, height: image.height, alt: image.alt }] : [DEFAULT_OG_IMAGE]
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, types: { 'text/plain': [{ url: '/llms.txt', title: 'Site summary for AI assistants (llms.txt)' }] } },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: business.name,
      url: path,
      title,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: images.map((i) => i.url),
    },
  }
}
