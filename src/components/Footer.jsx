import logoViaNorte from '../assets/logo-via-norte-white.png'
import logoEnovus from '../assets/logo-enovus-white.png'
import { EMAIL } from '../data/content'

const heading = 'text-xs font-bold uppercase tracking-[.14em] text-white'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-9 px-6 pt-14 pb-7">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-8">
          <div className="flex flex-col gap-4.5">
            <div className="flex items-center gap-4.5">
              <img src={logoViaNorte} alt="Campus Vía Norte" className="block h-16 w-auto" />
              <span aria-hidden="true" className="h-10 w-px bg-white/20" />
              <img src={logoEnovus} alt="Enovus University" className="block h-[30px] w-auto" />
            </div>
            <p className="m-0 text-sm leading-relaxed">
              Representante en Argentina de los programas de Enovus University, universidad licenciada en el estado de
              Utah (EE.UU.).
            </p>
          </div>
          <div className="flex flex-col gap-2.5 text-sm">
            <strong className={heading}>Programas</strong>
            <a href="#oferta" className="text-slate-300 hover:text-white">Tecnicaturas (2 años)</a>
            <a href="#oferta" className="text-slate-300 hover:text-white">Licenciaturas (4 años)</a>
            <a href="#mba" className="text-slate-300 hover:text-white">Posgrados</a>
          </div>
          <div className="flex flex-col gap-2.5 text-sm">
            <strong className={heading}>Admisiones Argentina</strong>
            <span>WhatsApp 351 521-0450</span>
            <a href={`mailto:${EMAIL}`} className="text-slate-300 hover:text-white">{EMAIL}</a>
          </div>
        </div>
        <div className="border-t border-white/15 pt-5 text-[13px]">
          <span>© {new Date().getFullYear()} Campus Vía Norte</span>
        </div>
      </div>
    </footer>
  )
}
