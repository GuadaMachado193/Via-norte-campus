import LeadForm from './LeadForm'
import { heroStats } from '../data/content'

export default function Hero(formProps) {
  return (
    <section id="inicio" className="border-b-4 border-amber-300 bg-indigo-950 text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-14 px-5 pt-14 pb-20 sm:px-6 sm:pt-18">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-7">
          <div className="flex items-center gap-3.5">
            <span aria-hidden="true" className="h-px w-10 bg-amber-300" />
            <span className="text-[13px] font-bold uppercase tracking-[.18em] text-amber-300">
              Admisión 2027 · Títulos de EE.UU.
            </span>
          </div>
          <h1 className="m-0 font-serif text-[clamp(42px,5.4vw,68px)] leading-[1.04] font-semibold tracking-[-0.015em]">
            ¿Qué título <em className="font-normal text-amber-300 italic">de Estados Unidos</em> vas a elegir?
          </h1>
          <p className="m-0 max-w-[560px] text-lg leading-[1.65] text-indigo-200">
            Tecnicaturas, licenciaturas y posgrados de Enovus University, universidad licenciada en el estado de Utah
            (EE.UU.). 100% online y en español: estudiá desde Argentina sin dejar de trabajar.
          </p>
          <dl className="m-0 mt-2 grid max-w-[620px] grid-cols-[repeat(auto-fit,minmax(min(130px,100%),1fr))] border-t border-white/20">
            {heroStats.map((s) => (
              <div key={s.label} className="mr-3.5 border-r border-white/15 pt-5 pr-3.5">
                <dt className="font-serif text-[28px] leading-none font-semibold text-white">{s.value}</dt>
                <dd className="mt-2 ml-0 text-[13px] leading-snug text-slate-300">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          id="inscripcion"
          className="min-w-0 max-w-[460px] flex-[1_1_320px] border-t-4 border-amber-300 bg-white p-5 text-slate-900 sm:p-8"
        >
          <LeadForm {...formProps} />
        </div>
      </div>
    </section>
  )
}
