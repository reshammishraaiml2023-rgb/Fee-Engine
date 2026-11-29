import { AlertCircle, CheckCircle2, Save } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input, Select } from '@/components/ui/Input'
import { useApp } from '@/context/AppContext'
import type {
  ActivityLevel,
  DietaryPreference,
  FitnessGoal,
  UserProfile,
  WorkoutExperience,
} from '@/types'

const FITNESS_GOALS: FitnessGoal[] = [
  'Weight loss',
  'Weight gain',
  'Muscle building',
  'General fitness',
  'Maintaining weight',
]

const ACTIVITY_LEVELS: ActivityLevel[] = [
  'Sedentary',
  'Lightly active',
  'Moderately active',
  'Very active',
  'Athlete',
]

const DIET_PREFERENCES: DietaryPreference[] = [
  'Vegetarian',
  'Vegan',
  'Eggetarian',
  'Non-vegetarian',
]

const EXPERIENCE_LEVELS: WorkoutExperience[] = ['Beginner', 'Intermediate', 'Advanced']

export function ProfilePage() {
  const { profile, updateProfile, macroTargets } = useApp()
  const [form, setForm] = useState<UserProfile>(profile)
  const [allergiesText, setAllergiesText] = useState(profile.foodAllergies.join(', '))
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('Name is required.')
      return
    }
    if (form.age < 14 || form.age > 100) {
      setError('Please enter a valid age between 14 and 100 years.')
      return
    }
    if (form.heightCm < 110 || form.heightCm > 240) {
      setError('Please enter height between 110 cm and 240 cm.')
      return
    }
    if (form.currentWeightKg < 30 || form.currentWeightKg > 250 || form.targetWeightKg < 30 || form.targetWeightKg > 250) {
      setError('Please enter valid weights between 30 kg and 250 kg.')
      return
    }
    if (form.availableWorkoutDays < 1 || form.availableWorkoutDays > 7) {
      setError('Available workout days must be between 1 and 7.')
      return
    }

    setError('')
    const parsedAllergies = allergiesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    updateProfile({
      ...form,
      name: form.name.trim(),
      foodAllergies: parsedAllergies,
    })
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#11382B]">
            My Profile &amp; Onboarding
          </h1>
          <p className="text-sm text-stone-500">
            Update your metrics, dietary preference, and training availability.
          </p>
        </div>
        <Badge variant="emerald">Estimated Target: {macroTargets.calories} kcal/day</Badge>
      </div>

      {/* Non-medical wellness notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-900">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <p>
          FitMind AI uses your profile to display illustrative wellness and fitness estimates. It
          does not assume medical conditions or automatically prescribe clinical calorie deficits.
          Consult a qualified healthcare professional before starting a new nutrition or exercise
          regimen.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Personal &amp; Fitness Details</CardTitle>
            <CardDescription>All measurements use metric units (cm, kg, years)</CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                {error}
              </div>
            )}

            {saved && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                Profile saved and macro targets updated.
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">Full Name</label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Age (years)
                </label>
                <Input
                  type="number"
                  min={14}
                  max={100}
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Height (cm)
                </label>
                <Input
                  type="number"
                  min={110}
                  max={240}
                  value={form.heightCm}
                  onChange={(e) => setForm({ ...form, heightCm: Number(e.target.value) })}
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Current Weight (kg)
                </label>
                <Input
                  type="number"
                  step="0.1"
                  min={30}
                  max={250}
                  value={form.currentWeightKg}
                  onChange={(e) => setForm({ ...form, currentWeightKg: Number(e.target.value) })}
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Target Weight (kg)
                </label>
                <Input
                  type="number"
                  step="0.1"
                  min={30}
                  max={250}
                  value={form.targetWeightKg}
                  onChange={(e) => setForm({ ...form, targetWeightKg: Number(e.target.value) })}
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Fitness Goal
                </label>
                <Select
                  value={form.fitnessGoal}
                  onChange={(e) =>
                    setForm({ ...form, fitnessGoal: e.target.value as FitnessGoal })
                  }
                >
                  {FITNESS_GOALS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </Select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Activity Level
                </label>
                <Select
                  value={form.activityLevel}
                  onChange={(e) =>
                    setForm({ ...form, activityLevel: e.target.value as ActivityLevel })
                  }
                >
                  {ACTIVITY_LEVELS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Dietary Preference
                </label>
                <Select
                  value={form.dietaryPreference}
                  onChange={(e) =>
                    setForm({ ...form, dietaryPreference: e.target.value as DietaryPreference })
                  }
                >
                  {DIET_PREFERENCES.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </Select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Workout Experience
                </label>
                <Select
                  value={form.workoutExperience}
                  onChange={(e) =>
                    setForm({ ...form, workoutExperience: e.target.value as WorkoutExperience })
                  }
                >
                  {EXPERIENCE_LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Available Workout Days (per week)
                </label>
                <Input
                  type="number"
                  min={1}
                  max={7}
                  value={form.availableWorkoutDays}
                  onChange={(e) =>
                    setForm({ ...form, availableWorkoutDays: Number(e.target.value) })
                  }
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Food Allergies (comma-separated, optional)
                </label>
                <Input
                  value={allergiesText}
                  onChange={(e) => setAllergiesText(e.target.value)}
                  placeholder="e.g. Peanuts, Shellfish, Lactose"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Equipment Availability
                </label>
                <Input
                  value={form.equipmentAvailability}
                  onChange={(e) => setForm({ ...form, equipmentAvailability: e.target.value })}
                  placeholder="e.g. Full gym, Dumbbells at home, Bodyweight only"
                />
              </div>
            </div>

            <div className="flex justify-end border-t border-stone-100 pt-4">
              <Button type="submit" size="md">
                <Save className="h-4 w-4" />
                Save Profile
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}
