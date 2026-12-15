import Icon from './Icon'
import { icons, waLink } from '../data/content'

export default function WhatsAppFloat({ program }) {
  return (
    <a
      href={waLink(program)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hablar por WhatsApp"
      className="fixed right-6 bottom-6 z-20 flex size-15 items-center justify-center rounded-full bg-emerald-700 text-white shadow-[0_12px_28px_rgba(4,120,87,.4)] hover:bg-emerald-800"
    >
      <Icon d={icons.chat} size={28} />
    </a>
  )
}
