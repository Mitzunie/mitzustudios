import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { DataRequestForm } from '@/components/mundos/DataRequestForm'
import { Shell } from '@/components/mundos/Shell'
import { isLegalComplete, LEGAL } from '@/shared/legal'
import { LINKS, SITE } from '@/shared/site'

export const metadata: Metadata = {
  title: 'Tus datos',
  description:
    'Política de tratamiento de datos de MitzuStudios y cómo pedir ver o borrar los tuyos.',
  // Con datos por completar no debe aparecer en buscadores
  robots: isLegalComplete() ? undefined : { index: false },
}

/** Muestra el dato o, si falta en src/shared/legal.ts, qué falta. */
function Dato({ value, name }: { value: string; name: string }) {
  return value ? <>{value}</> : <mark className="pend">Falta: {name}</mark>
}

const sections: { title: string; text: ReactNode }[] = [
  {
    title: 'Quién responde por tus datos',
    text: (
      <>
        <Dato value={LEGAL.controller} name="nombre completo o razón social" />, RUT{' '}
        <Dato value={LEGAL.rut} name="RUT" />, con domicilio en{' '}
        <Dato value={LEGAL.address} name="domicilio" />. Escríbeme a{' '}
        <a href={LINKS.email}>{SITE.email}</a>.
      </>
    ),
  },
  {
    title: 'Qué datos guardo',
    text: 'Solo los que tú me das en el formulario: nombre, correo, teléfono si lo das, tipo de proyecto y descripción. También lo que te respondo y la cotización. Tu dirección IP se usa un momento para frenar envíos masivos.',
  },
  {
    title: 'Para qué y con qué permiso',
    text: (
      <>
        Para responderte y cotizar, porque tú me lo pediste. Para estadísticas y rendimiento, solo
        si aceptaste. Puedes retirar ese permiso cuando quieras en{' '}
        <Link href="/cookies">Cambiar cookies</Link>.
      </>
    ),
  },
  {
    title: 'Quién más los ve',
    text: (
      <>
        Vercel (hosting), <Dato value={LEGAL.databaseProvider} name="proveedor de base de datos" />,
        Resend (correo), Cloudflare (seguridad del formulario) y WhatsApp si hablamos por ahí.
        Google, solo si aceptas estadísticas.
      </>
    ),
  },
  {
    title: 'Si salen de Chile',
    text: (
      <>
        Estos proveedores pueden tratar datos en otros países, como{' '}
        <Dato value={LEGAL.countries} name="países" />. Las garantías que aplican son{' '}
        <Dato value={LEGAL.safeguards} name="cláusulas o certificación de cada proveedor" />.
      </>
    ),
  },
  {
    title: 'Cuánto los guardo',
    text: (
      <>
        Solicitudes que no avanzan: <Dato value={LEGAL.retention} name="plazo, como 12 meses" />.
        Datos de clientes: mientras dure el proyecto y el plazo que exija la ley.
      </>
    ),
  },
  {
    title: 'Cómo los cuido',
    text: (
      <>
        La web usa conexión cifrada y al panel solo se entra con clave.{' '}
        <Dato value={LEGAL.measures} name="otras medidas, como respaldos y doble factor" />.
      </>
    ),
  },
  {
    title: 'Decisiones automáticas',
    text: 'No uso tus datos para tomar decisiones automáticas ni para armar perfiles sobre ti.',
  },
]

export default function Page() {
  return (
    <Shell>
      <div className="lg" lang="es">
        <div className="flex flex-col gap-4">
          <h1 className="tm-h1">Tus datos son tuyos</h1>
          <p className="lg-sub">
            Política de tratamiento de datos. Versión 1,{' '}
            <Dato value={LEGAL.published} name="fecha de publicación" />.
          </p>
        </div>
        <DataRequestForm />
        <div>
          {sections.map((section) => (
            <section key={section.title} className="lg-row">
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </section>
          ))}
        </div>
      </div>
    </Shell>
  )
}
