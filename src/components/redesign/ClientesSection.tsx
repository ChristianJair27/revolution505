// Solo clientes autorizados (ver src/content/casos.ts). LQC y ATAK.GG son proyectos propios y se dice.
// PENDIENTE-CHRISTIAN: logos de Ríos Fiscal y LQC; mientras tanto van en tipografía.
interface Cliente {
  name: string
  note: string
  logo?: { src: string; width: number; height: number; className: string }
  /** Nombre en texto junto al logo (cuando el logo es solo un símbolo) o en su lugar. */
  wordmark?: string
}

const CLIENTES: Cliente[] = [
  { name: 'AMQ', note: 'Industria', logo: { src: 'amq', width: 213, height: 112, className: 'h-12' } },
  { name: 'Flyzz', note: 'Drones', logo: { src: 'flyzz', width: 532, height: 112, className: 'h-6' } },
  { name: 'La Peña de Santiago', note: 'Restaurante', logo: { src: 'la-pena-de-santiago', width: 274, height: 160, className: 'h-16' } },
  { name: 'Ríos Fiscal', note: 'Contadores', wordmark: 'Ríos Fiscal' },
  { name: 'LQC', note: 'Proyecto propio', wordmark: 'LQC' },
  { name: 'ATAK.GG', note: 'Proyecto propio', wordmark: 'ATAK.GG', logo: { src: 'atak-gg', width: 95, height: 112, className: 'h-9' } },
]

export default function ClientesSection() {
  return (
    <section id="clientes" className="scroll-mt-16 px-4 py-8 md:py-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-display text-2xl text-text-primary md:text-3xl">Empresas que han confiado en nosotros</h2>
        <ul className="mt-6 grid grid-cols-3 gap-y-4 md:mt-8 lg:grid-cols-6">
          {CLIENTES.map((c) => (
            <li key={c.name} className="flex flex-col items-center px-2 text-center">
              <div className="flex h-16 items-center justify-center gap-2">
                {c.logo && (
                  <img
                    src={`/assets/clientes/${c.logo.src}.webp`}
                    alt={c.wordmark ? '' : c.name}
                    width={c.logo.width}
                    height={c.logo.height}
                    loading="lazy"
                    decoding="async"
                    className={`w-auto max-w-full object-contain ${c.logo.className}`}
                  />
                )}
                {c.wordmark && <span className="text-base font-bold tracking-tight md:text-lg whitespace-nowrap text-slate-800">{c.wordmark}</span>}
              </div>
              <span className="mt-1 text-xs text-muted">{c.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
