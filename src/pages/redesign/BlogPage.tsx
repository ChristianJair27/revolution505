import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { ARTICULOS_RECIENTES, fechaLarga } from '../../content/blog'

// Índice del blog. Contenido en src/content/blog.ts.
export default function BlogPage() {
  usePageMeta('/blog')
  return (
    <div className="max-w-5xl mx-auto px-4 pt-32 md:pt-40 pb-20">
      <h1 className="text-[2.1rem] md:text-5xl font-display text-text-primary leading-[1.08] max-w-4xl">
        Guías para decidir antes de contratar
      </h1>
      <p className="text-base text-muted leading-relaxed mt-6 max-w-2xl">
        Costos, comparaciones y dudas comunes sobre páginas web, sistemas, automatización e inteligencia artificial para negocios.
      </p>
      <ul className="mt-12 divide-y divide-stroke border-y border-stroke">
        {ARTICULOS_RECIENTES.map((a) => (
          <li key={a.slug}>
            <Link to={`/blog/${a.slug}`} className="group block py-8">
              <p className="text-sm text-muted">
                {a.categoria} · <time dateTime={a.fecha}>{fechaLarga(a.fecha)}</time>
              </p>
              <h2 className="text-2xl md:text-3xl font-display text-text-primary leading-tight mt-2 group-hover:text-accent transition-colors">{a.h1}</h2>
              <p className="text-base text-muted leading-relaxed mt-3 max-w-3xl">{a.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
