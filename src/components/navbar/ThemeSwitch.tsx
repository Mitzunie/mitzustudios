'use client'

import { useRef } from 'react'
import { flushSync } from 'react-dom'
import { useTranslations } from '@/hooks/useTranslations'
import { useThemeStore } from '@/stores/theme'

/** Un cielo pequeño: de noche hay luna y estrellas, de día sol y nubes. El CSS lo dibuja. */
export function ThemeSwitch() {
  const t = useTranslations()
  const toggle = useThemeStore((s) => s.toggle)
  const button = useRef<HTMLButtonElement>(null)

  const onClick = () => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (calm || !document.startViewTransition || !button.current) return toggle()

    // El modo nuevo se abre en círculo desde el botón
    const { left, top, width, height } = button.current.getBoundingClientRect()
    const root = document.documentElement
    root.style.setProperty('--tx', `${left + width / 2}px`)
    root.style.setProperty('--ty', `${top + height / 2}px`)
    root.classList.add('theme-wipe')
    const transition = document.startViewTransition(() => flushSync(toggle))
    transition.finished.finally(() => root.classList.remove('theme-wipe'))
  }

  return (
    <button
      ref={button}
      type="button"
      className="sky"
      onClick={onClick}
      aria-label={t.mundos.changeTheme}
      title={t.mundos.changeTheme}
    >
      <span className="sky-track" aria-hidden="true">
        <i className="sky-stars" />
        <i className="sky-cloud" />
        <i className="sky-ball" />
      </span>
    </button>
  )
}
