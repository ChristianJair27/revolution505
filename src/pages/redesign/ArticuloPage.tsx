import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { waUrl } from '../../constants/whatsapp'
import WhatsAppCta from '../../components/redesign/WhatsAppCta'
import { fechaLarga } from '../../content/blog'
import type { Articulo } from '../../content/blog'

// Artículo /blog/<slug>. Contenido en src/content/blog.ts.
export default function ArticuloPage({ articulo: a }: { articulo: Articulo }) {
  usePageMeta(`/blog/${a.slug}`)
  return (
    <article className="max-w-3xl mx-auto px-4 pt-32 md:pt-40 pb-20">
      <nav aria-label="Ruta de navegación" className="text-xs text-muted mb-8">
        <ol className="flex flex-wrap gap-2">
          <li><Link to="/" className="hover:text-text-primary">Inicio</Link></li>
          <li aria-hidden>/</li>
          <li><Link to="/blog" className="hover:text-text-primary">Blog</Link></li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-text-primary">{a.title}</li>
        </ol>
      </nav>

      <header>
        <h1 className="text-4xl md:text-5xl font-display text-text-primary leading-[1.05] text-balance">{a.h1}</h1>
        <p className="text-sm text-muted mt-5">
          Por Revolution505 · <time dateTime={a.fecha}>{fechaLarga(a.fecha)}</time>
        </p>
        <p className="text-lg text-text-primary leading-relaxed mt-8">{a.resumen}</p>
      </header>

      {a.bloques.map((b) => (
        <section key={b.h2} className="mt-12">
          <h2 className="text-2xl md:text-3xl font-display text-text-primary leading-tight">{b.h2}</h2>
          {b.parrafos?.map((p) => (
            <p key={p.slice(0, 32)} className="text-base text-muted leading-relaxed mt-4">{p}</p>
          ))}
          {b.lista && (
            <ul className="mt-4 space-y-3 list-disc pl-5 marker:text-accent">
              {b.lista.map((l) => (
                <li key={l.slice(0, 32)} className="text-base text-muted leading-relaxed pl-1">{l}</li>
              ))}
            </ul>
          )}
          {b.tabla && (
            <div className="mt-6 overflow-x-auto rounded-2xl border border-stroke bg-surface" tabIndex={0} role="region" aria-label={b.h2}>
              <table className="w-full min-w-[34rem] text-left text-sm">
                <thead>
                  <tr>{b.tabla.columnas.map((c) => <th key={c} scope="col" className="px-4 py-3 font-semibold text-text-primary">{c}</th>)}</tr>
                </thead>
                <tbody>
                  {b.tabla.filas.map(([label, ...celdas]) => (
                    <tr key={label} className="border-t border-stroke align-top">
                      <th scope="row" className="px-4 py-3 font-medium text-text-primary">{label}</th>
                      {celdas.map((c, i) => <td key={i} className="px-4 py-3 text-muted">{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <section className="mt-12">
        <h2 className="text-2xl md:text-3xl font-display text-text-primary leading-tight">Preguntas frecuentes</h2>
        {a.faqs.map((f) => (
          <div key={f.q} className="mt-6">
            <h3 className="text-base font-semibold text-text-primary">{f.q}</h3>
            <p className="text-base text-muted leading-relaxed mt-2">{f.a}</p>
          </div>
        ))}
      </section>

      <section className="mt-12 rounded-3xl border border-stroke bg-surface p-6 md:p-8">
        <h2 className="text-2xl font-display text-text-primary">¿Lo vemos con tu caso?</h2>
        <p className="text-base text-muted leading-relaxed mt-2">Cuéntanos qué mensajes recibes y te decimos qué conviene, sin compromiso.</p>
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <WhatsAppCta href={waUrl(a.cta.waText)} location={`blog:${a.slug}`}>Preguntar por WhatsApp</WhatsAppCta>
          <Link to={a.cta.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">{a.cta.label}</Link>
        </div>
      </section>

      <section className="mt-12 border-t border-stroke pt-6">
        <h2 className="text-sm font-semibold text-text-primary">Fuentes</h2>
        <ul className="mt-2 space-y-1">
          {a.fuentes.map((f) => (
            <li key={f.url}>
              <a href={f.url} target="_blank" rel="noopener noreferrer" className="text-sm text-muted underline underline-offset-4 hover:text-text-primary">{f.label}</a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
