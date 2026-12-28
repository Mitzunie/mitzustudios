'use client'

import type { ReactNode } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import { useTranslations } from '@/hooks/useTranslations'
import type { ContactFormValues } from '@/shared'
import { LINKS, SITE, formatPhone } from '@/shared/site'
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
          {intro ?? <p>{t.intro}</p>}

          <div className="ct-next">
            <h3 className="mb-5">{t.nextTitle}</h3>
            <ol>
              {t.next.map((step, i) => (
                <li key={step.title}>
                  <span aria-hidden="true">{i + 1}</span>
                  <div>
                    <strong>{step.title}</strong>
                    {step.text}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <h3>{t.direct}</h3>
          <div className="ct-direct">
            <a href={LINKS.whatsapp}>
              <MessageCircle aria-hidden="true" size={28} />
              <span>
                WhatsApp <strong>{formatPhone(SITE.whatsapp)}</strong>
              </span>
            </a>
            <a href={LINKS.email}>
              <Mail aria-hidden="true" size={28} />
              <span>
                {t.emailLabel} <strong>{SITE.email}</strong>
              </span>
            </a>
          </div>
        </div>
        <ContactForm projectType={projectType} />
      </div>
    </section>
  )
}
