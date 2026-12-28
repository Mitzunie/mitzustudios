'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { TurnstileInstance } from '@marsidev/react-turnstile'
import { useTranslations } from '@/hooks/useTranslations'
import { contactFormSchema, PROJECT_TYPES, type ContactFormValues } from '@/shared'
import { OtherIcon, ServiceIcon } from '@/components/navbar/NavIcons'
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
  const done = useRef<HTMLDivElement>(null)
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

  const kind = watch('projectType')
  const description = watch('description')

  // En Servicios, la puerta abierta elige el tipo de proyecto
  useEffect(() => setValue('projectType', projectType), [projectType, setValue])

  // Al enviar, el formulario se achica: lleva la vista y el foco a la confirmación
  useEffect(() => {
    if (submitState !== 'success') return
    done.current?.focus({ preventScroll: true })
    done.current?.scrollIntoView({ block: 'center' })
  }, [submitState])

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
      <div ref={done} className="ct-form" role="status" tabIndex={-1}>
        <svg className="ct-ok" viewBox="0 0 84 84" aria-hidden="true">
          <rect width="84" height="84" rx="26" fill="#9cf0c6" />
          <path
            d="M24 43l13 13 24-26"
            fill="none"
            stroke="#17131f"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h3 className="tm-h2-s">{c.successTitle}</h3>
        <p>{c.successText}</p>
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
      <header>
        <h3 className="tm-h2-s">{c.formTitle}</h3>
        <p>{c.formText}</p>
      </header>

      <fieldset className="fld">
        <legend className="mb-3">{c.kind}</legend>
        <div className="kinds">
          {PROJECT_TYPES.map((type, i) => (
            <label key={type}>
              <input type="radio" value={type} {...register('projectType')} />
              {type === 'other' ? <OtherIcon /> : <ServiceIcon index={i} />}
              {c.kinds[type]}
            </label>
          ))}
        </div>
        {errorOf('projectType')}
      </fieldset>
      {kind === 'other' && (
        <div className="fld">
          <label htmlFor="otherType">{t.contact.form.otherType}</label>
          <input
            type="text"
            placeholder={t.contact.form.otherTypePlaceholder}
            {...field('otherType')}
          />
          {errorOf('otherType')}
        </div>
      )}

      <div className="fld">
        <label htmlFor="description">{c.need}</label>
        <textarea rows={5} placeholder={c.examples[kind]} {...field('description', true)} />
        <div className="flex justify-between gap-4">
          <small id="description-hint">{c.needHint}</small>
          <small className="fld-count" aria-hidden="true">
            {description.length}/2000
          </small>
        </div>
        {errorOf('description')}
      </div>

      <div className="ct-two">
        <div className="fld">
          <label htmlFor="clientName">{t.contact.form.name}</label>
          <input
            type="text"
            autoComplete="name"
            placeholder={t.contact.form.namePlaceholder}
            {...field('clientName')}
          />
          {errorOf('clientName')}
        </div>
        <div className="fld">
          <label htmlFor="clientEmail">{t.contact.form.email}</label>
          <input
            type="email"
            autoComplete="email"
            placeholder={t.contact.form.emailPlaceholder}
            {...field('clientEmail')}
          />
          {errorOf('clientEmail')}
        </div>
      </div>
      <div className="fld">
        <label htmlFor="clientPhone">{c.phone}</label>
        <input
          type="tel"
          autoComplete="tel"
          placeholder={t.contact.form.phonePlaceholder}
          {...field('clientPhone', true)}
        />
        <small id="clientPhone-hint">{c.phoneHint}</small>
        {errorOf('clientPhone')}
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
