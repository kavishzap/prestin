import type { Metadata, Viewport } from 'next'
import { site } from '@/lib/site-data'
import './globals.css'

const title = 'Cleaning Services in Mauritius | PrestinPro Solution LTD'
const description = 'Professional home, office, deep, and move-in cleaning across Mauritius. PrestinPro Solution LTD is based in Terre Rouge and covers the whole island. Request a free quote.'

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'CleaningService',
  name: site.name,
  url: 'https://prestinpro.com',
  image: 'https://prestinpro.com/og.png',
  telephone: '+23058204501',
  email: site.email,
  description,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Bhorrut Lane',
    addressLocality: 'Terre Rouge',
    addressRegion: 'Pamplemousses',
    addressCountry: 'MU',
  },
  areaServed: { '@type': 'Country', name: 'Mauritius' },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '08:00',
    closes: '18:00',
  },
}

export const metadata: Metadata = {
  metadataBase: new URL('https://prestinpro.com'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: 'https://prestinpro.com',
    locale: 'en_MU',
    images: [{ url: '/og.png', width: 512, height: 512, alt: site.name }],
  },
  twitter: { card: 'summary', title, description, images: ['/og.png'] },
}
export const viewport: Viewport = { colorScheme: 'light', themeColor: '#123047' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
        {children}
      </body>
    </html>
  )
}
