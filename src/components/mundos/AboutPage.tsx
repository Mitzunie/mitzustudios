'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useTranslations } from '@/hooks/useTranslations'

export function AboutPage() {
  const t = useTranslations()
  const a = t.mundos.about
  // "Next.js / React" → dos tecnologías
  const techs = t.pages.about.tech.items.flatMap((item) => item.split(' / '))
  const partners = [
    { name: 'Zeew Space', text: a.zeew, href: '/zeew-space', background: '#5b4bff' },
    { name: 'KamerrEzz', text: a.kamerrezz, href: '/kamerrezz', background: '#7c3aed' },
    { name: 'Mextyra', text: a.mextyra, href: '/mextyra', background: '#3b2170' },
  ]

  return (
    <>
      <section className="ab">
        <div className="ab-pic">
          <img src="/mundos/m.webp" alt="" />
        </div>
        <div className="ab-txt h">
          <h1 className="tm-h1">{a.title}</h1>
          <p>{a.first}</p>
          <p>{a.second}</p>
        </div>
      </section>
      <section className="tm-sec" style={{ paddingBlock: '120px 110px' }}>
        <div className="tm-wrap en">
          <h2 className="tm-h2 rv">{t.pages.about.focus.title}</h2>
          <ul>
            {t.pages.about.focus.items.map((item) => (
              <li key={item} className="rv">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="tech">
        <div className="tm-wrap">
          <h2 className="rv">{a.tech}</h2>
          <ul className="rv">
            {techs.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="tm-sec" style={{ paddingBlock: '120px 100px' }}>
        <div className="tm-wrap flex flex-col gap-10">
          <h2 className="tm-h2 rv">{a.partners}</h2>
          <div className="tiles">
            {partners.map(({ name, text, href, background }) => (
              <Link key={name} href={href} className="soc pj rv" style={{ background }}>
                <strong>{name}</strong>
                <span>{text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
