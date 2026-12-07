import Link from 'next/link'
import ContactForm from '../../components/ContactForm'
import { serviceAreas, siteConfig, businessHours } from '../../lib/content'
import { MapPin, Phone, Clock } from 'lucide-react'
import JsonLd from '../../components/JsonLd'
import Breadcrumbs from '../../components/Breadcrumbs'
import QuickAnswer from '../../components/QuickAnswer'
import FAQSection from '../../components/FAQSection'
import { business, EXPERIENCE, FOUNDING_YEAR, fullAddress, serviceAreas as areaList } from '../../lib/site'
import { buildMetadata } from '../../lib/seo'
import { pageGraph } from '../../lib/schema'
import { faqs } from '../../lib/faqs'

const PATH = '/service-areas'
const TITLE = "HVAC Service Areas in Erie County, PA | Tom Torrance"
const DESCRIPTION = `HVAC and water heater service across Erie County, PA: Erie, Millcreek, Harborcreek, Fairview, Edinboro, Waterford, North East and more. ${business.phone.display}.`
const FAQS = faqs.serviceAreas

export const metadata = buildMetadata({ path: PATH, title: TITLE, description: DESCRIPTION })

const graph = pageGraph({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  faqs: FAQS,
})

export default function ServiceAreasPage() {
  return (
    <div className="min-h-screen">
      <JsonLd data={graph} />
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-darkNavy to-torranceBlue text-white">
        <div className="container mx-auto px-4 text-center">
          <Breadcrumbs path={PATH} />
          <h1 className="text-4xl md:text-5xl font-montserrat font-bold mb-6">
            HVAC Service Areas in Erie County, PA
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Proudly serving Erie County and surrounding areas with professional HVAC services
          </p>
        </div>
      </section>

      <QuickAnswer>
        <p>
          {business.name} serves homes and businesses across Erie County, PA, from its base in {business.address.city}: {areaList.join(', ')}. Not sure if you are covered? Call {business.phone.display}.
        </p>
      </QuickAnswer>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-montserrat font-bold mb-6">
              We Serve These Communities
            </h2>
            <p className="text-lg text-darkGray leading-relaxed">
              Tom Torrance Heating & Cooling is proud to provide reliable HVAC and water heater services 
              throughout Erie County and the surrounding areas. Our experienced technicians are familiar 
              with the unique climate challenges of the region and are committed to keeping your home 
              comfortable year-round.
            </p>
          </div>

          {/* Service Areas Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
            {serviceAreas.map((area, index) => (
              <div 
                key={index} 
                className="card text-center hover:shadow-lg transition-shadow duration-300"
              >
                <MapPin className="w-8 h-8 text-accentRed mx-auto mb-3" />
                <h3 className="text-lg font-montserrat font-semibold text-darkGray">
                  {area}
                </h3>
              </div>
            ))}
          </div>

          {/* Service Coverage Information */}
          <div className="bg-lightGray rounded-lg p-8 mb-12">
            <h3 className="text-2xl font-montserrat font-bold text-center mb-6 text-darkGray">
              Don&apos;t See Your Area Listed?
            </h3>
            <p className="text-lg text-darkGray text-center mb-6">
              We may still be able to serve you! Our service area continues to expand, and we often 
              provide services to communities beyond our core coverage area. Give us a call to check 
              if we can help with your HVAC needs.
            </p>
            <div className="text-center">
              <a 
                href={business.phone.href}
                className="btn-primary mr-4"
              >
                Call {siteConfig.phone}
              </a>
              <Link href="/contact-us" className="btn-secondary">
                Contact Us Online
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Local climate: why Erie County systems work hard (sourced facts) */}
      <section aria-labelledby="climate-heading" className="section-padding bg-lightGray">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 id="climate-heading" className="text-3xl md:text-4xl font-montserrat font-bold text-center mb-6">
              What Erie County&apos;s Climate Means for Your HVAC System
            </h2>
            <p className="text-lg text-darkGray leading-relaxed mb-4">
              Erie averages about 104 inches of snow a year, based on NOAA&apos;s 1991 to 2020 climate normals for Erie
              International Airport, and the city set its records of 32.6 inches in 24 hours and 166.3 inches in one season
              in the 2017 to 2018 winter, according to the National Weather Service. Long lake-effect winters mean a furnace
              in Erie County runs for much of the year, so a breakdown in January is more than an inconvenience.
            </p>
            <p className="text-lg text-darkGray leading-relaxed mb-6">
              That is why {business.name} schedules its Furnace Clean &amp; Check from October 5 to December 15, before the
              heating season, and its AC Clean &amp; Check from late April to June 20, before the humid summer months.
            </p>
            <p className="text-sm text-gray-600">
              Sources:{' '}
              <a href="https://currentresults.com/Weather/Pennsylvania/Places/erie-snowfall-totals-snow-accumulation-averages.php" className="underline hover:text-torranceBlue" rel="noopener" target="_blank">
                Current Results, Erie snowfall averages (NOAA NCEI 1991 to 2020 normals)
              </a>
              ;{' '}
              <a href="https://www.weather.gov/cle/news_ErieSnowfall_Records_Report" className="underline hover:text-torranceBlue" rel="noopener" target="_blank">
                National Weather Service Cleveland, Erie snowfall records
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Local Section */}
      <section className="section-padding bg-lightGray">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-montserrat font-bold text-center mb-12">
              Why Choose a Local HVAC Company?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-xl font-montserrat font-semibold mb-4 text-darkGray">
                  Fast Response Times
                </h3>
                <p className="text-darkGray">
                  Being locally based means we can reach you quickly when you need 
                  service. No waiting for technicians from distant locations.
                </p>
              </div>
              
              <div className="card">
                <h3 className="text-xl font-montserrat font-semibold mb-4 text-darkGray">
                  Local Climate Knowledge
                </h3>
                <p className="text-darkGray">
                  We understand Erie County&apos;s unique weather patterns and how they affect your 
                  HVAC systems, allowing us to provide better recommendations and service.
                </p>
              </div>
              
              <div className="card">
                <h3 className="text-xl font-montserrat font-semibold mb-4 text-darkGray">
                  Community Investment
                </h3>
                <p className="text-darkGray">
                  As a local business, we&apos;re invested in our community. Your satisfaction directly 
                  impacts our reputation with your neighbors and friends.
                </p>
              </div>
              
              <div className="card">
                <h3 className="text-xl font-montserrat font-semibold mb-4 text-darkGray">
                  Personal Service
                </h3>
                <p className="text-darkGray">
                  You&apos;re not just a number to us. We build lasting relationships with our customers 
                  and provide personalized service tailored to your specific needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-montserrat font-bold mb-6">
                Ready to Schedule Service?
              </h2>
              <p className="text-lg text-darkGray mb-6 leading-relaxed">
                Whether you need routine maintenance, repairs, or a complete system 
                replacement, Tom Torrance Heating & Cooling is here to help. Contact us today 
                to schedule your service.
              </p>
              
              <div className="flex items-center space-x-4 mb-6">
                <Phone className="w-6 h-6 text-accentRed" />
                <div>
                  <p className="text-darkGray">Call us directly:</p>
                  <a 
                    href={business.phone.href}
                    className="text-xl font-montserrat font-bold text-accentRed hover:text-tomRed transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 mb-6">
                <MapPin className="w-6 h-6 text-accentRed" />
                <div>
                  <p className="text-darkGray">Service Area:</p>
                  <p className="font-medium text-darkGray">Erie County & Surrounding Areas</p>
                </div>
              </div>

              {/* Hours of Operation */}
              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-accentRed mt-1" />
                <div>
                  <p className="text-darkGray font-medium mb-2">Hours of Operation:</p>
                  <div className="text-darkGray space-y-1">
                    <p><span className="font-medium">Mon - Fri:</span> {businessHours.weekdays}</p>
                    <p><span className="font-medium">Saturday:</span> {businessHours.saturday}</p>
                    <p><span className="font-medium">Sunday:</span> {businessHours.sunday}</p>
                    <p className="text-sm text-accentRed mt-2">{businessHours.afterHoursNote}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <ContactForm 
                title="Schedule Your Service"
                subtitle="Get Your Free Estimate Today"
              />
            </div>
          </div>
        </div>
      </section>

      <FAQSection faqs={FAQS} className="bg-white" />

      {/* Call to Action Banner */}
      <section className="section-padding bg-accentRed text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-montserrat font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us today for reliable HVAC services throughout Erie County and surrounding areas.
          </p>
          <a href={business.phone.href} className="btn-primary bg-white text-accentRed hover:bg-lightGray text-lg px-8 py-4">
            Call Us: {siteConfig.phone}
          </a>
        </div>
      </section>
    </div>
  )
} 