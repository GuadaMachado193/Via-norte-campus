// Eventos del Meta Pixel (el código base está en index.html).
// Si el pixel no cargó (por ejemplo, un bloqueador de anuncios), no hace nada.
export function trackMeta(event, params) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', event, params)
  }
}
