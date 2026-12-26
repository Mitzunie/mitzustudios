export const THEME_KEY = 'mitzustudios-theme'

/**
 * Corre en <head> antes de pintar, para que la página no parpadee con el modo equivocado.
 * Sin una elección guardada, sigue el modo del equipo.
 */
export const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}if(t!=='light'&&t!=='dark')t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t})()`
