'use client'

import { useTranslations } from '@/hooks/useTranslations'

/** Texto traducido para usar dentro de componentes de servidor: <Tx k="projects.page.title" /> */
export function Tx({ k }: { k: string }) {
  const value = k
    .split('.')
    .reduce<unknown>((node, key) => (node as Record<string, unknown>)?.[key], useTranslations())
  return <>{typeof value === 'string' ? value : k}</>
}
