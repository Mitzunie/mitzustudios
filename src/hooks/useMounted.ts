'use client'

import { useSyncExternalStore } from 'react'

const noop = () => () => {}

/** false en el servidor y en la primera pintada; true después */
export function useMounted(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  )
}
