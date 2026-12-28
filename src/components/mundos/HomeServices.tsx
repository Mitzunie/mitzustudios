'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useTranslations } from '@/hooks/useTranslations'
import { SITE } from '@/shared/site'

export function HomeServices() {
  const t = useTranslations()
  const h = t.mundos.home

  return (
    <>
      <section id="services" className="tm-sec" style={{ paddingTop: 130 }}>
        <div className="tm-wrap flex flex-col gap-10">
          <h2 className="tm-h2 rv max-w-[700px]">{h.servicesTitle}</h2>
          <ul className="sv-cards">
            {t.services.items.map((service, i) => (
              <li key={service.title} className="rv">
                <Link href="/services" className="pj">
                  <h3>{service.title}</h3>
                  <p>{h.servicesShort[i]}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="tm-sec">
        <div className="tm-wrap peek">
          <div>
            <h2 className="tm-h2-s rv">{h.peekTitle}</h2>
            <div className="peek-side">
              <p>{h.peekText}</p>
              <a href={SITE.launcher} className="tm-btn tm-violet">
                {h.launcherCta}
              </a>
            </div>
          </div>
          <img className="rv" src="/mundos/ui.webp" alt={h.peekAlt} loading="lazy" />
        </div>
      </section>
    </>
  )
}
