import type { Metadata } from 'next'
import { Contact } from '@/components/mundos/Contact'
import { Shell } from '@/components/mundos/Shell'

export const metadata: Metadata = {
  title: 'Contacto',
  description:
    'Contáctame para cotizar tu proyecto. Te responderé en menos de 48 horas con una propuesta personalizada.',
}

export default function Page() {
  return (
    <Shell>
      <Contact as="h1" />
    </Shell>
  )
}
