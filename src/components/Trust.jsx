import Icon from './Icon'
import { eyebrow } from './ui'
import { groupStats, trust } from '../data/content'

export default function Trust() {
  return (
    <section id="respaldo" className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-5 py-22">
        <div className="flex flex-wrap items-end gap-x-16 gap-y-6">
          <div className="flex flex-[1_1_420px] flex-col gap-3">
            <span className={eyebrow}>RESPALDO INTERNACIONAL</span>
            <h2 className="m-0 text-[clamp(32px,4vw,46px)] leading-[1.08] font-extrabold tracking-tight">
              Una universidad de Estados Unidos, pensada para Latinoamérica
            </h2>
          </div>
          <p className="m-0 flex-[1_1_380px] text-[17px] leading-relaxed text-slate-600">
            Enovus University es una universidad estadounidense con presencia en Estados Unidos, Colombia, Perú, Ecuador,
            Chile y Costa Rica, hoy en expansión en Argentina. Programas 100% online y en español, orientados al mundo
            laboral.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
          {trust.map((t) => (
            <div key={t.title} className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-6">
              <span className="flex size-[46px] items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon d={t.icon} size={22} />
              </span>
              <h3 className="m-0 text-lg font-extrabold">{t.title}</h3>
              <p className="m-0 text-[15px] leading-relaxed text-slate-600">{t.text}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-5 rounded-[20px] bg-indigo-950 px-8 py-7 text-center text-white">
          {groupStats.map((g) => (
            <div key={g.label} className="flex flex-col gap-1">
              <strong className="text-4xl font-extrabold tracking-tight text-amber-300">{g.value}</strong>
              <span className="text-sm text-indigo-200">{g.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
