import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface ConsentChoice {
  /** Google Analytics y Tag Manager */
  stats: boolean
  /** Vercel Speed Insights */
  speed: boolean
}

interface ConsentState extends ConsentChoice {
  /** Cuándo eligió la persona. null: todavía no elige, así que no se carga nada. */
  decidedAt: string | null
  /** Devuelve true si se retiró un permiso que estaba dado */
  decide: (choice: ConsentChoice) => boolean
}

export const useConsentStore = create<ConsentState>()(
  persist(
    (set, get) => ({
      stats: false,
      speed: false,
      decidedAt: null,
      decide: (choice) => {
        const before = get()
        set({ ...choice, decidedAt: new Date().toISOString() })
        return (before.stats && !choice.stats) || (before.speed && !choice.speed)
      },
    }),
    { name: 'mitzustudios-consent' },
  ),
)
