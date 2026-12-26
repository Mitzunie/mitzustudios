import { useConsentStore, type ConsentChoice } from '@/stores/consent'

function deleteAnalyticsCookies() {
  const host = window.location.hostname
  const parent = host.split('.').slice(-2).join('.')
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim()
    if (!/^_g(a|id|at)/.test(name)) continue
    for (const domain of ['', `; domain=${host}`, `; domain=.${parent}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`
    }
  }
}

/** Guarda la elección. Al retirar un permiso borra las cookies y recarga, para detener lo que ya corría. */
export function saveConsent(choice: ConsentChoice) {
  const withdrawn = useConsentStore.getState().decide(choice)
  if (!withdrawn) return
  if (!choice.stats) deleteAnalyticsCookies()
  window.location.reload()
}
