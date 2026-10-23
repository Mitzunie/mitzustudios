'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <main className="ms-enter border-primary bg-card relative w-full max-w-xl border-[3px] shadow-[10px_10px_0_0_var(--color-accent)]">
        <div className="border-primary bg-secondary flex items-center justify-between border-b-[3px] px-4 py-2">
          <span className="text-secondary-foreground font-mono text-xs font-black tracking-widest uppercase">
            ⚠ error.sys
          </span>
          <div className="flex gap-2">
            <span className="border-primary bg-background h-3 w-3 border-2" />
            <span className="border-primary bg-neo-light h-3 w-3 border-2" />
            <span className="border-primary bg-primary h-3 w-3 border-2" />
          </div>
        </div>

        <div className="p-6 text-center sm:p-10">
          <h1
            data-text="500"
            className="text-foreground mb-2 text-8xl leading-none font-black tracking-tighter sm:text-9xl"
          >
            500
          </h1>

          <div className="border-primary bg-destructive text-destructive-foreground mb-6 inline-block -rotate-2 border-[3px] px-4 py-1 shadow-[4px_4px_0_0_var(--color-neo-shadow)]">
            <h2 className="text-lg font-black uppercase sm:text-xl">Error del servidor</h2>
          </div>

          <p className="text-muted-foreground mb-6 font-medium">
            Algo se rompió de nuestro lado. Ocurrió un error inesperado, puedes reintentar o volver
            al inicio.
          </p>

          {error.digest && (
            <p className="border-border bg-muted text-muted-foreground mb-6 inline-block border-2 border-dashed px-3 py-1 font-mono text-xs">
              ref: {error.digest}
            </p>
          )}

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <button onClick={reset} className="neo-button neo-button-primary px-6 py-3 text-sm">
              ↻ Reintentar
            </button>
            <Link href="/" className="neo-button neo-button-secondary px-6 py-3 text-sm">
              ← Ir al inicio
            </Link>
          </div>
        </div>

        <div className="ms-tape ms-tape-danger border-primary h-4 border-t-[3px]" />
      </main>
    </div>
  )
}
