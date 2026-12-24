import { PASOS } from '../../content/home'
import SectionHeading from './SectionHeading'

export default function ProcesoSection() {
  return (
    <section id="proceso" className="scroll-mt-16 px-4 py-9 md:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Cómo hacemos tu página web" />
        <ol className="grid gap-3 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {PASOS.map((p, i) => (
            <li key={p.title} className="flex gap-4 border-t border-accent pt-3 lg:block lg:border-t-2 lg:pt-4">
              <span className="font-display text-3xl leading-none text-accent">{i + 1}</span>
              <div className="lg:mt-2">
                <h3 className="text-base font-semibold text-text-primary">{p.title}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
