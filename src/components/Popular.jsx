import { btn, eyebrow } from './ui'
import { popular } from '../data/content'

export default function Popular({ onChoose }) {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col gap-7 px-5 pt-12 pb-22">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2.5">
          <span className={eyebrow}>LAS MÁS ELEGIDAS</span>
          <h2 className="m-0 text-[clamp(28px,3.4vw,40px)] font-extrabold tracking-tight">Programas con más inscriptos</h2>
        </div>
        <a className={btn.outline} href="#oferta">Ver toda la oferta</a>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
        {popular.map((p) => (
          <a
            key={p.name}
            href="#inscripcion"
            onClick={() => onChoose(p.type, p.name)}
            className={`relative block h-[340px] overflow-hidden rounded-[18px] no-underline transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(15,23,42,.18)] ${p.bg}`}
          >
            <span className="absolute top-3.5 left-3.5 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-slate-900">
              {p.kind}
            </span>
            {/* Reemplazá este recuadro por una <img> cuando tengas las fotos */}
            <span className="absolute inset-[56px_16px_120px] flex items-center justify-center rounded-xl border-2 border-dashed border-white/45 p-2 text-center text-[13px] font-semibold text-white/85">
              [FOTO: {p.photo}]
            </span>
            <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-slate-900/55 p-[18px]">
              <strong className="text-lg leading-tight text-white">{p.name}</strong>
              <span className="text-[13px] text-indigo-100">{p.meta}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
