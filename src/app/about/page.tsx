import type { Metadata } from 'next'
import { AboutPage } from '@/components/mundos/AboutPage'
import { Shell } from '@/components/mundos/Shell'

export const metadata: Metadata = {
  title: 'Sobre Mí',
  description:
    'Conoce más sobre MitzuStudios y su enfoque como espacio de aprendizaje y desarrollo de proyectos web.',
}

export default function Page() {
  return (
    <Shell>
      <AboutPage />
    </Shell>
  )
}
