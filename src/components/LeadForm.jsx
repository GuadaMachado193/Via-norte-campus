import { useState } from 'react'
import Icon from './Icon'
import { btn } from './ui'
import { areaByProgram, icons, levelByType, programs, programTypes, provinces, waLink } from '../data/content'
import { sendToHubSpot } from '../lib/hubspot'
import { trackMeta } from '../lib/metaPixel'

const emptyForm = { first: '', last: '', email: '', phone: '', province: provinces[0] }

const fieldClass = (hasError) =>
  `w-full min-h-12 px-3.5 rounded-none text-[15px] text-slate-900 bg-white border outline-none focus:outline-2 focus:outline-indigo-950 focus:border-indigo-950 ${
    hasError ? 'border-red-700' : 'border-slate-300'
  }`

const labelClass = 'text-xs font-bold uppercase tracking-[.08em] text-slate-700'

function validate(form, program) {
  const errors = {}
  if (!form.first.trim() || !form.last.trim()) errors.name = 'Completá tu nombre y apellido.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Revisá el email.'
  if (form.phone.replace(/\D/g, '').length < 8) errors.phone = 'Ingresá tu WhatsApp con código de área.'
  if (!program) errors.program = 'Elegí un programa.'
  return errors
}

// `type` y `program` vienen de App, así las tarjetas de la página pueden preseleccionar un programa.
export default function LeadForm({ type, program, onTypeChange, onProgramChange }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validate(form, program)
    setErrors(found)
    setSendError('')
    if (Object.keys(found).length > 0) return

    setSending(true)
    try {
      // Nombres internos de los campos en HubSpot (izquierda) ← datos del formulario (derecha)
      await sendToHubSpot({
        firstname: form.first,
        lastname: form.last,
        email: form.email,
        phone: form.phone,
        state: form.province,
        programa_de_interes: program,
        nivel_de_interes: levelByType[type],
        area_academica_de_interes: areaByProgram[program],
      })
      trackMeta('Lead', { content_name: program })
      setSent(true)
    } catch {
      setSendError('No pudimos enviar tus datos. Probá de nuevo o escribinos por WhatsApp.')
    } finally {
      setSending(false)
    }
  }

  const reset = () => {
    setForm(emptyForm)
    setErrors({})
    onProgramChange('')
    setSent(false)
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-3.5" aria-live="polite">
        <span className="flex size-13 items-center justify-center border-[1.5px] border-emerald-700 text-emerald-700">
          <Icon d={icons.check} size={28} strokeWidth={2.4} />
        </span>
        <h2 className="m-0 font-serif text-[26px] font-semibold text-indigo-950">¡Gracias, {form.first}!</h2>
        <p className="m-0 text-[15px] leading-relaxed text-slate-600">
          Recibimos tu interés en <strong className="text-slate-900">{program}</strong>. Una asesora te escribe al{' '}
          <strong className="text-slate-900">{form.phone}</strong> con el plan de estudios.
        </p>
        <a className={`${btn.wa} w-full`} href={waLink(program)} target="_blank" rel="noopener noreferrer" onClick={() => trackMeta('Contact')}>
          Escribir ahora por WhatsApp
        </a>
        <button
          type="button"
          onClick={reset}
          className="min-h-11 cursor-pointer border-0 bg-transparent py-2.5 text-sm font-bold text-indigo-950 underline underline-offset-4"
        >
          Enviar otra consulta
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5 border-b border-slate-200 pb-3.5">
        <h2 className="m-0 font-serif text-[26px] font-semibold text-indigo-950">Solicitá el plan de estudios</h2>
        <p className="m-0 text-sm text-slate-600">Una asesora de admisiones te contacta por WhatsApp.</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="flex flex-[1_1_160px] flex-col gap-1.5">
          <label htmlFor="e-first" className={labelClass}>Nombre</label>
          <input id="e-first" type="text" autoComplete="given-name" value={form.first} onChange={update('first')} className={fieldClass(errors.name)} />
        </div>
        <div className="flex flex-[1_1_160px] flex-col gap-1.5">
          <label htmlFor="e-last" className={labelClass}>Apellido</label>
          <input id="e-last" type="text" autoComplete="family-name" value={form.last} onChange={update('last')} className={fieldClass(errors.name)} />
        </div>
      </div>
      {errors.name && <span className="-mt-1.5 text-[13px] text-red-700">{errors.name}</span>}

      <div className="flex flex-wrap gap-3">
        <div className="flex flex-[1_1_160px] flex-col gap-1.5">
          <label htmlFor="e-email" className={labelClass}>Email</label>
          <input id="e-email" type="email" autoComplete="email" placeholder="tu@correo.com" value={form.email} onChange={update('email')} className={fieldClass(errors.email)} />
          {errors.email && <span className="text-[13px] text-red-700">{errors.email}</span>}
        </div>
        <div className="flex flex-[1_1_160px] flex-col gap-1.5">
          <label htmlFor="e-phone" className={labelClass}>WhatsApp</label>
          <input id="e-phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="351 812 3456" value={form.phone} onChange={update('phone')} className={fieldClass(errors.phone)} />
          {errors.phone && <span className="text-[13px] text-red-700">{errors.phone}</span>}
        </div>
      </div>

      <fieldset className="m-0 border-0 p-0">
        <legend className={`mb-2 p-0 ${labelClass}`}>Nivel</legend>
        <div className="grid grid-cols-1 divide-y divide-slate-300 border border-slate-300 min-[400px]:grid-cols-3 min-[400px]:divide-x min-[400px]:divide-y-0">
          {programTypes.map((t) => {
            const on = type === t.id
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => onTypeChange(t.id)}
                className={`flex min-h-12 min-w-0 cursor-pointer items-baseline justify-between gap-2 border-0 px-3 py-2 text-left leading-tight min-[400px]:min-h-[54px] min-[400px]:flex-col min-[400px]:items-start min-[400px]:justify-center min-[400px]:gap-0 min-[400px]:px-2 ${
                  on ? 'bg-indigo-950 text-white' : 'bg-white text-slate-700'
                }`}
              >
                <strong className="text-[13px]">{t.label}</strong>
                <span className="text-xs opacity-80">{t.sub}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="e-prog" className={labelClass}>Programa</label>
        <select id="e-prog" value={program} onChange={(e) => onProgramChange(e.target.value)} className={`${fieldClass(errors.program)} cursor-pointer`}>
          <option value="">Seleccioná un programa</option>
          {programs[type].map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        {errors.program && <span className="text-[13px] text-red-700">{errors.program}</span>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="e-prov" className={labelClass}>Provincia</label>
        <select id="e-prov" value={form.province} onChange={update('province')} className={`${fieldClass(false)} cursor-pointer`}>
          {provinces.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>

      {sendError && (
        <p role="alert" className="m-0 border-l-4 border-red-700 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
          {sendError}
        </p>
      )}
      <button
        type="submit"
        disabled={sending}
        className={`${btn.cta} mt-1 min-h-[54px] w-full disabled:cursor-wait disabled:opacity-70`}
      >
        {sending ? 'Enviando…' : 'Quiero más información'}
      </button>
      <p className="m-0 text-xs leading-normal text-slate-600">
        Al enviar, aceptás que una asesora te contacte por WhatsApp o email.
      </p>
    </form>
  )
}
