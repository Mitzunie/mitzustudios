'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Menu, X } from 'lucide-react'
import { useTranslations } from '@/hooks/useTranslations'
import { LanguageToggle } from './LanguageToggle'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

const navItems = [
  { key: 'services', href: '/services' },
  { key: 'projects', href: '/projects' },
  { key: 'about', href: '/about' },
  { key: 'blog', href: '/blog' },
] as const

export function Navbar() {
  const { data: session } = useSession()
  const t = useTranslations()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const isAdmin = session?.user?.role === 'admin'
  // Portada y Servicios ya traen el formulario en la misma página
  const contactHref = pathname === '/' || pathname === '/services' ? '#contact' : '/contact'

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const links = (
    <>
      {navItems.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          className="nv-link"
          aria-current={pathname.startsWith(item.href) ? 'page' : undefined}
          onClick={() => setOpen(false)}
        >
          {t.nav[item.key]}
        </Link>
      ))}
      {isAdmin && (
        <Link href="/admin/dashboard" className="nv-link">
          {t.nav.admin}
        </Link>
      )}
    </>
  )

  return (
    <header className="nv">
      <div className="nv-bar">
        <Link href="/" className="nv-logo">
          <Logo />
          MitzuStudios
        </Link>
        <nav className="nv-desk" aria-label={t.mundos.mainNav}>
          {links}
          <LanguageToggle />
          <ThemeToggle />
          <Link href={contactHref} className="tm-btn tm-mint">
            {t.mundos.quote}
          </Link>
        </nav>
        <div className="nv-mob">
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            className="nv-icon"
            aria-expanded={open}
            aria-controls="menu-celular"
            aria-label={open ? t.mundos.closeMenu : t.mundos.openMenu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X key="x" aria-hidden="true" /> : <Menu key="m" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-celular" className="nv-panel" aria-label={t.mundos.menu}>
          {links}
          <Link href={contactHref} className="tm-btn tm-mint" onClick={() => setOpen(false)}>
            {t.mundos.quoteLong}
          </Link>
          <div className="mt-4">
            <LanguageToggle />
          </div>
        </nav>
      )}
    </header>
  )
}
