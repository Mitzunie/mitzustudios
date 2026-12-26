import { describe, expect, it } from 'vitest'
import { hasOwnDoor, parseTitle, splitTechnologies, worldStyle } from '../../lib/project-view'

describe('parseTitle', () => {
  it('convierte el prefijo entre corchetes en etiqueta', () => {
    expect(parseTitle('[Desarrollo] MZ LAUNCHER')).toEqual({
      label: 'Desarrollo',
      name: 'MZ LAUNCHER',
    })
  })

  it('deja igual un título sin prefijo', () => {
    expect(parseTitle('NekoHell')).toEqual({ label: null, name: 'NekoHell' })
  })
})

describe('splitTechnologies', () => {
  it('saca el sitio de la tecnología con enlace que no es conocida', () => {
    const { techs, site } = splitTechnologies([
      { name: 'nextjs', url: null },
      { name: 'GennaClean', url: 'https://www.gennaclean.shop' },
    ])
    expect(techs).toEqual([{ name: 'Next.js', url: null }])
    expect(site).toEqual({ href: 'https://www.gennaclean.shop/', host: 'gennaclean.shop' })
  })

  it('una tecnología conocida con enlace sigue en la lista', () => {
    const { techs, site } = splitTechnologies([{ name: 'React', url: 'https://react.dev' }])
    expect(site).toBeNull()
    expect(techs).toEqual([{ name: 'React', url: 'https://react.dev/' }])
  })

  it('ignora enlaces que no son web', () => {
    const { techs, site } = splitTechnologies([{ name: 'Demo', url: 'javascript:alert(1)' }])
    expect(site).toBeNull()
    expect(techs).toEqual([{ name: 'Demo', url: null }])
  })
})

describe('worldStyle y hasOwnDoor', () => {
  it('repite los colores después del quinto', () => {
    const bg = (i: number) => (worldStyle(i) as Record<string, unknown>)['--w-bg']
    expect(bg(5)).toBe(bg(0))
    expect(bg(1)).not.toBe(bg(0))
  })

  it('reconoce los proyectos con puerta propia', () => {
    expect(hasOwnDoor('ms-rewards')).toBe(true)
    expect(hasOwnDoor('desarrollo-mz-launcher')).toBe(true)
    expect(hasOwnDoor('nekohell')).toBe(false)
  })
})
