import { z } from 'zod'

/** Derechos sobre los datos personales (Ley 21.719) */
export const DATA_RIGHTS = {
  access: {
    name: 'Verlos',
    text: 'Te mando una copia de todo lo que tengo sobre ti, para qué lo uso y con quién lo compartí.',
  },
  rectify: { name: 'Corregirlos', text: 'Cambio lo que esté malo, incompleto o desactualizado.' },
  erase: {
    name: 'Borrarlos',
    text: 'Elimino tu solicitud, mis respuestas y las copias que estén en mis proveedores, salvo lo que la ley me obligue a guardar.',
  },
  object: { name: 'Oponerme', text: 'Dejo de usar tus datos para el fin que me indiques.' },
  portability: {
    name: 'Llevármelos',
    text: 'Te los entrego en un archivo que puedas usar en otro servicio.',
  },
  block: {
    name: 'Pausar su uso',
    text: 'Los congelo mientras reviso tu solicitud. Esto te lo respondo en 2 días hábiles.',
  },
} as const

export type DataRight = keyof typeof DATA_RIGHTS

export const dataRequestSchema = z.object({
  right: z.enum(Object.keys(DATA_RIGHTS) as [DataRight, ...DataRight[]]),
  email: z.string().trim().email('Email inválido').max(200),
  detail: z.string().trim().max(2000).default(''),
  turnstileToken: z.string().min(1, 'Captcha requerido'),
})
