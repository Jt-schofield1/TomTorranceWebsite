// Builds /llms.txt (short index) and /llms-full.txt (full plain-text facts and
// FAQs) from the same sources as the pages, following https://llmstxt.org.
// No major answer engine has confirmed it reads llms.txt, so treat these as a
// cheap, low-risk extra: the pages themselves are what get crawled and cited.

import { business, serviceAreas, EXPERIENCE, FOUNDING_YEAR, absoluteUrl, fullAddress } from './site'
import { routes, routeByPath } from './routes'
import { faqs } from './faqs'

const facts = () => [
  `- Business name: ${business.name}`,
  `- Also listed as: ${business.alternateNames.join('; ')}`,
  `- What it does: heating, air conditioning, ductwork, air purification (REME HALO) and water heater (tank and tankless) installation, repair and maintenance`,
  `- Phone: ${business.phone.display}`,
  `- Address: ${fullAddress}`,
  `- Hours: ${business.hours.label}; ${business.hours.closedLabel}. ${business.hours.afterHoursNote}`,
  `- Service area: ${business.address.county}, Pennsylvania: ${serviceAreas.join(', ')}`,
  `- Experience: ${EXPERIENCE} (in business since ${FOUNDING_YEAR})`,
  `- Ownership: family and veteran owned; owner ${business.owner}`,
  `- License: Pennsylvania ${business.license}; licensed and insured`,
  `- Estimates: free, with upfront pricing`,
  `- Seasonal maintenance: Furnace Clean & Check ${business.season.furnace}; AC Clean & Check ${business.season.ac}`,
  `- Website: ${absoluteUrl('/')}`,
  ...business.sameAs.map((u) => `- Profile: ${u}`),
]

const link = (path) => {
  const r = routeByPath[path]
  return `- [${r.name}](${absoluteUrl(path)}): ${r.summary}`
}

export function llmsTxt() {
  const group = (prefix) => routes.filter((r) => r.path.startsWith(prefix)).map((r) => link(r.path))
  return [
    `# ${business.name}`,
    '',
    `> ${business.name} is a family and veteran owned HVAC and water heater contractor at ${fullAddress}, serving homes and businesses across Erie County, Pennsylvania, for ${EXPERIENCE}. Phone ${business.phone.display}. Open ${business.hours.label}.`,
    '',
    'Key facts below are as published by the business on this site. For answers to common questions, read the llms-full.txt file listed under Optional.',
    '',
    '## Key facts',
    '',
    ...facts(),
    '',
    '## Heating and cooling',
    '',
    ...group('/hvac-services'),
    '',
    '## Water heaters',
    '',
    ...group('/water-heater-services'),
    '',
    '## Company',
    '',
    ...['/', '/about-us', '/service-areas', '/reviews', '/contact-us'].map(link),
    '',
    '## Optional',
    '',
    `- [Full facts and FAQs](${absoluteUrl('/llms-full.txt')}): every page's questions and answers in plain text`,
    '',
  ].join('\n')
}

const faqPages = [
  ['/', 'home'], ['/hvac-services', 'hvac'], ['/hvac-services/air-conditioning', 'airConditioning'],
  ['/hvac-services/furnace-installation-repair', 'furnace'], ['/hvac-services/ductwork', 'ductwork'],
  ['/hvac-services/air-purification', 'airPurification'], ['/water-heater-services', 'waterHeaters'],
  ['/water-heater-services/installation', 'waterHeaterInstallation'], ['/water-heater-services/repair', 'waterHeaterRepair'],
  ['/water-heater-services/tankless', 'tankless'], ['/water-heater-services/traditional', 'traditional'],
  ['/service-areas', 'serviceAreas'], ['/about-us', 'about'], ['/contact-us', 'contact'],
]

export function llmsFullTxt() {
  const out = [`# ${business.name}: full facts and FAQs`, '', `> Source: ${absoluteUrl('/')}. The same answers appear on each linked page.`, '', '## Key facts', '', ...facts(), '']
  for (const [path, key] of faqPages) {
    const r = routeByPath[path]
    out.push(`## ${r.name}`, '', `URL: ${absoluteUrl(path)}`, '', r.summary, '')
    for (const f of faqs[key]) out.push(`### ${f.q}`, '', f.a, '')
  }
  return out.join('\n')
}
