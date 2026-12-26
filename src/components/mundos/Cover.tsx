import Image from 'next/image'

interface CoverProps {
  src: string | null
  alt: string
  /** De dónde sale la inicial cuando no hay imagen */
  name: string
  sizes: string
  priority?: boolean
}

/** Imagen de un proyecto o, si no tiene, su inicial en grande. El contenedor define el tamaño. */
export function Cover({ src, alt, name, sizes, priority }: CoverProps) {
  if (!src) {
    return (
      <span className="noimg" aria-hidden="true">
        {name.trim().charAt(0).toUpperCase()}
      </span>
    )
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="cover" />
}
