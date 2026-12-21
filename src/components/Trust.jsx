import Icon from './Icon'
import { eyebrow, sectionTitle } from './ui'
import { groupStats, trust } from '../data/content'

export default function Trust() {
  return (
    <section id="respaldo" className="border-y border-slate-300 bg-slate-50">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-6 py-24">
        <div className="flex flex-wrap items-end gap-x-16 gap-y-6">
          <div className="flex flex-[1_1_460px] flex-col gap-3.5">
            <span className={eyebrow}>Respaldo internacional</span>
            <h2 className={sectionTitle}>Una universidad de Estados Unidos, pensada para Latinoamérica</h2>
          </div>
          <p className="m-0 flex-[1_1_380px] text-[17px] leading-[1.7] text-slate-600">
            Enovus University es una universidad estadounidense con presencia en Estados Unidos, Colombia, Perú, Ecuador,
            Chile y Costa Rica, hoy en expansión en Argentina. Programas 100% online y en español, orientados al mundo
            laboral.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-10">
          {trust.map((t) => (
            <div key={t.title} className="flex gap-4.5 border-t border-slate-300 py-7">
              <span className="mt-0.5 flex-none text-indigo-700">
                <Icon d={t.icon} size={26} strokeWidth={1.6} />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="m-0 font-serif text-xl font-semibold text-indigo-950">{t.title}</h3>
                <p className="m-0 text-[15px] leading-relaxed text-slate-700">{t.text}</p>
              </div>
            </div>
          ))}
        </div>

        <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] bg-indigo-950 px-8">
          {groupStats.map((g) => (
            <div key={g.label} className="flex flex-col gap-1.5 py-8 pr-6">
              <dt className="font-serif text-[44px] leading-none font-semibold text-amber-300">{g.value}</dt>
              <dd className="m-0 text-sm text-indigo-200">{g.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
