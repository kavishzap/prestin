import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PrestinPro Solution LTD | Cleaning with care across Mauritius',
  description: 'Professional residential and commercial cleaning services across Mauritius. Detail, handled. Fully renewed.',
  openGraph: { title: 'PrestinPro Solution LTD', description: 'Thoughtful cleaning for homes and businesses across Mauritius.', type: 'website' },
}
export const viewport: Viewport = { colorScheme: 'light', themeColor: '#123047' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html> }
