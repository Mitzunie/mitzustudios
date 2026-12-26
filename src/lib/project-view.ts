import type { CSSProperties } from 'react'
import { isKnownTech } from '@/shared/constants/tech-icons'

/** Colores de cada "mundo". Se asignan solos, según el lugar del proyecto en la lista. */
const WORLDS = [
  { bg: '#5b4bff', fg: '#ffffff', mut: '#f0eeff' },
  { bg: '#3b2170', fg: '#ffffff', mut: '#e8e0f0' },
  { bg: '#d8f7e6', fg: '#17131f', mut: '#33404a' },
  { bg: '#17131f', fg: '#ffffff', mut: '#ddd6e8' },
  { bg: '#7c3aed', fg: '#ffffff', mut: '#f4ecff' },
]

export function worldStyle(index: number): CSSProperties {
  const world = WORLDS[index % WORLDS.length]
  return {
    '--w-bg': world.bg,
    '--w-fg': world.fg,
    '--w-mut': world.mut,
    '--i': index,
  } as CSSProperties
}

/** Solo los fondos oscuros, para las tarjetas con texto siempre blanco (blog y socios). */
export function darkWorldStyle(index: number): CSSProperties {
  return { '--w-bg': ['#3b2170', '#7c3aed', '#5b4bff'][index % 3] } as CSSProperties
}

/** "[Desarrollo] MZ LAUNCHER" → etiqueta "Desarrollo" y nombre "MZ LAUNCHER" */
export function parseTitle(title: string): { label: string | null; name: string } {
  const match = title.match(/^\s*\[([^\]]+)\]\s*(.+)$/)
  return match ? { label: match[1].trim(), name: match[2].trim() } : { label: null, name: title }
}

const TECH_NAMES: Record<string, string> = {
  nextjs: 'Next.js',
  'next.js': 'Next.js',
  react: 'React',
  nodejs: 'Node.js',
  'node.js': 'Node.js',
  node: 'Node.js',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  postgresql: 'PostgreSQL',
  postgres: 'PostgreSQL',
  prisma: 'Prisma',
  tailwind: 'Tailwind CSS',
  tailwindcss: 'Tailwind CSS',
  'tailwind css': 'Tailwind CSS',
  electron: 'Electron',
  vite: 'Vite',
  java: 'Java',
  rust: 'Rust',
  docker: 'Docker',
  python: 'Python',
}

function parseUrl(url: string | null): URL | null {
  if (!url) return null
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed : null
  } catch {
    return null
  }
}

export interface ProjectSite {
  href: string
  host: string
}

/**
 * En el panel, el sitio del proyecto se guarda como una "tecnología" con enlace.
 * Si trae enlace y no es una tecnología conocida, es el sitio y pasa a ser un botón.
 */
export function splitTechnologies(technologies: { name: string; url: string | null }[]): {
  techs: { name: string; url: string | null }[]
  site: ProjectSite | null
} {
  let site: ProjectSite | null = null
  const techs: { name: string; url: string | null }[] = []

  for (const tech of technologies) {
    const url = parseUrl(tech.url)
    if (url && !site && !isKnownTech(tech.name)) {
      site = { href: url.href, host: url.hostname.replace(/^www\./, '') }
      continue
    }
    const key = tech.name.trim().toLowerCase()
    techs.push({ name: TECH_NAMES[key] ?? tech.name.trim(), url: url?.href ?? null })
  }

  return { techs, site }
}

/** VuelPunto (MS Rewards) y MZ Launcher ya tienen su propia puerta en la portada. */
export function hasOwnDoor(slug: string): boolean {
  return /vuelpunto|ms-?rewards|mz-?launcher/i.test(slug)
}

export function formatDate(date: Date, locale: string): string {
  return date.toLocaleDateString(locale === 'en' ? 'en-US' : 'es-CL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'America/Santiago',
  })
}
