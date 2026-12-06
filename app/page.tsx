'use client'

import { useEffect, useState, type FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Award, BadgeCheck, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, Droplets, Eye, Globe2, Mail, Menu, Phone, Play, ShieldCheck, Sparkles, Star, Users, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { faqs, services, site, stats } from '@/lib/site-data'
import gallery1 from './img/Screenshot 2026-12-06 at 18.24.11.png'
import gallery2 from './img/Screenshot 2026-12-06 at 18.25.31.png'
import gallery3 from './img/Screenshot 2026-12-06 at 18.25.38.png'
import gallery4 from './img/Screenshot 2026-12-06 at 18.25.44.png'
import gallery5 from './img/Screenshot 2026-12-06 at 18.25.55.png'
import gallery6 from './img/Screenshot 2026-12-06 at 18.26.01.png'
import gallery7 from './img/Screenshot 2026-12-06 at 18.26.07.png'
import gallery8 from './img/Screenshot 2026-12-06 at 18.26.13.png'
import gallery9 from './img/Screenshot 2026-12-06 at 18.26.19.png'
import gallery10 from './img/Screenshot 2026-12-06 at 18.26.30.png'

const galleryPhotos = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, gallery7, gallery8, gallery9, gallery10]

const img = (src: string) => src

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const links = [['About', '#about'], ['Services', '#services'], ['Why us', '#why-us'], ['Gallery', '#gallery'], ['FAQ', '#faq']]
  return <header className={`site-header header-overlay${scrolled ? ' is-scrolled' : ''}`}><div className="nav-wrap">
    <Logo href="#top" onClick={() => setOpen(false)} priority swap />
    <nav className={open ? 'mobile-nav is-open' : 'mobile-nav'}>{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}<Link href="#contact" className="mobile-cta" onClick={() => setOpen(false)}>Get a free quote <ArrowUpRight /></Link></nav>
    <div className="nav-actions"><a href={`tel:${site.phone.replaceAll(' ', '')}`} className="phone-link"><Phone /> <span>{site.phone}</span></a><Link href="#contact" className="button button-teal">Get a free quote <ArrowUpRight /></Link><button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
  </div></header>
}

function Hero() { return <section id="top" className="hero"><div className="hero-bg" /><div className="hero-inner"><div className="hero-copy"><p className="eyebrow light">Professional cleaning services</p><h1>Detail, handled.<br /><em>Fully renewed.</em></h1><p className="hero-lede">Experience the difference of professional cleaning. From homes to offices, we bring freshness, comfort, and exceptional care to every space.</p><div className="hero-buttons"><Link href="#contact" className="button button-teal">Get a free quote <ArrowUpRight /></Link><Link href="#services" className="text-link light-link">Explore our services <ArrowUpRight /></Link></div><div className="hero-stats">{stats.map(([num, label]) => <div key={label}><strong>{num}</strong><span>{label}</span></div>)}</div></div><div className="hero-note"><p className="hero-note-label">On every visit</p><ul><li><Check /> Supplies included</li><li><Globe2 /> Across Mauritius</li><li><Clock3 /> {site.hours}</li></ul></div></div></section> }

function TrustStrip() { const items = [[ShieldCheck, 'Trained professionals', 'Carefully selected & prepared'], [CalendarDays, 'Reliable scheduling', 'Visits that work for you'], [Globe2, 'Mauritius-wide', 'Available island-wide'], [Users, 'Homes & businesses', 'One trusted cleaning team']]; return <section className="trust-strip"><div className="container trust-grid">{items.map(([Icon, title, text]) => <div className="trust-item" key={title as string}><Icon /><div><strong>{title as string}</strong><span>{text as string}</span></div></div>)}</div></section> }

function About() { return <section id="about" className="section about"><div className="container about-grid"><div className="about-visual"><Image src="/about-main.jpg" alt="A bright, newly finished kitchen with light wood cabinets and stone floors" fill sizes="(max-width: 900px) 100vw, 50vw" className="cover-image" /><div className="about-small"><Image src="/about-detail.jpg" alt="A cleaner polishing an outdoor floor beside a glass door" fill sizes="220px" className="cover-image" /></div><div className="experience"><strong>1</strong><span>year of<br />experience</span></div></div><div className="about-copy"><p className="eyebrow">Who we are</p><h2>Making every space <em>feel like new.</em></h2><p>PrestinPro Solution LTD is built around a simple belief: a clean space changes how you feel in it. We bring a professional, friendly presence and a thoughtful eye for detail to every visit.</p><p>From a lived-in home to a busy workplace, our team makes the process feel easy, dependable, and genuinely cared for.</p><ul className="check-list"><li><Check /> Professional and friendly team</li><li><Check /> Tailored cleaning solutions</li><li><Check /> Commitment to quality</li></ul><Link href="#contact" className="text-link">Learn more about us <ArrowUpRight /></Link></div></div></section> }

