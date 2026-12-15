import Icon from './Icon'
import LeadForm from './LeadForm'
import { heroStats } from '../data/content'

export default function Hero(formProps) {
  return (
    <section id="inicio" className="bg-indigo-950 text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-12 px-5 pt-14 pb-18">
        <div className="flex min-w-0 flex-[1_1_500px] flex-col gap-6 pt-6">
          <span className="self-start rounded-full bg-white/12 px-3.5 py-2 text-xs font-extrabold tracking-widest text-indigo-100">
            ADMISIÓN 2027 · 5 INGRESOS AL AÑO · 100% ONLINE
          </span>
          <h1 className="m-0 text-[clamp(38px,5vw,60px)] leading-[1.04] font-extrabold tracking-tight">
            ¿Qué título <span className="text-amber-300">de Estados Unidos</span> vas a elegir?
          </h1>
          <p className="m-0 max-w-[540px] text-lg leading-relaxed text-indigo-200">
            Tecnicaturas, licenciaturas y posgrados de Enovus University, universidad licenciada en el estado de Utah
            (EE.UU.). 100% online y en español: estudiá desde Argentina sin dejar de trabajar.
          </p>
          <div className="grid max-w-[560px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
            {heroStats.map((s) => (
              <div key={s.label} className="flex items-center gap-3.5 rounded-2xl border border-indigo-800 bg-indigo-900 px-4 py-3.5">
                <span className="flex size-10 flex-none items-center justify-center rounded-[10px] bg-indigo-600 text-white">
                  <Icon d={s.icon} />
                </span>
                <span className="flex flex-col leading-tight">
                  <strong className="text-[22px] font-extrabold">{s.value}</strong>
                  <span className="text-[13px] text-indigo-200">{s.label}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          id="inscripcion"
          className="min-w-0 max-w-[470px] flex-[1_1_400px] scroll-mt-24 rounded-[18px] bg-white p-7 text-slate-900 shadow-[0_40px_80px_-24px_rgba(0,0,0,.5)]"
        >
          <LeadForm {...formProps} />
        </div>
      </div>
    </section>
  )
}
