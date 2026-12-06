import Link from 'next/link'
import { Logo } from '@/components/logo'
export default function PrivacyPage() { return <><header className="site-header"><div className="nav-wrap"><Logo priority /></div></header><main className="legal-page"><Link href="/">← Back to home</Link><p className="eyebrow">Legal</p><h1>Privacy policy</h1><p>This placeholder policy is provided for the demonstration template. Replace it with the client’s approved privacy notice before launch.</p></main></> }
