'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FocusEvent } from 'react'
import { flushSync } from 'react-dom'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { LanguageSwitch } from '@/components/navbar/LanguageSwitch'
import { MegaPanels, type PanelKey } from '@/components/navbar/MegaPanels'
import { Arrow, Chevron, PageIcon } from '@/components/navbar/NavIcons'
import { ThemeSwitch } from '@/components/navbar/ThemeSwitch'
import { useTranslations } from '@/hooks/useTranslations'
import { Logo } from './Logo'

const navItems = [
  { key: 'services', href: '/services', panel: 'services' },
  { key: 'projects', href: '/projects', panel: 'projects' },
  { key: 'about', href: '/about', panel: null },
  { key: 'blog', href: '/blog', panel: null },
] as const satisfies readonly { key: string; href: string; panel: PanelKey | null }[]

const CLOSE_DELAY = 160

export function Navbar() {
  const { data: session } = useSession()
  const t = useTranslations()
  const pathname = usePathname()
  const isAdmin = session?.user?.role === 'admin'
  // Portada y Servicios ya traen el formulario en la misma página
  const contactHref = pathname === '/' || pathname === '/services' ? '#contact' : '/contact'

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [panel, setPanel] = useState<PanelKey | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)

  const header = useRef<HTMLElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const current = navItems.find((item) => pathname.startsWith(item.href))?.key ?? null
  // La píldora de color va al enlace apuntado; si no hay, descansa en la página actual
  const lit = hovered ?? panel ?? current

  const closeAll = useCallback(() => {
    clearTimeout(closeTimer.current)
    setMenuOpen(false)
    setPanel(null)
    setHovered(null)
  }, [])

  useEffect(closeAll, [pathname, closeAll])
  useEffect(() => () => clearTimeout(closeTimer.current), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mide el enlace encendido para llevar la píldora hasta él
  useLayoutEffect(() => {
    const ul = list.current
    if (!ul) return
    const place = () => {
      const item = ul.querySelector<HTMLElement>('[data-lit="true"]')
      if (!item) return
      ul.style.setProperty('--x', `${item.offsetLeft}px`)
      ul.style.setProperty('--w', `${item.offsetWidth}px`)
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(ul)
    return () => observer.disconnect()
  }, [lit, t])

  useEffect(() => {
    if (!panel && !menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (menuOpen) menuButton.current?.focus()
      else if (header.current?.querySelector('.mega')?.contains(document.activeElement)) {
        header.current.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus()
      }
      closeAll()
    }
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) closeAll()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [panel, menuOpen, closeAll])

  // Con el menú de celular abierto, lo de atrás no se mueve ni recibe foco
  useEffect(() => {
    if (!menuOpen) return
    const behind = [...document.querySelectorAll<HTMLElement>('#contenido, .ft, .ck')]
    behind.forEach((el) => (el.inert = true))
    document.body.style.overflow = 'hidden'
    const wide = window.matchMedia('(min-width: 1180px)')
    wide.addEventListener('change', closeAll)
    return () => {
      behind.forEach((el) => (el.inert = false))
      document.body.style.overflow = ''
      wide.removeEventListener('change', closeAll)
    }
  }, [menuOpen, closeAll])

  const enter = (key: string, itemPanel: PanelKey | null) => {
    clearTimeout(closeTimer.current)
    setHovered(key)
    setPanel(itemPanel)
  }
  const leave = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => {
      setHovered(null)
      setPanel(null)
    }, CLOSE_DELAY)
  }
  const toggleFromButton = (key: PanelKey, fromKeyboard: boolean) => {
    // Con el mouse ya se abrió al pasar por encima: el clic no debe cerrarlo
    if (panel === key) {
      if (fromKeyboard || !hovered) setPanel(null)
      return
    }
    flushSync(() => setPanel(key))
    // Con teclado, el foco entra al panel; Escape lo devuelve al botón
    if (fromKeyboard) header.current?.querySelector<HTMLElement>(`#panel-${key} a`)?.focus()
  }
  const onBlur = (e: FocusEvent) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setPanel(null)
  }

  return (
    <header ref={header} className="nv" data-scrolled={scrolled} data-menu={menuOpen}>
      <div
        className="nv-bar"
        onPointerLeave={(e) => e.pointerType === 'mouse' && leave()}
        onBlur={onBlur}
      >
        <Link href="/" className="nv-logo" onClick={closeAll}>
          <span className="nv-m">
            <Logo />
          </span>
          MitzuStudios
        </Link>

        <nav className="nv-desk" aria-label={t.mundos.mainNav}>
          <ul ref={list} className="nv-list" data-lit={lit ?? undefined}>
            {navItems.map((item) => (
              <li
                key={item.key}
                data-lit={lit === item.key}
                onPointerEnter={(e) => e.pointerType === 'mouse' && enter(item.key, item.panel)}
              >
                <Link
                  href={item.href}
                  className="nv-link"
                  aria-current={current === item.key ? 'page' : undefined}
                  onClick={closeAll}
                >
                  {t.nav[item.key]}
                </Link>
                {item.panel && (
                  <button
                    type="button"
                    className="nv-more"
                    aria-expanded={panel === item.panel}
                    aria-controls={`panel-${item.panel}`}
                    aria-label={`${t.mundos.nav.more} ${t.nav[item.key]}`}
                    onClick={(e) => toggleFromButton(item.panel, e.detail === 0)}
                  >
                    <Chevron />
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <MegaPanels open={panel} onNavigate={closeAll} />

        <div className="nv-end" onPointerEnter={(e) => e.pointerType === 'mouse' && leave()}>
          {isAdmin && (
            <Link href="/admin/dashboard" className="nv-admin">
              {t.nav.admin}
            </Link>
          )}
          <span className="nv-lang">
            <LanguageSwitch />
          </span>
          <ThemeSwitch />
          <Link href={contactHref} className="nv-cta" onClick={closeAll}>
            {t.mundos.quote}
            <span>
              <Arrow />
            </span>
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="burger"
            aria-expanded={menuOpen}
            aria-controls="menu-celular"
            aria-label={menuOpen ? t.mundos.closeMenu : t.mundos.openMenu}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i aria-hidden="true" />
            <i aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav id="menu-celular" className="mm" aria-label={t.mundos.menu} inert={!menuOpen}>
        {navItems.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={`mm-door mm-${item.key}`}
            aria-current={current === item.key ? 'page' : undefined}
            onClick={closeAll}
          >
            <span>{t.nav[item.key]}</span>
            <i aria-hidden="true">
              <PageIcon page={item.key} />
            </i>
          </Link>
        ))}
        <div className="mm-end">
          <LanguageSwitch />
          {isAdmin && (
            <Link href="/admin/dashboard" className="nv-admin">
              {t.nav.admin}
            </Link>
          )}
          <Link href={contactHref} className="nv-cta" onClick={closeAll}>
            {t.mundos.quoteLong}
            <span>
              <Arrow />
            </span>
          </Link>
        </div>
      </nav>
    </header>
  )
}
