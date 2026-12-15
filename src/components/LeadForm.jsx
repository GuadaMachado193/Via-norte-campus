import { useState } from 'react'
import Icon from './Icon'
import { btn } from './ui'
import { icons, programs, programTypes, provinces, waLink } from '../data/content'
import { sendToHubSpot } from '../lib/hubspot'

const emptyForm = { first: '', last: '', email: '', phone: '', province: provinces[0] }

const fieldClass = (hasError) =>
  `w-full min-h-12 px-3.5 rounded-[10px] text-[15px] text-slate-900 bg-slate-50 border-[1.5px] outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 ${
    hasError ? 'border-red-700' : 'border-slate-200'
  }`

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
        programa_de_interes: program, // [COMPLETAR] nombre interno de tu propiedad de programa
      })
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
        <span className="flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
          <Icon d={icons.check} size={28} strokeWidth={2.4} />
        </span>
        <h2 className="m-0 text-[23px] font-extrabold">¡Gracias, {form.first}!</h2>
        <p className="m-0 text-[15px] leading-relaxed text-slate-600">
          Recibimos tu interés en <strong className="text-slate-900">{program}</strong>. Una asesora te escribe al{' '}
          <strong className="text-slate-900">{form.phone}</strong> con el plan de estudios.
        </p>
        <a className={`${btn.wa} w-full rounded-xl`} href={waLink(program)} target="_blank" rel="noopener noreferrer">
          Escribir ahora por WhatsApp
        </a>
        <button
          type="button"
          onClick={reset}
          className="min-h-11 cursor-pointer border-0 bg-transparent py-2.5 text-sm font-bold text-indigo-600"
        >
          Enviar otra consulta
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-1.5">
        <h2 className="m-0 text-[22px] font-extrabold tracking-tight">Recibí el plan de estudios</h2>
        <p className="m-0 text-sm text-slate-600">Una asesora de admisiones te contacta por WhatsApp.</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="flex flex-[1_1_160px] flex-col gap-1.5">
          <label htmlFor="e-first" className="text-sm font-semibold">Nombre</label>
          <input id="e-first" type="text" autoComplete="given-name" value={form.first} onChange={update('first')} className={fieldClass(errors.name)} />
        </div>
        <div className="flex flex-[1_1_160px] flex-col gap-1.5">
          <label htmlFor="e-last" className="text-sm font-semibold">Apellido</label>
          <input id="e-last" type="text" autoComplete="family-name" value={form.last} onChange={update('last')} className={fieldClass(errors.name)} />
        </div>
      </div>
      {errors.name && <span className="-mt-1.5 text-[13px] text-red-700">{errors.name}</span>}

      <div className="flex flex-wrap gap-3">
        <div className="flex flex-[1_1_160px] flex-col gap-1.5">
          <label htmlFor="e-email" className="text-sm font-semibold">Email</label>
          <input id="e-email" type="email" autoComplete="email" placeholder="tu@correo.com" value={form.email} onChange={update('email')} className={fieldClass(errors.email)} />
          {errors.email && <span className="text-[13px] text-red-700">{errors.email}</span>}
        </div>
        <div className="flex flex-[1_1_160px] flex-col gap-1.5">
          <label htmlFor="e-phone" className="text-sm font-semibold">WhatsApp</label>
          <input id="e-phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="351 812 3456" value={form.phone} onChange={update('phone')} className={fieldClass(errors.phone)} />
          {errors.phone && <span className="text-[13px] text-red-700">{errors.phone}</span>}
        </div>
      </div>

      <fieldset className="m-0 border-0 p-0">
        <legend className="mb-2 p-0 text-sm font-semibold">Tipo de programa</legend>
        <div className="flex flex-wrap gap-2">
          {programTypes.map((t) => {
            const on = type === t.id
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => onTypeChange(t.id)}
                className={`flex min-h-13 min-w-[100px] flex-1 cursor-pointer flex-col rounded-[10px] border-[1.5px] px-3 py-2 text-left leading-tight ${
                  on ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                <strong className="text-sm">{t.label}</strong>
                <span className="text-xs opacity-80">{t.sub}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="e-prog" className="text-sm font-semibold">Programa</label>
        <select id="e-prog" value={program} onChange={(e) => onProgramChange(e.target.value)} className={`${fieldClass(errors.program)} cursor-pointer`}>
          <option value="">Seleccioná un programa</option>
          {programs[type].map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        {errors.program && <span className="text-[13px] text-red-700">{errors.program}</span>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="e-prov" className="text-sm font-semibold">Provincia</label>
        <select id="e-prov" value={form.province} onChange={update('province')} className={`${fieldClass(false)} cursor-pointer`}>
          {provinces.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>

      {sendError && (
        <p role="alert" className="m-0 rounded-[10px] bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
          {sendError}
        </p>
      )}
      <button
        type="submit"
        disabled={sending}
        className={`${btn.cta} mt-1 min-h-[54px] w-full rounded-xl text-base disabled:cursor-wait disabled:opacity-70`}
      >
        {sending ? 'Enviando…' : 'Quiero más información'}
      </button>
      <p className="m-0 text-xs leading-normal text-slate-500">
        Al enviar, aceptás los <a href="#" className="text-indigo-600">términos y condiciones</a> y el tratamiento de tus datos para que te contactemos.
      </p>
    </form>
  )
}
