'use client'

import { useEffect } from 'react'
import { useLanguageStore } from '@/stores/language'

export function LanguageSwitch() {
  const { language, toggle } = useLanguageStore()

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <button
      type="button"
      className="lang"
      data-lang={language}
      onClick={toggle}
      lang={language === 'es' ? 'en' : 'es'}
      aria-label={language === 'es' ? 'Switch to English' : 'Cambiar a español'}
    >
      <span aria-hidden="true">ES</span>
      <span aria-hidden="true">EN</span>
    </button>
  )
}
