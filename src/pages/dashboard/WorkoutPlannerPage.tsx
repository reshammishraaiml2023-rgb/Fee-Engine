import { Calendar, CheckCircle2, Circle, Clock, Dumbbell } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { useApp } from '@/context/AppContext'
import { cn } from '@/lib/utils'
import type { WorkoutExperience } from '@/types'

const LEVEL_FILTERS: Array<'All' | WorkoutExperience> = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
]

export function WorkoutPlannerPage() {
  const { workoutWeek, toggleExerciseCompleted } = useApp()
  const [selectedDay, setSelectedDay] = useState<string>(workoutWeek[0].day)
  const [levelFilter, setLevelFilter] = useState<'All' | WorkoutExperience>('All')

  const activeDay = useMemo(
    () => workoutWeek.find((d) => d.day === selectedDay) ?? workoutWeek[0],
    [workoutWeek, selectedDay],
  )

  const filteredExercises = useMemo(() => {
    if (levelFilter === 'All') return activeDay.exercises
    return activeDay.exercises.filter((ex) => ex.level === levelFilter)
  }, [activeDay, levelFilter])

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#11382B]">Workout Planner</h1>
          <p className="text-sm text-stone-500">
            Weekly training calendar, structured sets &amp; reps, and fitness-level filtering.
          </p>
        </div>

        {/* Fitness-level Filters */}
        <div className="flex flex-wrap gap-1.5">
          {LEVEL_FILTERS.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setLevelFilter(level)}
              className={cn(
                'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                levelFilter === level
                  ? 'bg-[#11382B] text-white'
                  : 'border border-stone-200 bg-white text-stone-600 hover:bg-stone-50',
              )}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Weekly Workout Calendar */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
        {workoutWeek.map((day) => {
          const doneCount = day.exercises.filter((e) => e.completed).length
          const isSelected = day.day === activeDay.day
          return (
            <button
              key={day.day}
              type="button"
              onClick={() => setSelectedDay(day.day)}
              className={cn(
                'flex cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-left transition-all',
                isSelected
                  ? 'border-[#059669] bg-emerald-50/70 ring-2 ring-emerald-500/15'
                  : 'border-stone-200 bg-white hover:border-emerald-200',
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-[#11382B]">
                  {day.shortDay}
                </span>
                <Calendar className="h-3.5 w-3.5 text-stone-400" />
              </div>
              <p className="mt-2 line-clamp-2 text-xs font-medium text-[#1A202C]">{day.focus}</p>
              <div className="mt-3 flex items-center justify-between text-[11px] text-stone-500">
                <span>{day.totalDurationMin}m</span>
                <span>
                  {doneCount}/{day.exercises.length}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Selected Day Exercises */}
      <Card>
        <CardHeader className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Dumbbell className="h-4 w-4 text-[#059669]" />
              {activeDay.day}: {activeDay.focus}
            </CardTitle>
            <CardDescription className="flex items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {activeDay.totalDurationMin} min total
              </span>
              <span>·</span>
              <span>Primary level: {activeDay.level}</span>
            </CardDescription>
          </div>
          <Badge variant={activeDay.isRestDay ? 'lime' : 'emerald'}>
            {activeDay.isRestDay ? 'Active Recovery' : 'Training Day'}
          </Badge>
        </CardHeader>

        <CardContent>
          {filteredExercises.length === 0 ? (
            <div className="rounded-xl border border-dashed border-stone-200 p-8 text-center text-sm text-stone-500">
              No {levelFilter} exercises scheduled for {activeDay.day}. Switch filter to
              &ldquo;All&rdquo; to view all exercises.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredExercises.map((ex) => (
                <div
                  key={ex.id}
                  onClick={() => toggleExerciseCompleted(activeDay.day, ex.id)}
                  className={cn(
                    'flex cursor-pointer flex-col justify-between rounded-2xl border p-4 transition-all',
                    ex.completed
                      ? 'border-emerald-200 bg-emerald-50/40'
                      : 'border-stone-200/80 bg-[#FAF9F6] hover:border-emerald-300',
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{ex.level}</Badge>
                        <span className="text-xs text-stone-500">{ex.muscleGroup}</span>
                      </div>
                      <h3
                        className={cn(
                          'mt-2 font-display text-base font-semibold text-[#11382B]',
                          ex.completed && 'line-through text-stone-400',
                        )}
                      >
                        {ex.name}
                      </h3>
                    </div>
                    {ex.completed ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#059669]" />
                    ) : (
                      <Circle className="h-5 w-5 shrink-0 text-stone-300" />
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2 border-t border-stone-200/60 pt-3 text-xs">
                    <div>
                      <p className="text-stone-400">Sets × Reps</p>
                      <p className="font-semibold text-[#1A202C]">
                        {ex.sets} × {ex.reps}
                      </p>
                    </div>
                    <div>
                      <p className="text-stone-400">Rest Time</p>
                      <p className="font-semibold text-[#1A202C]">
                        {ex.restSeconds > 0 ? `${ex.restSeconds} sec` : 'None'}
                      </p>
                    </div>
                    <div>
                      <p className="text-stone-400">Duration</p>
                      <p className="font-semibold text-[#1A202C]">{ex.durationMinutes} min</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
