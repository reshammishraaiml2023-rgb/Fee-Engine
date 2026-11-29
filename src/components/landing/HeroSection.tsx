import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Dumbbell,
  Flame,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Progress } from '@/components/ui/Progress'
import { useApp } from '@/context/AppContext'

const SUGGESTION_CHIPS = [
  'Calculate my daily protein.',
  'Create a vegetarian diet plan.',
  'How many calories should I consume?',
  'Build a beginner workout routine.',
]

const PREVIEW_CHART_DATA = [
  { day: 'Mon', kcal: 2320 },
  { day: 'Tue', kcal: 2440 },
  { day: 'Wed', kcal: 2290 },
  { day: 'Thu', kcal: 2490 },
  { day: 'Fri', kcal: 2410 },
  { day: 'Sat', kcal: 2520 },
  { day: 'Sun', kcal: 2450 },
]

export function HeroSection() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { setPendingCoachPrompt } = useApp()

  const handleAsk = (promptText: string) => {
    const trimmed = promptText.trim()
    setPendingCoachPrompt(trimmed || 'Calculate my daily protein.')
    navigate('/dashboard/coach')
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    handleAsk(query)
  }

  return (
    <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28">
      {/* Subtle Emerald-to-Mint ambient gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -z-10 h-[440px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-emerald-200/40 via-teal-100/35 to-lime-200/30 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge variant="emerald" className="mb-5 px-3 py-1 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5 text-[#059669]" />
            Intelligent AI Nutrition &amp; Training Workspace
          </Badge>

          <h1 className="font-display text-4xl font-bold tracking-tight text-[#11382B] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
            Your Personal AI Nutrition &amp; Fitness Coach
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
            Understand your body, optimize your nutrition, and build healthier habits with an
            intelligent AI fitness companion.
          </p>

          {/* Command-Search Interface */}
          <form onSubmit={onSubmit} className="mx-auto mt-9 max-w-2xl">
            <div className="group relative flex items-center rounded-2xl border border-stone-200/90 bg-white p-2 shadow-[0_12px_36px_-12px_rgba(17,56,43,0.14)] transition-all focus-within:border-[#059669] focus-within:ring-4 focus-within:ring-emerald-500/10">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#059669]">
                <Search className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask anything about nutrition, protein, calories or workouts..."
                aria-label="Ask FitMind AI"
                className="w-full bg-transparent px-3.5 text-sm text-[#1A202C] placeholder:text-stone-400 focus:outline-none sm:text-base"
              />
              <Button type="submit" size="md" className="shrink-0 rounded-xl px-4">
                Ask Coach
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </form>

          {/* Suggestion Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {SUGGESTION_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleAsk(chip)}
                className="cursor-pointer rounded-full border border-stone-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-stone-700 shadow-2xs transition-all hover:border-emerald-300 hover:bg-emerald-50/70 hover:text-[#11382B]"
              >
                {chip}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Cloud SaaS Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mx-auto mt-14 max-w-5xl rounded-3xl border border-stone-200/80 bg-white/95 p-3 shadow-[0_24px_64px_-20px_rgba(17,56,43,0.16)] sm:p-5"
        >
          {/* Window Chrome */}
          <div className="mb-4 flex items-center justify-between border-b border-stone-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-stone-200" />
              <span className="h-2.5 w-2.5 rounded-full bg-stone-200" />
              <span className="h-2.5 w-2.5 rounded-full bg-stone-200" />
              <span className="ml-2 text-xs font-medium text-stone-400">
                FitMind AI Workspace · Sample Dashboard Preview
              </span>
            </div>
            <Badge variant="lime" className="text-[11px]">
              Goal: Muscle Building
            </Badge>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {/* Macro Summary Card */}
            <div className="rounded-2xl border border-stone-100 bg-[#FAF9F6] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-stone-500">Daily Nutrition</span>
                <Flame className="h-4 w-4 text-[#059669]" />
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="font-display text-2xl font-bold text-[#11382B]">1,840</span>
                <span className="text-xs text-stone-500">/ 2,650 kcal</span>
              </div>
              <div className="mt-4 space-y-2.5">
                <div>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-stone-600">Protein</span>
                    <span className="font-medium text-[#11382B]">112 / 141 g</span>
                  </div>
                  <Progress value={112} max={141} />
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-stone-600">Carbs</span>
                    <span className="font-medium text-[#11382B]">198 / 342 g</span>
                  </div>
                  <Progress value={198} max={342} indicatorClassName="from-emerald-600 to-lime-400" />
                </div>
              </div>
            </div>

            {/* Weekly Adherence Chart */}
            <div className="rounded-2xl border border-stone-100 bg-[#FAF9F6] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-stone-500">7-Day Intake Trend</span>
                <TrendingUp className="h-4 w-4 text-[#059669]" />
              </div>
              <div className="mt-2 h-28 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={PREVIEW_CHART_DATA}>
                    <defs>
                      <linearGradient id="heroEmerald" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="day"
                      tick={{ fontSize: 10, fill: '#78716c' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '10px',
                        border: '1px solid #e7e5e4',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="kcal"
                      stroke="#059669"
                      strokeWidth={2}
                      fill="url(#heroEmerald)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* AI Coach + Today's Session */}
            <div className="flex flex-col justify-between rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-[#11382B] to-[#0B291F] p-4 text-white">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-lime-300">
                  <Dumbbell className="h-3.5 w-3.5" />
                  Today&apos;s Coaching Focus
                </div>
                <p className="mt-2 text-sm font-medium leading-snug text-white/95">
                  Upper Body Push &amp; Core (48 min) — pair post-workout with 30 g protein.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-emerald-100">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#A3E635]" />2 of 5 sets logged
                </span>
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className="cursor-pointer font-semibold text-[#A3E635] hover:underline"
                >
                  Open App →
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
