import { Navbar } from '@/components/shared/Navbar'
import { Footer } from '@/components/shared/Footer'
import { HeroSection } from '@/components/landing/HeroSection'
import { MSProductsSection } from '@/components/landing/MSProductsSection'
import { ServicesSection } from '@/components/landing/ServicesSection'
import { ProjectsSection } from '@/components/landing/ProjectsSection'
import { BlogSection } from '@/components/landing/BlogSection'
import { ContactSection } from '@/components/landing/ContactSection'
import { ServiceJsonLd, FaqJsonLd } from '@/components/landing/JsonLd'

export const dynamic = 'force-dynamic'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MSProductsSection />
        <ServicesSection />
        <ProjectsSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
      <ServiceJsonLd />
      <FaqJsonLd />
    </>
  )
}
