import { btn, eyebrow, sectionTitle } from './ui'
import { mbaPillars, programs } from '../data/content'

const facts = [
  ['Duración', '14 meses'],
  ['Créditos', '33'],
  ['Modalidad', 'Asincrónica'],
]

export default function Mba({ onChoose }) {
  return (
    <section id="mba" className="mx-auto flex max-w-[1200px] flex-wrap gap-14 px-6 py-24">
      <div className="flex flex-[1_1_420px] flex-col gap-5">
        <span className={eyebrow}>Posgrados</span>
        <h2 className={sectionTitle}>El MBA que impulsa tu carrera</h2>
        <p className="m-0 text-[17px] leading-[1.7] text-slate-600">
          Para profesionales de cualquier área que buscan liderar equipos, tomar decisiones basadas en datos y avanzar a
          roles de mayor responsabilidad, en su país o en el mundo.
        </p>
        <ul className="m-0 flex list-none flex-col border-t border-slate-300 p-0">
          {programs.mba.map((p) => (
            <li key={p} className="border-b border-slate-300 py-3 text-[15px] font-semibold">
              {p}
            </li>
          ))}
        </ul>
        <dl className="m-0 grid grid-cols-1 divide-y divide-slate-300 border border-slate-300 bg-slate-50 min-[440px]:grid-cols-3 min-[440px]:divide-x min-[440px]:divide-y-0">
          {facts.map(([label, value]) => (
            <div key={label} className="px-4.5 py-4">
              <dt className="text-[11px] font-bold uppercase tracking-[.14em] text-slate-600">{label}</dt>
              <dd className="mt-1.5 ml-0 font-serif text-[22px] font-semibold text-indigo-950">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3">
          <a
            className={btn.primary}
            href="#inscripcion"
            onClick={() => onChoose('mba', 'MBA · Maestría en Administración de Negocios')}
          >
            Quiero info del MBA
          </a>
        </div>
      </div>

      <ol className="m-0 flex flex-[1.15_1_460px] list-none flex-col border-t-2 border-indigo-950 p-0">
        {mbaPillars.map((m) => (
          <li key={m.n} className="flex gap-7 border-b border-slate-300 py-7">
            <span className="w-12 flex-none font-serif text-[30px] leading-none font-normal text-indigo-700 italic">{m.n}</span>
            <div className="flex flex-col gap-2">
              <h3 className="m-0 font-serif text-[22px] font-semibold text-indigo-950">{m.title}</h3>
              <p className="m-0 text-[15px] leading-[1.65] text-slate-700">{m.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
