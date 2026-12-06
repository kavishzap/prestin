import Image from 'next/image'
import Link from 'next/link'
import whiteLogo from '../app/white_logo.png'

type LogoProps = {
  href?: string
  className?: string
  onClick?: () => void
  priority?: boolean
  swap?: boolean
  light?: boolean
}

export function Logo({ href = '/', className = '', onClick, priority = false, swap = false, light = false }: LogoProps) {
  return (
    <Link href={href} className={`brand ${className}`.trim()} onClick={onClick} aria-label="PrestinPro Solution LTD home">
      {(swap || light) && (
        <Image
          src={whiteLogo}
          alt={light ? 'PrestinPro Solution LTD' : ''}
          width={whiteLogo.width}
          height={whiteLogo.height}
          priority={priority}
          className="brand-logo brand-logo-light"
        />
      )}
      {!light && (
        <Image
          src="/prestinpro-logo.png"
          alt="PrestinPro Solution LTD"
          width={1536}
          height={1024}
          priority={priority && !swap}
          className={swap ? 'brand-logo brand-logo-color' : 'brand-logo'}
        />
      )}
    </Link>
  )
}
