import type { ReactNode } from 'react'
import { WA } from '../../constants/whatsapp'
import { PRECIO_DESDE, fmtMXN } from '../../content/home'
import CasoImage from './CasoImage'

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
    <section id="inicio" className="max-md:-order-2 hero-bg overflow-hidden px-4 pt-20 pb-10 md:pt-28 md:pb-16">
      <div className="mx-auto grid max-w-6xl items-center gap-7 lg:grid-cols-[1.02fr_1fr] lg:gap-12">
        <div>
          <p className="text-sm font-semibold text-blue-700">Estudio de software en Querétaro</p>
          <h1 className="mt-3 font-display text-[2.15rem] leading-[1.08] text-text-primary text-balance md:text-5xl lg:text-[3.35rem]">
            Páginas web, sistemas y <span className="text-accent">agentes de IA</span> para negocios en todo México
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Tu sitio y tu WhatsApp atienden, agendan y cotizan. También hacemos sistemas a la medida.{' '}
            <strong className="block font-semibold text-text-primary">Desde Querétaro, para negocios de todo México.</strong>
          </p>
          <p className="mt-4 text-base text-text-primary md:text-lg">
            Páginas web desde <strong className="font-semibold">{fmtMXN(PRECIO_DESDE)} MXN</strong> más IVA.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a
              href="#mini-preview"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Ver mi mini preview gratis
            </a>
            <a
              href="/demos/asistente"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-slate-300 bg-surface px-6 py-3 text-[15px] font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              Probar el agente de IA
            </a>
          </div>
          <p className="mt-2 text-sm text-muted">
            ¿Prefieres hablar con una persona?{' '}
            <a href={WA.hero} target="_blank" rel="noopener noreferrer" data-cta="hero" className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline underline-offset-4">
              Escríbenos por WhatsApp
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
          <BrowserFrame url="capacitaciones.amq.com.mx" className="absolute right-[4%] bottom-[3%] w-[40%]">
            <CasoImage slug="amq-capacitaciones" sizes="220px" alt="Plataforma de capacitación de AMQ" />
          </BrowserFrame>
        </div>
      </div>
    </section>
  )
}
