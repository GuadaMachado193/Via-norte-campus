import { useState } from 'react'
import Icon from './Icon'
import { eyebrow } from './ui'
import { faqs, icons } from '../data/content'

export default function Faq() {
  const [open, setOpen] = useState(0) // índice abierto; -1 = ninguno

  return (
    <section id="faq" className="mx-auto flex max-w-[880px] flex-col gap-7 px-5 py-22">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className={eyebrow.replace('self-start', '')}>PREGUNTAS FRECUENTES</span>
        <h2 className="m-0 text-[clamp(32px,4vw,46px)] font-extrabold tracking-tight">Resolvé tus dudas</h2>
      </div>

      <div className="flex flex-col gap-2.5">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <div key={f.q} className={`rounded-2xl border-[1.5px] bg-white ${isOpen ? 'border-indigo-600' : 'border-slate-200'}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-[22px] py-[18px] text-left text-[17px] font-bold text-slate-900"
              >
                {f.q}
                <span className={`flex-none text-indigo-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                  <Icon d={icons.chevron} strokeWidth={2.4} />
                </span>
              </button>
              {isOpen && (
                <p id={`faq-${i}`} className="m-0 px-[22px] pb-5 text-[15px] leading-[1.7] text-slate-600">
                  {f.a}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
