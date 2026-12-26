'use client'

import { useEffect } from 'react'
import { useThemeStore } from '@/stores/theme'

export function useTheme() {
  const { theme, setTheme, toggle, sync } = useThemeStore()

  useEffect(() => sync(), [sync])

  return { theme, setTheme, toggle, isDark: theme === 'dark' }
}
