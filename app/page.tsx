import Hero from '@/components/sections/Hero'
import DriftAnywhere from '@/components/sections/DriftAnywhere'
import TheSetup from '@/components/sections/TheSetup'
import Coaching from '@/components/sections/Coaching'
import Pricing from '@/components/sections/Pricing'
import CtaBanner from '@/components/sections/CtaBanner'
import FAQ from '@/components/sections/FAQ'
import ExclusiveMap from '@/components/sections/ExclusiveMap'
import RentalsMerch from '@/components/sections/RentalsMerch'
import Contact from '@/components/sections/Contact'
import Sponsors from '@/components/sections/Sponsors'
import ScrollReveal from '@/components/ScrollReveal'

export default function Home() {
  return (
    <main className="pt-[100px]">
      <ScrollReveal />
      <Hero />
      <DriftAnywhere />
      <TheSetup />
      <Coaching />
      <Pricing />
      <CtaBanner />
      <FAQ />
      <ExclusiveMap />
      <RentalsMerch />
      <Contact />
      <Sponsors />
    </main>
  )
}
