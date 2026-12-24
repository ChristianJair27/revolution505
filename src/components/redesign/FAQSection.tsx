import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { WA } from '../../constants/whatsapp'
import { FAQS } from '../../content/home'
import SectionHeading from './SectionHeading'
import WhatsAppCta from './WhatsAppCta'

// <details> nativo: cerrado por defecto, funciona sin JS y las respuestas siempre están en el HTML (SEO/AEO).
export default function FAQSection() {
  return (
    <section id="faq" className="scroll-mt-16 bg-surface px-4 py-9 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-x-12 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <SectionHeading title="Preguntas frecuentes sobre desarrollo web" className="lg:mb-5" />
          <div className="mb-6 hidden lg:block">
            <WhatsAppCta href={WA.faq} location="faq" variant="outline">Preguntar por WhatsApp</WhatsAppCta>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              ¿Ya tienes página?{' '}
              <Link to="/revisa-tu-sitio" className="font-medium text-accent underline-offset-4 hover:underline">Revísala gratis</Link>
            </p>
          </div>
        </div>
        <div className="divide-y divide-stroke border-y border-stroke">
          {FAQS.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3.5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[15px] font-semibold text-text-primary group-hover:text-accent md:text-base">{f.q}</h3>
                <ChevronDown className="h-5 w-5 flex-shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="max-w-2xl pb-5 text-[15px] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-6 lg:hidden">
          <WhatsAppCta href={WA.faq} location="faq" variant="outline" className="w-full">Preguntar por WhatsApp</WhatsAppCta>
        </div>
      </div>
    </section>
  )
}
