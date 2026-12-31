import { Link } from 'react-router-dom'
import { CASOS_PORTADA, casoShortName, casoTipo, getCaso } from '../../content/casos'
import CasoImage from './CasoImage'
import SectionHeading from './SectionHeading'

const PROYECTOS = CASOS_PORTADA.map((slug) => getCaso(slug)!)

/** Portada: 4 clientes, uno por giro. Los productos propios, prototipos y demos están en /portafolio. */
export default function PortafolioSection() {
  return (
    <section id="portafolio" className="scroll-mt-16 px-4 py-10 md:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Proyectos de clientes" />
        <ul className="grid grid-cols-2 gap-x-3 gap-y-5 md:gap-x-5 lg:grid-cols-4">
          {PROYECTOS.map((c) => (
            <li key={c.slug}>
              <Link to={`/portafolio/${c.slug}`} className="group block rounded-xl">
                <div className="overflow-hidden rounded-xl border border-stroke">
                  <CasoImage
                    slug={c.slug}
                    sizes="(min-width: 1024px) 273px, 46vw"
                    alt={`Página de inicio de ${casoShortName(c)}: ${c.sector}`}
                    className="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-2.5 text-[15px] font-semibold leading-snug text-text-primary group-hover:text-accent">{casoShortName(c)}</h3>
                <p className="text-sm text-muted">{casoTipo(c)}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/portafolio" className="mt-5 inline-flex min-h-11 items-center text-[15px] font-semibold text-blue-700 underline-offset-4 hover:underline">
          Ver todo el portafolio y nuestros productos propios
        </Link>
      </div>
    </section>
  )
}
