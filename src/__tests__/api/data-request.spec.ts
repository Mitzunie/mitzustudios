/**
 * @vitest-environment node
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'

const { send } = vi.hoisted(() => ({ send: vi.fn() }))
vi.mock('resend', () => ({
  Resend: class {
    emails = { send }
  },
}))
vi.mock('../../lib/env', () => ({
  env: { TURNSTILE_SECRET_KEY: 'test', RESEND_API_KEY: 'test', NOTIFICATION_EMAIL: 'a@b.cl' },
}))
const turnstile = vi.fn()
global.fetch = turnstile

import { POST } from '../../app/api/data-request/route'

const post = (body: unknown) =>
  POST(
    new NextRequest('http://localhost/api/data-request', {
      method: 'POST',
      headers: { 'x-forwarded-for': `10.0.0.${Math.random()}` },
      body: JSON.stringify(body),
    }),
  )

describe('POST /api/data-request', () => {
  const valid = { right: 'erase', email: 'ana@example.com', detail: '', turnstileToken: 'x' }

  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    send.mockReset().mockResolvedValue({ data: { id: '1' }, error: null })
    turnstile.mockReset().mockResolvedValue({ json: async () => ({ success: true }) })
  })

  it('envía la solicitud y escapa el HTML que escriba la persona', async () => {
    const res = await post({ ...valid, detail: '<img src=x onerror=1>' })
    expect(res.status).toBe(201)
    const email = send.mock.calls[0][0]
    expect(email.replyTo).toBe('ana@example.com')
    expect(email.subject).toContain('Borrarlos')
    expect(email.html).toContain('&lt;img')
    expect(email.html).not.toContain('<img')
  })

  it('rechaza un correo inválido o un derecho que no existe', async () => {
    expect((await post({ ...valid, email: 'nada' })).status).toBe(400)
    expect((await post({ ...valid, right: 'toString' })).status).toBe(400)
    expect(send).not.toHaveBeenCalled()
  })

  it('rechaza si falla la verificación de seguridad', async () => {
    turnstile.mockResolvedValue({ json: async () => ({ success: false }) })
    expect((await post(valid)).status).toBe(400)
    expect(send).not.toHaveBeenCalled()
  })

  it('avisa si el correo no sale, para que la solicitud no se pierda', async () => {
    send.mockResolvedValue({ data: null, error: { message: 'dominio' } })
    expect((await post(valid)).status).toBe(502)
  })
})
