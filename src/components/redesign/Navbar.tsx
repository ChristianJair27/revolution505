import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { label: 'Agente de IA',   href: '/agente-ia-whatsapp'       },
  { label: 'Automatización', href: '/automatizacion'           },
  { label: 'Páginas web',    href: '/desarrollo-web-queretaro' },
  { label: 'Sistemas',       href: '/sistemas'                 },
  { label: 'Precios',        href: '/precios'                  },
  // El blog entra al menú cuando tenga 4 artículos (auditoría UX de dic-2026); mientras, va en el pie.
  { label: 'Portafolio',     href: '/portafolio'               },
] as const

const LINKS_MOVIL = [...LINKS, { label: 'Contacto', href: '/contacto' }] as const

/** Barra sólida de 64 px: no deja ver contenido detrás. Las secciones con ancla llevan scroll-mt-16. */
export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const active = '/' + pathname.split('/')[1]

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
    <a
      href="#contenido"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
    >
      Saltar al contenido
    </a>
    <nav aria-label="Navegación principal" className="fixed inset-x-0 top-0 z-50 border-b border-stroke bg-surface">
      <div className="px-4">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3">
        <Link to="/" onClick={() => setOpen(false)} aria-label="Revolution505, inicio" className="flex min-h-11 items-center gap-2">
          <img src="/assets/logo-r-96.webp" alt="" width="32" height="32" className="h-8 w-8 object-contain" />
          <span className="pt-0.5 font-display text-lg leading-none text-logo">REVOLUTION 505</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              aria-current={active === l.href ? 'page' : undefined}
              className={`rounded-full px-2.5 py-3 text-sm whitespace-nowrap xl:px-3.5 transition-colors hover:text-accent ${active === l.href ? 'font-semibold text-accent' : 'text-slate-700'}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <Link
            to="/#mini-preview"
            className="hidden min-h-11 items-center rounded-full bg-accent px-4 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-blue-700 sm:inline-flex"
          >
            Ver mi mini preview gratis
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="flex h-11 w-11 items-center justify-center rounded-full text-text-primary hover:bg-slate-100 lg:hidden"
          >
            {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </div>
      </div>

      {open && (
        <div id="menu-movil" className="border-t border-stroke bg-surface px-4 py-2 shadow-lg shadow-slate-900/10 lg:hidden">
          {LINKS_MOVIL.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              onClick={() => setOpen(false)}
              aria-current={active === l.href ? 'page' : undefined}
              className={`flex min-h-12 items-center text-base ${active === l.href ? 'font-semibold text-accent' : 'text-text-primary'}`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/#mini-preview"
            onClick={() => setOpen(false)}
            className="my-3 flex min-h-12 items-center justify-center rounded-full bg-accent text-sm font-semibold text-white sm:hidden"
          >
            Ver mi mini preview gratis
          </Link>
        </div>
      )}
    </nav>
    </>
  )
}
