import Link from 'next/link'
import { Logo } from '@/components/logo'
export default function TermsPage() { return <><header className="site-header"><div className="nav-wrap"><Logo priority /></div></header><main className="legal-page"><Link href="/">← Back to home</Link><p className="eyebrow">Legal</p><h1>Terms & conditions</h1><p>This placeholder page is provided for the demonstration template. Replace it with the client’s approved terms before launch.</p></main></> }
