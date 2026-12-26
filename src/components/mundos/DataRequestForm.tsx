'use client'

import { useRef, useState, type FormEvent } from 'react'
import type { TurnstileInstance } from '@marsidev/react-turnstile'
import { DATA_RIGHTS, type DataRight } from '@/shared/schemas/data-request'
import { LINKS, SITE } from '@/shared/site'
import { SecurityCheck } from './SecurityCheck'

type State = 'idle' | 'loading' | 'success' | 'error'

export function DataRequestForm() {
  const [right, setRight] = useState<DataRight>('access')
  const [state, setState] = useState<State>('idle')
  const [message, setMessage] = useState('')
  const [token, setToken] = useState<string | null>(null)
  const turnstile = useRef<TurnstileInstance>(null)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!token) {
      setState('error')
      setMessage('Completa la verificación de seguridad.')
      return
    }

    const data = new FormData(form)
    setState('loading')
    setMessage('')
    try {
      const res = await fetch('/api/data-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          right,
          email: data.get('email'),
          detail: data.get('detail'),
          turnstileToken: token,
        }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error?.message)
      }
      form.reset()
      setState('success')
      setMessage(
        'Listo, recibí tu solicitud. Te escribiré a ese correo para confirmar que eres tú.',
      )
    } catch (error) {
      setState('error')
      setMessage((error instanceof Error && error.message) || 'No se pudo enviar.')
    } finally {
      turnstile.current?.reset()
      setToken(null)
    }
  }

  return (
    <section id="pedir" className="rq" aria-labelledby="pedir-titulo">
      <h2 id="pedir-titulo">¿Qué quieres hacer con tus datos?</h2>
      <div className="rq-opts" role="group" aria-labelledby="pedir-titulo">
        {(Object.keys(DATA_RIGHTS) as DataRight[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={right === key}
            onClick={() => setRight(key)}
          >
            {DATA_RIGHTS[key].name}
          </button>
        ))}
      </div>
      <p className="rq-what" aria-live="polite">
        {DATA_RIGHTS[right].text}
      </p>
      <form onSubmit={onSubmit}>
        <div className="fld">
          <label htmlFor="rq-email">Correo con el que me escribiste</label>
          <input id="rq-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="fld">
          <label htmlFor="rq-detail">Algo que deba saber (opcional)</label>
          <input id="rq-detail" name="detail" type="text" maxLength={2000} />
        </div>
        <SecurityCheck ref={turnstile} onToken={setToken} />
        <button type="submit" className="tm-btn" disabled={state === 'loading'}>
          {state === 'loading' ? 'Enviando...' : 'Enviar solicitud'}
        </button>
        <p className="rq-msg" role="status">
          {message}
          {state === 'error' && (
            <>
              {' '}
              También puedes escribirme a <a href={LINKS.email}>{SITE.email}</a>.
            </>
          )}
        </p>
      </form>
      <p>
        Es gratis. Te mando un correo para confirmar que eres tú y te respondo en 30 días corridos
        como máximo, con una sola prórroga de otros 30. Si te digo que no, o no contesto, puedes
        reclamar ante la Agencia de Protección de Datos Personales.
      </p>
    </section>
  )
}
