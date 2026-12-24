import { Link } from 'react-router-dom'
import { ArrowRight, LayoutTemplate, ShoppingBag, ShieldCheck, SquareStack, type LucideIcon } from 'lucide-react'
import { DEFINICION, SERVICIOS, fmtMXN, type ServicioIcon } from '../../content/home'
import SectionHeading from './SectionHeading'

const ICONS: Record<ServicioIcon, LucideIcon> = {
  web: LayoutTemplate,
  tienda: ShoppingBag,
  sistemas: SquareStack,
  mantenimiento: ShieldCheck,
}

export default function ServiciosSection() {
  return (
    <section id="sistemas" className="scroll-mt-16 bg-surface px-4 py-9 md:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Servicios de desarrollo web">{DEFINICION}</SectionHeading>
        <ul className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {SERVICIOS.map((s) => {
            const Icon = ICONS[s.icon]
            return (
              <li key={s.title}>
                <Link
                  to={s.href}
                  className="group grid h-full grid-cols-[auto_1fr] gap-x-4 rounded-2xl border border-stroke bg-bg px-4 py-3.5 transition-colors hover:border-accent md:flex md:flex-col md:p-5"
                >
                  <Icon className="h-6 w-6 text-accent" strokeWidth={1.75} aria-hidden />
                  <div className="md:mt-4 md:flex md:flex-1 md:flex-col">
                    <h3 className="text-base font-semibold text-text-primary">{s.title}</h3>
                    <p className="mt-0.5 text-sm leading-snug text-muted md:mt-1 md:flex-1 md:leading-relaxed">{s.text}</p>
                    <p className="mt-1 text-sm text-muted md:mt-4">
                      Desde <strong className="text-base font-semibold text-text-primary">{fmtMXN(s.price)} MXN</strong>
                      {s.unit && ` ${s.unit}`}
                    </p>
                    <span className="mt-2 hidden items-center gap-1 text-sm font-medium text-accent group-hover:underline md:inline-flex">
                      {s.linkLabel} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
