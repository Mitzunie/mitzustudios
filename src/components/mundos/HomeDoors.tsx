'use client'

/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react'
import { useTranslations } from '@/hooks/useTranslations'
import { SITE } from '@/shared/site'
import { useDoors } from './useDoors'

export function HomeDoors() {
  const t = useTranslations().mundos
  const h = t.home
  const { open, go, container } = useDoors()

  const doors: {
    name: string
    className: string
    back?: ReactNode
    logo: ReactNode
    body: ReactNode
  }[] = [
    {
      name: 'MitzuStudios',
      className: 'd-ms',
      back: <img src="/mundos/m.webp" alt="" className="ms-ghost" />,
      logo: <img src="/mundos/m.webp" alt="" width={72} />,
      body: (
        <div className="door-in h">
          <h1 className="door-t">{h.title}</h1>
          <p>{h.intro}</p>
          <a href="#contact" className="tm-btn tm-mint">
            {t.quoteLong}
          </a>
        </div>
      ),
    },
    {
      name: 'VuelPunto',
      className: 'd-vp',
      back: <span className="vp-dots" aria-hidden="true" />,
      logo: (
        <>
          <span className="vp-wedge" aria-hidden="true" />
          <span className="vp-name">
            <img src="/mundos/vp.webp" alt="" width={96} />
            VuelPunto
          </span>
        </>
      ),
      body: (
        <>
          <div className="vp-shape" aria-hidden="true" />
          <img src="/mundos/cafe.webp" alt="" className="vp-cafe" />
          <div className="door-in h">
            <img src="/mundos/vp.webp" alt="" width={132} />
            <h2 className="door-t">VuelPunto</h2>
            <p>{h.vuelpunto}</p>
            <a href={SITE.vuelpunto} className="tm-btn tm-mint">
              {h.vuelpuntoCta}
            </a>
          </div>
        </>
      ),
    },
    {
      name: 'MZ Launcher',
      className: 'd-mz',
      back: <img src="/mundos/noche.webp" alt="" className="mz-sky" />,
      logo: <img src="/mundos/mz.webp" alt="" width={118} />,
      body: (
        <>
          <div className="mz-shade" aria-hidden="true" />
          <div className="door-in h">
            <h2>
              <img src="/mundos/mz.webp" alt="MZ Launcher" style={{ width: 'min(420px, 74vw)' }} />
            </h2>
            <p className="door-soon">{h.soon}</p>
            <p>{h.launcher}</p>
            <p className="door-note">{h.launcherNote}</p>
          </div>
        </>
      ),
    },
  ]

  return (
    <section ref={container} className="doors" aria-label={h.label}>
      {doors.map((door, i) => (
        <article
          key={door.name}
          className={`door ${door.className}`}
          data-open={open === i}
          tabIndex={-1}
          aria-label={door.name}
        >
          {door.back}
          {open === i ? (
            door.body
          ) : (
            <button
              type="button"
              className="door-shut"
              onClick={() => go(i)}
              aria-label={`${h.open} ${door.name}`}
            >
              {door.logo}
              <span className="door-enter">{h.enter}</span>
            </button>
          )}
        </article>
      ))}
    </section>
  )
}
