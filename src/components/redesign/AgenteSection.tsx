import { Link } from 'react-router-dom'
import { WA } from '../../constants/whatsapp'
import { AGENTE_DESDE, AGENTE_MES_DESDE, fmtMXN } from '../../content/home'
import WhatsAppCta from './WhatsAppCta'

const CHAT = [
  { de: 'Cliente', texto: '¿Tienen cita mañana?' },
  { de: 'Agente', texto: 'Sí, a las 10:00 o a las 12:00. ¿Cuál te aparto?' },
  { de: 'Cliente', texto: 'A las 10, porfa' },
  { de: 'Agente', texto: 'Listo, quedó agendada.' },
]

// El botón principal abre la demo y no WhatsApp: hoy en ese número contesta una persona, no un agente.
export default function AgenteSection() {
  return (
    <section id="agente-ia" className="max-md:-order-1 scroll-mt-16 bg-marino px-4 py-12 text-white md:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <h2 className="font-display text-[1.75rem] leading-[1.15] text-balance md:text-[2.4rem]">
            Agente de IA para WhatsApp: tu negocio contesta <span className="text-[#93b4f5]">aunque tú no estés</span>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200">
            Un agente de IA para WhatsApp es un asistente que responde a tus clientes, agenda citas y pasa los casos a una persona cuando hace falta.
          </p>
          <p className="mt-3 text-base text-slate-200">
            Desde <strong className="font-semibold text-white">{fmtMXN(AGENTE_DESDE)} MXN</strong> y {fmtMXN(AGENTE_MES_DESDE)} al mes, más IVA.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="/demos/asistente"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-marino transition-colors hover:bg-blue-50"
            >
              Probar la demo del agente
            </a>
            <WhatsAppCta href={WA.servAgente} location="agente_ia" variant="outlineDark">Cotizar mi agente</WhatsAppCta>
          </div>
          <Link to="/agente-ia-whatsapp" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[#93b4f5] underline-offset-4 hover:underline">
            Cómo funciona el agente de IA
          </Link>
        </div>
        <figure>
          <ul className="flex flex-col gap-2.5">
            {CHAT.map((m) => (
              <li
                key={m.texto}
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-base leading-snug text-slate-900 ${m.de === 'Agente' ? 'self-end bg-[#d8f9c5]' : 'self-start bg-white'}`}
              >
                <span className="sr-only">{m.de}: </span>{m.texto}
              </li>
            ))}
          </ul>
          <figcaption className="mt-4 text-sm text-[#93b4f5]">Demo. Conversación simulada.</figcaption>
        </figure>
      </div>
    </section>
  )
}
