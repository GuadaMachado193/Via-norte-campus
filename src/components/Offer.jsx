import Icon from './Icon'
import { eyebrow, sectionTitle } from './ui'
import { blocks, icons, programs, studyPlans } from '../data/content'

// Colores de cada bloque (Tailwind necesita las clases escritas completas).
const themes = {
  green: {
    card: 'bg-emerald-700 text-white',
    line: 'border-white/25',
    panel: 'bg-black/14',
  },
  indigo: {
    card: 'bg-indigo-600 text-white',
    line: 'border-white/25',
    panel: 'bg-black/14',
  },
  amber: {
    card: 'bg-amber-300 text-indigo-950',
    line: 'border-indigo-950/20',
    panel: 'bg-indigo-950/8',
  },
}

export default function Offer({ onChoose }) {
  return (
    <section id="oferta" className="mx-auto flex max-w-[1200px] flex-col gap-12 px-6 pt-24 pb-12">
      <div className="flex flex-wrap items-end gap-x-16 gap-y-5 border-b border-slate-300 pb-7">
        <div className="flex flex-[1_1_520px] flex-col gap-3.5">
          <span className={eyebrow}>Oferta académica</span>
          <h2 className={sectionTitle}>Tres niveles de formación, un mismo título de Estados Unidos</h2>
        </div>
        <p className="m-0 flex-[1_1_340px] text-[17px] leading-[1.65] text-slate-600">
          Te explicamos qué es cada uno y para quién conviene. Todos son 100% online y en español.
        </p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))]">
        {blocks.map((b) => {
          const t = themes[b.theme]
          return (
            <article key={b.step} className={`flex flex-col gap-5.5 px-5 pt-8 pb-7 sm:px-7 ${t.card}`}>
              <div className="flex flex-col gap-2.5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-serif text-[44px] leading-none font-normal italic opacity-90">{b.step}</span>
                  <span className="text-right text-[11px] font-bold uppercase tracking-[.14em]">{b.tag}</span>
                </div>
                <h3 className="m-0 font-serif text-[32px] font-semibold">{b.title}</h3>
                <p className="m-0 text-[15px] leading-relaxed">{b.text}</p>
              </div>

              <dl className={`m-0 grid grid-cols-3 border-y ${t.line}`}>
                {b.facts.map(([label, value]) => (
                  <div key={label} className="py-3 pr-2.5">
                    <dt className="text-[11px] font-bold tracking-[.06em] sm:tracking-[.14em]">{label}</dt>
                    <dd className="mt-1 ml-0 font-serif text-[17px] leading-tight font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className={`flex flex-col gap-2.5 p-4 text-sm leading-relaxed ${t.panel}`}>
                <p className="m-0">
                  <strong>¿Qué es?</strong> {b.what}
                </p>
                <p className="m-0">
                  <strong>Es para vos si…</strong> {b.ideal}
                </p>
              </div>

              <nav aria-label={b.title} className={`mt-auto flex flex-col border-b ${t.line}`}>
                {programs[b.type].map((name) => (
                  <div key={name} className={`flex items-center gap-3 border-t ${t.line}`}>
                    <a
                      href="#inscripcion"
                      onClick={() => onChoose(b.type, name)}
                      className="flex min-h-12 flex-1 items-center justify-between gap-3 py-3 text-base font-semibold text-inherit no-underline transition-[padding] hover:pl-2"
                    >
                      {name}
                      <Icon d={icons.arrow} size={18} strokeWidth={1.8} />
                    </a>
                    {studyPlans[name] && (
                      <a
                        href={studyPlans[name]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Plan de estudios de ${name} (PDF)`}
                        className="flex-none py-3 text-[11px] font-bold uppercase tracking-[.12em] text-inherit underline underline-offset-4 opacity-85 hover:opacity-100"
                      >
                        Plan PDF
                      </a>
                    )}
                  </div>
                ))}
              </nav>
            </article>
          )
        })}
      </div>
    </section>
  )
}
