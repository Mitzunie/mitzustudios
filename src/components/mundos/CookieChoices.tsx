'use client'

import { useState } from 'react'
import { useMounted } from '@/hooks/useMounted'
import { useTranslations } from '@/hooks/useTranslations'
import { saveConsent } from '@/lib/consent'
import { useConsentStore, type ConsentChoice } from '@/stores/consent'

export function CookieChoices() {
  const t = useTranslations().mundos.cookies
  const mounted = useMounted()
  const saved = useConsentStore()
  const [draft, setDraft] = useState<ConsentChoice | null>(null)
  const [done, setDone] = useState(false)

  const choice = draft ?? {
    stats: mounted && saved.stats,
    speed: mounted && saved.speed,
  }

  const save = (next: ConsentChoice) => {
    saveConsent(next)
    setDraft(null)
    setDone(true)
  }

  const optional = [
    { key: 'stats', title: t.stats, text: t.statsText },
    { key: 'speed', title: t.speed, text: t.speedText },
  ] as const

  return (
    <div className="lg narrow">
      <h1 className="tm-h2">{t.pageTitle}</h1>
      <p className="lg-sub">{t.pageText}</p>
      <ul>
        <li className="ck-row">
          <div>
            <h2>{t.needed}</h2>
            <p>{t.neededText}</p>
          </div>
          <strong>{t.always}</strong>
        </li>
        {optional.map(({ key, title, text }) => (
          <li key={key} className="ck-row">
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
            <button
              type="button"
              role="switch"
              className="sw-btn"
              aria-checked={choice[key]}
              aria-label={title}
              onClick={() => {
                setDone(false)
                setDraft({ ...choice, [key]: !choice[key] })
              }}
            >
              <span />
            </button>
          </li>
        ))}
      </ul>
      <div className="lg-btns">
        <button
          type="button"
          className="tm-btn tm-solid"
          onClick={() => save({ stats: false, speed: false })}
        >
          {t.rejectAll}
        </button>
        <button
          type="button"
          className="tm-btn tm-solid"
          onClick={() => save({ stats: true, speed: true })}
        >
          {t.acceptAll}
        </button>
        <button type="button" className="tm-btn tm-violet" onClick={() => save(choice)}>
          {t.save}
        </button>
      </div>
      <p className="lg-ok" role="status">
        {done ? t.saved : ''}
      </p>
    </div>
  )
}
