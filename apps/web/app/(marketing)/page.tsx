import { Hero } from '@/features/landing/hero'
import { FinalCta, Features, Footer, HowItWorks, UseCases } from '@/features/landing/sections'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Features />
      <UseCases />
      <HowItWorks />
      <FinalCta />
      <Footer />
    </main>
  )
}
