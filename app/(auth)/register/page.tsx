'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Loader, Lock, Mail, User } from 'lucide-react'
import { toast } from 'sonner'
import { useFinanceStore } from '@/lib/store'
import { authTitles } from '@/lib/siteConfig'

function GoogleMark() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24">
      <path
        d="M21.6 12.23c0-.73-.06-1.43-.2-2.1H12v3.98h5.38a4.61 4.61 0 0 1-2 3.03v2.52h3.24c1.9-1.75 2.98-4.33 2.98-7.43Z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.7 0 4.97-.9 6.62-2.44l-3.24-2.52c-.9.6-2.06.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.6A10 10 0 0 0 12 22Z"
        fill="#34A853"
      />
      <path
        d="M6.41 13.88A5.99 5.99 0 0 1 6.1 12c0-.65.11-1.28.31-1.88V7.52H3.07a10 10 0 0 0 0 8.96l3.34-2.6Z"
        fill="#FBBC04"
      />
      <path
        d="M12 5.98c1.47 0 2.79.5 3.82 1.49l2.87-2.87C16.96 2.98 14.7 2 12 2a10 10 0 0 0-8.93 5.52l3.34 2.6C7.2 7.74 9.4 5.98 12 5.98Z"
        fill="#EA4335"
      />
    </svg>
  )
}

