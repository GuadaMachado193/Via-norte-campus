import { btn } from './ui'
import logoViaNorte from '../assets/logo-via-norte.png'
import logoEnovus from '../assets/logo-enovus.png'

const links = [
  { href: '#admision', label: 'Admisión' },
  { href: '#oferta', label: 'Oferta académica' },
  { href: '#mba', label: 'Posgrados' },
  { href: '#respaldo', label: 'Institucional' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-300 bg-white">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-3"
      >
        <a
          href="#inicio"
          aria-label="Campus Vía Norte en alianza con Enovus University, ir al inicio"
          className="flex items-center gap-5 no-underline"
        >
          <img src={logoViaNorte} alt="Campus Vía Norte" className="block h-[60px] w-auto" />
          <span aria-hidden="true" className="h-11 w-px bg-slate-300" />
          <span className="flex flex-col gap-1">
            <span className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-600">En alianza con</span>
            <img src={logoEnovus} alt="Enovus University" className="block h-8 w-auto" />
          </span>
        </a>

        <div className="hidden flex-wrap items-center gap-x-7.5 gap-y-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="border-b-2 border-transparent py-3 text-[13px] font-semibold uppercase tracking-[.08em] text-slate-900 no-underline hover:border-amber-300 hover:text-indigo-950"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a href="#inscripcion" className={`${btn.cta} min-h-11`}>
          Inscribite
        </a>
      </nav>
    </header>
  )
}
