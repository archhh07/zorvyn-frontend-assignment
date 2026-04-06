'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Loader, Lock, Mail } from 'lucide-react'
import { useFinanceStore } from '@/lib/store'
import { authTitles } from '@/lib/siteConfig'
import { toast } from 'sonner'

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

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { login, isAuthenticated } = useFinanceStore()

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

  const completeLogin = async (loginEmail: string, loginPassword: string) => {
    setLoading(true)

    try {
      await login(loginEmail, loginPassword)
      toast.success('Signed in successfully', {
        description: 'Your workspace is ready.',
      })
      setTimeout(() => {
        router.push('/dashboard')
      }, 0)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    await completeLogin(email, password)
  }

  const handleQuickLogin = async (provider: 'google' | 'apple') => {
    const providerEmail =
      provider === 'google'
        ? 'google.demo@financeflow.com'
        : 'apple.demo@financeflow.com'

    await completeLogin(providerEmail, 'demo123')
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
          <div className="hidden md:block rounded-2xl bg-card/95 p-6 shadow-md">
            <Link href="/" className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-lg font-bold text-white">F</div>
              <div>
                <p className="text-lg font-semibold text-foreground">FinanceFlow</p>
                <p className="text-sm text-muted-foreground">Sign in to your calm, premium workspace</p>
              </div>
            </Link>
            <h3 className="mb-3 text-2xl font-semibold text-foreground">Welcome Back</h3>
            <p className="text-sm text-muted-foreground">Quickly access your dashboard, insights, and accounts.</p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block h-3 w-3 rounded-full bg-primary/80" />
                <span className="text-sm text-foreground">Actionable spending prompts</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block h-3 w-3 rounded-full bg-primary/80" />
                <span className="text-sm text-foreground">Secure multi-account view</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-card/95 p-6 shadow-md">
            <div className="mb-4 flex justify-center">
              <Link href="/" className="group flex cursor-pointer items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent font-bold text-white">F</div>
                <span className="font-poppins text-2xl font-bold text-foreground">FinanceFlow</span>
              </Link>
            </div>

            <div className="mb-4 text-center">
              <h1 className="mb-2 font-poppins text-2xl font-bold text-foreground">{authTitles.login}</h1>
              <p className="text-muted-foreground">Sign in to manage your finances with intelligent insights</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <label className="mb-2 block text-sm font-medium text-foreground">
              Email Address
            </label>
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
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <label className="mb-2 block text-sm font-medium text-foreground">
              Password
            </label>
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
            transition={{ duration: 0.3, delay: 0.3 }}
            className="flex items-center justify-between"
          >
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 cursor-pointer rounded border-border bg-background"
              />
              <span className="text-sm text-muted-foreground">Remember me</span>
            </label>
            <Link
              href="/forgot-password"
              className="text-sm text-primary transition-colors hover:text-primary/80"
            >
              Forgot Password?
            </Link>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent py-2.5 font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </motion.button>
            </form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="my-6 flex items-center gap-4"
            >
              <div className="h-px flex-1 bg-border/50" />
              <span className="text-sm text-muted-foreground">Or continue with</span>
              <div className="h-px flex-1 bg-border/50" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.6 }}
              className="grid grid-cols-2 gap-3"
            >
              <button
                type="button"
                onClick={() => handleQuickLogin('google')}
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl border border-border/60 bg-white/80 px-4 py-3 text-sm font-medium text-foreground shadow-[0_12px_30px_rgba(85,99,124,0.08)] transition hover:-translate-y-0.5 hover:border-primary/30 hover:bg-white disabled:opacity-50"
              >
                <GoogleMark />
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('apple')}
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
              transition={{ duration: 0.3, delay: 0.65 }}
              className="mt-3 text-center text-xs text-muted-foreground"
            >
              Social sign-in uses the same secure demo workspace in this prototype.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.7 }}
              className="mt-8 text-center"
            >
              <p className="text-muted-foreground">
                Don&apos;t have an account?{' '}
                <Link
                  href="/register"
                  className="font-medium text-primary transition-colors hover:text-primary/80"
                >
                  Create one now
                </Link>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.8 }}
              className="mt-8 rounded-lg border border-primary/20 bg-primary/5 p-4"
            >
              <p className="mb-2 text-xs font-semibold text-foreground">Demo Credentials:</p>
              <p className="text-xs text-muted-foreground">
                Email: <span className="font-mono text-foreground">demo@example.com</span>
              </p>
              <p className="text-xs text-muted-foreground">
                Password: <span className="font-mono text-foreground">demo123</span>
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
