import { Award, CheckCircle2, Flame, Scale, TrendingUp } from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Progress } from '@/components/ui/Progress'
import { useApp } from '@/context/AppContext'

export function ProgressTrackerPage() {
  const { profile, macroTargets, progressHistory } = useApp()

  const latest = progressHistory[progressHistory.length - 1]
  const first = progressHistory[0]
  const weightDelta = (latest.weightKg - first.weightKg).toFixed(1)
  const avgProtein = Math.round(
    progressHistory.reduce((s, p) => s + p.proteinG, 0) / progressHistory.length,
  )
  const totalWorkouts = progressHistory.reduce((s, p) => s + p.workoutsCompleted, 0)

  const goalDistance = Math.abs(profile.currentWeightKg - profile.targetWeightKg)
  const goalProgressPct = Math.max(15, Math.min(92, Math.round(100 - goalDistance * 10)))

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#11382B]">Progress Tracker</h1>
          <p className="text-sm text-stone-500">
            Track weight history, calorie adherence, protein intake, and workout consistency.
          </p>
        </div>
        <Badge variant="emerald">7-Week Sample History</Badge>
      </div>

      {/* Top KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between text-xs text-stone-500">
              <span>Current Weight</span>
              <Scale className="h-4 w-4 text-[#059669]" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-[#11382B]">
              {profile.currentWeightKg} kg
            </p>
            <p className="mt-1 text-xs text-emerald-700">
              {weightDelta} kg since {first.date}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between text-xs text-stone-500">
              <span>Avg Daily Protein</span>
              <TrendingUp className="h-4 w-4 text-[#059669]" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-[#11382B]">{avgProtein} g</p>
            <p className="mt-1 text-xs text-stone-500">Target: {macroTargets.proteinG} g / day</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between text-xs text-stone-500">
              <span>Avg Daily Calories</span>
              <Flame className="h-4 w-4 text-[#059669]" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-[#11382B]">
              {latest.calories} kcal
            </p>
            <p className="mt-1 text-xs text-stone-500">Target: {macroTargets.calories} kcal</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between text-xs text-stone-500">
              <span>Goal Progress</span>
              <Award className="h-4 w-4 text-[#059669]" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-[#11382B]">
              {goalProgressPct}%
            </p>
            <Progress value={goalProgressPct} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weight History */}
        <Card>
          <CardHeader>
            <CardTitle>Weight History (kg)</CardTitle>
            <CardDescription>Weekly body weight trend vs target ({profile.targetWeightKg} kg)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressHistory} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="weightArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                  <YAxis
                    domain={['dataMin - 0.8', 'dataMax + 0.8']}
                    tick={{ fontSize: 12, fill: '#78716c' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e7e5e4', fontSize: '12px' }} />
                  <Area
                    type="monotone"
                    dataKey="weightKg"
                    name="Weight (kg)"
                    stroke="#059669"
                    strokeWidth={2.5}
                    fill="url(#weightArea)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Calorie History */}
        <Card>
          <CardHeader>
            <CardTitle>Calorie History (kcal)</CardTitle>
            <CardDescription>Weekly average daily energy intake</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={progressHistory} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e7e5e4', fontSize: '12px' }} />
                  <Bar dataKey="calories" name="Calories (kcal)" fill="#11382B" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Protein Intake */}
        <Card>
          <CardHeader>
            <CardTitle>Protein Intake (g/day)</CardTitle>
            <CardDescription>Consistent upward protein adherence</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={progressHistory} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e7e5e4', fontSize: '12px' }} />
                  <Line
                    type="monotone"
                    dataKey="proteinG"
                    name="Protein (g)"
                    stroke="#10B981"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: '#11382B' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Workout Consistency */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Workout Consistency</span>
              <Badge variant="lime">
                <CheckCircle2 className="h-3 w-3" />
                {totalWorkouts} sessions in 7 weeks
              </Badge>
            </CardTitle>
            <CardDescription>Completed training sessions per week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={progressHistory} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e7e5e4', fontSize: '12px' }} />
                  <Bar
                    dataKey="workoutsCompleted"
                    name="Workouts"
                    fill="#A3E635"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