function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="container services-layout">
        <div className="services-intro">
          <p className="eyebrow">Our services</p>
          <h2>Care for every <em>kind of space.</em></h2>
          <p>Whether it’s a weekly reset or a complete clean before moving in, our services are designed around the way you live and work.</p>
          <Link href="#contact" className="button button-outline">Need something else? Contact us <ArrowUpRight /></Link>
        </div>
        <div className="services-list">
          {services.map((service, index) => (
            <article className="service-row" key={service.slug}>
              <span className="service-index">{String(index + 1).padStart(2, '0')}</span>
              <div className="service-copy">
                <div className="service-title">
                  <h3>{service.title}</h3>
                </div>
                <p>{service.description}</p>
                <p className="service-includes">{service.inclusions.join(' · ')}</p>
              </div>
              <div className="service-thumb">
                <Image src={service.image} alt="" fill sizes="132px" className="cover-image" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyUs() { const benefits = [['Experienced professionals', 'People who take pride in the work.'], ['Attention to every detail', 'The little things make the difference.'], ['Flexible scheduling', 'Cleaning that fits your calendar.'], ['Transparent communication', 'Clear, friendly, and easy to reach.'], ['Quality standards', 'A considered approach, every visit.'], ['Customer-focused service', 'Your space, your preferences, respected.']]; return <section id="why-us" className="why-section"><div className="container why-grid"><div className="why-copy"><p className="eyebrow light">Why choose us</p><h2>Cleaning you can see.<br /><em>Quality you can trust.</em></h2><p>It is not just about making a space look clean. It is about creating a feeling of calm, confidence, and care that lasts beyond the final wipe.</p><div className="benefit-grid">{benefits.map(([title, text], i) => <div className="benefit" key={title}><span>0{i + 1}</span><div><strong>{title}</strong><p>{text}</p></div></div>)}</div></div><div className="why-image"><Image src="/why-us.jpg" alt="A bright living and dining room with a leather sofa, stone wall, and open kitchen" fill sizes="(max-width: 900px) 100vw, 42vw" className="cover-image" /><div className="quality-mark"><span className="quality-seal" aria-hidden="true"><BadgeCheck /></span><div><strong>Quality assured</strong><span>Every visit, the same standard</span></div></div></div></div></section> }

function Process() { const steps = [[CalendarDays, 'Request a quote', 'Tell us about your property and cleaning needs.'], [Clock3, 'Choose your schedule', 'Select a convenient date and time.'], [Droplets, 'We handle the cleaning', 'Our team takes care of the details.'], [Sparkles, 'Enjoy your fresh space', 'Relax and enjoy a cleaner environment.']]; return <section className="section process"><div className="container"><div className="center-heading"><p className="eyebrow">How it works</p><h2>A spotless space in <em>four simple steps.</em></h2></div><div className="process-grid">{steps.map(([Icon, title, text], i) => <div className="step" key={title as string}><span className="step-num">0{i + 1}</span><div className="step-icon"><Icon /></div><h3>{title as string}</h3><p>{text as string}</p></div>)}</div></div></section> }

function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  useEffect(() => {
    if (active === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight') setActive((index) => (index === null ? index : (index + 1) % galleryPhotos.length))
      if (event.key === 'ArrowLeft') setActive((index) => (index === null ? index : (index + galleryPhotos.length - 1) % galleryPhotos.length))
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Our gallery</p>
            <h2>The beauty of a <em>fresh start.</em></h2>
          </div>
        </div>
        <div className="gallery-grid">
          {galleryPhotos.map((src, i) => (
            <button type="button" className="gallery-photo" key={src.src} onClick={() => setActive(i)} aria-label={`View cleaning project photo ${i + 1}`}>
              <Image src={src} alt="" fill sizes="(max-width: 760px) 50vw, 20vw" className="cover-image" />
              <span className="gallery-view" aria-hidden="true"><Eye /></span>
            </button>
          ))}
        </div>
        <div className="gallery-request">
          <Link href="#contact" className="button button-outline">Request more images of your choice <ArrowUpRight /></Link>
        </div>
      </div>
      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Cleaning project photo ${active + 1} of ${galleryPhotos.length}`} onClick={() => setActive(null)}>
          <button type="button" className="lightbox-close" aria-label="Close photo" onClick={(event) => { event.stopPropagation(); setActive(null) }}><X /></button>
          <div className="lightbox-frame" onClick={(event) => event.stopPropagation()}>
            <Image src={galleryPhotos[active]} alt={`Cleaning project photo ${active + 1}`} fill sizes="92vw" className="lightbox-image" />
          </div>
          <div className="lightbox-controls" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="lightbox-nav lightbox-prev" aria-label="Previous photo" onClick={() => setActive((active + galleryPhotos.length - 1) % galleryPhotos.length)}><ChevronLeft /></button>
            <p className="lightbox-count">{String(active + 1).padStart(2, '0')} / {String(galleryPhotos.length).padStart(2, '0')}</p>
            <button type="button" className="lightbox-nav lightbox-next" aria-label="Next photo" onClick={() => setActive((active + 1) % galleryPhotos.length)}><ChevronRight /></button>
          </div>
        </div>
      )}
    </section>
  )
}

function FAQ() { const [open, setOpen] = useState(0); return <section id="faq" className="section faq"><div className="container faq-grid"><div className="faq-intro"><p className="eyebrow">Good to know</p><h2>Questions, <em>answered.</em></h2><p>Can’t find what you’re looking for? Our team is always happy to help.</p><Link href="#contact" className="text-link">Ask us anything <ArrowUpRight /></Link></div><div className="faq-list">{faqs.map(([q, a], i) => <div className={`faq-item ${open === i ? 'is-open' : ''}`} key={q}><button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><span>{q}</span><ChevronDown /></button>{open === i && <p>{a}</p>}</div>)}</div></div></section> }

function quoteDate(value: string) {
  if (!value) return ''
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function Contact() {
  const [sent, setSent] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const field = (key: string) => String(data.get(key) ?? '').trim()
    const details = [
      ['Name', field('name')],
      ['Email', field('email')],
      ['Phone', field('phone')],
      ['Service', field('service')],
      ['Property type', field('property')],
      ['Preferred date', quoteDate(field('date'))],
      ['Location', field('location')],
      ['Additional requirements', field('notes')],
    ].filter(([, value]) => value)
    const message = [
      `Hello ${site.name},`,
      '',
      'I would like to request a free cleaning quote.',
      '',
      ...details.map(([label, value]) => `*${label}:* ${value}`),
    ].join('\n')
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
    const opened = window.open(url, '_blank', 'noopener,noreferrer')
    if (!opened) window.location.href = url
    setSent(true)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow light">Start a conversation</p>
          <h2>Tell us what needs <em>cleaning.</em></h2>
          <p>Share a few details and we’ll open WhatsApp with your quote request, ready to send.</p>
          <div className="contact-details">
            <a href={`tel:${site.phone.replaceAll(' ', '')}`}><Phone /> {site.phone}</a>
            <a href={`mailto:${site.email}`}><Mail /> {site.email}</a>
            <span><Clock3 /> {site.hours}</span>
          </div>
        </div>
        <form className="quote-form" onSubmit={submit}>
          {sent ? (
            <div className="success">
              <span><Check /></span>
              <h3>Your WhatsApp message is ready.</h3>
              <p>The chat should open with your quote request. If it didn’t, submit the form again.</p>
              <button type="button" className="text-link" onClick={() => setSent(false)}>Send another enquiry</button>
            </div>
          ) : (
            <>
              <div className="form-row">
                <label>Full name<input name="name" required placeholder="Your name" /></label>
                <label>Email address<input name="email" required type="email" placeholder="you@example.com" /></label>
              </div>
              <div className="form-row">
                <label>Phone number<input name="phone" required placeholder="+230" /></label>
                <label>Cleaning service<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map(s => <option key={s.slug}>{s.title}</option>)}</select></label>
              </div>
              <div className="form-row">
                <label>Property type<select name="property" defaultValue=""><option value="" disabled>Select property type</option><option>Home</option><option>Apartment</option><option>Office</option><option>Commercial</option></select></label>
                <label>Preferred date<input name="date" type="date" /></label>
              </div>
              <label>Location<input name="location" required placeholder="Where are you based?" /></label>
              <label>Additional requirements<textarea name="notes" rows={3} placeholder="Tell us a little more about what you need..." /></label>
              <button className="button button-teal form-submit">Request my free quote <ArrowUpRight /></button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}

function Footer() { return <footer className="footer"><div className="container footer-grid"><div><Logo href="#top" className="footer-brand" light /><p>{site.description}</p><div className="socials"><a href={`https://wa.me/${site.whatsapp}`} aria-label="WhatsApp" target="_blank" rel="noreferrer"><WhatsAppIcon /></a></div></div><div><h4>Explore</h4><Link href="#about">About us</Link><Link href="#services">Services</Link><Link href="#gallery">Gallery</Link><Link href="#faq">FAQ</Link></div><div><h4>Services</h4>{services.map(s => <Link href="#services" key={s.slug}>{s.title}</Link>)}</div><div><h4>Get in touch</h4><a href={`tel:${site.phone.replaceAll(' ', '')}`}>{site.phone}</a><a href={`mailto:${site.email}`}>{site.email}</a><span>{site.address}</span><span>{site.hours}</span></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span></div></footer> }

const faqPage = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }

export default function Page() { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }} /><Header /><main><Hero /><TrustStrip /><About /><Services /><WhyUs /><Process /><Gallery /><FAQ /><Contact /></main><Footer /><a className="whatsapp" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello, I would like to enquire about your cleaning services.')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><WhatsAppIcon /></a></> }
