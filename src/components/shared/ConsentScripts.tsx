'use client'

import Script from 'next/script'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { useMounted } from '@/hooks/useMounted'
import { useConsentStore } from '@/stores/consent'
import { GoogleAnalytics } from './GoogleAnalytics'

const GTM_ID = 'GTM-TWTZBHR3'

/** Mediciones: solo existen en la página si la persona las aceptó. */
export function ConsentScripts() {
  const mounted = useMounted()
  const { stats, speed } = useConsentStore()

  if (!mounted || process.env.NODE_ENV !== 'production') return null

  return (
    <>
      {stats && (
        <>
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
          <GoogleAnalytics />
        </>
      )}
      {speed && <SpeedInsights />}
    </>
  )
}
