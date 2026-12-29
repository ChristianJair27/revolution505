import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { WA, CONTACT_EMAIL, CONTACT_MAILTO } from '../../constants/whatsapp'
import { PRECIO_DESDE, fmtMXN } from '../../content/home'
import CasoImage from './CasoImage'
import WhatsAppCta from './WhatsAppCta'

function BrowserFrame({ url, className = '', children }: { url: string; className?: string; children: ReactNode }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/15 ${className}`}>
      <div className="flex h-6 items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-2.5 md:h-7" aria-hidden>
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="ml-2 truncate text-[10px] text-slate-500">{url}</span>
      </div>
      {children}
    </div>
  )
}

// Todo es estático y visible en el HTML prerenderizado: sin video, sin texto rotativo y sin opacity:0.
export default function HeroSection() {
  return (
    <section id="inicio" className="hero-bg overflow-hidden px-4 pt-20 pb-10 md:pt-28 md:pb-16">
      <div className="mx-auto grid max-w-6xl items-center gap-7 lg:grid-cols-[1.02fr_1fr] lg:gap-12">
        <div>
          <p className="text-[13px] font-medium text-accent md:text-sm">Estudio de desarrollo web en Querétaro</p>
          <h1 className="mt-2 font-display text-[2.6rem] leading-[1.02] text-text-primary text-balance md:mt-3 md:text-6xl lg:text-[4.25rem]">
            Páginas web y sistemas para hacer crecer tu negocio
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted md:mt-5 md:text-lg">
            Sitios rápidos y claros, listos para vender por WhatsApp. También tiendas en línea, puntos de venta, CRM y agendas a la medida.
          </p>
          <p className="mt-4 text-base text-text-primary md:mt-6 md:text-lg">
            Páginas web desde <strong className="font-semibold">{fmtMXN(PRECIO_DESDE)} MXN</strong>
            <span className="text-sm text-muted"> más IVA</span>
          </p>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row md:mt-6">
            <WhatsAppCta href={WA.hero} location="hero" className="sm:px-7">Cotizar por WhatsApp</WhatsAppCta>
            <a
              href="#mini-preview"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-surface px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              Ver mi mini preview gratis
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <p className="mt-4 hidden text-sm text-muted md:block">
            ¿Prefieres correo?{' '}
            <a href={CONTACT_MAILTO} data-cta="hero" className="text-text-primary underline decoration-slate-300 underline-offset-4 hover:text-accent">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        {/* Proyectos reales (src/content/casos.ts) */}
        <div className="relative mx-auto w-full max-w-md pb-[17%] lg:max-w-none">
          <BrowserFrame url="lapeñadesantiago.com" className="ml-auto w-[86%]">
            <CasoImage slug="la-pena-de-santiago" priority sizes="(min-width: 1024px) 460px, 80vw" alt="Sitio web de La Peña de Santiago, restaurante en Querétaro" />
          </BrowserFrame>
          <BrowserFrame url="flyzz.com.mx" className="absolute bottom-0 left-0 w-[50%]">
            <CasoImage slug="flyzz" priority sizes="(min-width: 1024px) 270px, 46vw" alt="Sitio web de Flyzz, servicios con drones" />
          </BrowserFrame>
          <BrowserFrame url="capacitaciones.amq.com.mx" className="absolute right-[4%] bottom-[3%] hidden w-[40%] sm:block">
            <CasoImage slug="amq-capacitaciones" sizes="220px" alt="Plataforma de capacitación de AMQ" />
          </BrowserFrame>
        </div>
      </div>
    </section>
  )
}
