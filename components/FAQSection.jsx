// Visible FAQ list. Questions are real <h3> headings and answers are plain
// text in the HTML (not hidden behind JavaScript), so search engines and AI
// crawlers that do not run scripts still read them. The same array feeds the
// page's FAQPage JSON-LD, so markup and visible text can never drift apart.
export default function FAQSection({ faqs, title = 'Frequently asked questions', intro, id = 'faq', className = 'bg-white' }) {
  if (!faqs?.length) return null
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`section-padding ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 id={`${id}-heading`} className="text-3xl md:text-4xl font-montserrat font-bold text-center mb-4">
            {title}
          </h2>
          {intro && <p className="text-lg text-darkGray text-center mb-10">{intro}</p>}
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="border border-gray-200 rounded-lg p-6 bg-white">
                <h3 className="text-xl font-montserrat font-semibold text-darkGray mb-3">{f.q}</h3>
                <p className="text-darkGray leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
