import { EMAIL } from '../data/content'

export default function TopBar() {
  return (
    <div className="bg-slate-900 text-[13px] text-slate-300">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-x-6 gap-y-1.5 px-6 py-2.5">
        <span>
          <strong className="font-bold text-amber-300">Admisión 2027 abierta</strong> · 5 ingresos al año · 100% online y en español
        </span>
        <span>
          WhatsApp 351 521-0450 ·{' '}
          <a href={`mailto:${EMAIL}`} className="text-slate-300 hover:text-white">
            {EMAIL}
          </a>
        </span>
      </div>
    </div>
  )
}
