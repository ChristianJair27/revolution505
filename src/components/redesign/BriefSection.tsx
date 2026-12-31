import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { CONTACT_EMAIL, waFromLead } from '../../constants/whatsapp'
import { GIROS, NECESIDADES, PALETAS, type Giro, type Necesidad } from '../../content/brief'
import { submitLead } from '../../lib/lead'
import { trackEvent, trackLead, trackMeta } from '../../lib/gtag'
import AvisoPrivacidad from './AvisoPrivacidad'
import MiniPreview from './MiniPreview'
import SectionHeading from './SectionHeading'
import WhatsAppCta from './WhatsAppCta'

/** whatsapp: abrió WhatsApp sin dejar dato · sent: además se guardó el lead. */
type Status = 'idle' | 'sending' | 'sent' | 'whatsapp' | 'error'

/** Un solo campo para WhatsApp o correo: se detecta por la arroba. */
function parseContacto(value: string): { email?: string; phone?: string } | null {
  const v = value.trim()
  if (v.includes('@')) return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? { email: v } : null
  const digits = v.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 15 ? { phone: v } : null
}

function Chips<T extends string>({ legend, options, value, onChange }: { legend: string; options: readonly T[]; value: T | null; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-text-primary">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={`min-h-11 rounded-full border px-4 text-sm transition-colors ${
              value === o ? 'border-accent bg-accent font-semibold text-white' : 'border-slate-300 bg-surface text-slate-700 hover:border-accent'
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default function BriefSection() {
  const [negocio, setNegocio] = useState('')
  const [giro, setGiro] = useState<Giro | null>(null)
  const [necesidad, setNecesidad] = useState<Necesidad | null>(null)
  const [paletaId, setPaletaId] = useState(PALETAS[0].id)
  const [contacto, setContacto] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<{ negocio?: string; contacto?: string; envio?: string }>({})
  const previewTracked = useRef(false)

  const paleta = PALETAS.find((p) => p.id === paletaId)!
  const need = [necesidad ?? 'Página web', giro && `Giro: ${giro}`, `Estilo: ${paleta.name}`].filter(Boolean).join(' | ')
  const datos = parseContacto(contacto)
  const waHref = waFromLead({ business: negocio, need, ...datos })

  // preview_generated: una vez por visita, cuando la preview ya es suya (nombre + giro).
  const personalizada = negocio.trim().length >= 2 && giro !== null
  useEffect(() => {
    if (!personalizada || previewTracked.current) return
    const id = setTimeout(() => {
      previewTracked.current = true
      trackEvent('preview_generated', { giro: giro ?? undefined, need: necesidad ?? undefined })
    }, 1000)
    return () => clearTimeout(id)
  }, [personalizada, giro, necesidad])

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    // Sin dato de contacto no hay lead que guardar: se abre WhatsApp con el resumen y ya.
    if (!contacto.trim()) {
      setErrors({})
      trackEvent('whatsapp_click', { location: 'mini-preview', cta_location: 'mini_preview_directo', link_text: 'Quiero esta propuesta' })
      trackMeta('Contact', { content_name: 'whatsapp', content_category: 'lead' })
      setStatus('whatsapp')
      window.open(waHref, '_blank', 'noopener')
      return
    }
    const next = {
      negocio: negocio.trim() ? undefined : 'Escribe el nombre de tu negocio.',
      contacto: datos ? undefined : 'Escribe un WhatsApp de 10 dígitos o un correo válido.',
    }
    setErrors(next)
    if (next.negocio || next.contacto || !datos) {
      setStatus('error')
      document.getElementById(next.negocio ? 'brief-negocio' : 'brief-contacto')?.focus()
      return
    }

    setStatus('sending')
    const result = await submitLead({
      name: negocio.trim(),
      business: negocio.trim(),
      email: datos.email ?? '',
      phone: datos.phone ?? '',
      need,
      website: website.trim() || undefined,
    })
    if (!result.ok) {
      setStatus('error')
      setErrors({ envio: result.error })
      return
    }
    trackLead(necesidad ?? 'Página web', 'brief_home')
    setStatus('sent')
    // Si el navegador bloquea la ventana, queda el botón "Continuar por WhatsApp".
    window.open(waHref, '_blank', 'noopener')
  }

  const input = 'h-12 w-full rounded-xl border bg-surface px-4 text-base text-text-primary placeholder:text-slate-500 focus:border-accent'

  return (
    <section id="mini-preview" className="scroll-mt-16 bg-niebla px-4 pt-9 pb-20 md:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Mira cómo podría verse tu página">
          Elige unas opciones y la vista previa cambia al momento. Es gratis y sin compromiso.
        </SectionHeading>

        <form onSubmit={onSubmit} noValidate className="grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr]">
          <div className="space-y-5">
            <div>
              <label htmlFor="brief-negocio" className="mb-2 block text-sm font-semibold text-text-primary">Nombre de tu negocio</label>
              <input
                id="brief-negocio"
                type="text"
                autoComplete="organization"
                maxLength={60}
                value={negocio}
                onChange={(e) => setNegocio(e.target.value)}
                aria-invalid={Boolean(errors.negocio)}
                aria-describedby={errors.negocio ? 'brief-negocio-error' : undefined}
                className={`${input} ${errors.negocio ? 'border-red-600' : 'border-slate-300'}`}
              />
              {errors.negocio && <p id="brief-negocio-error" className="mt-1.5 text-sm text-red-700">{errors.negocio}</p>}
            </div>
            <Chips legend="Giro" options={GIROS} value={giro} onChange={setGiro} />
            <Chips legend="¿Qué necesitas?" options={NECESIDADES} value={necesidad} onChange={setNecesidad} />
            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-text-primary">
                Estilo: <span className="font-normal text-muted">{paleta.name}</span>
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {PALETAS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={p.name}
                    aria-pressed={p.id === paletaId}
                    onClick={() => setPaletaId(p.id)}
                    className={`h-11 w-14 rounded-xl border-2 p-0.5 transition-colors ${p.id === paletaId ? 'border-accent' : 'border-transparent hover:border-slate-300'}`}
                  >
                    <span
                      className="block h-full w-full rounded-lg border border-slate-300"
                      style={{ background: `linear-gradient(90deg, ${p.bg} 50%, ${p.main} 50%)` }}
                    />
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <MiniPreview negocio={negocio} giro={giro ?? 'Restaurante'} necesidad={necesidad ?? 'Página web'} paleta={paleta} />
            <p className="mt-3 text-[13px] text-muted">Vista previa conceptual. El diseño final se hace a la medida de tu negocio.</p>
          </div>

          {status === 'sent' || status === 'whatsapp' ? (
            <div role="status" className="self-start rounded-2xl border border-stroke bg-surface p-5">
              <p className="flex items-center gap-2 font-semibold text-text-primary">
                <CheckCircle2 className="h-5 w-5 text-green-700" aria-hidden /> {status === 'sent' ? 'Recibimos tu idea' : 'Tu resumen está listo en WhatsApp'}
              </p>
              <p className="mt-1 mb-4 text-sm leading-relaxed text-muted">{status === 'sent' ? `Llegó a ${CONTACT_EMAIL}. ` : 'Envía el mensaje para que te contestemos. '}Si WhatsApp no se abrió, usa este botón:</p>
              <WhatsAppCta href={waHref} location="mini_preview_enviado" className="w-full">Continuar por WhatsApp</WhatsAppCta>
            </div>
          ) : (
            <div>
              <label htmlFor="brief-contacto" className="mb-2 block text-sm font-semibold text-text-primary">Tu WhatsApp o correo <span className="font-normal text-muted">(opcional)</span></label>
              <input
                id="brief-contacto"
                type="text"
                maxLength={120}
                value={contacto}
                onChange={(e) => setContacto(e.target.value)}
                aria-invalid={Boolean(errors.contacto)}
                aria-describedby={errors.contacto ? 'brief-contacto-error' : 'brief-contacto-ayuda'}
                className={`${input} ${errors.contacto ? 'border-red-600' : 'border-slate-300'}`}
              />
              {errors.contacto && <p id="brief-contacto-error" className="mt-1.5 text-sm text-red-700">{errors.contacto}</p>}
              {/* honeypot, igual que en /contacto */}
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="pointer-events-none absolute h-0 w-0 opacity-0"
                aria-hidden
              />
              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-wait disabled:opacity-70"
              >
                {status === 'sending' ? (
                  <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Enviando…</>
                ) : (
                  <>Quiero esta propuesta <ArrowRight className="h-4 w-4" aria-hidden /></>
                )}
              </button>
              {errors.envio && (
                <p role="alert" className="mt-3 text-sm text-red-700">
                  {errors.envio}{' '}
                  <a href={waHref} target="_blank" rel="noopener noreferrer" data-cta="mini_preview_error" className="font-semibold underline underline-offset-4">
                    Enviar por WhatsApp
                  </a>
                </p>
              )}
              <p id="brief-contacto-ayuda" className="mt-3 text-sm leading-relaxed text-muted">
                <AvisoPrivacidad>Al enviar se abre WhatsApp con tu resumen. Si dejas tu dato, también te buscamos nosotros; solo lo usamos para enviarte la propuesta.</AvisoPrivacidad>
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
