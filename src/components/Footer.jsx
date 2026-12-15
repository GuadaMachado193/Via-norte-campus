import logoViaNorte from '../assets/logo-via-norte-white.png'
import logoEnovus from '../assets/logo-enovus-white.png'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 pt-13 pb-7">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-7">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-4">
              <img src={logoViaNorte} alt="Campus Vía Norte" className="h-16 w-auto" />
              <span className="h-10 w-px bg-slate-700" aria-hidden="true" />
              <img src={logoEnovus} alt="Enovus University" className="h-8 w-auto" />
            </div>
            <p className="m-0 text-sm leading-relaxed">
              Representante en Argentina de los programas de Enovus University, universidad licenciada en el estado de
              Utah (EE.UU.).
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <strong className="text-white">Programas</strong>
            <a href="#oferta" className="text-slate-300">Tecnicaturas (2 años)</a>
            <a href="#oferta" className="text-slate-300">Licenciaturas (4 años)</a>
            <a href="#mba" className="text-slate-300">Posgrados</a>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <strong className="text-white">Admisiones Argentina</strong>
            <span>WhatsApp 351 521-0450</span>
            <span>[EMAIL DE ADMISIONES]</span>
            <span>[DIRECCIÓN]</span>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t border-slate-800 pt-5 text-[13px]">
          <span>© {new Date().getFullYear()} Campus Vía Norte</span>
          <a href="#" className="text-slate-300">Términos y privacidad</a>
        </div>
      </div>
    </footer>
  )
}
