import { Link } from 'react-router-dom'
import { WA } from '../../constants/whatsapp'
import { CASOS, CASOS_CELULAR, casoShortName, casoTipo } from '../../content/casos'
import { DEMOS, SISTEMAS_DEMO, type Demo } from '../../content/demos'
import CasoImage from './CasoImage'
import SectionHeading from './SectionHeading'
import WhatsAppCta from './WhatsAppCta'

/** En celular se desliza; desde lg se ven todas en una fila. */
function DemoRow({ demos, className }: { demos: Demo[]; className: string }) {
  return (
    <ul className={`mt-3 flex snap-x gap-3 overflow-x-auto pb-2 lg:grid lg:overflow-visible ${className}`}>
      {demos.map((d) => (
        <li key={d.slug} className="w-40 shrink-0 snap-start md:w-52 lg:w-auto">
          <a href={d.url} target="_blank" rel="noopener noreferrer" className="group block rounded-lg">
            <div className="overflow-hidden rounded-lg border border-stroke">
              <CasoImage slug={d.slug} sizes="220px" alt={`Demo: ${d.name}`} />
            </div>
            <p className="mt-2 text-sm font-semibold leading-snug text-text-primary group-hover:text-accent">{d.name}</p>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function PortafolioSection() {
  return (
    <section id="portafolio" className="scroll-mt-16 bg-surface px-4 py-7 md:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Portafolio de páginas web y sistemas">
          Proyectos de clientes, productos propios y demos que puedes probar ahora.
        </SectionHeading>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-3 md:gap-x-5 md:gap-y-6 lg:grid-cols-4">
          {CASOS.map((c, i) => (
            <li key={c.slug} className={i >= CASOS_CELULAR ? 'max-md:hidden' : undefined}>
              <Link to={`/portafolio/${c.slug}`} className="group block rounded-xl">
                <div className="overflow-hidden rounded-xl border border-stroke">
                  <CasoImage
                    slug={c.slug}
                    sizes="(min-width: 1024px) 273px, 46vw"
                    alt={`Captura del proyecto ${casoShortName(c)}: ${c.sector}`}
                    className="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-2.5 text-[15px] font-semibold leading-snug text-text-primary group-hover:text-accent">{casoShortName(c)}</h3>
                <p className="text-[13px] text-muted">{casoTipo(c)}</p>
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="mt-6 text-base font-semibold text-text-primary md:mt-10 md:text-lg">Prueba un sistema</h3>
        <DemoRow demos={SISTEMAS_DEMO} className="lg:grid-cols-5 lg:gap-5" />

        <h3 className="mt-4 text-base font-semibold text-text-primary md:mt-7 md:text-lg">Páginas de ejemplo por giro</h3>
        <DemoRow demos={DEMOS} className="lg:grid-cols-8 lg:gap-3" />
        <p className="mt-2 text-[13px] text-muted">Las demos usan negocios y datos ficticios.</p>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:gap-3 md:mt-6">
          <WhatsAppCta href={WA.portafolio} location="portafolio" className="max-sm:px-2">Quiero un sitio así</WhatsAppCta>
          <Link
            to="/portafolio"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 px-2 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent sm:px-6"
          >
            Ver todo el portafolio
          </Link>
        </div>
      </div>
    </section>
  )
}
