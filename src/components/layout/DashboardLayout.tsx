import {
  Apple,
  Bot,
  Dumbbell,
  LayoutDashboard,
  LineChart,
  LogOut,
  Menu,
  Settings,
  UserCircle2,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { BrandLogo } from '@/components/BrandLogo'
import { Badge } from '@/components/ui/Badge'
import { useApp } from '@/context/AppContext'
import { cn } from '@/lib/utils'

const SIDEBAR_ITEMS = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'AI Coach', to: '/dashboard/coach', icon: Bot },
  { label: 'Nutrition Planner', to: '/dashboard/nutrition', icon: UtensilsCrossed },
  { label: 'Workout Planner', to: '/dashboard/workouts', icon: Dumbbell },
  { label: 'Food Library', to: '/dashboard/foods', icon: Apple },
  { label: 'Progress Tracker', to: '/dashboard/progress', icon: LineChart },
  { label: 'My Profile', to: '/dashboard/profile', icon: UserCircle2 },
  { label: 'Settings', to: '/dashboard/settings', icon: Settings },
]

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { profile, logout } = useApp()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="mb-6 flex items-center justify-between px-2">
          <Link to="/" onClick={() => setSidebarOpen(false)}>
            <BrandLogo />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="space-y-1" aria-label="Dashboard Sidebar">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                    isActive
                      ? 'bg-[#11382B] text-white shadow-xs'
                      : 'text-stone-600 hover:bg-emerald-50/70 hover:text-[#11382B]',
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-stone-200/80 pt-4">
        <div className="rounded-xl bg-[#FAF9F6] p-3 border border-stone-200/70">
          <div className="flex items-center justify-between">
            <span className="truncate text-xs font-semibold text-[#11382B]">{profile.name}</span>
            <Badge variant="lime" className="text-[10px]">
              Demo
            </Badge>
          </div>
          <p className="mt-0.5 truncate text-[11px] text-stone-500">{profile.fitnessGoal}</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-[#1A202C]"
        >
          <LogOut className="h-4 w-4" />
          <span>Back to Landing</span>
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-[#FAF9F6] text-[#1A202C]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-stone-200/80 bg-white lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{navContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-68 max-w-[82vw] bg-white shadow-xl">
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-stone-200/70 bg-[#FAF9F6]/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="text-xs font-medium text-stone-500 sm:text-sm">
              FitMind AI Workspace
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Badge variant="emerald" className="hidden sm:inline-flex">
              Goal: {profile.fitnessGoal}
            </Badge>
            <Badge variant="outline" className="text-[11px] text-stone-500">
              Sample Data Mode
            </Badge>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
