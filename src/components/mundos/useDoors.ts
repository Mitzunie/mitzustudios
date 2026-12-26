'use client'

import { useEffect, useRef, useState } from 'react'

/** Puertas en acordeón: siempre hay una abierta. Al abrir otra, el foco pasa a ella. */
export function useDoors() {
  const [open, setOpen] = useState(0)
  const container = useRef<HTMLElement>(null)
  const touched = useRef(false)

  useEffect(() => {
    if (!touched.current) return
    const door = container.current?.querySelector<HTMLElement>('[data-open="true"]')
    if (!door) return
    door.focus({ preventScroll: true })
    // En el celular la puerta abierta puede quedar fuera de la vista
    const { top } = door.getBoundingClientRect()
    if (top < 0 || top > window.innerHeight / 2) door.scrollIntoView({ block: 'start' })
  }, [open])

  const go = (index: number) => {
    touched.current = true
    setOpen(index)
  }

  return { open, go, container }
}
