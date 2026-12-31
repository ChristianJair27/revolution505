import { usePageMeta }    from '../hooks/usePageMeta'
import Navbar            from '../components/redesign/Navbar'
import HeroSection       from '../components/redesign/HeroSection'
import ServiciosSection  from '../components/redesign/ServiciosSection'
import PlanesSection     from '../components/redesign/PlanesSection'
import PortafolioSection from '../components/redesign/PortafolioSection'
import AgenteSection     from '../components/redesign/AgenteSection'
import FAQSection        from '../components/redesign/FAQSection'
import BriefSection      from '../components/redesign/BriefSection'
import FooterSection     from '../components/redesign/FooterSection'
import WhatsAppButton    from '../components/redesign/WhatsAppButton'

// Orden del boceto de Rosaura (30-dic-2026): servicios y precios antes del portafolio.
export default function Index() {
  usePageMeta('/')

  return (
    <div className="bg-bg text-text-primary font-body">
      <Navbar />
      <main id="contenido" tabIndex={-1} className="outline-none max-md:flex max-md:flex-col">
        <HeroSection />
        <ServiciosSection />
        <PlanesSection />
        <PortafolioSection />
        <AgenteSection />
        <FAQSection />
        <BriefSection />
      </main>
      <FooterSection />
      <WhatsAppButton />
    </div>
  )
}
