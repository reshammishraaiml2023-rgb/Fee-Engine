import { FeaturesAndSteps } from '@/components/landing/FeaturesAndSteps'
import { HeroSection } from '@/components/landing/HeroSection'
import { LandingNavbar } from '@/components/landing/LandingNavbar'
import { PricingAndFooter } from '@/components/landing/PricingAndFooter'
import { WorkflowComparison } from '@/components/landing/WorkflowComparison'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A202C]">
      <LandingNavbar />
      <main>
        <HeroSection />
        <WorkflowComparison />
        <FeaturesAndSteps />
        <PricingAndFooter />
      </main>
    </div>
  )
}
