import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useConsentStore } from '../../stores/consent'

describe('useConsentStore', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    useConsentStore.setState({ stats: false, speed: false, decidedAt: null })
  })

  it('parte sin permisos ni elección', () => {
    expect(useConsentStore.getState()).toMatchObject({
      stats: false,
      speed: false,
      decidedAt: null,
    })
  })

  it('guarda la elección y cuándo se hizo', () => {
    const withdrawn = useConsentStore.getState().decide({ stats: true, speed: false })
    expect(withdrawn).toBe(false)
    expect(useConsentStore.getState()).toMatchObject({ stats: true, speed: false })
    expect(useConsentStore.getState().decidedAt).not.toBeNull()
  })

  it('avisa cuando se retira un permiso', () => {
    useConsentStore.getState().decide({ stats: true, speed: true })
    expect(useConsentStore.getState().decide({ stats: false, speed: true })).toBe(true)
  })
})
