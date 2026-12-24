import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { WA } from '../../constants/whatsapp'
import { CASOS, CASOS_DESTACADOS, casoShortName, casoTipo } from '../../content/casos'
import { DEMOS } from '../../content/demos'
import CasoImage from './CasoImage'
import SectionHeading from './SectionHeading'
import WhatsAppCta from './WhatsAppCta'

function MiniCard({ slug, name, note, alt }: { slug: string; name: string; note: string; alt: string }) {
  return (
    <>
      <div className="overflow-hidden rounded-lg border border-stroke">
        <CasoImage slug={slug} sizes="208px" alt={alt} />
      </div>
      <p className="mt-2 truncate text-sm font-semibold text-text-primary group-hover:text-accent">{name}</p>
      <p className="text-xs text-muted">{note}</p>
    </>
  )
}

export default function PortafolioSection() {
  return (
    <section id="portafolio" className="scroll-mt-16 bg-surface px-4 py-7 md:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Portafolio de páginas web y sistemas">
          Proyectos de clientes y productos propios.
        </SectionHeading>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-4 md:gap-x-6 md:gap-y-8 lg:grid-cols-3">
          {CASOS.slice(0, CASOS_DESTACADOS).map((c) => (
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
                <span className="mt-1.5 hidden items-center gap-1 text-sm font-medium text-accent group-hover:underline md:inline-flex">
                  Ver caso <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="mt-6 text-base font-semibold text-text-primary md:mt-10 md:text-lg">Más proyectos y ejemplos por giro</h3>
        <ul className="mt-3 flex snap-x gap-3 overflow-x-auto pb-2 md:gap-4">
          {CASOS.slice(CASOS_DESTACADOS).map((c) => (
            <li key={c.slug} className="w-40 shrink-0 snap-start md:w-52">
              <Link to={`/portafolio/${c.slug}`} className="group block rounded-lg">
                <MiniCard slug={c.slug} name={casoShortName(c)} note={casoTipo(c)} alt={`Captura de ${casoShortName(c)}`} />
              </Link>
            </li>
          ))}
          {DEMOS.map((d) => (
            <li key={d.slug} className="w-40 shrink-0 snap-start md:w-52">
              <a href={d.url} target="_blank" rel="noopener noreferrer" className="group block rounded-lg">
                <MiniCard slug={d.slug} name={d.name} note="Demo" alt={`Demo de sitio: ${d.name}`} />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:gap-3 md:mt-7">
          <WhatsAppCta href={WA.portafolio} location="portafolio" className="max-sm:px-2">Quiero un sitio así</WhatsAppCta>
          <Link
            to="/portafolio"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 px-2 py-3 sm:px-6 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            Ver todo el portafolio
          </Link>
        </div>
      </div>
    </section>
  )
}
