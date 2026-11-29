import { RefreshCw, Server, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { useApp } from '@/context/AppContext'
import { USE_MOCK_API } from '@/services/apiClient'

export function SettingsPage() {
  const { resetDemoData } = useApp()
  const [resetDone, setResetDone] = useState(false)

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

  const handleReset = () => {
    resetDemoData()
    setResetDone(true)
    window.setTimeout(() => setResetDone(false), 2000)
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#11382B]">Settings</h1>
        <p className="text-sm text-stone-500">
          Backend API configuration, demo data controls, and privacy notice.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="h-4 w-4 text-[#059669]" />
            FastAPI Backend Integration
          </CardTitle>
          <CardDescription>
            All AI coaching requests route through your Python FastAPI backend—never directly from
            the browser.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 bg-[#FAF9F6] p-3.5">
            <div>
              <p className="text-xs font-medium text-stone-500">Configured API Base URL</p>
              <code className="text-xs font-semibold text-[#11382B]">{apiBaseUrl}</code>
            </div>
            <Badge variant={USE_MOCK_API ? 'lime' : 'emerald'}>
              {USE_MOCK_API ? 'Local Sample Data Mode' : 'Live Backend Mode'}
            </Badge>
          </div>
          <p className="text-xs text-stone-500">
            Configure <code className="rounded bg-stone-100 px-1 py-0.5">VITE_API_BASE_URL</code>{' '}
            and <code className="rounded bg-stone-100 px-1 py-0.5">VITE_USE_MOCK_API=false</code>{' '}
            in <code className="rounded bg-stone-100 px-1 py-0.5">.env</code> when your FastAPI
            server is running.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#059669]" />
            Privacy, Terms &amp; Disclaimer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs leading-relaxed text-stone-600">
          <p>
            No API keys or secrets are stored in frontend code. Authentication tokens are managed
            via backend sessions when connected.
          </p>
          <p>
            FitMind AI provides general wellness, nutrition, and fitness planning tools for
            informational purposes only and does not replace professional medical advice.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Demo Workspace Data</CardTitle>
          <CardDescription>
            Restore all sample meals, workouts, profile fields, and chat conversations to defaults.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-3">
          <Button variant="outline" onClick={handleReset}>
            <RefreshCw className="h-4 w-4" />
            Reset Sample Data
          </Button>
          {resetDone && (
            <span className="text-xs font-medium text-[#059669]">Sample data restored.</span>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
