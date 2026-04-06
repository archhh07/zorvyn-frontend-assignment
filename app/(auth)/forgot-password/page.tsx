'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Loader, Mail } from 'lucide-react'
import { toast } from 'sonner'
import { useFinanceStore } from '@/lib/store'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [requestedAt, setRequestedAt] = useState<Date | null>(null)
  const [mounted, setMounted] = useState(false)
  const { requestPasswordReset } = useFinanceStore()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setLoading(true)

    try {
      const result = await requestPasswordReset(email)
      setRequestedAt(result.requestedAt)
      setSubmitted(true)
      toast.success('Reset link prepared', {
        description: `Password reset instructions were created for ${result.email}.`,
      })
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
        className="w-full max-w-md"
      >
        {!submitted ? (
          <>
            <div className="mb-8 flex justify-center">
              <Link href="/" className="group flex cursor-pointer items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent font-bold text-white">
                  F
                </div>
                <span className="font-poppins text-2xl font-bold text-foreground">
                  FinanceFlow
                </span>
              </Link>
            </div>

            <div className="mb-8 text-center">
              <h1 className="mb-2 font-poppins text-3xl font-bold text-foreground">
                Reset Password
              </h1>
              <p className="text-muted-foreground">
                Enter your email address and we&apos;ll prepare a reset link for your account.
              </p>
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

              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent py-2.5 font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader className="h-4 w-4 animate-spin" />
                    Preparing reset...
                  </>
                ) : (
                  'Send Reset Link'
                )}
              </motion.button>
            </form>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="mt-8 text-center"
            >
              <Link
                href="/login"
                className="inline-flex items-center gap-2 font-medium text-primary transition-colors hover:text-primary/80"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Login
              </Link>
            </motion.div>
          </>
        ) : (
          <div className="space-y-6 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20"
            >
              <svg
                className="h-8 w-8 text-green-600 dark:text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="space-y-2"
            >
              <h2 className="font-poppins text-2xl font-bold text-foreground">
                Check Your Email
              </h2>
              <p className="text-muted-foreground">
                We&apos;ve prepared a password reset request for {email}. Use your email flow to continue the reset process.
              </p>
              {requestedAt ? (
                <p className="text-sm text-muted-foreground">
                  Requested at {requestedAt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                </p>
              ) : null}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="flex items-center justify-center gap-4"
            >
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false)
                  setRequestedAt(null)
                }}
                className="font-medium text-foreground transition-colors hover:text-primary"
              >
                Send another request
              </button>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 font-medium text-primary transition-colors hover:text-primary/80"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Login
              </Link>
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
