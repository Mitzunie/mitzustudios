import type { Metadata } from 'next'
import { PartnerPage } from '@/components/mundos/PartnerPage'
import { Shell } from '@/components/mundos/Shell'

export const metadata: Metadata = {
  title: 'Zeew Space',
  description:
    'Zeew Space — Aprende creando proyectos reales. Cursos prácticos de JavaScript, React, Lua y más. Comunidad activa y aprendizaje basado en proyectos.',
}

export default function Page() {
  return (
    <Shell>
      <PartnerPage partner="zeew" />
    </Shell>
  )
}
