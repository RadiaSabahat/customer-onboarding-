import HeroSection from '../components/marketing/HeroSection.jsx'
import ProductsSection from '../components/marketing/ProductsSection.jsx'
import HowItWorksSection from '../components/marketing/HowItWorksSection.jsx'
import ExampleCustomersSection from '../components/marketing/ExampleCustomersSection.jsx'
import CtaSection from '../components/marketing/CtaSection.jsx'

export default function LandingPage() {
  return (
    <main id="main-content" className="landing-page">
      <HeroSection />
      <ProductsSection />
      <HowItWorksSection />
      <ExampleCustomersSection />
      <CtaSection />
    </main>
  )
}