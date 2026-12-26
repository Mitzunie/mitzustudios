import type { Metadata } from 'next'
import { PartnerPage } from '@/components/mundos/PartnerPage'
import { Shell } from '@/components/mundos/Shell'

export const metadata: Metadata = {
  title: 'Kamerr Ezz',
  description:
    'KamerrEzz — Full-stack developer & builder-educator. Enseña lo que aprende mientras lo construye. Proyectos, educación práctica y comunidad.',
}

export default function Page() {
  return (
    <Shell>
      <PartnerPage partner="kamerrezz" />
    </Shell>
  )
}
