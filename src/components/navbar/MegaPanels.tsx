'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useTranslations } from '@/hooks/useTranslations'
import { PROJECT_TYPES } from '@/shared'
import { SITE } from '@/shared/site'
import { Arrow, ServiceIcon } from './NavIcons'

export type PanelKey = 'services' | 'projects'

const TILES = ['t-violet', 't-indigo', 't-yellow', 't-lilac', 't-mint']

interface MegaPanelsProps {
  /** null: cerrado */
  open: PanelKey | null
  onNavigate: () => void
}

/** Los dos paneles comparten el mismo marco: al pasar de uno a otro, el contenido se desliza. */
export function MegaPanels({ open, onNavigate }: MegaPanelsProps) {
  const t = useTranslations()
  const m = t.mundos

  return (
    <div className="mega" data-open={open ?? undefined} inert={!open}>
      <div
        id="panel-services"
        className="mega-page mega-services"
        data-on={open === 'services'}
        inert={open !== 'services'}
      >
        <ul>
          {t.services.items.map((service, i) => (
            <li key={service.title}>
              <Link
                href={`/services?tipo=${PROJECT_TYPES[i]}`}
                className="mega-item"
                onClick={onNavigate}
              >
                <span className={`mega-ico ${TILES[i]}`}>
                  <ServiceIcon index={i} />
                </span>
                <span>
                  <strong>{service.title}</strong>
                  <small>{m.home.servicesShort[i]}</small>
                </span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/services" className="mega-all" onClick={onNavigate}>
              {m.nav.allServices} <Arrow />
            </Link>
          </li>
        </ul>
      </div>

      <div
        id="panel-projects"
        className="mega-page mega-projects"
        data-on={open === 'projects'}
        inert={open !== 'projects'}
      >
        <a href={SITE.vuelpunto} className="world w-vp" onClick={onNavigate}>
          <img src="/mundos/cafe.webp" alt="" className="world-pic" />
          <span>
            <strong>VuelPunto</strong>
            <small>{m.nav.vuelpunto}</small>
          </span>
        </a>
        <Link href="/projects" className="world w-mz" onClick={onNavigate}>
          <img src="/mundos/noche.webp" alt="" className="world-sky" />
          <img src="/mundos/mz.webp" alt="" className="world-logo" />
          <span>
            <strong>MZ Launcher</strong>
            <small>{m.home.soon}</small>
          </span>
        </Link>
        <a href={SITE.experience} className="world w-ex" onClick={onNavigate}>
          <img src="/mundos/exp.webp" alt="" className="world-pic" />
          <span>
            <strong>MS Experience</strong>
            <small>{m.nav.experience}</small>
          </span>
        </a>
        <Link href="/projects" className="mega-all" onClick={onNavigate}>
          {t.projects.viewAll} <Arrow />
        </Link>
      </div>
    </div>
  )
}
