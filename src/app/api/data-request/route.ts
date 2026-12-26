import { NextRequest, NextResponse } from 'next/server'
import { contactLimiter } from '@/lib/rate-limit'
import { sendDataRequestEmail } from '@/lib/resend'
import { verifyTurnstile } from '@/lib/turnstile'
import { DATA_RIGHTS, dataRequestSchema } from '@/shared/schemas/data-request'

function fail(status: number, code: string, message: string) {
  return NextResponse.json({ success: false, error: { code, message } }, { status })
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    if (!contactLimiter.check(`data-request:${ip}`).allowed) {
      return fail(429, 'RATE_LIMIT_EXCEEDED', 'Demasiadas solicitudes. Intenta en un minuto.')
    }

    const parsed = dataRequestSchema.safeParse(await request.json())
    if (!parsed.success) {
      return fail(400, 'VALIDATION_ERROR', 'Revisa el correo e intenta de nuevo.')
    }

    const { right, email, detail, turnstileToken } = parsed.data
    if (!(await verifyTurnstile(turnstileToken))) {
      return fail(400, 'CAPTCHA_FAILED', 'Verificación de seguridad fallida. Intenta nuevamente.')
    }

    const { success } = await sendDataRequestEmail(DATA_RIGHTS[right].name, email, detail)
    if (!success) return fail(502, 'EMAIL_FAILED', 'No pude registrar tu solicitud.')

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    console.error('Data request error:', error)
    return fail(500, 'INTERNAL_ERROR', 'Error interno del servidor.')
  }
}
