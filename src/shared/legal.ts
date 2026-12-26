/**
 * Datos de la política (Ley 21.719) que solo puede completar el dueño del estudio.
 * Mientras alguno esté vacío, /privacidad lo muestra marcado en amarillo y la página
 * no se deja indexar por buscadores.
 */
export const LEGAL = {
  /** Nombre completo o razón social del responsable */
  controller: '',
  rut: '',
  address: '',
  databaseProvider: '',
  /** Países donde los proveedores tratan los datos */
  countries: '',
  /** Garantías de esos traspasos: cláusulas o certificación de cada proveedor */
  safeguards: '',
  /** Cuánto se guardan las solicitudes que no avanzan, por ejemplo "12 meses" */
  retention: '',
  /** Otras medidas de seguridad, como respaldos o doble factor */
  measures: '',
  /** Fecha de publicación de la versión 1 */
  published: '',
}

export function isLegalComplete(legal: Record<string, string> = LEGAL): boolean {
  return Object.values(legal).every((value) => value.trim() !== '')
}
