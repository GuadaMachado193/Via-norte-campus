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
        className="mx-auto flex max-w-[1200px] items-center justify-between gap-x-3 gap-y-3 md:gap-x-8 px-4 py-2.5 sm:px-6 sm:py-3 md:flex-wrap"
      >
        <a
          href="#inicio"
          aria-label="Campus Vía Norte en alianza con Enovus University, ir al inicio"
          className="flex flex-none items-center gap-3 no-underline sm:gap-5"
        >
          <img src={logoViaNorte} alt="Campus Vía Norte" className="block h-11 w-auto sm:h-[60px]" />
          <span aria-hidden="true" className="h-9 w-px bg-slate-300 sm:h-11" />
          <span className="flex flex-col gap-1 whitespace-nowrap">
            <span className="text-[9px] font-semibold uppercase tracking-[.12em] text-slate-600 sm:text-[10px] sm:tracking-[.16em]">En alianza con</span>
            <img src={logoEnovus} alt="Enovus University" className="block h-6 w-auto sm:h-8" />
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

        <a href="#inscripcion" className="inline-flex min-h-11 flex-none items-center justify-center rounded-none border-[1.5px] border-orange-700 bg-orange-700 px-3 text-xs font-bold uppercase tracking-[.06em] text-white no-underline transition-colors hover:border-orange-800 hover:bg-orange-800 min-[360px]:px-4 min-[360px]:text-sm sm:px-6.5">
          Inscribite
        </a>
      </nav>
    </header>
  )
}
