import { ArrowRight, Lock, Mail } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BrandLogo } from '@/components/BrandLogo'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useApp } from '@/context/AppContext'
import { backendApi, USE_MOCK_API } from '@/services/apiClient'

export function LoginPage() {
  const [email, setEmail] = useState('aarav.sharma@example.com')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { loginDemo, loginWithProfile } = useApp()
  const navigate = useNavigate()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!email.includes('@') || password.length < 4) {
      setError('Please enter a valid email and password (min 4 characters).')
      return
    }
    setError('')
    setIsSubmitting(true)
    try {
      if (USE_MOCK_API) {
        loginDemo(email)
      } else {
        const result = await backendApi.login({ email, password })
        loginWithProfile(result.user, result.token)
      }
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#FAF9F6] px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/">
            <BrandLogo />
          </Link>
          <Badge variant="emerald" className="mt-4">
            {USE_MOCK_API ? 'Demo Workspace Authentication' : 'Secure API Authentication'}
          </Badge>
          <h1 className="mt-3 font-display text-2xl font-bold text-[#11382B]">
            Welcome back to FitMind AI
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Sign in to access your nutrition plan, workouts, and AI Coach.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm sm:p-8"
        >
          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-stone-700">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-stone-400" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-stone-700">Password</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-stone-400" />
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
          </div>

          <Button type="submit" className="mt-6 w-full" size="lg">
            {isSubmitting ? 'Signing in...' : 'Continue to Dashboard'}
            <ArrowRight className="h-4 w-4" />
          </Button>

          <p className="mt-4 text-center text-xs text-stone-500">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-semibold text-[#059669] hover:underline">
              Create demo profile
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