function AppleMark() {
  return (
    <svg aria-hidden="true" className="h-4 w-4 fill-current" viewBox="0 0 24 24">
      <path d="M16.37 12.37c.02 2.32 2.03 3.09 2.05 3.1-.02.05-.32 1.11-1.05 2.2-.63.94-1.28 1.88-2.31 1.9-1 .02-1.32-.6-2.46-.6-1.14 0-1.5.58-2.43.62-1 .04-1.74-1-2.38-1.93-1.3-1.88-2.3-5.32-.96-7.64.66-1.15 1.84-1.88 3.12-1.9.97-.02 1.9.66 2.46.66.56 0 1.62-.82 2.73-.7.47.02 1.78.2 2.62 1.42-.07.04-1.57.92-1.55 2.77Zm-2.01-6.66c.53-.64.9-1.53.8-2.42-.77.03-1.7.51-2.25 1.15-.5.57-.93 1.49-.82 2.36.86.07 1.73-.44 2.27-1.09Z" />
    </svg>
  )
}

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [error, setError] = useState('')
  const { register, login, isAuthenticated } = useFinanceStore()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && isAuthenticated) {
      setTimeout(() => {
        router.push('/dashboard')
      }, 0)
    }
  }, [mounted, isAuthenticated, router])

  if (!mounted) return null

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    setLoading(true)

    try {
      await register(name, email, password)
      toast.success('Account created', {
        description: 'Your new workspace has been provisioned.',
      })
      setTimeout(() => {
        router.push('/dashboard')
      }, 0)
    } finally {
      setLoading(false)
    }
  }

  const handleQuickRegister = async (provider: 'google' | 'apple') => {
    setError('')
    setLoading(true)

    try {
      const providerEmail =
        provider === 'google'
          ? 'google.demo@financeflow.com'
          : 'apple.demo@financeflow.com'

      await login(providerEmail, 'demo123')
      toast.success(`Continue with ${provider === 'google' ? 'Google' : 'Apple'}`, {
        description: 'Your workspace has been connected successfully.',
      })
      setTimeout(() => {
        router.push('/dashboard')
      }, 0)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="hidden md:flex flex-col rounded-2xl bg-card/95 p-6 shadow-md">
            <div>
              <Link href="/" className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-lg font-bold text-white">F</div>
                <div>
                  <p className="text-[13px] font-medium text-muted-foreground">Welcome to FinanceFlow</p>
                  <h2 className="mt-1 text-2xl font-semibold text-foreground">Welcome Back</h2>
                </div>
              </Link>

              <h3 className="mb-3 text-2xl font-semibold text-foreground">Get Started</h3>
              <p className="text-sm text-muted-foreground">Join a calm, classic workspace built for clarity.</p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-block h-3 w-3 rounded-full bg-primary/80" />
                  <span className="text-sm text-foreground">Actionable spending prompts</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-block h-3 w-3 rounded-full bg-primary/80" />
                  <span className="text-sm text-foreground">Secure workspace provisioning</span>
                </li>
              </ul>
            </div>
            <div className="mt-6">
              <div className="rounded-2xl bg-gradient-to-br from-[#f8f2ff] to-[#f4fff6] p-5 shadow-md">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 flex-shrink-0 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">F</div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Trusted by growth teams</p>
                    <p className="mt-1 text-xs text-muted-foreground">Fast onboarding · Multi-account insights · Secure by design</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <svg width="120" height="60" viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                    <circle cx="20" cy="30" r="12" fill="#E9D8FF" />
                    <circle cx="54" cy="24" r="18" fill="#D0F7E8" />
                    <circle cx="94" cy="34" r="10" fill="#FFE8F0" />
                  </svg>
                  <div>
                    <p className="text-sm text-foreground">“FinanceFlow helped reduce our monthly costs by 18% while improving visibility across accounts.”</p>
                    <p className="mt-2 text-xs text-muted-foreground">— Alex P., Product Lead</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-card/95 p-6 shadow-md">
            <div className="mb-4 flex justify-center">
              <Link href="/" className="group flex cursor-pointer items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent font-bold text-white">F</div>
                <span className="font-poppins text-2xl font-bold text-foreground">FinanceFlow</span>
              </Link>
            </div>

            <div className="mb-4 text-center">
              <h1 className="mb-2 font-poppins text-2xl font-bold text-foreground">{authTitles.register}</h1>
              <p className="text-muted-foreground">Create your account to start managing your finances</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
          {error ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
            >
              {error}
            </motion.div>
          ) : null}

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <label className="mb-2 block text-sm font-medium text-foreground">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="John Doe"
                className="glass w-full rounded-lg border border-border/50 py-2.5 pl-10 pr-4 transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
                required
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <label className="mb-2 block text-sm font-medium text-foreground">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="glass w-full rounded-lg border border-border/50 py-2.5 pl-10 pr-4 transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
                required
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <label className="mb-2 block text-sm font-medium text-foreground">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="********"
                className="glass w-full rounded-lg border border-border/50 py-2.5 pl-10 pr-10 transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-muted-foreground transition-colors hover:text-foreground"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <label className="mb-2 block text-sm font-medium text-foreground">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="********"
                className="glass w-full rounded-lg border border-border/50 py-2.5 pl-10 pr-10 transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-3 text-muted-foreground transition-colors hover:text-foreground"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </motion.div>

          <motion.label
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            className="flex cursor-pointer items-start gap-2"
          >
            <input
              type="checkbox"
              required
              className="mt-0.5 h-4 w-4 cursor-pointer rounded border-border bg-background"
            />
            <span className="text-sm text-muted-foreground">
              I agree to the{' '}
              <Link href="/terms" className="text-primary hover:text-primary/80">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="text-primary hover:text-primary/80">
                Privacy Policy
              </Link>
            </span>
          </motion.label>

          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent py-2.5 font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                Creating Account...
              </>
            ) : (
              'Create Account'
            )}
          </motion.button>
        </form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.65 }}
          className="my-6 flex items-center gap-4"
        >
          <div className="h-px flex-1 bg-border/50" />
          <span className="text-sm text-muted-foreground">Or continue with</span>
          <div className="h-px flex-1 bg-border/50" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.7 }}
          className="grid grid-cols-2 gap-3"
        >
          <button
            type="button"
            onClick={() => handleQuickRegister('google')}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-border/60 bg-white/80 px-4 py-3 text-sm font-medium text-foreground shadow-[0_12px_30px_rgba(85,99,124,0.08)] transition hover:-translate-y-0.5 hover:border-primary/30 hover:bg-white disabled:opacity-50"
          >
            <GoogleMark />
            <span>Google</span>
          </button>
          <button
            type="button"
            onClick={() => handleQuickRegister('apple')}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-border/60 bg-white/80 px-4 py-3 text-sm font-medium text-foreground shadow-[0_12px_30px_rgba(85,99,124,0.08)] transition hover:-translate-y-0.5 hover:border-primary/30 hover:bg-white disabled:opacity-50"
          >
            <AppleMark />
            <span>Apple</span>
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.75 }}
          className="mt-3 text-center text-xs text-muted-foreground"
        >
          Social continuation signs you into the secure demo workspace instantly.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.8 }}
          className="mt-8 text-center"
        >
          <p className="text-muted-foreground">
            Already have an account?{' '}
            <Link
              href="/login"
              className="font-medium text-primary transition-colors hover:text-primary/80"
            >
              Sign in here
            </Link>
          </p>
        </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
