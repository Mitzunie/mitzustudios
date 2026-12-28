/* Íconos propios de la barra: figuras rellenas de dos tonos (currentColor y --ico). */
import type { ReactNode } from 'react'

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" fill="currentColor">
      {children}
    </svg>
  )
}

// Mismo orden que services.items
const serviceIcons = [
  // Landing: una página que sube
  <Icon key="landing">
    <rect x="5" y="4" width="22" height="24" rx="5" />
    <g className="ico-up" fill="var(--ico)">
      <rect x="9" y="9" width="14" height="6" rx="2" />
      <rect x="9" y="18" width="8" height="5" rx="2.5" />
    </g>
  </Icon>,
  // Tienda: bolsa con asa
  <Icon key="tienda">
    <path
      className="ico-swing"
      d="M11 13V9a5 5 0 0 1 10 0v4"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path d="M6 11h20l1.6 14a3 3 0 0 1-3 3.400H7.400a3 3 0 0 1-3-3.400z" />
    <path
      d="M12 18a4 4 0 0 0 8 0"
      fill="none"
      stroke="var(--ico)"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </Icon>,
  // Aplicación: barras que crecen
  <Icon key="app">
    <rect x="3" y="5" width="26" height="22" rx="6" />
    <g className="ico-bars" fill="var(--ico)">
      <rect x="8" y="17" width="4" height="6" rx="1.5" />
      <rect x="14" y="13" width="4" height="10" rx="1.5" />
      <rect x="20" y="9" width="4" height="14" rx="1.5" />
    </g>
  </Icon>,
  // API: nodos conectados
  <Icon key="api">
    <path d="M9 9l14 14M23 9L9 23" stroke="currentColor" strokeWidth="3" />
    <g className="ico-spin">
      <circle cx="8" cy="8" r="4.5" />
      <circle cx="24" cy="8" r="4.5" />
      <circle cx="8" cy="24" r="4.5" />
      <circle cx="24" cy="24" r="4.5" />
    </g>
    <circle cx="16" cy="16" r="5.5" fill="var(--ico)" stroke="currentColor" strokeWidth="3" />
  </Icon>,
  // Rediseño: antes y después
  <Icon key="redisenio">
    <rect x="3" y="7" width="16" height="18" rx="4" opacity=".4" />
    <rect className="ico-slide" x="12" y="4" width="17" height="24" rx="5" />
    <path
      className="ico-slide"
      d="M20.5 9l1.8 5.2 5.2 1.8-5.2 1.8-1.8 5.2-1.8-5.2-5.2-1.8 5.2-1.800z"
      fill="var(--ico)"
    />
  </Icon>,
]

export function ServiceIcon({ index }: { index: number }) {
  return serviceIcons[index]
}

// Otra cosa: globo con puntos
export function OtherIcon() {
  return (
    <Icon>
      <path d="M9 4h14a6 6 0 0 1 6 6v7a6 6 0 0 1-6 6h-6l-7 6v-6H9a6 6 0 0 1-6-6v-7a6 6 0 0 1 6-6z" />
      <g fill="var(--ico)">
        <circle cx="10" cy="13.5" r="2.2" />
        <circle cx="16" cy="13.5" r="2.2" />
        <circle cx="22" cy="13.5" r="2.2" />
      </g>
    </Icon>
  )
}

// Un ícono por página, para el menú de celular
const pageIcons = {
  // Capas de trabajo
  services: (
    <Icon>
      <path d="M16 17l13 6-13 6-13-6z" opacity=".45" />
      <path d="M16 10l13 6-13 6-13-6z" fill="var(--ico)" />
      <path d="M16 10l13 6-13 6-13-6z" opacity=".7" />
      <path d="M16 3l13 6-13 6L3 9z" />
    </Icon>
  ),
  // Mundos
  projects: (
    <Icon>
      <circle cx="16" cy="16" r="9" />
      <path
        d="M4 21c3 4 24-6 24-11"
        fill="none"
        stroke="var(--ico)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M4 21c3 4 24-6 24-11"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </Icon>
  ),
  // Una cara que saluda
  about: (
    <Icon>
      <rect x="3" y="3" width="26" height="26" rx="10" />
      <g fill="var(--ico)">
        <rect x="9.5" y="10" width="4" height="6" rx="2" />
        <rect x="18.5" y="10" width="4" height="6" rx="2" />
      </g>
      <path
        d="M10.5 20.500c3 3 8 3 11 0"
        fill="none"
        stroke="var(--ico)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </Icon>
  ),
  // Un globo con texto
  blog: (
    <Icon>
      <path d="M9 4h14a6 6 0 0 1 6 6v7a6 6 0 0 1-6 6h-6l-7 6v-6H9a6 6 0 0 1-6-6v-7a6 6 0 0 1 6-6z" />
      <g fill="var(--ico)">
        <rect x="9" y="9.5" width="14" height="3" rx="1.5" />
        <rect x="9" y="15" width="8" height="3" rx="1.5" />
      </g>
    </Icon>
  ),
}

export function PageIcon({ page }: { page: keyof typeof pageIcons }) {
  return pageIcons[page]
}

export function Arrow() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path
        d="M4 10h11M10.5 5l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Chevron() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
      <path
        d="M2 4l4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
