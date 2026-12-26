'use client'

import type { ReactNode } from 'react'
import { useTranslations } from '@/hooks/useTranslations'
import type { ContactFormValues } from '@/shared'
import { LINKS } from '@/shared/site'
import { ContactForm } from './ContactForm'

interface ContactProps {
  /** En /contact el título es el principal de la página */
  as?: 'h1' | 'h2'
  title?: string
  intro?: ReactNode
  projectType?: ContactFormValues['projectType']
}

export function Contact({ as: Heading = 'h2', title, intro, projectType }: ContactProps) {
  const dict = useTranslations()
  const t = dict.mundos.contact

  return (
    <section id="contact" className="ct">
      <div className="tm-wrap">
        <div className="ct-side">
          <Heading>{title ?? (Heading === 'h1' ? dict.contact.title : t.title)}</Heading>
          {intro ?? (
            <p>
              {t.intro} <a href={LINKS.whatsapp}>WhatsApp</a>.
            </p>
          )}
        </div>
        <ContactForm projectType={projectType} />
      </div>
    </section>
  )
}
