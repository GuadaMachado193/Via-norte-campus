import { btn } from './ui'
import { waLink } from '../data/content'

export default function FinalCta({ program }) {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pb-22">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-indigo-600 p-[clamp(32px,5vw,56px)] text-white">
        <div className="flex flex-[1_1_460px] flex-col gap-2.5">
          <h2 className="m-0 text-[clamp(28px,3.4vw,40px)] leading-[1.1] font-extrabold tracking-tight">
            Tu título de Estados Unidos empieza hoy
          </h2>
          <p className="m-0 text-[17px] leading-relaxed text-indigo-100">
            Admisión 2027 abierta, con 5 ingresos al año. Elegí tu programa y empezá en el próximo ingreso.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a className={btn.white} href="#inscripcion">Inscribirme</a>
          <a className={btn.wa} href={waLink(program)} target="_blank" rel="noopener noreferrer">Hablar con una asesora</a>
        </div>
      </div>
    </section>
  )
}
