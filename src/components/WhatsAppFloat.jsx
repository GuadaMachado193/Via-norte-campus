import Icon from './Icon'
import { icons, waLink } from '../data/content'
import { trackMeta } from '../lib/metaPixel'

// Solapa recta de WhatsApp pegada al borde derecho de la pantalla
export default function WhatsAppFloat({ program }) {
  return (
    <a
      href={waLink(program)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackMeta('Contact')}
      aria-label="Hablar por WhatsApp"
      className="fixed right-0 bottom-8 z-20 flex items-center gap-2.5 bg-emerald-700 px-3.5 py-3.5 sm:px-4.5 text-[13px] font-bold uppercase tracking-[.08em] text-white no-underline hover:bg-emerald-800"
    >
      <Icon d={icons.chat} size={20} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
