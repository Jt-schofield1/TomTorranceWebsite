// Registry of every indexable page. The sitemap, llms.txt, breadcrumbs and
// the schema graph are built from this list.
//
// lastModified: bump it (YYYY-MM-DD) whenever you meaningfully change that
// page's content. Bing and Google use it to decide what to recrawl, and
// Google ignores sitemaps whose dates change on every build, so never set it
// to "today" automatically.

export const routes = [
  { path: '/', name: 'Home', lastModified: '2026-12-07', summary: 'Overview of heating, cooling, water heater and air quality services in Erie County, seasonal Clean & Check maintenance, and how to book.' },
  { path: '/hvac-services', name: 'HVAC Services', lastModified: '2026-12-07', summary: 'All heating, ventilation and air conditioning services: AC, furnaces, ductwork and air purification.' },
  { path: '/hvac-services/air-conditioning', name: 'Air Conditioning Installation & Repair', parent: '/hvac-services', lastModified: '2026-12-07', summary: 'Central AC installation, repair and maintenance, warning signs and when to replace.' },
  { path: '/hvac-services/furnace-installation-repair', name: 'Furnace Installation & Repair', parent: '/hvac-services', lastModified: '2026-12-07', summary: 'Furnace installation, repair and maintenance, warning signs, what to weigh in a new furnace and when to replace.' },
  { path: '/hvac-services/ductwork', name: 'Ductwork Services', parent: '/hvac-services', lastModified: '2026-12-07', summary: 'Ductwork installation, repair, sealing and airflow fixes.' },
  { path: '/hvac-services/air-purification', name: 'Air Purification Systems', parent: '/hvac-services', lastModified: '2026-12-07', summary: 'REME HALO in-duct purifiers, UV, HEPA and carbon filtration for indoor air quality.' },
  { path: '/water-heater-services', name: 'Water Heater Services', lastModified: '2026-12-07', summary: 'Tank and tankless water heater installation, repair and maintenance.' },
  { path: '/water-heater-services/installation', name: 'Water Heater Installation', parent: '/water-heater-services', lastModified: '2026-12-07', summary: 'Sizing and installing gas and electric tank and tankless water heaters.' },
  { path: '/water-heater-services/repair', name: 'Water Heater Repair', parent: '/water-heater-services', lastModified: '2026-12-07', summary: 'Diagnosing and repairing no hot water, leaks, noise and temperature swings.' },
  { path: '/water-heater-services/tankless', name: 'Tankless Water Heaters', parent: '/water-heater-services', lastModified: '2026-12-07', summary: 'On-demand tankless water heater installation, repair and maintenance.' },
  { path: '/water-heater-services/traditional', name: 'Traditional Water Heaters', parent: '/water-heater-services', lastModified: '2026-12-07', summary: 'Gas and electric tank water heaters, 40 to 80 gallons.' },
  { path: '/service-areas', name: 'Service Areas', lastModified: '2026-12-07', summary: 'Towns served across Erie County and what Erie’s climate and housing mean for heating, cooling and hot water.' },
  { path: '/about-us', name: 'About Us', lastModified: '2026-12-07', summary: 'Who Tom Torrance Heating & Cooling is: family and veteran owned, licensed and insured, based in Waterford, PA.' },
  { path: '/reviews', name: 'Reviews', lastModified: '2026-12-07', summary: 'Customer testimonials and where to leave a review.' },
  { path: '/contact-us', name: 'Contact Us', lastModified: '2026-12-07', summary: 'Phone, address, hours, map and a request form for service or a free estimate.' },
]

export const routeByPath = Object.fromEntries(routes.map((r) => [r.path, r]))

// Home > parent > page, as [{ name, path }]
export function trail(path) {
  const out = []
  let r = routeByPath[path]
  while (r) {
    out.unshift({ name: r.name, path: r.path })
    r = r.parent ? routeByPath[r.parent] : null
  }
  if (path !== '/') out.unshift({ name: 'Home', path: '/' })
  return out
}
