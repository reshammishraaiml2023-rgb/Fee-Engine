import { Check, Minus, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

const COMPARISON_CARDS = [
  {
    title: 'Traditional Fitness Planning',
    subtitle: 'Disconnected spreadsheets & static templates',
    highlighted: false,
    items: [
      { text: 'Manual calorie calculations', included: true },
      { text: 'Generic meal plans', included: true },
      { text: 'No personalized tracking', included: false },
    ],
  },
  {
    title: 'AI Fitness Coaching',
    subtitle: 'Chat-first guidance without unified tracking',
    highlighted: false,
    items: [
      { text: 'Personalized nutrition', included: true },
      { text: 'Intelligent workout recommendations', included: true },
      { text: 'Conversational AI assistance', included: true },
    ],
  },
  {
    title: 'FitMind AI',
    subtitle: 'One integrated nutrition, workout & coaching workspace',
    highlighted: true,
    items: [
      { text: 'Profile-aware AI assistant', included: true },
      { text: 'Nutrition calculations', included: true },
      { text: 'Personalized meal and workout planning', included: true },
      { text: 'Continuous progress tracking', included: true },
    ],
  },
]

export function WorkflowComparison() {
  return (
    <section className="border-y border-stone-200/70 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-3">
            Workflow Comparison
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#11382B] sm:text-4xl">
            From fragmented spreadsheets to one cohesive routine
          </h2>
          <p className="mt-3 text-base text-stone-600">
            See how FitMind AI brings profile context, meal planning, workouts, and progress
            analytics together in a single workspace.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {COMPARISON_CARDS.map((card) => (
            <div
              key={card.title}
              className={
                card.highlighted
                  ? 'relative flex flex-col rounded-2xl border-2 border-[#059669] bg-gradient-to-b from-emerald-50/60 via-white to-white p-6 shadow-[0_16px_40px_-16px_rgba(5,150,105,0.22)]'
                  : 'flex flex-col rounded-2xl border border-stone-200 bg-[#FAF9F6] p-6'
              }
            >
              {card.highlighted && (
                <div className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#11382B] px-3 py-1 text-xs font-medium text-[#A3E635]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Integrated Solution
                </div>
              )}
              <h3 className="font-display text-xl font-bold text-[#11382B]">{card.title}</h3>
              <p className="mt-1 text-sm text-stone-500">{card.subtitle}</p>

              <ul className="mt-6 space-y-3.5">
                {card.items.map((item) => (
                  <li key={item.text} className="flex items-start gap-3 text-sm">
                    {item.included ? (
                      <span
                        className={
                          card.highlighted
                            ? 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#059669] text-white'
                            : 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[#11382B]'
                        }
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    ) : (
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-stone-200 text-stone-500">
                        <Minus className="h-3.5 w-3.5" />
                      </span>
                    )}
                    <span className={item.included ? 'text-[#1A202C] font-medium' : 'text-stone-500'}>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
