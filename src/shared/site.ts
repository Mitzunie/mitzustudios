// Datos públicos del estudio en un solo lugar.
export const SITE = {
  url: 'https://www.mitzustudios.com',
  email: 'team@mitzustudios.com',
  instagram: 'mitzustudios',
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP || '56921935205').replace(/[^0-9]/g, ''),
  vuelpunto: 'https://vuelpunto.xyz',
  launcher: 'https://apps.microsoft.com/detail/9mx8l18jr9h1',
  experience: 'https://msexperience.online',
} as const

export const LINKS = {
  email: `mailto:${SITE.email}`,
  instagram: `https://instagram.com/${SITE.instagram}`,
  whatsapp: `https://wa.me/${SITE.whatsapp}`,
} as const

/** 56921935205 → +56 9 2193 5205 */
export function formatPhone(digits: string): string {
  const m = digits.match(/^56(9)(\d{4})(\d{4})$/)
  return m ? `+56 ${m[1]} ${m[2]} ${m[3]}` : `+${digits}`
}
