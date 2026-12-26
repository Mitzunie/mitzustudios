import type { Metadata } from 'next'
import { Archivo, Pixelify_Sans } from 'next/font/google'
import { ConsentScripts } from '@/components/shared/ConsentScripts'
import { SessionProvider } from '@/components/shared/SessionProvider'
import { OrganizationJsonLd, WebSiteJsonLd } from '@/components/landing/JsonLd'
import { AnimatedBackground } from '@/components/shared/AnimatedBackground'
import { SITE } from '@/shared/site'
import { THEME_SCRIPT } from '@/shared/theme-script'
import './globals.css'
import './mundos.css'
import './navbar.css'

// next/font las sirve desde este mismo sitio: el navegador no le pide nada a Google
const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' })
const pixelify = Pixelify_Sans({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-pixel',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  title: {
    default: 'MitzuStudios | Desarrollo Web Profesional',
    template: '%s | MitzuStudios',
  },
  description:
    'Desarrollo web a medida. Transformamos tus ideas en software profesional. Landing pages, e-commerce, aplicaciones web y más.',
  keywords: [
    'desarrollo web',
    'landing page',
    'e-commerce',
    'aplicaciones web',
    'MitzuStudios',
    'programador freelance',
  ],
  authors: [{ name: 'MitzuStudios' }],
  metadataBase: new URL(SITE.url),
  openGraph: {
    title: 'MitzuStudios | Desarrollo Web Profesional',
    description: 'Desarrollo web a medida. Transformamos tus ideas en software profesional.',
    type: 'website',
    locale: 'es_CL',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`dark ${archivo.variable} ${pixelify.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="bg-background text-foreground min-h-screen antialiased">
        <AnimatedBackground />
        <div className="relative z-10">
          <SessionProvider>{children}</SessionProvider>
        </div>
        <ConsentScripts />
        <OrganizationJsonLd />
        <WebSiteJsonLd />
      </body>
    </html>
  )
}
