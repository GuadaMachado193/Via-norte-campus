// Clases compartidas de botones y etiquetas, para no repetirlas en cada componente.
const base =
  'inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full font-bold text-[15px] no-underline cursor-pointer transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-amber-300'

export const btn = {
  primary: `${base} bg-indigo-600 text-white hover:bg-indigo-700`,
  cta: `${base} bg-orange-700 text-white hover:bg-orange-800`,
  wa: `${base} bg-emerald-700 text-white hover:bg-emerald-800`,
  white: `${base} bg-white text-indigo-950 hover:bg-indigo-50`,
  outline: `${base} bg-transparent text-slate-900 border-[1.5px] border-slate-300 hover:border-indigo-600 hover:text-indigo-600`,
}

export const eyebrow =
  'self-start rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-extrabold tracking-widest text-indigo-700'
