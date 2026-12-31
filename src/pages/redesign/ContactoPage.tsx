import { useState, type FormEvent, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Loader2, MapPin, Clock, Phone, Mail } from 'lucide-react'
import AvisoPrivacidad from '../../components/redesign/AvisoPrivacidad'
import { usePageMeta } from '../../hooks/usePageMeta'
import { submitLead } from '../../lib/lead'
import { trackLead } from '../../lib/gtag'
import { waFromLead, WA_PHONE_DISPLAY, WA_PHONE_E164, CONTACT_EMAIL, CONTACT_MAILTO } from '../../constants/whatsapp'

const SERVICES = [
  'Página web / Landing page',
  'Tienda en línea (E-commerce)',
  'Agente de IA para WhatsApp',
  'Automatización',
  'Sistema POS',
  'Sistema de Reservas',
  'CRM Empresarial',
  'SEO y posicionamiento',
  'Otro',
]

const label = 'mb-1.5 block text-sm font-medium text-text-primary'
const field = 'h-12 w-full rounded-xl border bg-surface px-4 text-base text-text-primary focus:border-accent'

type Campo = 'name' | 'phone' | 'need' | 'email'
/** Orden en pantalla: al enviar, el foco va al primero que falle. */
const CAMPOS: Campo[] = ['name', 'phone', 'need', 'email']

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function ContactoPage() {
  usePageMeta('/contacto')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [business, setBusiness] = useState('')
  const [need, setNeed] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [faltan, setFaltan] = useState<Partial<Record<Campo, string>>>({})

  const waHref = waFromLead({ name, email, phone, business, need })

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    setError('')
    const digitos = phone.replace(/\D/g, '').length
    const next: typeof faltan = {
      name: name.trim() ? undefined : 'Escribe tu nombre.',
      phone: digitos >= 10 && digitos <= 15 ? undefined : 'Escribe un WhatsApp de 10 dígitos.',
      need: need ? undefined : 'Elige qué necesitas.',
      email: !email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ? undefined : 'Revisa tu correo o déjalo vacío.',
    }
    setFaltan(next)
    const primero = CAMPOS.find((c) => next[c])
    if (primero) {
      setStatus('error')
      document.getElementById(`lead-${primero}`)?.focus()
      return
    }
    setStatus('sending')
    const result = await submitLead({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      need: need.trim(),
      business: business.trim() || undefined,
      website: website.trim() || undefined,
    })
    if (result.ok) {
      trackLead(need.trim(), 'contacto_form')
      setStatus('sent')
      return
    }
    setStatus('error')
    setError(result.error)
  }

  /** Borde, aria y mensaje de cada campo con error. */
  const estado = (c: Campo) => ({
    'aria-invalid': Boolean(faltan[c]),
    'aria-describedby': faltan[c] ? `lead-${c}-error` : undefined,
    className: `${field} ${faltan[c] ? 'border-red-600' : 'border-slate-300'}`,
  })
  const mensaje = (c: Campo) => faltan[c] && <p id={`lead-${c}-error`} className="mt-1.5 text-sm text-red-700">{faltan[c]}</p>

  const INFO = [
    { icon: <MapPin className="w-4 h-4" />, label: 'Ubicación', value: 'Querétaro, México · nacional y remoto' },
    { icon: <Clock className="w-4 h-4" />, label: 'Horario', value: 'Lun – Vie 9:00 – 19:00 CST' },
    {
      icon: <Phone className="w-4 h-4" />,
      label: 'Teléfono / WhatsApp',
      value: WA_PHONE_DISPLAY,
      href: `tel:${WA_PHONE_E164}`,
    },
    {
      icon: <Mail className="w-4 h-4" />,
      label: 'Email',
      value: CONTACT_EMAIL,
      href: CONTACT_MAILTO,
    },
  ]

  return (
    <section className="relative pt-24 md:pt-32 pb-24 md:pb-32 px-4 overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, hsl(217 91% 60% / 0.08), transparent 70%)' }}
        aria-hidden
      />

      <div className="max-w-5xl mx-auto relative">
        <motion.div
          className="text-center mb-8 md:mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-sm font-semibold text-blue-700">Contacto</span>
            <span className="w-8 h-px bg-stroke" />
          </div>
          <h1 className="text-4xl md:text-6xl font-display text-text-primary">
            Hablemos de tu <em className="not-italic accent-gradient-text">proyecto</em>
          </h1>
          <p className="text-sm text-muted mt-3 max-w-lg mx-auto leading-relaxed">
            Déjanos tus datos: llegan a <strong className="text-text-primary font-medium">{CONTACT_EMAIL}</strong>.
            Después puedes seguir por WhatsApp. Respuesta en menos de 2 horas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8 md:gap-12">
          <motion.div
            className="md:col-span-3 space-y-5"
          >
            {status === 'sent' ? (
              <div className="p-6 rounded-3xl border border-emerald-500/30 bg-emerald-500/5 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-base font-semibold text-text-primary">Mensaje enviado</p>
                    <p className="text-sm text-muted mt-1 leading-relaxed">
                      Ya llegó a {CONTACT_EMAIL}. Si quieres avanzar ahora, ábrenos WhatsApp
                      con tus datos prellenados.
                    </p>
                  </div>
                </div>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-full rounded-full hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200 block"
                >
                  <span
                    className="absolute rounded-full pointer-events-none"
                    style={{ inset: '-2px', background: 'linear-gradient(90deg, #1d4ed8, #3b82f6, #60a5fa)' }}
                    aria-hidden
                  />
                  <span className="relative z-10 flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-accent text-white text-sm font-semibold w-full">
                    Continuar por WhatsApp
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-4">
                {/* honeypot */}
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="absolute opacity-0 pointer-events-none h-0 w-0"
                  aria-hidden
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={label} htmlFor="lead-name">Tu nombre</label>
                    <input id="lead-name" name="name" type="text" autoComplete="name" required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} {...estado('name')} />
                    {mensaje('name')}
                  </div>
                  <div>
                    <label className={label} htmlFor="lead-phone">Tu WhatsApp</label>
                    <input id="lead-phone" name="tel" type="tel" inputMode="tel" autoComplete="tel" required maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} {...estado('phone')} />
                    {mensaje('phone')}
                  </div>
                </div>
                <div>
                  <label className={label} htmlFor="lead-need">¿Qué necesitas?</label>
                  <select id="lead-need" name="need" required value={need} onChange={(e) => setNeed(e.target.value)} {...estado('need')}>
                    <option value="" disabled>Elige una opción</option>
                    {SERVICES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  {mensaje('need')}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={label} htmlFor="lead-email">Correo <span className="font-normal text-muted">(opcional)</span></label>
                    <input id="lead-email" name="email" type="email" autoComplete="email" maxLength={180} value={email} onChange={(e) => setEmail(e.target.value)} {...estado('email')} />
                    {mensaje('email')}
                  </div>
                  <div>
                    <label className={label} htmlFor="lead-business">Tu negocio <span className="font-normal text-muted">(opcional)</span></label>
                    <input id="lead-business" name="organization" type="text" autoComplete="organization" maxLength={160} value={business} onChange={(e) => setBusiness(e.target.value)} className={`${field} border-slate-300`} />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-sm text-red-700 bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="group relative w-full rounded-full hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200 disabled:opacity-60 disabled:hover:scale-100 disabled:cursor-not-allowed"
                >
                  <span
                    className="absolute rounded-full pointer-events-none"
                    style={{ inset: '-2px', background: 'linear-gradient(90deg, #1d4ed8, #3b82f6, #60a5fa)' }}
                    aria-hidden
                  />
                  <span className="relative z-10 flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-accent text-white text-sm font-semibold w-full">
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Enviando…
                      </>
                    ) : (
                      <>
                        Enviar cotización
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </>
                    )}
                  </span>
                </button>

                <p className="text-sm leading-relaxed text-muted">
                  <AvisoPrivacidad>Usamos estos datos solo para responderte.</AvisoPrivacidad>{' '}
                  <a href={waHref} target="_blank" rel="noopener noreferrer" data-cta="contacto_directo" className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline-offset-4 hover:underline">
                    Prefiero escribir por WhatsApp
                  </a>
                </p>
              </form>
            )}
          </motion.div>

          <motion.div
            className="md:col-span-2 space-y-4"
          >
            <div className="p-6 rounded-3xl border border-stroke/60 bg-surface/20 space-y-4">
              <p className="text-sm font-semibold text-text-primary">Información de contacto</p>
              {INFO.map(({ icon, label, value, href }: { icon: ReactNode; label: string; value: string; href?: string }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-surface border border-stroke flex items-center justify-center text-accent flex-shrink-0 mt-0.5">
                    {icon}
                  </div>
                  <div>
                    <p className="text-sm text-muted">{label}</p>
                    {href ? (
                      <a href={href} className="text-sm text-text-primary mt-0.5 inline-block hover:opacity-80 transition-opacity">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-text-primary mt-0.5">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-3xl border border-emerald-500/20 bg-emerald-500/5">
              <p className="text-sm font-semibold text-text-primary mb-2">¿Por qué Revolution505?</p>
              {[
                'Respuesta en menos de 2 horas',
                'Cotización gratuita y sin compromiso',
                'Páginas web de 5 a 25 días hábiles, según el plan',
                '2 rondas de cambios del diseño incluidas',
                'Precio, alcance y plazo por escrito',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 py-1.5 text-sm text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
