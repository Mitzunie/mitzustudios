import type { Metadata } from 'next'
import { ServicesPage } from '@/components/mundos/ServicesPage'
import { Shell } from '@/components/mundos/Shell'

export const metadata: Metadata = {
  title: 'Servicios',
  description:
    'Desarrollo web profesional. Landing pages, e-commerce, aplicaciones web, APIs y rediseño. Transformamos tus ideas en software.',
}

export default function Page() {
  return (
    <Shell>
      <ServicesPage />
    </Shell>
  )
}
