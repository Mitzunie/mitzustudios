'use client'

import Link from 'next/link'
import { useTranslations } from '@/hooks/useTranslations'
import { LINKS, SITE, formatPhone } from '@/shared/site'
import { Logo } from './Logo'

export function Footer() {
  const t = useTranslations()
  const f = t.mundos.footer

  const columns = [
    {
      title: t.nav.services,
      links: t.services.items.map((s) => ({ name: s.title, href: '/services' })),
    },
    {
      title: f.products,
      links: [
        { name: 'VuelPunto', href: SITE.vuelpunto },
        { name: 'MZ Launcher', href: SITE.launcher },
        { name: 'MS Experience', href: SITE.experience },
      ],
    },
    {
      title: f.studio,
      links: [
        { name: t.nav.about, href: '/about' },
        { name: t.nav.projects, href: '/projects' },
        { name: t.nav.blog, href: '/blog' },
        { name: t.nav.contact, href: '/contact' },
      ],
    },
    {
      title: t.footer.partners,
      links: [
        { name: 'Zeew Space', href: '/zeew-space' },
        { name: 'KamerrEzz', href: '/kamerrezz' },
        { name: 'Mextyra', href: '/mextyra' },
      ],
    },
  ]

  const contact = [
    { name: f.email, value: SITE.email, href: LINKS.email },
    { name: 'WhatsApp', value: formatPhone(SITE.whatsapp), href: LINKS.whatsapp },
    { name: 'Instagram', value: `@${SITE.instagram}`, href: LINKS.instagram },
  ]

  return (
    <footer className="ft">
      <div className="ft-in">
        <div className="ft-top">
          <div className="ft-brand">
            <Logo width={64} />
            <p>{f.tagline}</p>
            <Link href="/contact" className="tm-btn tm-violet">
              {t.mundos.quoteLong}
            </Link>
          </div>
          <div className="ft-cols">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2>{column.title}</h2>
                {column.links.map((link) => (
                  <Link key={link.name} href={link.href}>
                    {link.name}
                  </Link>
                ))}
              </nav>
            ))}
          </div>
        </div>
        <div className="ft-contact">
          {contact.map((item) => (
            <a key={item.name} href={item.href}>
              <span>{item.name}</span>
              <strong>{item.value}</strong>
            </a>
          ))}
        </div>
        <div className="ft-legal">
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} MitzuStudios. {f.made}
          </span>
          <nav aria-label={f.legal}>
            <Link href="/privacidad">{f.policy}</Link>
            <Link href="/privacidad#pedir">{f.myData}</Link>
            <Link href="/cookies">{f.cookies}</Link>
          </nav>
        </div>
        <p className="ft-note">{f.note}</p>
      </div>
    </footer>
  )
}
