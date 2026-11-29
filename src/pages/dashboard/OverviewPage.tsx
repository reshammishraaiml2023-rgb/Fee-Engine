import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Circle,
  Dumbbell,
  Flame,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Progress } from '@/components/ui/Progress'
import { useApp } from '@/context/AppContext'
import { RECENT_RECOMMENDATIONS } from '@/services/mockData'

export function OverviewPage() {
  const {
    profile,
    macroTargets,
    meals,
    toggleMealLogged,
    workoutWeek,
    toggleExerciseCompleted,
    progressHistory,
  } = useApp()

  const loggedMeals = meals.filter((m) => m.logged)
  const consumed = loggedMeals.reduce(
    (acc, m) => ({
      calories: acc.calories + m.calories,
      protein: acc.protein + m.proteinG,
      carbs: acc.carbs + m.carbsG,
      fats: acc.fats + m.fatsG,
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 },
  )

  const todayWorkout = workoutWeek[0]
  const completedExercises = todayWorkout.exercises.filter((e) => e.completed).length

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200/70 bg-gradient-to-r from-[#11382B] via-[#164837] to-[#059669] p-6 text-white shadow-sm sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-lime-300">
            <Sparkles className="h-3.5 w-3.5" />
            Current Goal: {profile.fitnessGoal}
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
            Welcome back, {profile.name.split(' ')[0]}
          </h1>
          <p className="mt-1 text-sm text-emerald-100">
            Here is your daily nutrition summary, scheduled training, and progress overview.
          </p>
        </div>

        <Link to="/dashboard/coach" className="shrink-0">
          <Button variant="lime" size="md">
            <Bot className="h-4 w-4" />
            Ask AI Coach
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      {/* Macro & Calorie KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-stone-500">Calories Consumed</span>
              <Flame className="h-4 w-4 text-[#059669]" />
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="font-display text-2xl font-bold text-[#11382B]">
                {consumed.calories}
              </span>
              <span className="text-xs text-stone-500">/ {macroTargets.calories} kcal</span>
            </div>
            <Progress value={consumed.calories} max={macroTargets.calories} className="mt-3" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-stone-500">Protein</span>
              <Badge variant="emerald">Target {macroTargets.proteinG}g</Badge>
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="font-display text-2xl font-bold text-[#11382B]">
                {consumed.protein}g
              </span>
              <span className="text-xs text-stone-500">consumed</span>
            </div>
            <Progress value={consumed.protein} max={macroTargets.proteinG} className="mt-3" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-stone-500">Carbohydrates</span>
              <Badge variant="outline">Target {macroTargets.carbsG}g</Badge>
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="font-display text-2xl font-bold text-[#11382B]">
                {consumed.carbs}g
              </span>
              <span className="text-xs text-stone-500">consumed</span>
            </div>
            <Progress
              value={consumed.carbs}
              max={macroTargets.carbsG}
              className="mt-3"
              indicatorClassName="from-emerald-500 to-lime-400"
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-stone-500">Fats</span>
              <Badge variant="outline">Target {macroTargets.fatsG}g</Badge>
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="font-display text-2xl font-bold text-[#11382B]">
                {consumed.fats}g
              </span>
              <span className="text-xs text-stone-500">consumed</span>
            </div>
            <Progress
              value={consumed.fats}
              max={macroTargets.fatsG}
              className="mt-3"
              indicatorClassName="from-teal-600 to-emerald-400"
            />
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Weekly Progress Chart */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Weekly Progress Trend</CardTitle>
              <CardDescription>Sample body weight (kg) &amp; consistency trajectory</CardDescription>
            </div>
            <Link to="/dashboard/progress">
              <Button variant="outline" size="sm">
                Full Analytics
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressHistory} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="overviewWeightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                  <YAxis
                    domain={['dataMin - 1', 'dataMax + 1']}
                    tick={{ fontSize: 12, fill: '#78716c' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #e7e5e4',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="weightKg"
                    name="Weight (kg)"
                    stroke="#059669"
                    strokeWidth={2.5}
                    fill="url(#overviewWeightGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent AI Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-[#059669]" />
              Recent AI Recommendations
            </CardTitle>
            <CardDescription>Sample contextual insights</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {RECENT_RECOMMENDATIONS.map((rec) => (
              <div
                key={rec.id}
                className="rounded-xl border border-stone-100 bg-[#FAF9F6] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="emerald">{rec.category}</Badge>
                  <span className="text-[11px] text-stone-400">{rec.timestamp}</span>
                </div>
                <p className="mt-2 text-sm font-semibold text-[#11382B]">{rec.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">{rec.summary}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Today's Workout & Meal Summary */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Today's Workout */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Dumbbell className="h-4 w-4 text-[#059669]" />
                Today&apos;s Workout: {todayWorkout.focus}
              </CardTitle>
              <CardDescription>
                {completedExercises} of {todayWorkout.exercises.length} exercises completed ·{' '}
                {todayWorkout.totalDurationMin} min
              </CardDescription>
            </div>
            <Link to="/dashboard/workouts">
              <Button variant="ghost" size="sm">
                View Plan
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {todayWorkout.exercises.map((ex) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => toggleExerciseCompleted(todayWorkout.day, ex.id)}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-stone-100 bg-[#FAF9F6] px-3.5 py-2.5 text-left transition-colors hover:border-emerald-200"
              >
                <div className="flex items-center gap-3">
                  {ex.completed ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-stone-300" />
                  )}
                  <div>
                    <p
                      className={
                        ex.completed
                          ? 'text-sm font-medium text-stone-400 line-through'
                          : 'text-sm font-medium text-[#1A202C]'
                      }
                    >
                      {ex.name}
                    </p>
                    <p className="text-xs text-stone-500">
                      {ex.sets} sets × {ex.reps} · Rest {ex.restSeconds}s
                    </p>
                  </div>
                </div>
                <Badge variant="outline">{ex.level}</Badge>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Today's Meal Summary */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <UtensilsCrossed className="h-4 w-4 text-[#059669]" />
                Today&apos;s Meal Summary
              </CardTitle>
              <CardDescription>Click any meal to toggle logged status</CardDescription>
            </div>
            <Link to="/dashboard/nutrition">
              <Button variant="ghost" size="sm">
                Nutrition Planner
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {meals.map((meal) => (
              <button
                key={meal.id}
                type="button"
                onClick={() => toggleMealLogged(meal.id)}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-stone-100 bg-[#FAF9F6] px-3.5 py-2.5 text-left transition-colors hover:border-emerald-200"
              >
                <div className="flex items-center gap-3">
                  {meal.logged ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-stone-300" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-[#1A202C]">{meal.name}</p>
                    <p className="text-xs text-stone-500">
                      {meal.slot} · {meal.calories} kcal · {meal.proteinG}g P
                    </p>
                  </div>
                </div>
                <Badge variant={meal.logged ? 'emerald' : 'outline'}>
                  {meal.logged ? 'Logged' : 'Planned'}
                </Badge>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
