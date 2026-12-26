'use client'

import { Suspense, useEffect, type CSSProperties } from 'react'
import { useSearchParams } from 'next/navigation'
import { Plus } from 'lucide-react'
import { useTranslations } from '@/hooks/useTranslations'
import { PROJECT_TYPES } from '@/shared'
import { Contact } from './Contact'
import { ServiceDrawing } from './ServiceDrawing'
import { useDoors } from './useDoors'

// Mismo orden que services.items y PROJECT_TYPES
const COLORS = [
  { background: '#7c3aed', color: '#ffffff' },
  { background: '#5b4bff', color: '#ffffff' },
  { background: '#3b2170', color: '#ffffff' },
  { background: '#0c0f1a', color: '#ffffff' },
  { background: '#9cf0c6', color: '#17131f' },
]

/** /services?tipo=webapp abre esa puerta. Aparte, para que la página siga siendo estática. */
function DoorFromUrl({ onPick }: { onPick: (index: number) => void }) {
  const type = useSearchParams().get('tipo')

  useEffect(() => {
    const index = PROJECT_TYPES.findIndex((t) => t === type)
    if (index >= 0 && index < COLORS.length) onPick(index)
    // Solo cuando cambia la dirección, no cuando la persona abre otra puerta
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type])

  return null
}

export function ServicesPage() {
  const t = useTranslations()
  const s = t.mundos.services
  const { open, go, container } = useDoors()
  const items = t.services.items

  return (
    <>
      <Suspense fallback={null}>
        <DoorFromUrl onPick={go} />
      </Suspense>
      <section className="tm-head">
        <div className="tm-wrap h">
          <h1 className="tm-h1">{s.title}</h1>
          <p>{t.pages.services.intro}</p>
        </div>
      </section>

      <section ref={container} className="sv" aria-label={t.services.title}>
        {items.map((service, i) => (
          <article
            key={service.title}
            className="sd"
            data-open={open === i}
            style={COLORS[i]}
            tabIndex={-1}
            aria-label={service.title}
          >
            {open === i ? (
              <div className="sd-in">
                <div className="sd-txt h">
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                  <a
                    href="#contact"
                    className={`tm-btn ${i === items.length - 1 ? 'tm-dark' : 'tm-mint'}`}
                  >
                    {s.quoteThis}
                  </a>
                </div>
                <ServiceDrawing index={i} />
              </div>
            ) : (
              <button
                type="button"
                className="sd-shut"
                onClick={() => go(i)}
                aria-label={`${s.see} ${service.title}`}
              >
                <span className="sd-name">{service.title}</span>
                <span className="sd-plus">
                  <Plus aria-hidden="true" strokeWidth={3} />
                </span>
              </button>
            )}
          </article>
        ))}
      </section>

      <section className="tm-sec" style={{ paddingBlock: '130px 120px' }}>
        <div className="tm-wrap flex flex-col gap-12">
          <h2 className="tm-h2 rv">{t.pages.services.process.title}</h2>
          <ol className="steps">
            {t.pages.services.process.steps.map((step, i) => (
              <li key={step.title} className="rv" style={{ '--n': i } as CSSProperties}>
                <span aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{step.title.replace(/^\d+\.\s*/, '')}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Contact
        title={s.which}
        projectType={PROJECT_TYPES[open]}
        intro={
          <p>
            {s.quoting} <strong>{items[open].title}</strong>. {s.quotingNote}
          </p>
        }
      />
    </>
  )
}
