export type FitnessGoal =
  | 'Weight loss'
  | 'Weight gain'
  | 'Muscle building'
  | 'General fitness'
  | 'Maintaining weight'

export type ActivityLevel =
  | 'Sedentary'
  | 'Lightly active'
  | 'Moderately active'
  | 'Very active'
  | 'Athlete'

export type DietaryPreference =
  | 'Vegetarian'
  | 'Vegan'
  | 'Eggetarian'
  | 'Non-vegetarian'

export type WorkoutExperience = 'Beginner' | 'Intermediate' | 'Advanced'

export interface UserProfile {
  name: string
  email: string
  age: number
  heightCm: number
  currentWeightKg: number
  targetWeightKg: number
  fitnessGoal: FitnessGoal
  activityLevel: ActivityLevel
  dietaryPreference: DietaryPreference
  foodAllergies: string[]
  workoutExperience: WorkoutExperience
  availableWorkoutDays: number
  equipmentAvailability: string
}

export interface MacroTargets {
  calories: number
  proteinG: number
  carbsG: number
  fatsG: number
}

export type MealSlotType = 'Breakfast' | 'Lunch' | 'Evening Snacks' | 'Dinner'

export interface MealItem {
  id: string
  name: string
  slot: MealSlotType
  serving: string
  calories: number
  proteinG: number
  carbsG: number
  fatsG: number
  imageUrl: string
  dietTags: DietaryPreference[]
  logged: boolean
}

export interface FoodLibraryItem {
  id: string
  name: string
  category: 'Protein' | 'Complex Carbs' | 'Healthy Fats' | 'Vegetables' | 'Balanced Meal'
  serving: string
  calories: number
  proteinG: number
  carbsG: number
  fatsG: number
  dietTags: DietaryPreference[]
  imageUrl: string
  highlight: string
}

export interface WorkoutExercise {
  id: string
  name: string
  muscleGroup: string
  sets: number
  reps: string
  restSeconds: number
  durationMinutes: number
  level: WorkoutExperience
  equipment: string
  completed: boolean
}

export interface WorkoutDay {
  day: string
  shortDay: string
  focus: string
  totalDurationMin: number
  level: WorkoutExperience
  isRestDay?: boolean
  exercises: WorkoutExercise[]
}

export interface ProgressEntry {
  date: string
  weightKg: number
  calories: number
  proteinG: number
  workoutsCompleted: number
}

/** Structured AI response blocks for rich ChatGPT-like rendering */
export type AIResponseBlock =
  | {
      type: 'metric_grid'
      title: string
      items: Array<{ label: string; value: string; subtext?: string }>
    }
  | {
      type: 'food_list'
      title: string
      foods: Array<{ name: string; serving: string; protein: string; calories: string }>
    }
  | {
      type: 'meal_plan'
      title: string
      meals: Array<{ slot: string; name: string; macros: string }>
    }
  | {
      type: 'workout_table'
      title: string
      exercises: Array<{ name: string; setsReps: string; rest: string }>
    }
  | {
      type: 'explanation'
      title: string
      points: string[]
    }

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  blocks?: AIResponseBlock[]
  isStreaming?: boolean
}

export interface Conversation {
  id: string
  title: string
  updatedAt: string
  messages: ChatMessage[]
}

export interface AIRecommendation {
  id: string
  category: 'Nutrition' | 'Workout' | 'Recovery'
  title: string
  summary: string
  timestamp: string
}
