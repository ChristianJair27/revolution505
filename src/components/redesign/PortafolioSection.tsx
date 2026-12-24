import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { WA } from '../../constants/whatsapp'
import { CASOS, casoShortName, casoTipo } from '../../content/casos'
import CasoImage from './CasoImage'
import SectionHeading from './SectionHeading'
import WhatsAppCta from './WhatsAppCta'

export default function PortafolioSection() {
  return (
    <section id="portafolio" className="scroll-mt-16 bg-surface px-4 py-9 md:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Portafolio de páginas web y sistemas">
          Proyectos reales que puedes visitar en vivo.
        </SectionHeading>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 md:gap-x-6 md:gap-y-8 lg:grid-cols-3">
          {CASOS.map((c) => (
            <li key={c.slug}>
              <Link to={`/portafolio/${c.slug}`} className="group block rounded-xl">
                <div className="overflow-hidden rounded-xl border border-stroke">
                  <CasoImage
                    slug={c.slug}
                    sizes="(min-width: 1024px) 360px, 46vw"
                    alt={`Captura del proyecto ${casoShortName(c)}: ${c.sector}`}
                    className="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-3 text-[15px] font-semibold text-text-primary md:text-lg">{casoShortName(c)}</h3>
                <p className="text-[13px] text-muted md:text-sm">{casoTipo(c)}</p>
                <p className="mt-1.5 hidden text-sm leading-relaxed text-muted md:line-clamp-2">{c.title}</p>
                <span className="mt-1.5 inline-flex items-center gap-1 text-sm font-medium text-accent group-hover:underline">
                  Ver caso <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <WhatsAppCta href={WA.portafolio} location="portafolio">Quiero un sitio así</WhatsAppCta>
          <Link
            to="/portafolio"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            Ver todo el portafolio
          </Link>
        </div>
      </div>
    </section>
  )
}
