/* eslint-disable @next/next/no-img-element */

/** La M del estudio: blanca en modo oscuro y violeta en modo claro (lo decide el CSS). */
export function Logo({ width = 32 }: { width?: number }) {
  const size = { width, height: Math.round(width * 1.1) }
  return (
    <>
      <img src="/mundos/m.webp" alt="" className="tm-logo-dark" style={size} />
      <img src="/mundos/m-violeta.webp" alt="" className="tm-logo-light" style={size} />
    </>
  )
}
