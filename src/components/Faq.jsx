import { useState } from 'react'
import { eyebrow } from './ui'
import { faqs } from '../data/content'

export default function Faq() {
  const [open, setOpen] = useState(0) // índice abierto; -1 = ninguno

  return (
    <section id="faq" className="border-t border-slate-300 bg-slate-50">
      <div className="mx-auto flex max-w-[1200px] flex-wrap gap-x-16 gap-y-10 px-6 py-24">
        <div className="flex flex-[1_1_300px] flex-col gap-3.5">
          <span className={eyebrow}>Preguntas frecuentes</span>
          <h2 className="m-0 font-serif text-[clamp(34px,4vw,44px)] leading-[1.1] font-semibold text-indigo-950">
            Resolvé tus dudas
          </h2>
          <p className="m-0 text-[15px] leading-relaxed text-slate-600">
            ¿No encontrás tu respuesta? Escribinos por WhatsApp y te contesta una asesora.
          </p>
        </div>

        <div className="flex flex-[2_1_560px] flex-col border-t-2 border-indigo-950">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="border-b border-slate-300">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex min-h-18 w-full cursor-pointer items-center justify-between gap-5 border-0 bg-transparent py-5 text-left font-serif text-[21px] font-semibold text-indigo-950"
                >
                  {f.q}
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className="flex-none text-indigo-700">
                    <path d="M5 12h14" />
                    {!isOpen && <path d="M12 5v14" />}
                  </svg>
                </button>
                {isOpen && (
                  <p id={`faq-${i}`} className="m-0 pr-12 pb-6 text-base leading-[1.7] text-slate-700">
                    {f.a}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
