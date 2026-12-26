'use client'

import type { Ref } from 'react'
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile'
import { useMounted } from '@/hooks/useMounted'

interface SecurityCheckProps {
  ref: Ref<TurnstileInstance>
  onToken: (token: string | null) => void
}

/** Cloudflare Turnstile. El tamaño normal pide 300 px, que no caben en celulares angostos. */
export function SecurityCheck({ ref, onToken }: SecurityCheckProps) {
  const mounted = useMounted()
  if (!mounted) return null

  return (
    <Turnstile
      ref={ref}
      siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
      onSuccess={onToken}
      onExpire={() => onToken(null)}
      options={{ size: window.innerWidth < 384 ? 'compact' : 'flexible' }}
    />
  )
}
