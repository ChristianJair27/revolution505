import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { WA, CONTACT_EMAIL, CONTACT_MAILTO, WA_PHONE_DISPLAY, WA_PHONE_E164 } from '../../constants/whatsapp'
import WhatsAppCta, { WhatsAppIcon } from './WhatsAppCta'

const FOOTER_COLS = [
  {
    title: 'Servicios',
    links: [
      { label: 'Desarrollo web en Querétaro', href: '/desarrollo-web-queretaro' },
      { label: 'Tiendas en línea',            href: '/tiendas-en-linea' },
      { label: 'Páginas para restaurantes',   href: '/paginas-web-para-restaurantes' },
      { label: 'Páginas para consultorios',   href: '/paginas-web-para-consultorios' },
      { label: 'Páginas para despachos',      href: '/paginas-web-para-contadores-y-despachos' },
      { label: 'Páginas para industria',      href: '/paginas-web-para-empresas-industriales' },
      { label: 'Agente de IA para WhatsApp',  href: '/agente-ia-whatsapp' },
      { label: 'Automatización',              href: '/automatizacion' },
      { label: 'Sistemas POS',                href: '/sistemas-pos' },
      { label: 'Hosting y mantenimiento',     href: '/hosting-y-administracion-web' },
      { label: 'Soporte IT en Querétaro',     href: '/soporte-it-queretaro' },
    ],
  },
  {
    title: 'Revolution505',
    links: [
      { label: 'Portafolio',             href: '/portafolio' },
      { label: 'Precios',                href: '/precios' },
      { label: 'Proceso de trabajo',     href: '/proceso' },
      { label: 'Blog',                   href: '/blog' },
      { label: 'Preguntas frecuentes',   href: '/#faq' },
      { label: 'Revisa tu sitio gratis', href: '/revisa-tu-sitio' },
      { label: 'Contacto',               href: '/contacto' },
      { label: 'English',                href: '/en' },
    ],
  },
]

const InstagramSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
)

const LinkedInSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const FacebookSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

const SOCIALS = [
  { label: 'WhatsApp',  href: WA.footer,                          Icon: WhatsAppIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/revolution.505/', Icon: InstagramSVG },
  { label: 'LinkedIn',  href: 'https://linkedin.com/company/revolution505', Icon: LinkedInSVG  },
  { label: 'Facebook',  href: 'https://www.facebook.com/profile.php?id=61551803583086', Icon: FacebookSVG  },
]

// PENDIENTE-CHRISTIAN: "Términos", "Privacidad" y "Cookies" apuntaban a "#" (no existen esas páginas).
// Hace falta el aviso de privacidad: el sitio recibe datos personales en sus formularios.
export default function FooterSection() {
  return (
    <footer id="contacto" className="scroll-mt-16 bg-[#0f1e3d] px-4 text-slate-300">
      <div className="mx-auto max-w-6xl">
        <div className="py-10 md:flex md:items-center md:justify-between md:gap-12 md:py-16">
          <div>
            <h2 className="font-display text-4xl leading-tight text-white text-balance md:text-5xl">Cuéntanos qué necesita tu negocio</h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed">
              Te respondemos con una propuesta clara, por escrito y sin compromiso.
            </p>
          </div>
          <div className="mt-6 flex flex-shrink-0 flex-col gap-3 md:mt-0 md:w-72">
            <WhatsAppCta href={WA.footer} location="cta_final" variant="onDark">Cotizar por WhatsApp</WhatsAppCta>
            <a
              href={CONTACT_MAILTO}
              data-cta="cta_final"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              <Mail className="h-4 w-4" aria-hidden /> Cotizar por correo
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 py-8 md:py-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <p className="text-base font-semibold text-white">Revolution505 Tech Solutions</p>
            <ul className="mt-2 text-sm">
              <li className="flex min-h-9 items-center gap-2.5"><MapPin className="h-4 w-4" aria-hidden /> Querétaro, México</li>
              <li>
                <a href={`tel:${WA_PHONE_E164}`} data-cta="footer" className="inline-flex min-h-10 items-center gap-2.5 hover:text-white">
                  <Phone className="h-4 w-4" aria-hidden /> {WA_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={CONTACT_MAILTO} data-cta="footer" className="inline-flex min-h-10 items-center gap-2.5 hover:text-white">
                  <Mail className="h-4 w-4" aria-hidden /> {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
            <div className="mt-3 flex gap-2">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="footer_redes"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-slate-300 transition-colors hover:border-white hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-1 text-sm font-semibold text-white">{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="inline-flex min-h-9 items-center text-sm hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="border-t border-white/15 pt-5 pb-24 text-[13px] text-slate-400 md:pb-6">
          © {new Date().getFullYear()} Revolution505 Tech Solutions
        </p>
      </div>
    </footer>
  )
}
