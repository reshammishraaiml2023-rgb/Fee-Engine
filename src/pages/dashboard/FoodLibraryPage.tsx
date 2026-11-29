import { Check, Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { Input, Select } from '@/components/ui/Input'
import { useApp } from '@/context/AppContext'
import { cn } from '@/lib/utils'
import { FOOD_LIBRARY } from '@/services/mockData'
import type { DietaryPreference, MealSlotType } from '@/types'

const DIET_FILTERS: Array<'All' | DietaryPreference> = [
  'All',
  'Vegetarian',
  'Vegan',
  'Eggetarian',
  'Non-vegetarian',
]

export function FoodLibraryPage() {
  const { addFoodToMeal } = useApp()
  const [query, setQuery] = useState('')
  const [dietFilter, setDietFilter] = useState<'All' | DietaryPreference>('All')
  const [targetSlot, setTargetSlot] = useState<MealSlotType>('Lunch')
  const [addedId, setAddedId] = useState<string | null>(null)

  const filteredFoods = useMemo(() => {
    const q = query.trim().toLowerCase()
    return FOOD_LIBRARY.filter((item) => {
      const matchesDiet = dietFilter === 'All' || item.dietTags.includes(dietFilter)
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.highlight.toLowerCase().includes(q)
      return matchesDiet && matchesQuery
    })
  }, [query, dietFilter])

  const handleAdd = (foodId: string) => {
    const food = FOOD_LIBRARY.find((f) => f.id === foodId)
    if (!food) return
    addFoodToMeal(food, targetSlot)
    setAddedId(foodId)
    window.setTimeout(() => setAddedId(null), 1400)
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#11382B]">Food Library</h1>
          <p className="text-sm text-stone-500">
            Browse nutrient-dense foods and add them directly to your Nutrition Planner.
          </p>
        </div>

        <Select
          value={targetSlot}
          onChange={(e) => setTargetSlot(e.target.value as MealSlotType)}
          className="sm:w-52"
          aria-label="Target meal slot"
        >
          <option value="Breakfast">Add to: Breakfast</option>
          <option value="Lunch">Add to: Lunch</option>
          <option value="Evening Snacks">Add to: Evening Snacks</option>
          <option value="Dinner">Add to: Dinner</option>
        </Select>
      </div>

      {/* Search & Diet Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-stone-200/80 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-stone-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by food name, macro category, or benefit..."
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DIET_FILTERS.map((diet) => (
            <button
              key={diet}
              type="button"
              onClick={() => setDietFilter(diet)}
              className={cn(
                'cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                dietFilter === diet
                  ? 'bg-[#11382B] text-white'
                  : 'border border-stone-200 bg-[#FAF9F6] text-stone-600 hover:bg-stone-100',
              )}
            >
              {diet}
            </button>
          ))}
        </div>
      </div>

      {/* Food Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filteredFoods.map((food) => {
          const justAdded = addedId === food.id
          return (
            <Card key={food.id} className="overflow-hidden flex flex-col justify-between">
              <div>
                <img
                  src={food.imageUrl}
                  alt={food.name}
                  className="h-36 w-full object-cover bg-stone-100"
                />
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="emerald">{food.category}</Badge>
                    <span className="text-xs font-medium text-stone-500">{food.serving}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-semibold text-[#11382B]">
                    {food.name}
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">{food.highlight}</p>

                  <div className="mt-3 grid grid-cols-4 gap-1 rounded-xl bg-[#FAF9F6] p-2 text-center text-[11px]">
                    <div>
                      <p className="text-stone-400">Kcal</p>
                      <p className="font-semibold text-[#11382B]">{food.calories}</p>
                    </div>
                    <div>
                      <p className="text-stone-400">Pro</p>
                      <p className="font-semibold text-[#059669]">{food.proteinG}g</p>
                    </div>
                    <div>
                      <p className="text-stone-400">Carb</p>
                      <p className="font-semibold text-[#1A202C]">{food.carbsG}g</p>
                    </div>
                    <div>
                      <p className="text-stone-400">Fat</p>
                      <p className="font-semibold text-[#1A202C]">{food.fatsG}g</p>
                    </div>
                  </div>
                </CardContent>
              </div>

              <div className="px-4 pb-4">
                <Button
                  variant={justAdded ? 'lime' : 'secondary'}
                  size="sm"
                  className="w-full"
                  onClick={() => handleAdd(food.id)}
                >
                  {justAdded ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Added to {targetSlot}
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" />
                      Add to {targetSlot}
                    </>
                  )}
                </Button>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
