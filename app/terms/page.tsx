import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Logo } from '@/components/logo'
import { site } from '@/lib/site-data'

export default function TermsPage() {
  redirect('/')
}

function TermsContent() {
  return (
    <>
      <header className="site-header"><div className="nav-wrap"><Logo priority /></div></header>
      <main className="legal-page">
        <Link href="/">← Back to home</Link>
        <p className="eyebrow">Legal</p>
        <h1>Terms & conditions</h1>
        <p>{site.name} provides professional cleaning for homes and businesses across {site.location}.</p>
        <p>A quote is based on the details you share and is confirmed with you before a visit is booked. The timing and price can change if the property or the work differs from what was described.</p>
        <p>Please make the areas you would like cleaned accessible, and tell us about pets, fragile items, or access instructions before we arrive.</p>
        <p>To book, change, or cancel a visit, contact us on {site.phone}, {site.email}, or WhatsApp. We are available {site.hours}.</p>
      </main>
    </>
  )
}
