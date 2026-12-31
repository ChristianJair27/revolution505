import { WA } from '../../constants/whatsapp'
import { Link }         from 'react-router-dom'
import { motion }       from 'framer-motion'
import { SERVICIOS, fmtMXN } from '../../content/home'
import { ArrowRight }    from 'lucide-react'
import SistemasSection   from '../../components/redesign/SistemasSection'
import { usePageMeta }   from '../../hooks/usePageMeta'


// ── Puntos de circuito para el SVG animado ──────────────────────────────────
const CIRCUIT_PATHS = [
  'M 50 200 L 200 200 L 200 100 L 400 100',
  'M 400 100 L 600 100 L 600 300 L 800 300',
  'M 800 300 L 900 300 L 900 150 L 1100 150',
  'M 100 400 L 300 400 L 300 500 L 500 500',
  'M 500 500 L 700 500 L 700 350 L 900 350',
  'M 200 600 L 400 600 L 400 450 L 600 450',
  'M 600 450 L 750 450 L 750 600 L 950 600',
  'M 0 500 L 150 500 L 150 650 L 350 650',
  'M 950 200 L 1100 200 L 1100 400',
]

const DOT_POSITIONS = [
  { cx: 200, cy: 100 }, { cx: 400, cy: 100 }, { cx: 600, cy: 100 },
  { cx: 600, cy: 300 }, { cx: 800, cy: 300 }, { cx: 900, cy: 150 },
  { cx: 300, cy: 400 }, { cx: 500, cy: 500 }, { cx: 700, cy: 350 },
  { cx: 750, cy: 450 }, { cx: 150, cy: 500 }, { cx: 950, cy: 200 },
]

function CircuitBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg
        viewBox="0 0 1200 700"
        className="absolute inset-0 w-full h-full opacity-[0.13]"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        {/* Circuit paths — drawn with CSS animation */}
        {CIRCUIT_PATHS.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="hsl(217 91% 60%)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="1000"
            style={{
              animation: `circuit-trace ${4 + i * 0.6}s ease-in-out ${i * 0.4}s infinite`,
            }}
          />
        ))}
        {/* Junction dots */}
        {DOT_POSITIONS.map((pos, i) => (
          <circle
            key={i}
            cx={pos.cx} cy={pos.cy} r="4"
            fill="hsl(217 91% 60%)"
            style={{
              animation: `dot-pulse ${2 + (i % 3)}s ease-in-out ${i * 0.35}s infinite`,
            }}
          />
        ))}
      </svg>

      {/* Corner accent gradient */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[400px] blur-3xl"
        style={{ background: 'radial-gradient(ellipse at top right, hsl(217 91% 60% / 0.1), transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[300px] blur-3xl"
        style={{ background: 'radial-gradient(ellipse at bottom left, hsl(217 91% 60% / 0.06), transparent 70%)' }}
      />

      {/* Edge fades */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg to-transparent" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-bg to-transparent" />
    </div>
  )
}

function SistemasHero() {
  const PILLS = ['POS Restaurante', 'POS Comercio', 'Sistema Reservas', 'CRM', 'Plataforma Streaming']

  return (
    <section className="relative min-h-[68vh] flex items-center justify-center overflow-hidden pt-24">
      <CircuitBackground />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.span
          className="inline-block text-xs text-muted uppercase tracking-[0.3em] mb-6"
        >
          Sistemas a Medida · Revolution505
        </motion.span>

        <motion.h1
          className="text-4xl md:text-6xl font-display text-text-primary leading-[1.05] mb-6"
        >
          Sistemas que{' '}
          <em className="not-italic accent-gradient-text">automatizan</em>
          <br />tu negocio
        </motion.h1>

        <motion.p
          className="text-sm md:text-base text-muted max-w-lg mx-auto mb-8 leading-relaxed"
        >
          POS, CRM, reservas y plataformas. Código tuyo, sin mensualidades.
          Integración completa con tu operación actual.
        </motion.p>

        {/* System type pills */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 mb-8"
        >
          {PILLS.map((pill, i) => (
            <span
              key={pill}
              className="px-3 py-1.5 rounded-full border border-accent/20 bg-accent/8 text-xs text-accent"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {pill}
            </span>
          ))}
        </motion.div>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={WA.sistemasInfo}
            target="_blank" rel="noopener noreferrer"
            className="group relative rounded-full hover:scale-105 transition-transform duration-200"
          >
            <span className="absolute rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              style={{ inset: '-2px', background: 'linear-gradient(90deg, #3b82f6, #60a5fa)' }} aria-hidden />
            <span className="relative z-10 flex items-center gap-2 px-7 py-3.5 rounded-full bg-text-primary text-bg text-sm font-semibold group-hover:bg-bg group-hover:text-text-primary transition-all duration-200">
              Ver sistemas disponibles <ArrowRight className="w-4 h-4" />
            </span>
          </a>
          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Sin mensualidades · Código tuyo
          </div>
        </motion.div>
      </div>

    </section>
  )
}

/** Enlaza la oferta de IA desde sistemas: antes solo estaba en el pie. */
function ConectaConIA() {
  const items = SERVICIOS.filter((s) => s.id === 'agente' || s.id === 'automatizacion')
  return (
    <section className="bg-niebla px-4 py-10 md:py-14">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-[1.75rem] leading-[1.15] text-text-primary md:text-4xl">Conecta tu sistema con IA</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {items.map((s) => (
            <li key={s.id} className="rounded-2xl bg-surface p-5 md:p-6">
              <h3 className="font-display text-xl text-text-primary">{s.title}</h3>
              <p className="mt-1 text-[15px] text-muted">{s.text}</p>
              <p className="mt-2 text-[15px] text-text-primary">Desde <strong className="font-semibold">{fmtMXN(s.price)} MXN</strong> {s.unit}, más IVA.</p>
              <Link to={s.href} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-blue-700 underline-offset-4 hover:underline">{s.linkLabel}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function SistemasPage() {
  usePageMeta('/sistemas')
  return (
    <>
      <SistemasHero />
      <SistemasSection />
      <ConectaConIA />
    </>
  )
}
