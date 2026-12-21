import { btn } from './ui'

const points = [
  { title: '5 ingresos al año', text: 'Elegís el ingreso que mejor te quede.' },
  { title: 'Cursada bimestral', text: 'Avanzás por bimestres, a un ritmo pensado para estudiar y trabajar.' },
  { title: '100% online y en español', text: 'Estudiás desde cualquier provincia, a tu ritmo.' },
]

export default function AdmissionBand() {
  return (
    <section id="admision" className="bg-orange-700 text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-stretch gap-x-14 gap-y-8 px-6 py-16">
        <div className="flex flex-none items-center gap-5 sm:border-r sm:border-white/35 sm:pr-14">
          <span aria-hidden="true" className="font-serif text-[132px] leading-[.8] font-semibold">
            5
          </span>
          <span className="text-[13px] leading-normal font-bold uppercase tracking-[.16em] text-orange-100">
            Ingresos
            <br />
            al año
          </span>
        </div>
        <div className="flex flex-[1_1_520px] flex-col justify-center gap-5.5">
          <h2 className="m-0 font-serif text-[34px] leading-tight font-semibold">
            Empezás cuando quieras, sin esperar a marzo
          </h2>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-x-7 gap-y-5 p-0">
            {points.map((p) => (
              <li key={p.title} className="flex flex-col gap-1.5 border-t-2 border-white pt-3.5">
                <strong className="text-[15px]">{p.title}</strong>
                <span className="text-sm leading-normal text-orange-100">{p.text}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-none items-center">
          <a className={btn.white} href="#inscripcion">
            Reservar mi lugar
          </a>
        </div>
      </div>
    </section>
  )
}
