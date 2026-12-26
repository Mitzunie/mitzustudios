'use client'

import { useEffect } from 'react'
import { useLanguageStore } from '@/stores/language'

export function LanguageToggle() {
  const { language, toggle } = useLanguageStore()
  const other = language === 'es' ? 'en' : 'es'

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <button
      type="button"
      onClick={toggle}
      className="nv-icon"
      lang={other}
      aria-label={other === 'en' ? 'Switch to English' : 'Cambiar a español'}
    >
      {other.toUpperCase()}
    </button>
  )
}
