import { business, EXPERIENCE } from '../lib/site'

// "Answer first" summary block. It sits right under the hero so the first
// text a reader, Google or an AI assistant meets on the page states plainly
// what is offered, where, and how to book. Keep it to two or three sentences
// of fact; no slogans.
export default function QuickAnswer({ title = 'At a glance', children, facts = true }) {
  return (
    <section aria-label={title} className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto bg-lightGray border-l-4 border-accentRed rounded-r-lg p-6">
          <h2 className="text-lg font-montserrat font-bold uppercase tracking-wide text-torranceBlue mb-2">{title}</h2>
          <div className="text-lg text-darkGray leading-relaxed space-y-2">{children}</div>
          {facts && (
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-darkGray">
              <li><strong>Phone:</strong> <a href={business.phone.href} className="text-accentRed font-semibold hover:underline">{business.phone.display}</a></li>
              <li><strong>Hours:</strong> {business.hours.label}</li>
              <li><strong>Based in:</strong> {business.address.city}, {business.address.state}, serving {business.address.county}</li>
              <li><strong>Experience:</strong> {EXPERIENCE}, family and veteran owned, PA license {business.license}</li>
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
