import type { Metadata } from 'next'
import { PartnerPage } from '@/components/mundos/PartnerPage'
import { Shell } from '@/components/mundos/Shell'

export const metadata: Metadata = {
  title: 'Mextyra',
  description:
    'Mextyra — Ecosistema de desarrollo de aplicaciones y software. Cloud empresarial y estudio de desarrollo.',
}

export default function Page() {
  return (
    <Shell>
      <PartnerPage partner="mextyra" />
    </Shell>
  )
}
