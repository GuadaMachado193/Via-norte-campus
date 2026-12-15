import Icon from './Icon'
import { eyebrow } from './ui'
import { blocks, icons, programs } from '../data/content'

// Colores de cada bloque (Tailwind necesita las clases escritas completas).
const themes = {
  green: {
    card: 'bg-emerald-700 text-white',
    step: 'bg-emerald-700 text-white',
    tag: 'bg-white/16 text-white',
    panel: 'bg-white/14',
    panel2: 'bg-black/14',
    border: 'border-white/22',
  },
  indigo: {
    card: 'bg-indigo-600 text-white',
    step: 'bg-indigo-600 text-white',
    tag: 'bg-white/16 text-white',
    panel: 'bg-white/14',
    panel2: 'bg-black/14',
    border: 'border-white/22',
  },
  amber: {
    card: 'bg-amber-300 text-indigo-950',
    step: 'bg-amber-300 text-indigo-950',
    tag: 'bg-indigo-950/10 text-indigo-950',
    panel: 'bg-indigo-950/8',
    panel2: 'bg-indigo-950/8',
    border: 'border-indigo-950/20',
  },
}

export default function Offer({ onChoose }) {
  return (
    <section id="oferta" className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 pt-22 pb-10">
      <div className="flex max-w-[700px] flex-col gap-3">
        <span className={eyebrow}>OFERTA ACADÉMICA</span>
        <h2 className="m-0 text-[clamp(32px,4vw,46px)] leading-[1.08] font-extrabold tracking-tight">
          Elegí tu nivel: tecnicatura, licenciatura o posgrado
        </h2>
        <p className="m-0 text-[17px] leading-relaxed text-slate-600">
          Tres caminos con títulos de Estados Unidos, 100% online. Te explicamos qué es cada uno y para quién conviene.
        </p>
      </div>

      {/* Resumen numerado */}
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3 p-0">
        {blocks.map((b) => (
          <li key={b.step} className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white px-4 py-3.5">
            <span className={`flex size-11 flex-none items-center justify-center rounded-xl text-base font-extrabold ${themes[b.theme].step}`}>
              {b.step}
            </span>
            <span className="flex flex-col">
              <strong className="text-[17px]">{b.title}</strong>
              <span className="text-[13px] text-slate-500">{b.facts.map((f) => f[1]).join(' · ')}</span>
            </span>
          </li>
        ))}
      </ol>

      {/* Tarjetas por nivel */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-start gap-5">
        {blocks.map((b) => {
          const t = themes[b.theme]
          return (
            <article key={b.step} className={`flex flex-col gap-5 rounded-[20px] p-7 ${t.card}`}>
              <div className="flex flex-col gap-2">
                <span className={`self-start rounded-lg px-2.5 py-1 text-xs font-extrabold tracking-widest ${t.tag}`}>
                  {b.step} · {b.tag}
                </span>
                <h3 className="m-0 text-[28px] font-extrabold tracking-tight">{b.title}</h3>
                <p className="m-0 text-[15px] leading-normal opacity-90">{b.text}</p>
              </div>

              <dl className="m-0 grid grid-cols-3 gap-2">
                {b.facts.map(([label, value]) => (
                  <div key={label} className={`rounded-[10px] px-3 py-2.5 ${t.panel}`}>
                    <dt className="text-[11px] font-bold tracking-wider opacity-85">{label}</dt>
                    <dd className="mt-0.5 ml-0 text-[15px] leading-tight font-extrabold">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className={`flex flex-col gap-2.5 rounded-xl p-4 text-sm leading-normal ${t.panel2}`}>
                <p className="m-0"><strong>¿Qué es?</strong> {b.what}</p>
                <p className="m-0"><strong>Es para vos si…</strong> {b.ideal}</p>
              </div>

              <nav aria-label={b.title} className="flex flex-col">
                {programs[b.type].map((name) => (
                  <a
                    key={name}
                    href="#inscripcion"
                    onClick={() => onChoose(b.type, name)}
                    className={`flex min-h-11 items-center justify-between gap-3 border-b py-2.5 text-base font-semibold text-inherit no-underline transition-[padding] hover:pl-1.5 ${t.border}`}
                  >
                    {name}
                    <Icon d={icons.arrow} size={18} strokeWidth={2.2} />
                  </a>
                ))}
              </nav>
            </article>
          )
        })}
      </div>
    </section>
  )
}
