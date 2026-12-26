import type { Metadata } from 'next'
import { CookieChoices } from '@/components/mundos/CookieChoices'
import { Shell } from '@/components/mundos/Shell'

export const metadata: Metadata = {
  title: 'Elegir cookies',
  description: 'Decide qué mediciones aceptas en la web de MitzuStudios.',
}

export default function Page() {
  return (
    <Shell>
      <CookieChoices />
    </Shell>
  )
}
