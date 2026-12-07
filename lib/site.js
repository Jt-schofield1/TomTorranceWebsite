// Single source of truth for business facts (NAP, hours, areas, credentials).
// Every page, the JSON-LD, the sitemap, robots.txt and llms.txt read from here,
// so a fact changed here changes everywhere. Only put facts here that the
// business has confirmed. See README "Facts to confirm" for open questions.

// www is the live host: on Vercel the apex domain redirects to www, so every
// canonical, sitemap URL and schema @id must use www or Google sees a redirect.
export const SITE_URL = 'https://www.tomtorranceheatingcooling.com'

// The previous site. Its pages are still indexed and it shows an old phone
// number, so next.config.js 301-redirects it here once the domain is pointed
// at this Vercel project.
export const LEGACY_HOSTS = ['tomtorranceheatingandcooling.com', 'www.tomtorranceheatingandcooling.com']

export const FOUNDING_YEAR = 1985
const yearsInBusiness = new Date().getFullYear() - FOUNDING_YEAR
// Rounded down to the decade so copy does not change every January.
export const EXPERIENCE = `${Math.floor(yearsInBusiness / 10) * 10}+ years`

export const business = {
  name: 'Tom Torrance Heating & Cooling',
  // Names the business is listed under elsewhere (BBB, Yelp, directories).
  // Listing them lets search engines and AI models join those profiles to
  // this site instead of treating them as different companies.
  alternateNames: [
    'Tom Torrance HVAC',
    'Tom Torrance Heating and Cooling',
    'Tom Torrance Heating, Cooling and Refrigeration',
    'Torrance Heating, Cooling and Refrigeration',
  ],
  slogan: 'Your Comfort is Our Priority!',
  description:
    'Family and veteran owned heating, air conditioning, ductwork, air purification and water heater contractor based in Waterford, PA, serving homes and businesses across Erie County.',
  owner: 'Tom Torrance',
  familyOwned: true,
  veteranOwned: true,
  license: 'PA066651',
  phone: {
    display: '(814) 825-7066',
    e164: '+1-814-825-7066',
    href: 'tel:+18148257066',
  },
  address: {
    street: '707 Moore Rd',
    city: 'Waterford',
    state: 'PA',
    stateName: 'Pennsylvania',
    zip: '16441',
    country: 'US',
    county: 'Erie County',
  },
  mapsUrl: 'https://maps.google.com/?q=707+Moore+Rd,+Waterford,+PA+16441',
  hours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '07:00',
    closes: '20:30',
    label: 'Monday to Saturday, 7:00 AM to 8:30 PM',
    closedLabel: 'Closed Sunday',
    afterHoursNote: 'After-hour rates apply to all service calls from 5:00 PM to 8:30 PM.',
  },
  // Seasonal Clean & Check maintenance windows, shown on the home page, in
  // FAQs, on the service areas page and in llms.txt.
  season: {
    furnace: 'October 5 to December 15',
    furnaceShort: 'October 5th – December 15th',
    ac: 'late April to June 20',
    acShort: 'Late April – June 20th',
  },
  logo: '/TTlogo.png',
  // Third-party profiles that are verifiably this business.
  // Add the Google Business Profile and Facebook URLs here once confirmed.
  sameAs: [
    'https://www.bbb.org/us/pa/waterford/profile/heating-and-air-conditioning/tom-torrance-heating-cooling-and-refrigeration-0141-71036869',
    'https://www.yelp.com/biz/tom-torrance-heating-and-cooling-and-refrigeration-waterford-3',
  ],
  brands: ['Tempstar', 'REME HALO'],
}

// Towns listed on the site's Service Areas page.
export const serviceAreas = [
  'Erie', 'Millcreek', 'Harborcreek', 'North East', 'Wesleyville', 'Fairview', 'McKean',
  'Girard', 'Edinboro', 'Wattsburg', 'Union City', 'Waterford', 'Mill Village', 'Summit',
]

export const absoluteUrl = (path = '/') => `${SITE_URL}${path === '/' ? '' : path}`
export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.state} ${business.address.zip}`
