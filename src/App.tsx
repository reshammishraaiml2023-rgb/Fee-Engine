import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { AppProvider, useApp } from '@/context/AppContext'
import { LandingPage } from '@/pages/LandingPage'
import { LoginPage } from '@/pages/LoginPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { AICoachPage } from '@/pages/dashboard/AICoachPage'
import { FoodLibraryPage } from '@/pages/dashboard/FoodLibraryPage'
import { NutritionPlannerPage } from '@/pages/dashboard/NutritionPlannerPage'
import { OverviewPage } from '@/pages/dashboard/OverviewPage'
import { ProfilePage } from '@/pages/dashboard/ProfilePage'
import { ProgressTrackerPage } from '@/pages/dashboard/ProgressTrackerPage'
import { SettingsPage } from '@/pages/dashboard/SettingsPage'
import { WorkoutPlannerPage } from '@/pages/dashboard/WorkoutPlannerPage'

function ProtectedDashboard() {
  const { isAuthenticated, isAuthLoading } = useApp()
  const location = useLocation()

  if (isAuthLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-stone-500">
        Connecting to FitMind AI...
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <DashboardLayout />
}

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route path="/dashboard" element={<ProtectedDashboard />}>
            <Route index element={<OverviewPage />} />
            <Route path="coach" element={<AICoachPage />} />
            <Route path="nutrition" element={<NutritionPlannerPage />} />
            <Route path="workouts" element={<WorkoutPlannerPage />} />
            <Route path="foods" element={<FoodLibraryPage />} />
            <Route path="progress" element={<ProgressTrackerPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
