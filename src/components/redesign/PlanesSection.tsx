import { Link } from 'react-router-dom'
import { PLANES, PRECIO_DESDE, SISTEMA_DESDE, fmtMXN } from '../../content/home'
import SectionHeading from './SectionHeading'
import WhatsAppCta from './WhatsAppCta'

/** Resumen de planes para la portada. El detalle (qué incluye, condiciones) vive en /precios. */
export default function PlanesSection() {
  return (
    <section id="precios" className="scroll-mt-16 bg-surface px-4 pt-2 pb-10 md:pb-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="¿Cuánto cuesta una página web?">
          Desde {fmtMXN(PRECIO_DESDE)} MXN más IVA. El precio final se confirma por escrito y se empieza con 50 % de anticipo.
        </SectionHeading>
        <ul className="grid gap-4 md:grid-cols-3">
          {PLANES.map((p) => (
            <li key={p.id} className={`flex flex-col rounded-2xl p-5 md:p-6 ${p.recommended ? 'border-2 border-accent' : 'border border-slate-300'}`}>
              <div className="flex items-baseline justify-between gap-3 md:block">
              <h3 className="text-base font-semibold text-text-primary">
                {p.name}{p.recommended && <span className="font-normal text-blue-700"> (recomendado)</span>}
              </h3>
              <p className="font-display text-2xl text-text-primary tabular-nums md:mt-2 md:text-4xl">{fmtMXN(p.price)}</p>
              </div>
              <p className="mt-1 text-[15px] leading-snug md:mt-2 text-muted">{p.short} {p.delivery}.</p>
              <div className="mt-auto pt-4">
                <WhatsAppCta href={p.wa} location={`precios_${p.id}`} variant={p.recommended ? 'primary' : 'outline'} className="w-full">
                  Cotizar {p.name}
                </WhatsAppCta>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[15px] text-muted">
          Sistemas a la medida desde {fmtMXN(SISTEMA_DESDE)} MXN más IVA.{' '}
          <Link to="/precios" className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline-offset-4 hover:underline">
            Ver qué incluye cada plan y todos los precios
          </Link>
        </p>
      </div>
    </section>
  )
}
