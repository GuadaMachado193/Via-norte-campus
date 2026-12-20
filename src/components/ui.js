// Clases compartidas: botones rectos y etiquetas de sección.
const base =
  'inline-flex items-center justify-center gap-2.5 min-h-12 px-6.5 rounded-none border-[1.5px] font-bold text-sm uppercase tracking-[.06em] no-underline cursor-pointer transition-colors'

export const btn = {
  cta: `${base} bg-orange-700 border-orange-700 text-white hover:bg-orange-800 hover:border-orange-800`,
  primary: `${base} bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-700 hover:border-indigo-700`,
  white: `${base} bg-white border-white text-indigo-950 hover:bg-indigo-50 hover:border-indigo-50`,
  wa: `${base} bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800 hover:border-emerald-800`,
  line: `${base} bg-transparent border-indigo-950 text-indigo-950 hover:bg-indigo-950 hover:text-white`,
}

// Etiqueta en mayúsculas que va arriba de cada título de sección
export const eyebrow = 'text-[13px] font-bold uppercase tracking-[.18em] text-indigo-700'

// Título de sección en serif
export const sectionTitle = 'm-0 font-serif font-semibold text-[clamp(34px,4vw,48px)] leading-[1.08] text-indigo-950'
