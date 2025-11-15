import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Features } from '@/components/features'
import { Services } from '@/components/services'
import { HowItWorks } from '@/components/how-it-works'
import { Pricing } from '@/components/pricing'
import { CTA } from '@/components/cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a1628]">
      <Navbar />
      <Hero />
      <Features />
      <Services />
      <HowItWorks />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  )
}
