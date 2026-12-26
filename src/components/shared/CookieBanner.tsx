'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMounted } from '@/hooks/useMounted'
import { useTranslations } from '@/hooks/useTranslations'
import { saveConsent } from '@/lib/consent'
import { useConsentStore } from '@/stores/consent'

export function CookieBanner() {
  const t = useTranslations().mundos.cookies
  const mounted = useMounted()
  const pathname = usePathname()
  const decidedAt = useConsentStore((s) => s.decidedAt)

  // En /cookies está la elección completa: el aviso solo taparía la página.
  if (!mounted || decidedAt || pathname === '/cookies') return null

  return (
    <section className="ck" aria-label={t.notice}>
      <h2>{t.title}</h2>
      <p>{t.text}</p>
      <div className="ck-btns">
        <button type="button" onClick={() => saveConsent({ stats: false, speed: false })}>
          {t.reject}
        </button>
        <button type="button" onClick={() => saveConsent({ stats: true, speed: true })}>
          {t.accept}
        </button>
      </div>
      <Link href="/cookies">{t.choose}</Link>
    </section>
  )
}
