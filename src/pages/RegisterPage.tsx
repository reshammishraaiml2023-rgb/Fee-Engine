import { ArrowRight, Lock, Mail, User } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BrandLogo } from '@/components/BrandLogo'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useApp } from '@/context/AppContext'
import { backendApi, USE_MOCK_API } from '@/services/apiClient'

export function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { loginDemo, loginWithProfile } = useApp()
  const navigate = useNavigate()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.includes('@') || password.length < 6) {
      setError('Enter your name, a valid email, and a password of at least 6 characters.')
      return
    }
    setError('')
    setIsSubmitting(true)
    try {
      if (USE_MOCK_API) {
        loginDemo(email, name.trim())
      } else {
        const result = await backendApi.register({ name: name.trim(), email, password })
        loginWithProfile(result.user, result.token)
      }
      navigate('/dashboard/profile')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create your account. Please try again.')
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
          <h1 className="mt-4 font-display text-2xl font-bold text-[#11382B]">
            Create your FitMind AI account
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Set up your profile to personalize nutrition and workout guidance.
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
              <label className="mb-1.5 block text-xs font-medium text-stone-700">Full Name</label>
              <div className="relative">
                <User className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-stone-400" />
                <Input
                  type="text"
                  placeholder="Aarav Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-stone-700">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-stone-400" />
                <Input
                  type="email"
                  placeholder="you@example.com"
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
                  placeholder="Min 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
          </div>

          <Button type="submit" className="mt-6 w-full" size="lg">
            {isSubmitting ? 'Creating account...' : 'Continue to Onboarding'}
            <ArrowRight className="h-4 w-4" />
          </Button>

          <p className="mt-4 text-center text-xs text-stone-500">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-[#059669] hover:underline">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
