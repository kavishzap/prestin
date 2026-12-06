import type { Metadata } from 'next'
import Link from 'next/link'
import { Logo } from '@/components/logo'
import { site } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Privacy policy | PrestinPro Solution LTD',
  alternates: { canonical: '/privacy-policy' },
}

export default function PrivacyPage() {
  return (
    <>
      <header className="site-header"><div className="nav-wrap"><Logo priority /></div></header>
      <main className="legal-page">
        <Link href="/">← Back to home</Link>
        <p className="eyebrow">Legal</p>
        <h1>Privacy policy</h1>
        <p>{site.name} provides home and commercial cleaning across {site.location}. This page explains how we handle the details you share with us.</p>
        <p>When you request a quote, the form opens WhatsApp with the information you entered. That message is sent only if you choose to send it. The website does not store the form.</p>
        <p>We use your name, phone number, email, location, and cleaning details to reply, prepare a quote, and arrange a visit. We do not sell this information.</p>
        <p>To ask what we hold about you, or to ask us to delete it, call {site.phone} or email {site.email}.</p>
      </main>
    </>
  )
}
