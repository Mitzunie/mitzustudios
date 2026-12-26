import { FaqJsonLd, ServiceJsonLd } from '@/components/landing/JsonLd'
import { Contact } from '@/components/mundos/Contact'
import { HomeDoors } from '@/components/mundos/HomeDoors'
import { HomeServices } from '@/components/mundos/HomeServices'
import { OtherProjects } from '@/components/mundos/OtherProjects'
import { Shell } from '@/components/mundos/Shell'

export const dynamic = 'force-dynamic'

export default function HomePage() {
  return (
    <Shell>
      <HomeDoors />
      <HomeServices />
      <OtherProjects />
      <Contact />
      <ServiceJsonLd />
      <FaqJsonLd />
    </Shell>
  )
}
