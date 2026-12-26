'use client'

import { useTranslations } from '@/hooks/useTranslations'

const PARTNERS = {
  zeew: { href: 'https://zeew.space', background: '#5b4bff' },
  kamerrezz: { href: 'https://kamerrezz.com', background: '#7c3aed' },
  mextyra: { href: 'https://mextyra.com', background: '#3b2170' },
} as const

export function PartnerPage({ partner }: { partner: keyof typeof PARTNERS }) {
  const t = useTranslations().pages
  const page = t[partner]
  const { href, background } = PARTNERS[partner]

  return (
    <>
      <section className="pt" style={{ background }}>
        <div className="tm-wrap h">
          <h1>{page.title}</h1>
          <p className="pt-sub">{page.subtitle}</p>
          <p>{page.description}</p>
          <a href={href} className="tm-btn tm-mint">
            {page.cta}
          </a>
        </div>
      </section>
      <section className="tm-sec" style={{ paddingBlock: '100px' }}>
        <ul className="tm-wrap pt-list">
          {page.features.map((feature) => (
            <li key={feature.title} className="rv">
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
            </li>
          ))}
        </ul>
        {partner === 'kamerrezz' && (
          <div className="tm-wrap pt-12">
            <a href={PARTNERS.zeew.href} className="tm-btn tm-line">
              {t.kamerrezz.zeewCta}
            </a>
          </div>
        )}
      </section>
    </>
  )
}
