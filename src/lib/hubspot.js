// Envío de leads a un formulario de HubSpot con la Forms API (no necesita token).
// Docs: https://developers.hubspot.com/docs/api/marketing/forms

// ID de tu cuenta de HubSpot ("Vía norte campus")
export const HUBSPOT_PORTAL_ID = '52351331'

// ID del formulario "Nuevo formulario en blanco". Se ve en la URL al editarlo en HubSpot:
// app.hubspot.com/forms/52351331/editor/ESTE-ES-EL-ID/edit/form
export const HUBSPOT_FORM_ID = '3bb15e21-a71f-477c-8f83-3d1caa3127e9'

// Lee la cookie de seguimiento de HubSpot (si tenés el script de tracking instalado)
function getHutk() {
  const match = document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/)
  return match ? match[1] : undefined
}

// `fields` es un objeto { nombreInternoDelCampo: valor }.
// Los nombres tienen que coincidir con los "nombres internos" de los campos del formulario en HubSpot.
export async function sendToHubSpot(fields) {
  const url = `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_ID}`

  const body = {
    fields: Object.entries(fields)
      .filter(([, value]) => value !== undefined && value !== '')
      .map(([name, value]) => ({ objectTypeId: '0-1', name, value })),
    context: {
      hutk: getHutk(),
      pageUri: window.location.href,
      pageName: document.title,
    },
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const detail = await res.json().catch(() => ({}))
    console.error('Error de HubSpot:', detail)
    throw new Error(detail.message || 'No se pudo enviar el formulario')
  }
  return res.json()
}
