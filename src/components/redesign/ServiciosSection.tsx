import { Link } from 'react-router-dom'
import { SERVICIOS, fmtMXN } from '../../content/home'
import SectionHeading from './SectionHeading'
import WhatsAppCta from './WhatsAppCta'

export default function ServiciosSection() {
  return (
    <section id="servicios" className="scroll-mt-16 bg-surface px-4 py-10 md:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Servicios de software y desarrollo web" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICIOS.map((s, i) => (
            <li key={s.id} className={`flex flex-col rounded-2xl border-2 border-accent p-5 ${i % 2 === 0 ? 'bg-niebla' : 'bg-surface'}`}>
              <h3 className="font-display text-xl leading-tight text-text-primary">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-snug text-muted">{s.text}</p>
              <ul className="mt-3 mb-3 list-disc space-y-1 pl-5 text-sm leading-snug text-slate-700 marker:text-accent">
                {s.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <p className="mt-auto text-sm text-muted">
                Desde <strong className="text-xl md:block md:mt-0.5 font-semibold text-blue-700 tabular-nums">{fmtMXN(s.price)} MXN</strong>{' '}
                {s.unit ? `${s.unit}, más IVA` : 'más IVA'}
              </p>
              <Link to={s.href} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-blue-700 underline-offset-4 hover:underline">
                {s.linkLabel}
              </Link>
              <WhatsAppCta href={s.wa} location={`servicio_${s.id}`} className="mt-1 w-full !px-3">Cotización personalizada</WhatsAppCta>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
