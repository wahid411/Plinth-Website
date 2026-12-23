import { AdvancedFeatures } from '@/components/sections/AdvancedFeatures'
import { Faq } from '@/components/sections/Faq'
import { Features } from '@/components/sections/Features'
import { FinalCta } from '@/components/sections/FinalCta'
import { Footer } from '@/components/sections/Footer'
import { Hero } from '@/components/sections/Hero'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Integrations } from '@/components/sections/Integrations'
import { Navbar } from '@/components/sections/Navbar'
import { Performance } from '@/components/sections/Performance'
import { Pricing } from '@/components/sections/Pricing'
import { ProductShowcase } from '@/components/sections/ProductShowcase'
import { Testimonials } from '@/components/sections/Testimonials'
import { TrustedBy } from '@/components/sections/TrustedBy'
import { UseCases } from '@/components/sections/UseCases'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustedBy />
        <Features />
        <ProductShowcase />
        <HowItWorks />
        <AdvancedFeatures />
        <UseCases />
        <Integrations />
        <Performance />
        <Testimonials />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
