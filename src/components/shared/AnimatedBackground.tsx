'use client'

import { usePathname } from 'next/navigation'

/** Fondo del panel y de /nfc. Las páginas públicas tienen su propio fondo. */
export function AnimatedBackground() {
  const pathname = usePathname()
  if (!pathname.startsWith('/admin') && !pathname.startsWith('/nfc')) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="ms-bg-grid absolute inset-0" />
      <div className="ms-shape ms-float-a bg-primary top-[18%] left-[8%] h-24 w-24" />
      <div className="ms-shape ms-float-b bg-neo-light top-[30%] right-[10%] h-16 w-16 rounded-full" />
      <div className="ms-shape ms-spin bg-secondary bottom-[14%] left-[18%] h-20 w-20" />
      <div className="ms-shape ms-float-b bg-accent right-[22%] bottom-[10%] h-28 w-28 rotate-12" />
      <div className="ms-shape ms-float-a bg-primary top-[6%] left-[48%] h-10 w-10 rounded-full" />
    </div>
  )
}
