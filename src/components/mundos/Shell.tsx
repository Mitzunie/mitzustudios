import type { ReactNode } from 'react'
import { CookieBanner } from '@/components/shared/CookieBanner'
import { Footer } from '@/components/shared/Footer'
import { Navbar } from '@/components/shared/Navbar'
import { Tx } from './Tx'

/** Marco de todas las páginas públicas: menú, contenido, pie y aviso de cookies. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="tm">
      <a href="#contenido" className="tm-skip">
        <Tx k="mundos.skip" />
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <CookieBanner />
    </div>
  )
}
