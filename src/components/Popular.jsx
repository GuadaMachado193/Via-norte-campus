import { eyebrow } from './ui'
import { popular } from '../data/content'

export default function Popular({ onChoose }) {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 pt-12 pb-24">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-300 pb-5">
        <div className="flex flex-col gap-2.5">
          <span className={eyebrow}>Las más elegidas</span>
          <h2 className="m-0 font-serif text-[clamp(28px,3.4vw,38px)] font-semibold text-indigo-950">
            Programas con más inscriptos
          </h2>
        </div>
        <a
          href="#oferta"
          className="py-3 text-sm font-bold uppercase tracking-[.06em] text-indigo-950 underline-offset-[5px] hover:underline"
        >
          Ver toda la oferta
        </a>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-7">
        {popular.map((p) => (
          <a
            key={p.name}
            href="#inscripcion"
            onClick={() => onChoose(p.type, p.name)}
            className="group flex flex-col gap-3.5 text-slate-900 no-underline"
          >
            <img
              src={p.img}
              alt={p.alt}
              loading="lazy"
              className="block aspect-[4/5] w-full object-cover"
              style={{ objectPosition: p.pos }}
            />
            <span className="flex flex-col gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[.16em] text-indigo-700">{p.kind}</span>
              <strong className="font-serif text-[21px] leading-tight font-semibold text-indigo-950 decoration-amber-300 underline-offset-4 group-hover:underline">
                {p.name}
              </strong>
              <span className="text-sm text-slate-600">{p.meta}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
