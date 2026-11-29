import type { AIResponseBlock, ChatMessage, UserProfile } from '@/types'
import { calculateMacroTargets } from '@/services/mockData'

/**
 * Generates deterministic, realistic demo responses for the AI Coach UI.
 * Clearly labeled as local sample data until connected to the FastAPI `/api/agent/chat` endpoint.
 */
export function buildMockCoachReply(prompt: string, profile: UserProfile): ChatMessage {
  const lower = prompt.toLowerCase()
  const targets = calculateMacroTargets(profile)
  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  let content =
    `Here is a sample FitMind AI response tailored to your current profile (${profile.fitnessGoal}, ${profile.dietaryPreference}). Note: This is a local demo preview—live AI coaching runs through your FastAPI backend.`
  const blocks: AIResponseBlock[] = []

  if (lower.includes('protein') || lower.includes('macro')) {
    content = `Based on your current weight (${profile.currentWeightKg} kg) and goal (${profile.fitnessGoal}), here is an illustrative daily protein & macro breakdown:`
    blocks.push(
      {
        type: 'metric_grid',
        title: 'Recommended Daily Macro Split (Demo)',
        items: [
          { label: 'Protein', value: `${targets.proteinG} g`, subtext: '1.8 g/kg target' },
          { label: 'Carbohydrates', value: `${targets.carbsG} g`, subtext: 'Energy & recovery' },
          { label: 'Fats', value: `${targets.fatsG} g`, subtext: 'Hormonal & cell health' },
          { label: 'Total Energy', value: `${targets.calories} kcal`, subtext: profile.activityLevel },
        ],
      },
      {
        type: 'food_list',
        title: `Suggested ${profile.dietaryPreference} Protein Picks`,
        foods: [
          { name: 'Plain Greek Yogurt', serving: '200 g', protein: '20 g', calories: '146 kcal' },
          { name: 'Firm Tofu / Tempeh', serving: '180 g', protein: '21 g', calories: '190 kcal' },
          { name: 'Lentils + Quinoa Bowl', serving: '250 g', protein: '16 g', calories: '310 kcal' },
        ],
      },
    )
  } else if (lower.includes('vegetarian') || lower.includes('meal') || lower.includes('diet')) {
    content = `Here is a sample 1-day balanced meal plan aligned with ${profile.dietaryPreference} preferences (${targets.calories} kcal target):`
    blocks.push(
      {
        type: 'meal_plan',
        title: 'Sample Daily Meal Outline',
        meals: [
          {
            slot: 'Breakfast',
            name: 'Rolled Oats with Chia Seeds, Berries & Soy/Almond Milk',
            macros: '430 kcal · 18 g P · 58 g C · 13 g F',
          },
          {
            slot: 'Lunch',
            name: 'Herb Paneer / Tofu Quinoa Bowl with Roasted Broccoli',
            macros: '610 kcal · 36 g P · 62 g C · 22 g F',
          },
          {
            slot: 'Evening Snack',
            name: 'Roasted Chickpeas & Greek Yogurt Dip',
            macros: '260 kcal · 18 g P · 28 g C · 7 g F',
          },
          {
            slot: 'Dinner',
            name: 'Red Lentil Dal, Stir-Fried Greens & Brown Rice',
            macros: '540 kcal · 29 g P · 72 g C · 12 g F',
          },
        ],
      },
      {
        type: 'explanation',
        title: 'Nutrition Tips',
        points: [
          'Combine legumes with whole grains across the day to cover essential amino acids.',
          profile.foodAllergies.length > 0
            ? `Excluded listed allergens: ${profile.foodAllergies.join(', ')}.`
            : 'Adjust portion sizes to match your hunger and training volume.',
        ],
      },
    )
  } else if (lower.includes('calorie') || lower.includes('consume')) {
    content = `For a ${profile.age}-year-old at ${profile.heightCm} cm and ${profile.currentWeightKg} kg (${profile.activityLevel}), here is an illustrative energy estimate:`
    blocks.push(
      {
        type: 'metric_grid',
        title: 'Energy Balance Overview (Illustrative)',
        items: [
          { label: 'Estimated Target', value: `${targets.calories} kcal`, subtext: profile.fitnessGoal },
          { label: 'Protein Floor', value: `${targets.proteinG} g`, subtext: 'Supports lean mass' },
          { label: 'Hydration Cue', value: '2.5–3.0 L', subtext: 'Water throughout day' },
          { label: 'Weekly Check-in', value: '7-day avg', subtext: 'Avoid daily scale noise' },
        ],
      },
      {
        type: 'explanation',
        title: 'Important Context',
        points: [
          'Equations provide a starting baseline; individual metabolism varies.',
          'FitMind AI does not prescribe medical diets or extreme calorie deficits.',
        ],
      },
    )
  } else if (lower.includes('workout') || lower.includes('routine') || lower.includes('exercise')) {
    content = `Here is a sample ${profile.workoutExperience.toLowerCase()} full-body session designed for ${profile.equipmentAvailability}:`
    blocks.push(
      {
        type: 'workout_table',
        title: 'Sample 45-Minute Strength Session',
        exercises: [
          { name: 'Goblet Squat', setsReps: '3 × 10–12', rest: '90 sec' },
          { name: 'Dumbbell Chest Press', setsReps: '3 × 10–12', rest: '75 sec' },
          { name: 'Single-Arm Dumbbell Row', setsReps: '3 × 10 / side', rest: '75 sec' },
          { name: 'Romanian Deadlift', setsReps: '3 × 10', rest: '90 sec' },
          { name: 'Dead Bug Core Hold', setsReps: '3 × 10 / side', rest: '45 sec' },
        ],
      },
      {
        type: 'explanation',
        title: 'Form & Progression',
        points: [
          'Warm up with 5 minutes of light cardio and dynamic joint mobility.',
          'Keep 1–2 repetitions in reserve (RIR) on each working set.',
        ],
      },
    )
  } else {
    blocks.push({
      type: 'explanation',
      title: 'How FitMind AI Can Help',
      points: [
        `Your current goal is set to "${profile.fitnessGoal}" with ${profile.availableWorkoutDays} workout days/week.`,
        'Try asking: "Calculate my daily protein", "Create a vegetarian diet plan", or "Build a beginner workout routine".',
      ],
    })
  }

  return {
    id: `msg-${Date.now()}`,
    role: 'assistant',
    content,
    timestamp: now,
    blocks,
  }
}
