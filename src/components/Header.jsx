import { btn } from './ui'
import logoViaNorte from '../assets/logo-via-norte.png'
import logoEnovus from '../assets/logo-enovus.png'

const links = [
  { href: '#admision', label: 'Admisión 2027' },
  { href: '#oferta', label: 'Oferta académica' },
  { href: '#mba', label: 'Posgrados' },
  { href: '#respaldo', label: 'Respaldo internacional' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-2.5"
      >
        <a href="#inicio" className="flex items-center gap-4 no-underline" aria-label="Campus Vía Norte en alianza con Enovus University, ir al inicio">
          <img src={logoViaNorte} alt="Campus Vía Norte" className="h-14 w-auto" />
          <span className="h-10 w-px bg-slate-200" aria-hidden="true" />
          <span className="flex flex-col gap-1">
            <span className="text-[11px] leading-none text-slate-500">en alianza con</span>
            <img src={logoEnovus} alt="Enovus University" className="h-8 w-auto" />
          </span>
        </a>

        <div className="hidden flex-wrap items-center gap-x-6 gap-y-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="py-2.5 text-[15px] font-medium text-slate-900 no-underline hover:text-indigo-600"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a href="#inscripcion" className={`${btn.primary} min-h-11 px-5`}>
          Inscribite
        </a>
      </nav>
    </header>
  )
}
