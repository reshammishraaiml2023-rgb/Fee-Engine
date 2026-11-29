import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '@/components/BrandLogo'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

const PRICING_PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Essential tools to explore FitMind AI.',
    highlighted: false,
    features: [
      'Basic AI questions',
      'Basic calorie calculator',
      'Basic fitness profile',
    ],
    cta: 'Start Free Demo',
  },
  {
    name: 'Pro',
    price: '$14',
    period: '/month',
    description: 'Structured daily meal & workout planning.',
    highlighted: true,
    features: [
      'Personalized meal plans',
      'Workout planning',
      'Nutrition tracking',
      'Conversation history',
    ],
    cta: 'Try Pro Workspace',
  },
  {
    name: 'Premium',
    price: '$29',
    period: '/month',
    description: 'Deeper analytics and coaching workflows.',
    highlighted: false,
    features: [
      'Advanced personalization',
      'Detailed progress analytics',
      'Advanced AI coaching features',
    ],
    cta: 'Explore Premium',
  },
]

export function PricingAndFooter() {
  return (
    <>
      <section id="pricing" className="border-t border-stone-200/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="lime" className="mb-3">
              Sample Pricing (Illustrative Only)
            </Badge>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#11382B] sm:text-4xl">
              Simple, transparent plans
            </h2>
            <p className="mt-3 text-sm text-stone-600 sm:text-base">
              Prices shown below are illustrative sample tiers for product preview—no payment
              integration is active.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={
                  plan.highlighted
                    ? 'flex flex-col justify-between rounded-2xl border-2 border-[#11382B] bg-[#11382B] p-7 text-white shadow-xl'
                    : 'flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-7'
                }
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                    {plan.highlighted && <Badge variant="lime">Popular Sample</Badge>}
                  </div>
                  <p
                    className={
                      plan.highlighted ? 'mt-2 text-sm text-emerald-100' : 'mt-2 text-sm text-stone-500'
                    }
                  >
                    {plan.description}
                  </p>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-bold">{plan.price}</span>
                    <span
                      className={plan.highlighted ? 'text-sm text-emerald-200' : 'text-sm text-stone-500'}
                    >
                      {plan.period}
                    </span>
                  </div>
                  <p
                    className={
                      plan.highlighted
                        ? 'mt-1 text-[11px] text-emerald-200/80'
                        : 'mt-1 text-[11px] text-stone-400'
                    }
                  >
                    Illustrative sample pricing
                  </p>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-sm">
                        <Check
                          className={
                            plan.highlighted ? 'h-4 w-4 text-[#A3E635]' : 'h-4 w-4 text-[#059669]'
                          }
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link to="/dashboard" className="mt-8 block">
                  <Button
                    variant={plan.highlighted ? 'lime' : 'outline'}
                    className="w-full"
                    size="md"
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <BrandLogo />
              <p className="mt-3 max-w-md text-xs leading-relaxed text-stone-500">
                FitMind AI is an informational wellness and fitness planning workspace. It does not
                provide medical advice, diagnosis, or treatment.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-600">
              <a href="#features" className="hover:text-[#11382B]">
                About
              </a>
              <a href="#features" className="hover:text-[#11382B]">
                Features
              </a>
              <Link to="/dashboard/settings" className="hover:text-[#11382B]">
                Privacy Policy
              </Link>
              <Link to="/dashboard/settings" className="hover:text-[#11382B]">
                Terms
              </Link>
              <Link to="/dashboard/coach" className="hover:text-[#11382B]">
                Contact
              </Link>
              <Link to="/dashboard/profile" className="hover:text-[#11382B]">
                Disclaimer
              </Link>
            </div>
          </div>
          <div className="mt-8 border-t border-stone-100 pt-6 text-xs text-stone-400">
            © {new Date().getFullYear()} FitMind AI. Frontend demo using local sample data.
          </div>
        </div>
      </footer>
    </>
  )
}
