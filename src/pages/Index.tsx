import { usePageMeta }    from '../hooks/usePageMeta'
import Navbar            from '../components/redesign/Navbar'
import HeroSection       from '../components/redesign/HeroSection'
import PortafolioSection from '../components/redesign/PortafolioSection'
import ClientesSection   from '../components/redesign/ClientesSection'
import ServiciosSection  from '../components/redesign/ServiciosSection'
import PreciosSection    from '../components/redesign/PreciosSection'
import BriefSection      from '../components/redesign/BriefSection'
import ProcesoSection    from '../components/redesign/ProcesoSection'
import FAQSection        from '../components/redesign/FAQSection'
import FooterSection     from '../components/redesign/FooterSection'
import WhatsAppButton    from '../components/redesign/WhatsAppButton'

export default function Index() {
  usePageMeta('/')

  return (
    <div className="bg-bg text-text-primary font-body">
      <Navbar />
      <main>
        <HeroSection />
        <PortafolioSection />
        <ClientesSection />
        <ServiciosSection />
        <PreciosSection />
        <BriefSection />
        <ProcesoSection />
        <FAQSection />
      </main>
      <FooterSection />
      <WhatsAppButton />
    </div>
  )
}
