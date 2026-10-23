'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { useTranslations } from '@/hooks/useTranslations'
import { SectionAnimation } from '@/components/shared/SectionAnimation'

const products = [
  {
    key: 'experience',
    name: 'MS Experience',
    logo: '/brands/ms-experience.png',
    href: 'https://msexperience.online',
  },
  {
    key: 'rewards',
    name: 'MS Rewards',
    logo: '/brands/ms-rewards.png',
    href: 'https://msrewards.xyz/',
  },
] as const

export function MSProductsSection() {
  const t = useTranslations()

  return (
    <section
      id="ms-products"
      aria-labelledby="ms-products-title"
      className="neo-border scroll-mt-20 py-24"
    >
      <div className="container-custom mx-auto px-4">
        <SectionAnimation animation="fadeIn">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 id="ms-products-title" className="neo-section-title mb-4">
              {t.msProducts.title}
            </h2>
            <p className="text-muted-foreground text-lg font-bold tracking-wide uppercase">
              {t.msProducts.subtitle}
            </p>
          </div>
        </SectionAnimation>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {products.map((product, index) => (
            <SectionAnimation
              key={product.key}
              animation="fadeIn"
              delay={0.08 * index}
              className="min-w-0"
            >
              <article
                aria-labelledby={`ms-${product.key}-title`}
                className="neo-card bg-card flex h-full min-w-0 flex-col overflow-hidden"
              >
                <div className="bg-background relative flex h-52 items-center justify-center border-b-[3px] p-6 sm:h-60">
                  <div className="relative h-full w-full max-w-sm">
                    <Image
                      src={product.logo}
                      alt={product.name}
                      fill
                      sizes="(min-width: 768px) 384px, 85vw"
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3
                    id={`ms-${product.key}-title`}
                    className="mb-3 text-xl font-black tracking-wide uppercase"
                  >
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed font-bold tracking-wide uppercase">
                    {t.msProducts[product.key].description}
                  </p>
                  <a
                    href={product.href}
                    className="neo-button neo-button-primary neo-shadow-sm mt-auto inline-flex min-h-12 items-center justify-center gap-2 self-start px-5 py-3 text-sm"
                  >
                    {t.msProducts[product.key].cta}
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" />
                  </a>
                </div>
              </article>
            </SectionAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
