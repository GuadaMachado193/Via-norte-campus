import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Dirección pública del sitio, para la vista previa al compartir el link (og:image).
// En Netlify, URL es el dominio principal del sitio (el propio, si está configurado).
process.env.VITE_SITE_URL ||= process.env.URL || 'https://via-norte-campus.netlify.app'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
