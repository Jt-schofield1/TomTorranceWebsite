// JSON-LD builders. Each page renders ONE <script type="application/ld+json">
// holding an @graph. Nodes point at each other by @id, so Google, Bing and AI
// parsers see one business entity (not a new copy per page) that publishes a
// website, offers services and is described by each page.
//
// Rules this file follows (see README "Structured data"):
//   - Only facts from lib/site.js. No ratings, review counts or reviews of the
//     business itself: Google treats those as self-serving and ineligible,
//     and invented numbers are a spam-policy risk.
//   - FAQPage only from FAQs that are rendered visibly on the same page.
//   - Validate with `npm run validate:schema` after any change.

import { SITE_URL, FOUNDING_YEAR, business, serviceAreas, absoluteUrl } from './site'
import { routeByPath, trail } from './routes'

export const ids = {
  business: `${SITE_URL}/#business`,
  website: `${SITE_URL}/#website`,
  logo: `${SITE_URL}/#logo`,
  founder: `${SITE_URL}/#founder`,
  area: `${SITE_URL}/#service-area`,
}

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: business.address.street,
  addressLocality: business.address.city,
  addressRegion: business.address.state,
  postalCode: business.address.zip,
  addressCountry: business.address.country,
}

const countyArea = {
  '@type': 'AdministrativeArea',
  '@id': ids.area,
  name: 'Erie County, Pennsylvania',
  containedInPlace: { '@type': 'State', name: 'Pennsylvania' },
}

// The services offered across the site. The service pages add their own
// detailed Service node with the same @id.
export const serviceCatalog = [
  { path: '/hvac-services/air-conditioning', name: 'Air Conditioning Installation & Repair', serviceType: 'Air conditioning installation, repair and maintenance' },
  { path: '/hvac-services/furnace-installation-repair', name: 'Furnace Installation & Repair', serviceType: 'Furnace installation, repair and maintenance' },
  { path: '/hvac-services/ductwork', name: 'Ductwork Services', serviceType: 'Ductwork installation, repair and sealing' },
  { path: '/hvac-services/air-purification', name: 'Air Purification Systems', serviceType: 'Indoor air quality and in-duct air purification' },
  { path: '/water-heater-services/installation', name: 'Water Heater Installation', serviceType: 'Water heater installation' },
  { path: '/water-heater-services/repair', name: 'Water Heater Repair', serviceType: 'Water heater repair' },
  { path: '/water-heater-services/tankless', name: 'Tankless Water Heaters', serviceType: 'Tankless water heater installation and service' },
  { path: '/water-heater-services/traditional', name: 'Traditional Water Heaters', serviceType: 'Tank water heater installation and service' },
]

const serviceId = (path) => `${absoluteUrl(path)}#service`

export function businessNode() {
  return {
    '@type': 'HVACBusiness',
    '@id': ids.business,
    name: business.name,
    alternateName: business.alternateNames,
    description: business.description,
    slogan: business.slogan,
    url: absoluteUrl('/'),
    telephone: business.phone.e164,
    address: postalAddress,
    hasMap: business.mapsUrl,
    logo: {
      '@type': 'ImageObject',
      '@id': ids.logo,
      url: absoluteUrl(business.logo),
      contentUrl: absoluteUrl(business.logo),
      caption: `${business.name} logo`,
    },
    image: { '@id': ids.logo },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: business.hours.days,
        opens: business.hours.opens,
        closes: business.hours.closes,
      },
    ],
    areaServed: [
      countyArea,
      ...serviceAreas.map((name) => ({
        '@type': 'City',
        name: `${name}, PA`,
        containedInPlace: { '@id': ids.area },
      })),
    ],
    founder: { '@type': 'Person', '@id': ids.founder, name: business.owner },
    foundingDate: String(FOUNDING_YEAR),
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      name: `Pennsylvania contractor license ${business.license}`,
      identifier: business.license,
    },
    knowsAbout: [
      'Furnace installation and repair',
      'Air conditioning installation and repair',
      'Ductwork installation and repair',
      'Indoor air quality',
      'REME HALO in-duct air purifiers',
      'Tank water heaters',
      'Tankless water heaters',
      'HVAC maintenance',
    ],
    makesOffer: serviceCatalog.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', '@id': serviceId(s.path), name: s.name, url: absoluteUrl(s.path) },
    })),
    sameAs: business.sameAs,
  }
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: absoluteUrl('/'),
    name: business.name,
    alternateName: business.alternateNames[0],
    inLanguage: 'en-US',
    publisher: { '@id': ids.business },
  }
}

export function breadcrumbNode(path) {
  const items = trail(path)
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function webPageNode({ path, title, description, type = 'WebPage', image }) {
  const route = routeByPath[path]
  return {
    '@type': type,
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    inLanguage: 'en-US',
    isPartOf: { '@id': ids.website },
    about: { '@id': ids.business },
    ...(path !== '/' ? { breadcrumb: { '@id': `${absoluteUrl(path)}#breadcrumb` } } : {}),
    ...(route?.lastModified ? { dateModified: route.lastModified } : {}),
    ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(image) } } : {}),
  }
}

export function serviceNode({ path, name, description, serviceType, offers }) {
  return {
    '@type': 'Service',
    '@id': serviceId(path),
    name,
    serviceType: serviceType || name,
    description,
    url: absoluteUrl(path),
    provider: { '@id': ids.business },
    areaServed: { '@id': ids.area },
    ...(offers?.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name,
            itemListElement: offers.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o } })),
          },
        }
      : {}),
  }
}

export function faqNode(path, faqs) {
  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(path)}#faq`,
    isPartOf: { '@id': `${absoluteUrl(path)}#webpage` },
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

// Builds the full graph for a page.
//   pageGraph({ path, title, description, type, image, service, faqs, extra })
export function pageGraph({ path, title, description, type, image, service, faqs, extra = [] }) {
  const graph = [businessNode(), websiteNode(), webPageNode({ path, title, description, type, image })]
  if (path !== '/') graph.push(breadcrumbNode(path))
  if (service) {
    graph.push(serviceNode({ path, ...service }))
    graph[2].mainEntity = { '@id': serviceId(path) }
  }
  if (faqs?.length) graph.push(faqNode(path, faqs))
  graph.push(...extra)
  return { '@context': 'https://schema.org', '@graph': graph }
}
