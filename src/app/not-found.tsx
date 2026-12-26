import Link from 'next/link'
import { Shell } from '@/components/mundos/Shell'
import { Tx } from '@/components/mundos/Tx'

export default function NotFound() {
  return (
    <Shell>
      <section className="er h">
        <b aria-hidden="true">404</b>
        <h1>
          <Tx k="errors.notFound.title" />
        </h1>
        <p>
          <Tx k="errors.notFound.description" />
        </p>
        <Link href="/" className="tm-btn tm-mint">
          <Tx k="errors.notFound.action" />
        </Link>
      </section>
    </Shell>
  )
}
