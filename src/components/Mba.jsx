import { btn } from './ui'
import { mbaPillars } from '../data/content'

const facts = [
  ['Duración', '14 meses'],
  ['Créditos', '33'],
  ['Modalidad', 'Asincrónica'],
]

export default function Mba({ onChoose }) {
  return (
    <section id="mba" className="mx-auto flex max-w-[1200px] flex-wrap gap-12 px-5 py-22">
      <div className="flex flex-[1_1_420px] flex-col gap-[18px]">
        <span className="self-start rounded-full bg-amber-100 px-3 py-1.5 text-xs font-extrabold tracking-widest text-amber-800">
          POSGRADOS
        </span>
        <h2 className="m-0 text-[clamp(32px,4vw,46px)] leading-[1.08] font-extrabold tracking-tight">El MBA que impulsa tu carrera</h2>
        <p className="m-0 text-[17px] leading-relaxed text-slate-600">
          Para profesionales de cualquier área que buscan liderar equipos, tomar decisiones basadas en datos y avanzar a
          roles de mayor responsabilidad, en su país o en el mundo.
        </p>
        <div className="flex flex-wrap gap-2">
          {['MBA', 'MBA en IA Aplicada', 'Maestría en Inteligencia Artificial'].map((tag) => (
            <span key={tag} className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-semibold">{tag}</span>
          ))}
        </div>
        <dl className="m-0 grid grid-cols-3 gap-3">
          {facts.map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-indigo-50 p-4">
              <dt className="text-[13px] font-bold text-indigo-700">{label}</dt>
              <dd className="mt-1 ml-0 text-xl font-extrabold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3">
          <a className={btn.primary} href="#inscripcion" onClick={() => onChoose('mba', 'MBA · Maestría en Administración de Negocios')}>
            Quiero info del MBA
          </a>
          {/* [COMPLETAR] Link al PDF del plan de estudios */}
          <a className={btn.outline} href="#">Descargar plan de estudios</a>
        </div>
      </div>

      <div className="grid flex-[1.2_1_480px] grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-3.5">
        {mbaPillars.map((m) => (
          <div key={m.n} className="flex flex-col gap-2 rounded-2xl border border-slate-200 p-[22px]">
            <span className="text-[13px] font-extrabold text-indigo-600">{m.n}</span>
            <h3 className="m-0 text-lg font-extrabold">{m.title}</h3>
            <p className="m-0 text-[15px] leading-relaxed text-slate-600">{m.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
