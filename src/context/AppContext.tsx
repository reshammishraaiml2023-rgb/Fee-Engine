import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { backendApi, USE_MOCK_API } from '@/services/apiClient'
import {
  INITIAL_CONVERSATIONS,
  INITIAL_MEALS,
  INITIAL_USER_PROFILE,
  INITIAL_WORKOUT_WEEK,
  PROGRESS_HISTORY,
  calculateMacroTargets,
} from '@/services/mockData'
import type {
  Conversation,
  FoodLibraryItem,
  MacroTargets,
  MealItem,
  MealSlotType,
  ProgressEntry,
  UserProfile,
  WorkoutDay,
} from '@/types'

interface AppContextValue {
  isAuthenticated: boolean
  isAuthLoading: boolean
  loginDemo: (email?: string, name?: string) => void
  loginWithProfile: (profile: UserProfile, token: string) => void
  logout: () => void
  profile: UserProfile
  updateProfile: (next: UserProfile) => void
  macroTargets: MacroTargets
  meals: MealItem[]
  toggleMealLogged: (mealId: string) => void
  addFoodToMeal: (food: FoodLibraryItem, slot: MealSlotType) => void
  workoutWeek: WorkoutDay[]
  toggleExerciseCompleted: (dayName: string, exerciseId: string) => void
  progressHistory: ProgressEntry[]
  conversations: Conversation[]
  activeConversationId: string
  setActiveConversationId: (id: string) => void
  setConversations: React.Dispatch<React.SetStateAction<Conversation[]>>
  createNewConversation: (initialTitle?: string) => string
  pendingCoachPrompt: string | null
  setPendingCoachPrompt: (prompt: string | null) => void
  resetDemoData: () => void
}

const AppContext = createContext<AppContextValue | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(USE_MOCK_API)
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(
    () => !USE_MOCK_API && Boolean(localStorage.getItem('fitmind_auth_token')),
  )
  const [profile, setProfile] = useState<UserProfile>(INITIAL_USER_PROFILE)
  const [meals, setMeals] = useState<MealItem[]>(INITIAL_MEALS)
  const [workoutWeek, setWorkoutWeek] = useState<WorkoutDay[]>(INITIAL_WORKOUT_WEEK)
  const [progressHistory] = useState<ProgressEntry[]>(PROGRESS_HISTORY)
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS)
  const [activeConversationId, setActiveConversationId] = useState<string>(
    INITIAL_CONVERSATIONS[0].id,
  )
  const [pendingCoachPrompt, setPendingCoachPrompt] = useState<string | null>(null)

  const macroTargets = useMemo(() => calculateMacroTargets(profile), [profile])

  useEffect(() => {
    if (USE_MOCK_API) return

    const token = localStorage.getItem('fitmind_auth_token')
    if (!token) return

    backendApi
      .getProfile()
      .then((savedProfile) => {
        setProfile(savedProfile)
        setIsAuthenticated(true)
      })
      .catch(() => {
        localStorage.removeItem('fitmind_auth_token')
        setIsAuthenticated(false)
      })
      .finally(() => setIsAuthLoading(false))
  }, [])

  const loginDemo = (email?: string, name?: string) => {
    if (email || name) {
      setProfile((prev) => ({
        ...prev,
        email: email || prev.email,
        name: name || prev.name,
      }))
    }
    setIsAuthenticated(true)
  }

  const loginWithProfile = (nextProfile: UserProfile, token: string) => {
    localStorage.setItem('fitmind_auth_token', token)
    setProfile(nextProfile)
    setIsAuthenticated(true)
  }

  const logout = () => {
    localStorage.removeItem('fitmind_auth_token')
    setIsAuthenticated(false)
  }

  const updateProfile = (next: UserProfile) => {
    setProfile(next)
  }

  const toggleMealLogged = (mealId: string) => {
    setMeals((prev) =>
      prev.map((m) => (m.id === mealId ? { ...m, logged: !m.logged } : m)),
    )
  }

  const addFoodToMeal = (food: FoodLibraryItem, slot: MealSlotType) => {
    const newMeal: MealItem = {
      id: `meal-${Date.now()}`,
      name: food.name,
      slot,
      serving: food.serving,
      calories: food.calories,
      proteinG: food.proteinG,
      carbsG: food.carbsG,
      fatsG: food.fatsG,
      imageUrl: food.imageUrl,
      dietTags: food.dietTags,
      logged: true,
    }
    setMeals((prev) => [...prev, newMeal])
  }

  const toggleExerciseCompleted = (dayName: string, exerciseId: string) => {
    setWorkoutWeek((prev) =>
      prev.map((day) =>
        day.day === dayName
          ? {
              ...day,
              exercises: day.exercises.map((ex) =>
                ex.id === exerciseId ? { ...ex, completed: !ex.completed } : ex,
              ),
            }
          : day,
      ),
    )
  }

  const createNewConversation = useCallback((initialTitle = 'New Coaching Session') => {
    const id = `conv-${Date.now()}`
    const next: Conversation = {
      id,
      title: initialTitle,
      updatedAt: 'Just now',
      messages: [],
    }
    setConversations((prev) => [next, ...prev])
    setActiveConversationId(id)
    return id
  }, [])

  const resetDemoData = () => {
    setProfile(INITIAL_USER_PROFILE)
    setMeals(INITIAL_MEALS)
    setWorkoutWeek(INITIAL_WORKOUT_WEEK)
    setConversations(INITIAL_CONVERSATIONS)
    setActiveConversationId(INITIAL_CONVERSATIONS[0].id)
  }

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        isAuthLoading,
        loginDemo,
        loginWithProfile,
        logout,
        profile,
        updateProfile,
        macroTargets,
        meals,
        toggleMealLogged,
        addFoodToMeal,
        workoutWeek,
        toggleExerciseCompleted,
        progressHistory,
        conversations,
        activeConversationId,
        setActiveConversationId,
        setConversations,
        createNewConversation,
        pendingCoachPrompt,
        setPendingCoachPrompt,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider')
  }
  return ctx
}
