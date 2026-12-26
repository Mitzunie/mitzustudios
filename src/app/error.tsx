'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useTranslations } from '@/hooks/useTranslations'

// Sin menú ni pie: si la falla viene de ahí, esta página igual se ve.
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations().errors

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="tm">
      <section className="er h" style={{ minHeight: '100vh' }}>
        <b aria-hidden="true">500</b>
        <h1>{t.serverError.title}</h1>
        <p>{t.serverError.description}</p>
        {error.digest && <p>Ref: {error.digest}</p>}
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="tm-btn tm-mint">
            {t.dbError.action}
          </button>
          <Link href="/" className="tm-btn tm-line">
            {t.serverError.action}
          </Link>
        </div>
      </section>
    </main>
  )
}
