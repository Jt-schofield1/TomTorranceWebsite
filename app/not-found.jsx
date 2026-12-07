import Link from 'next/link'
import { business } from '../lib/site'

export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
}

const links = [
  { name: 'Furnace installation & repair', href: '/hvac-services/furnace-installation-repair' },
  { name: 'Air conditioning installation & repair', href: '/hvac-services/air-conditioning' },
  { name: 'Water heater services', href: '/water-heater-services' },
  { name: 'Service areas', href: '/service-areas' },
  { name: 'Contact us', href: '/contact-us' },
]

// Real 404 (not a redirect to the home page) so search engines drop dead
// URLs, with links that get visitors back to the right page.
export default function NotFound() {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <h1 className="text-4xl md:text-5xl font-montserrat font-bold mb-4">Page not found</h1>
        <p className="text-lg text-darkGray mb-8">
          That page does not exist or has moved. Try one of these, or call {business.name} at{' '}
          <a href={business.phone.href} className="text-accentRed font-semibold hover:underline">{business.phone.display}</a>.
        </p>
        <ul className="space-y-3 mb-8">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-torranceBlue font-semibold hover:underline">{l.name}</Link>
            </li>
          ))}
        </ul>
        <Link href="/" className="btn-primary">Back to the home page</Link>
      </div>
    </section>
  )
}
