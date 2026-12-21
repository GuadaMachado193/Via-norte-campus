import { btn } from './ui'
import { waLink } from '../data/content'
import { trackMeta } from '../lib/metaPixel'

export default function FinalCta({ program }) {
  return (
    <section className="bg-indigo-600 text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-12 gap-y-7 px-6 py-20">
        <div className="flex flex-[1_1_520px] flex-col gap-3.5">
          <h2 className="m-0 font-serif text-[clamp(32px,4vw,46px)] leading-[1.1] font-semibold">
            Tu título de Estados Unidos <em className="font-normal text-amber-300 italic">empieza hoy</em>
          </h2>
          <p className="m-0 text-[17px] leading-[1.65] text-indigo-100">
            Admisión 2027 abierta, con 5 ingresos al año. Elegí tu programa y empezá en el próximo ingreso.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a className={btn.white} href="#inscripcion">
            Inscribirme
          </a>
          <a className={btn.wa} href={waLink(program)} target="_blank" rel="noopener noreferrer" onClick={() => trackMeta('Contact')}>
            Hablar con una asesora
          </a>
        </div>
      </div>
    </section>
  )
}
