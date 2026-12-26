'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { TurnstileInstance } from '@marsidev/react-turnstile'
import { useTranslations } from '@/hooks/useTranslations'
import { contactFormSchema, PROJECT_TYPES, type ContactFormValues } from '@/shared'
import { SecurityCheck } from './SecurityCheck'

type SubmitState = 'idle' | 'loading' | 'success' | 'error'

export function ContactForm({
  projectType = 'landing',
}: {
  projectType?: ContactFormValues['projectType']
}) {
  const t = useTranslations()
  const c = t.mundos.contact
  const [submitState, setSubmitState] = useState<SubmitState>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [token, setToken] = useState<string | null>(null)
  const turnstile = useRef<TurnstileInstance>(null)

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      clientName: '',
      clientEmail: '',
      clientPhone: '',
      projectType,
      otherType: '',
      description: '',
    },
  })

  // En Servicios, la puerta abierta elige el tipo de proyecto
  useEffect(() => setValue('projectType', projectType), [projectType, setValue])

  const messages: Record<keyof ContactFormValues, string> = {
    clientName: t.contact.errors.nameRequired,
    clientEmail: t.contact.errors.emailInvalid,
    clientPhone: t.contact.errors.phoneInvalid,
    projectType: t.contact.errors.projectTypeRequired,
    otherType: t.contact.errors.otherTypeRequired,
    description:
      errors.description?.type === 'too_big'
        ? t.contact.errors.descriptionMax
        : t.contact.errors.descriptionMin,
  }

  const field = (name: keyof ContactFormValues, hint = false) => ({
    ...register(name),
    id: name,
    'aria-invalid': !!errors[name],
    'aria-describedby':
      [hint && `${name}-hint`, errors[name] && `${name}-error`].filter(Boolean).join(' ') ||
      undefined,
  })

  const errorOf = (name: keyof ContactFormValues) =>
    errors[name] && (
      <p id={`${name}-error`} className="fld-err">
        {messages[name]}
      </p>
    )

  const fail = (message: string) => {
    setErrorMessage(message)
    setSubmitState('error')
  }

  const onSubmit = async (data: ContactFormValues) => {
    if (!token) return fail(c.captcha)

    setSubmitState('loading')
    setErrorMessage('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, turnstileToken: token }),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        turnstile.current?.reset()
        setToken(null)
        return fail(res.status === 429 ? c.tooMany : body.error?.message || t.contact.form.error)
      }

      setSubmitState('success')
      setToken(null)
      reset()

      // Solo existe si la persona aceptó las estadísticas
      const { gtag } = window as { gtag?: (...args: unknown[]) => void }
      gtag?.('event', 'contact_form_submit', { project_type: data.projectType })
    } catch {
      turnstile.current?.reset()
      setToken(null)
      fail(t.contact.form.error)
    }
  }

  if (submitState === 'success') {
    return (
      <div className="ct-form" role="status">
        <h3 className="tm-h2-s">{t.contact.form.success}</h3>
        <button
          type="button"
          className="tm-btn tm-line self-start"
          onClick={() => setSubmitState('idle')}
        >
          {c.again}
        </button>
      </div>
    )
  }

  return (
    <form className="ct-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="fld">
        <label htmlFor="clientName">{t.contact.form.name}</label>
        <input type="text" autoComplete="name" {...field('clientName')} />
        {errorOf('clientName')}
      </div>
      <div className="fld">
        <label htmlFor="clientEmail">{t.contact.form.email}</label>
        <input type="email" autoComplete="email" {...field('clientEmail')} />
        {errorOf('clientEmail')}
      </div>
      <div className="fld">
        <label htmlFor="clientPhone">{c.phone}</label>
        <small id="clientPhone-hint">{c.phoneHint}</small>
        <input type="tel" autoComplete="tel" {...field('clientPhone', true)} />
        {errorOf('clientPhone')}
      </div>
      <div className="fld">
        <label htmlFor="projectType">{t.contact.form.projectType}</label>
        <select {...field('projectType')}>
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type}>
              {t.contact.projectTypes[type]}
            </option>
          ))}
        </select>
        {errorOf('projectType')}
      </div>
      {watch('projectType') === 'other' && (
        <div className="fld">
          <label htmlFor="otherType">{t.contact.form.otherType}</label>
          <input type="text" {...field('otherType')} />
          {errorOf('otherType')}
        </div>
      )}
      <div className="fld">
        <label htmlFor="description">{c.need}</label>
        <small id="description-hint">{c.needHint}</small>
        <textarea rows={4} {...field('description', true)} />
        {errorOf('description')}
      </div>

      <SecurityCheck ref={turnstile} onToken={setToken} />

      <p className="ct-note">
        {c.privacy} <Link href="/privacidad">{c.privacyLink}</Link>.
      </p>
      {submitState === 'error' && (
        <p className="fld-err" role="alert">
          {errorMessage}
        </p>
      )}
      <button type="submit" className="tm-btn ct-send" disabled={submitState === 'loading'}>
        {submitState === 'loading' ? t.contact.form.submitting : t.contact.form.submit}
      </button>
    </form>
  )
}
