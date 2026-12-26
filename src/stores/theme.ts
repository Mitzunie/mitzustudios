import { create } from 'zustand'
import { THEME_KEY } from '@/shared/theme-script'

export type Theme = 'light' | 'dark'

interface ThemeState {
  theme: Theme
  /** Lee el modo que ya dejó puesto THEME_SCRIPT */
  sync: () => void
  setTheme: (theme: Theme) => void
  toggle: () => void
}

export const useThemeStore = create<ThemeState>()((set, get) => ({
  theme: 'dark',
  sync: () => {
    set({ theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark' })
  },
  setTheme: (theme) => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      // Sin almacenamiento (modo privado): el cambio dura lo que dure la visita.
    }
    set({ theme })
  },
  toggle: () => {
    get().sync()
    get().setTheme(get().theme === 'dark' ? 'light' : 'dark')
  },
}))
