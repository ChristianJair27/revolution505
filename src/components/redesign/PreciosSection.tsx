import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import { WA } from '../../constants/whatsapp'
import { AGENTE_DESDE, AGENTE_MES_DESDE, AUTOMATIZACION_DESDE, CONDICIONES, PLANES, REVISIONES, SISTEMAS, SISTEMA_DESDE, fmtMXN, type Plan } from '../../content/home'
import SectionHeading from './SectionHeading'
import WhatsAppCta, { WhatsAppIcon } from './WhatsAppCta'

const IA = [
  { name: 'Agente de IA para WhatsApp', desc: 'Contesta, agenda y cotiza. Los mensajes que cobra Meta van aparte.', price: AGENTE_DESDE, unit: `y ${fmtMXN(AGENTE_MES_DESDE)} al mes`, href: '/agente-ia-whatsapp' },
  { name: 'Automatización', desc: 'Conecta tus herramientas y quita capturas repetidas.', price: AUTOMATIZACION_DESDE, unit: 'por proceso', href: '/automatizacion' },
]

function PlanCard({ plan }: { plan: Plan }) {
  const [open, setOpen] = useState(false)
  return (
    <li
      className={`flex flex-col rounded-2xl bg-surface p-5 md:p-6 ${
        plan.recommended ? 'border-2 border-accent shadow-lg shadow-blue-900/10' : 'border border-stroke'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-text-primary">{plan.name}</h3>
        {plan.recommended && <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">Recomendado</span>}
      </div>
      <p className="mt-2 text-4xl font-semibold tracking-tight text-text-primary tabular-nums">
        {fmtMXN(plan.price)} <span className="text-sm font-normal tracking-normal text-muted">MXN más IVA</span>
      </p>
      <p className="mt-1.5 text-sm text-muted">{plan.desc}</p>

      <dl className="mt-4 space-y-1.5 border-y border-stroke py-3 text-sm">
        {[
          ['Entrega', plan.delivery],
          ['Cambios', REVISIONES],
          ['Soporte', plan.support],
        ].map(([k, v]) => (
          <div key={k} className={`justify-between gap-4 ${k === 'Cambios' ? 'hidden md:flex' : 'flex'}`}>
            <dt className="text-muted">{k}</dt>
            <dd className="text-right font-medium text-text-primary">{v}</dd>
          </div>
        ))}
      </dl>

      {/* En celular el detalle se abre con un toque; siempre está en el HTML */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`plan-${plan.id}`}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-12 w-full items-center justify-between text-sm font-semibold text-accent md:hidden"
      >
        Qué incluye y qué no
        <ChevronDown className={`h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      <div id={`plan-${plan.id}`} className={`pb-5 md:block md:pt-4 ${open ? '' : 'hidden'}`}>
        <h4 className="text-sm font-semibold text-text-primary">Incluye</h4>
        <ul className="mt-2 space-y-1.5">
          {plan.includes.map((f) => (
            <li key={f} className="flex gap-2 text-sm text-slate-700">
              <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" strokeWidth={2.5} aria-hidden />
              {f}
            </li>
          ))}
        </ul>
        <h4 className="mt-3 text-sm font-semibold text-text-primary">No incluye</h4>
        <p className="mt-1 text-sm leading-relaxed text-muted">{plan.excludes}</p>
      </div>

      <WhatsAppCta href={plan.wa} location={`precios_${plan.id}`} variant={plan.recommended ? 'primary' : 'outline'} className="mt-auto w-full">
        Cotizar plan {plan.name}
      </WhatsAppCta>
    </li>
  )
}

export default function PreciosSection() {
  return (
    <section id="precios" className="scroll-mt-16 px-4 py-9 md:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Precios de páginas web">
          Sabes cuánto cuesta y qué recibes antes de escribirnos. El precio final se confirma por escrito.
        </SectionHeading>

        <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
          {PLANES.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </ul>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-stroke bg-surface p-5 md:p-6">
            <h3 className="text-lg font-semibold text-text-primary">Sistemas a la medida</h3>
            <p className="mt-1 text-sm text-muted">Desde {fmtMXN(SISTEMA_DESDE)} MXN más IVA, el punto de venta para comercios. Pago único y el código es tuyo.</p>
            <ul className="mt-3 divide-y divide-stroke">
              {SISTEMAS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="precios_sistemas"
                    className="group flex items-center gap-4 py-3"
                  >
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-text-primary group-hover:text-accent">{s.name}</span>
                      <span className="block text-[13px] text-muted">{s.desc}</span>
                    </span>
                    <span className="text-right text-[13px] whitespace-nowrap text-muted">
                      desde <span className="block text-base font-semibold text-text-primary tabular-nums">{fmtMXN(s.price)}</span>
                    </span>
                    <span className="sr-only">Cotizar por WhatsApp</span>
                    <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-stroke bg-surface p-5 md:p-6">
            <h3 className="text-lg font-semibold text-text-primary">Agente de IA y automatización</h3>
            <p className="mt-1 text-sm text-muted">Precios más IVA. Se cotizan por escrito según lo que resuelven y conectan.</p>
            <ul className="mt-3 divide-y divide-stroke">
              {IA.map((s) => (
                <li key={s.href}>
                  <Link to={s.href} className="group flex items-center gap-4 py-3">
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-text-primary group-hover:text-accent">{s.name}</span>
                      <span className="block text-[13px] text-muted">{s.desc}</span>
                    </span>
                    <span className="text-right text-[13px] whitespace-nowrap text-muted">
                      desde <span className="block text-base font-semibold text-text-primary tabular-nums">{fmtMXN(s.price)}</span>
                      {s.unit}
                    </span>
                    <ArrowRight className="h-5 w-5 text-accent" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-stroke bg-surface p-5 md:p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-text-primary">Condiciones claras</h3>
            <dl className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {CONDICIONES.map((c) => (
                <div key={c.title} className="text-[13px] leading-relaxed">
                  <dt className="inline font-semibold text-text-primary after:content-[':_'] sm:block sm:text-sm sm:after:content-none">{c.title}</dt>
                  <dd className="inline text-muted sm:block">{c.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <p className="mt-5 flex flex-wrap items-center gap-x-2 text-sm text-muted">
          ¿Necesitas algo distinto?
          <a href={WA.proyectoMedida} target="_blank" rel="noopener noreferrer" data-cta="precios_medida" className="inline-flex min-h-11 items-center font-semibold text-accent underline-offset-4 hover:underline">
            Cotiza un proyecto a la medida
          </a>
        </p>
      </div>
    </section>
  )
}
