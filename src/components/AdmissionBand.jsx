import { btn } from './ui'

export default function AdmissionBand() {
  return (
    <section id="admision" className="bg-orange-700 text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-9 gap-y-5 px-5 py-9">
        <div aria-hidden="true" className="flex flex-none items-center gap-3 rounded-[20px] bg-white px-5 py-3.5 text-orange-700">
          <strong className="text-[64px] leading-[.9] font-extrabold tracking-tighter">5</strong>
          <span className="text-sm leading-tight font-extrabold tracking-wider text-orange-800">
            INGRESOS
            <br />
            AL AÑO
          </span>
        </div>
        <div className="flex flex-[1_1_460px] flex-col gap-2">
          <span className="text-[13px] font-extrabold tracking-[.12em] text-orange-100">ADMISIÓN 2027 ABIERTA</span>
          <h2 className="m-0 text-3xl leading-tight font-extrabold tracking-tight">5 ingresos al año: empezás cuando quieras</h2>
          <ul className="mt-1 flex list-disc flex-col gap-1 pl-[18px] text-[15px] leading-normal">
            <li><strong>Empezás sin esperar a marzo.</strong> Hay 5 ingresos al año: elegís el que mejor te quede.</li>
            <li><strong>Cursada bimestral.</strong> Avanzás por bimestres, a un ritmo pensado para estudiar y trabajar.</li>
            <li><strong>100% online y en español.</strong> Estudiás desde cualquier provincia, a tu ritmo.</li>
          </ul>
        </div>
        <a className={btn.white} href="#inscripcion">Reservar mi lugar</a>
      </div>
    </section>
  )
}
