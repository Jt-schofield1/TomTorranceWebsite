import Link from 'next/link'
import Image from 'next/image'
import { Phone, MapPin, Clock, ExternalLink } from 'lucide-react'
import { business, EXPERIENCE } from '../lib/site'

// Every page links to every service page from here, so crawlers reach the
// whole site in one hop and each service page gets sitewide internal links.
const serviceLinks = [
  { name: 'Air Conditioning', href: '/hvac-services/air-conditioning' },
  { name: 'Furnace Installation & Repair', href: '/hvac-services/furnace-installation-repair' },
  { name: 'Ductwork', href: '/hvac-services/ductwork' },
  { name: 'Air Purification (REME HALO)', href: '/hvac-services/air-purification' },
  { name: 'Water Heater Installation', href: '/water-heater-services/installation' },
  { name: 'Water Heater Repair', href: '/water-heater-services/repair' },
  { name: 'Tankless Water Heaters', href: '/water-heater-services/tankless' },
  { name: 'Tank Water Heaters', href: '/water-heater-services/traditional' },
]

const companyLinks = [
  { name: 'About Us', href: '/about-us' },
  { name: 'HVAC Services', href: '/hvac-services' },
  { name: 'Water Heater Services', href: '/water-heater-services' },
  { name: 'Service Areas', href: '/service-areas' },
  { name: 'Reviews', href: '/reviews' },
  { name: 'Contact Us', href: '/contact-us' },
]

const profiles = [
  { name: 'Yelp', href: 'https://www.yelp.com/biz/tom-torrance-heating-and-cooling-and-refrigeration-waterford-3' },
  { name: 'Google reviews', href: 'https://www.google.com/search?q=Tom+Torrance+Heating+%26+Cooling+reviews' },
  { name: 'Better Business Bureau', href: 'https://www.bbb.org/us/pa/waterford/profile/heating-and-air-conditioning/tom-torrance-heating-cooling-and-refrigeration-0141-71036869' },
]

const linkClass = 'text-white hover:text-accentRed transition-colors'

export default function Footer() {
  return (
    <footer className="bg-darkNavy text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Name, address, phone, hours: identical to the schema and Google Business Profile */}
          <div>
            <Link href="/" className="inline-block mb-4" aria-label={`${business.name} home`}>
              <Image src="/TTlogo.png" alt={`${business.name} logo`} width={200} height={112} className="h-12 w-auto bg-white rounded p-2" />
            </Link>
            <p className="font-montserrat font-semibold mb-3">{business.name}</p>
            <address className="not-italic space-y-3">
              <a href={business.phone.href} className="flex items-center space-x-2 text-white hover:text-accentRed transition-colors">
                <Phone className="w-5 h-5" aria-hidden="true" />
                <span className="text-lg font-semibold">{business.phone.display}</span>
              </a>
              <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start space-x-2 text-white hover:text-accentRed transition-colors">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" aria-hidden="true" />
                <span>
                  {business.address.street}
                  <br />
                  {business.address.city}, {business.address.state} {business.address.zip}
                </span>
              </a>
              <p className="flex items-start space-x-2 text-gray-200">
                <Clock className="w-5 h-5 mt-1 flex-shrink-0" aria-hidden="true" />
                <span>
                  {business.hours.label}
                  <br />
                  {business.hours.closedLabel}
                </span>
              </p>
            </address>
          </div>

          <nav aria-label="Services">
            <h2 className="text-lg font-montserrat font-semibold mb-4 normal-case">Services</h2>
            <ul className="space-y-2">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>{l.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className="text-lg font-montserrat font-semibold mb-4 normal-case">Company</h2>
            <ul className="space-y-2">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>{l.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-lg font-montserrat font-semibold mb-4 normal-case">Find Us Online</h2>
            <ul className="space-y-3">
              {profiles.map((p) => (
                <li key={p.href}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-white hover:text-accentRed transition-colors">
                    <ExternalLink className="w-5 h-5" aria-hidden="true" />
                    <span>{p.name}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-gray-300">
              Family and veteran owned, {EXPERIENCE}.
              <br />
              PA license {business.license}. Licensed and insured.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-300">
              © {new Date().getFullYear()} {business.name}. All Rights Reserved.
            </p>
            <p className="text-sm text-gray-300">
              Built by <a href="https://www.jamesschofield.com" className="text-white hover:text-accentRed transition-colors">James Schofield</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
