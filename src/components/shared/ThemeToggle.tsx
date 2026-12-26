'use client'

import { Moon, Sun } from 'lucide-react'
import { useTranslations } from '@/hooks/useTranslations'
import { useThemeStore } from '@/stores/theme'

export function ThemeToggle() {
  const t = useTranslations()
  const toggle = useThemeStore((s) => s.toggle)

  // Los dos iconos van siempre: el CSS muestra el que toca, sin esperar a React.
  return (
    <button
      type="button"
      onClick={toggle}
      className="nv-icon"
      aria-label={t.mundos.changeTheme}
      title={t.mundos.changeTheme}
    >
      <Sun className="ic-sun h-5 w-5" aria-hidden="true" />
      <Moon className="ic-moon h-5 w-5" aria-hidden="true" />
    </button>
  )
}
