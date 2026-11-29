import {
  Apple,
  Bot,
  Calculator,
  Dumbbell,
  LineChart,
  UtensilsCrossed,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent } from '@/components/ui/Card'

const FEATURES = [
  {
    icon: Bot,
    title: 'AI Nutrition Coach',
    description:
      'Ask questions in plain language and receive structured nutrition breakdowns tailored to your profile.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Personalized Meal Planner',
    description:
      'Organize breakfast, lunch, evening snacks, and dinner with clear macro counts and dietary filters.',
  },
  {
    icon: Dumbbell,
    title: 'AI Workout Planner',
    description:
      'Weekly training schedules with sets, reps, rest intervals, and beginner-to-advanced filtering.',
  },
  {
    icon: Calculator,
    title: 'Calorie & Macro Calculator',
    description:
      'Transparent daily energy, protein, carbohydrate, and fat targets based on your goals and activity.',
  },
  {
    icon: LineChart,
    title: 'Fitness Progress Tracking',
    description:
      'Visual charts for weight trends, calorie consistency, protein intake, and workout adherence.',
  },
  {
    icon: Apple,
    title: 'Intelligent Food Recommendations',
    description:
      'Searchable food library filtered by Vegetarian, Vegan, Eggetarian, and Non-vegetarian preferences.',
  },
]

const STEPS = [
  {
    step: '01',
    title: 'Create your fitness profile',
    description:
      'Share your goals, dietary preference, allergies, available workout days, and equipment.',
  },
  {
    step: '02',
    title: 'Get personalized nutrition and workout recommendations',
    description:
      'Review structured meal plans, macro targets, and weekly training routines aligned with your schedule.',
  },
  {
    step: '03',
    title: 'Track progress and improve consistently',
    description:
      'Log meals and completed exercises while monitoring your weekly trends in one clean dashboard.',
  },
]

export function FeaturesAndSteps() {
  return (
    <>
      {/* Features Grid */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="emerald" className="mb-3">
              Platform Capabilities
            </Badge>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#11382B] sm:text-4xl">
              Everything you need for sustainable health habits
            </h2>
            <p className="mt-3 text-base text-stone-600">
              Built with clarity and calm focus—no cluttered charts or generic gym templates.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon
              return (
                <Card
                  key={feature.title}
                  className="group border-stone-200/80 hover:border-emerald-300/80 hover:shadow-md"
                >
                  <CardContent className="p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#059669] transition-colors group-hover:bg-[#11382B] group-hover:text-[#A3E635]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[#11382B]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-stone-200/70 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-3">
              How It Works
            </Badge>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#11382B] sm:text-4xl">
              Three steps to a structured routine
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-6"
              >
                <span className="font-display text-3xl font-bold text-emerald-600/30">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#11382B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
