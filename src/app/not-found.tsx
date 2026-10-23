import { Suspense } from 'react'
import Link from 'next/link'

function NotFoundContent() {
  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <main className="ms-enter border-primary bg-card relative w-full max-w-xl border-[3px] shadow-[10px_10px_0_0_var(--color-accent)]">
        {/* Barra de navegador falsa */}
        <div className="border-primary bg-secondary flex items-center gap-3 border-b-[3px] px-4 py-2">
          <div className="flex gap-2">
            <span className="border-primary bg-background h-3 w-3 border-2" />
            <span className="border-primary bg-neo-light h-3 w-3 border-2" />
            <span className="border-primary bg-primary h-3 w-3 border-2" />
          </div>
          <div className="border-primary bg-background text-muted-foreground flex-1 overflow-hidden border-2 px-3 py-0.5 font-mono text-xs font-bold">
            <span className="line-through decoration-2">/esta-pagina</span>
            <span className="ms-nf-cursor text-neo-light ml-0.5">▌</span>
          </div>
        </div>

        <div className="p-6 text-center sm:p-10">
          <h1
            data-text="404"
            className="text-foreground mb-2 text-8xl leading-none font-black tracking-tighter sm:text-9xl"
          >
            404
          </h1>

          <div className="border-primary bg-neo-light text-background mb-6 inline-block rotate-2 border-[3px] px-4 py-1 shadow-[4px_4px_0_0_var(--color-neo-shadow)]">
            <h2 className="text-lg font-black uppercase sm:text-xl">Página no encontrada</h2>
          </div>

          <p className="text-muted-foreground mb-8 font-medium">
            La página que buscas no existe o fue movida. Revisa la dirección o vuelve al inicio.
          </p>

          <Link href="/" className="neo-button neo-button-primary inline-block px-6 py-3 text-sm">
            ← Volver al inicio
          </Link>
        </div>

        <div className="ms-tape border-primary h-4 border-t-[3px]" />
      </main>
    </div>
  )
}

function LoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="ms-nf-loader border-neo-light bg-primary h-12 w-12 border-[3px] shadow-[6px_6px_0_0_var(--color-accent)]" />
    </div>
  )
}

export default function NotFound() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <NotFoundContent />
    </Suspense>
  )
}
