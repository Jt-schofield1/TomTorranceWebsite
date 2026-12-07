import './globals.css'
import { Montserrat, Roboto } from 'next/font/google'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { SITE_URL, business } from '../lib/site'
import { DEFAULT_OG_IMAGE } from '../lib/seo'

// Self-hosted at build time by next/font: no request to Google at runtime,
// no render-blocking stylesheet, and a size-adjusted fallback to avoid
// layout shift (CLS) while the font loads.
const montserrat = Montserrat({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap', variable: '--font-montserrat' })
const roboto = Roboto({ subsets: ['latin'], weight: ['300', '400', '500', '700'], display: 'swap', variable: '--font-roboto' })

const defaultTitle = `${business.name} | HVAC in Erie County, PA`
const defaultDescription = `Furnace, AC, ductwork and water heater installation and repair in Erie County, PA. Family and veteran owned, licensed and insured. Call ${business.phone.display}.`

// Defaults for every page. Pages override title, description, canonical and
// social tags through buildMetadata() in lib/seo.js.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: defaultTitle, template: `%s | ${business.name}` },
  description: defaultDescription,
  applicationName: business.name,
  authors: [{ name: business.name, url: SITE_URL }],
  creator: business.name,
  publisher: business.name,
  formatDetection: { email: false, address: false, telephone: false },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
    apple: '/favicon.svg',
  },
  // No default canonical or og:url: each page sets its own through
  // buildMetadata(), and the 404 page must not claim the home page's URL.
  alternates: {
    types: { 'text/plain': [{ url: '/llms.txt', title: 'Site summary for AI assistants (llms.txt)' }] },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: business.name,
    title: defaultTitle,
    description: defaultDescription,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'Home services',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#003E7A',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={`${montserrat.variable} ${roboto.variable}`}>
      <body className="min-h-screen bg-white">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:text-torranceBlue focus:px-4 focus:py-2 focus:rounded focus:shadow"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
