import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowUpRight, Check, Sparkles } from 'lucide-react'
import { Logo } from '@/components/logo'
import { services } from '@/lib/site-data'

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) return {}
  const title = `${service.title} in Mauritius | PrestinPro Solution LTD`
  const description = `${service.description} Cleaning available island-wide across Mauritius.`
  return {
    title,
    description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title, description, url: `https://prestinpro.com/services/${slug}` },
  }
}
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) notFound()
  return <><header className="site-header"><div className="nav-wrap"><Logo priority /></div></header><main className="service-detail"><div className="detail-hero"><Image src={service.image} alt={service.title} fill sizes="100vw" className="cover-image" /><div className="detail-overlay"><Link href="/" className="back-link"><ArrowLeft /> Back to home</Link><p className="eyebrow light">Professional cleaning services</p><h1>{service.title}</h1><p>{service.description}</p></div></div><div className="container detail-content"><div><p className="eyebrow">A considered approach</p><h2>Clean spaces make room for <em>better days.</em></h2><p>Our team brings the right tools, a thoughtful process, and a calm professional presence to every visit. We tailor the service around your property and priorities.</p><Link href="/#contact" className="button button-teal">Request a free quote <ArrowUpRight /></Link></div><div className="inclusions"><h3>What’s included</h3>{service.inclusions.map((item) => <div key={item}><Check /> {item}</div>)}<div className="detail-note"><Sparkles /> <span><strong>Need something bespoke?</strong><br />Tell us what your space needs and we’ll build the right plan.</span></div></div></div><div className="detail-cta"><h2>Ready for a <em>fresh start?</em></h2><Link href="/#contact" className="button button-teal">Get your free quote <ArrowUpRight /></Link></div></main></>
}
