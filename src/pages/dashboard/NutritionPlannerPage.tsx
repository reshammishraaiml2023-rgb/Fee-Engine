import { CheckCircle2, Circle, Plus, Search, UtensilsCrossed } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input, Select } from '@/components/ui/Input'
import { Progress } from '@/components/ui/Progress'
import { useApp } from '@/context/AppContext'
import { FOOD_LIBRARY } from '@/services/mockData'
import type { MealSlotType } from '@/types'

const MEAL_SLOTS: MealSlotType[] = ['Breakfast', 'Lunch', 'Evening Snacks', 'Dinner']

export function NutritionPlannerPage() {
  const { macroTargets, meals, toggleMealLogged, addFoodToMeal } = useApp()
  const [foodQuery, setFoodQuery] = useState('')
  const [selectedSlot, setSelectedSlot] = useState<MealSlotType>('Lunch')

  const totals = useMemo(
    () =>
      meals
        .filter((m) => m.logged)
        .reduce(
          (acc, m) => ({
            calories: acc.calories + m.calories,
            protein: acc.protein + m.proteinG,
            carbs: acc.carbs + m.carbsG,
            fats: acc.fats + m.fatsG,
          }),
          { calories: 0, protein: 0, carbs: 0, fats: 0 },
        ),
    [meals],
  )

  const searchResults = useMemo(() => {
    const q = foodQuery.trim().toLowerCase()
    if (!q) return FOOD_LIBRARY.slice(0, 4)
    return FOOD_LIBRARY.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.dietTags.some((t) => t.toLowerCase().includes(q)),
    )
  }, [foodQuery])

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#11382B]">Nutrition Planner</h1>
          <p className="text-sm text-stone-500">
            Daily macro targets, structured meal slots, and quick food search.
          </p>
        </div>
        <Badge variant="emerald">Daily Target: {macroTargets.calories} kcal</Badge>
      </div>

      {/* Daily Nutrition Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UtensilsCrossed className="h-4 w-4 text-[#059669]" />
            Daily Nutrition Summary
          </CardTitle>
          <CardDescription>
            Calculated from logged meals below (click any meal card to toggle logged state)
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-stone-100 bg-[#FAF9F6] p-4">
            <div className="flex justify-between text-xs text-stone-500">
              <span>Calories</span>
              <span>Target {macroTargets.calories} kcal</span>
            </div>
            <p className="mt-1 font-display text-xl font-bold text-[#11382B]">
              {totals.calories} kcal
            </p>
            <Progress value={totals.calories} max={macroTargets.calories} className="mt-2.5" />
          </div>
          <div className="rounded-xl border border-stone-100 bg-[#FAF9F6] p-4">
            <div className="flex justify-between text-xs text-stone-500">
              <span>Protein</span>
              <span>Target {macroTargets.proteinG} g</span>
            </div>
            <p className="mt-1 font-display text-xl font-bold text-[#11382B]">{totals.protein} g</p>
            <Progress value={totals.protein} max={macroTargets.proteinG} className="mt-2.5" />
          </div>
          <div className="rounded-xl border border-stone-100 bg-[#FAF9F6] p-4">
            <div className="flex justify-between text-xs text-stone-500">
              <span>Carbohydrates</span>
              <span>Target {macroTargets.carbsG} g</span>
            </div>
            <p className="mt-1 font-display text-xl font-bold text-[#11382B]">{totals.carbs} g</p>
            <Progress
              value={totals.carbs}
              max={macroTargets.carbsG}
              className="mt-2.5"
              indicatorClassName="from-emerald-500 to-lime-400"
            />
          </div>
          <div className="rounded-xl border border-stone-100 bg-[#FAF9F6] p-4">
            <div className="flex justify-between text-xs text-stone-500">
              <span>Fats</span>
              <span>Target {macroTargets.fatsG} g</span>
            </div>
            <p className="mt-1 font-display text-xl font-bold text-[#11382B]">{totals.fats} g</p>
            <Progress
              value={totals.fats}
              max={macroTargets.fatsG}
              className="mt-2.5"
              indicatorClassName="from-teal-600 to-emerald-400"
            />
          </div>
        </CardContent>
      </Card>

      {/* Food Search Interface */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Food Search &amp; Add</CardTitle>
          <CardDescription>Search foods and add them to any meal slot</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-stone-400" />
              <Input
                value={foodQuery}
                onChange={(e) => setFoodQuery(e.target.value)}
                placeholder="Search foods (e.g. Greek Yogurt, Tofu, Oats, Chicken)..."
                className="pl-10"
              />
            </div>
            <Select
              value={selectedSlot}
              onChange={(e) => setSelectedSlot(e.target.value as MealSlotType)}
              className="sm:w-48"
              aria-label="Target meal slot"
            >
              {MEAL_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  Add to: {slot}
                </option>
              ))}
            </Select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {searchResults.map((food) => (
              <div
                key={food.id}
                className="flex flex-col justify-between rounded-xl border border-stone-200/80 bg-[#FAF9F6] p-3"
              >
                <div>
                  <p className="text-sm font-semibold text-[#11382B]">{food.name}</p>
                  <p className="text-xs text-stone-500">
                    {food.serving} · {food.calories} kcal
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#059669]">
                    {food.proteinG}g P · {food.carbsG}g C · {food.fatsG}g F
                  </p>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-3 w-full"
                  onClick={() => addFoodToMeal(food, selectedSlot)}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to {selectedSlot}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Meal Sections */}
      <div className="grid gap-6 md:grid-cols-2">
        {MEAL_SLOTS.map((slot) => {
          const slotMeals = meals.filter((m) => m.slot === slot)
          return (
            <Card key={slot}>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>{slot}</CardTitle>
                  <CardDescription>
                    {slotMeals.reduce((sum, m) => sum + m.calories, 0)} kcal planned
                  </CardDescription>
                </div>
                <Badge variant="outline">{slotMeals.length} items</Badge>
              </CardHeader>
              <CardContent className="space-y-3">
                {slotMeals.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-stone-200 p-4 text-center text-xs text-stone-400">
                    No meals in {slot} yet. Use the search bar above to add one.
                  </p>
                ) : (
                  slotMeals.map((meal) => (
                    <div
                      key={meal.id}
                      onClick={() => toggleMealLogged(meal.id)}
                      className="flex cursor-pointer items-center gap-3.5 rounded-xl border border-stone-200/80 bg-[#FAF9F6] p-3 transition-all hover:border-emerald-300"
                    >
                      <img
                        src={meal.imageUrl}
                        alt={meal.name}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover bg-stone-200"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate text-sm font-semibold text-[#11382B]">
                            {meal.name}
                          </p>
                          {meal.logged ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                          ) : (
                            <Circle className="h-4 w-4 shrink-0 text-stone-300" />
                          )}
                        </div>
                        <p className="text-xs text-stone-500">Serving: {meal.serving}</p>
                        <div className="mt-1.5 flex flex-wrap gap-2 text-[11px] font-medium">
                          <span className="rounded-md bg-white px-2 py-0.5 text-[#11382B] border border-stone-200">
                            {meal.calories} kcal
                          </span>
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[#059669]">
                            {meal.proteinG}g P
                          </span>
                          <span className="rounded-md bg-stone-100 px-2 py-0.5 text-stone-700">
                            {meal.carbsG}g C
                          </span>
                          <span className="rounded-md bg-stone-100 px-2 py-0.5 text-stone-700">
                            {meal.fatsG}g F
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
