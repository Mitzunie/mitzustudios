'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { useTranslations } from '@/hooks/useTranslations'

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
      className="neo-border scroll-mt-20 py-16 sm:py-24"
    >
      <div className="container-custom">
        <div className="mb-10 max-w-3xl">
          <h2 id="ms-products-title" className="neo-section-title mb-4">
            {t.msProducts.title}
          </h2>
          <p className="text-foreground/75 max-w-xl text-lg leading-relaxed">
            {t.msProducts.subtitle}
          </p>
        </div>

        <div className="neo-border neo-shadow bg-card grid md:grid-cols-2">
          {products.map((product) => (
            <article
              key={product.key}
              aria-labelledby={`ms-${product.key}-title`}
              className="flex min-w-0 flex-col p-6 first:border-b-[3px] sm:p-10 md:first:border-r-[3px] md:first:border-b-0"
            >
              <div className="relative mb-8 aspect-[2/1] w-full">
                <Image
                  src={product.logo}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1280px) 524px, (min-width: 768px) 42vw, 85vw"
                  className="object-contain"
                />
              </div>
              <h3 id={`ms-${product.key}-title`} className="mb-3 text-2xl font-black">
                {product.name}
              </h3>
              <p className="text-foreground/75 mb-8 max-w-md leading-relaxed">
                {t.msProducts[product.key].description}
              </p>
              <a
                href={product.href}
                className="neo-button neo-button-primary mt-auto inline-flex min-h-12 items-center justify-between gap-4 self-start px-5 py-3 text-sm"
              >
                {t.msProducts[product.key].cta}
                <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
