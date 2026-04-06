'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useFinanceStore } from '@/lib/store'
import {
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  ArrowRight,
  CheckCircle,
} from 'lucide-react'
import { Footer } from '@/components/Footer'
import { LandingNavbar } from '@/components/LandingNavbar'
import { sections } from '@/lib/siteConfig'
import { formatCurrency } from '@/lib/portfolio'

const features = [
  {
    icon: TrendingUp,
    title: 'Sharper analytics',
    description:
      'See spending patterns, cash flow shifts, and longer-term signals with clean visual summaries.',
  },
  {
    icon: Shield,
    title: 'Private by design',
    description:
      'A calmer workspace for personal finance, built with security-first patterns and clear controls.',
  },
  {
    icon: Zap,
    title: 'Fast daily review',
    description:
      'Move from overview to action quickly with guided workflows and focused account snapshots.',
  },
  {
    icon: BarChart3,
    title: 'Executive clarity',
    description:
      'Classic reporting surfaces that feel polished enough for both personal and professional use.',
  },
]

const highlights = [
  'Elegant multi-account overview',
  'Actionable spending prompts',
  'Refined dashboard and reporting',
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Finance Manager',
    quote:
      'It feels modern without being loud. The dashboard finally gives me clarity instead of clutter.',
  },
  {
    name: 'Michael Chen',
    role: 'Startup Founder',
    quote:
      'The balance between style and utility is excellent. I can review everything in minutes.',
  },
  {
    name: 'Emma Williams',
    role: 'Investment Professional',
    quote:
      'FinanceFlow has the polish of a premium product with a calmer, more classic presentation.',
  },
]

export default function LandingPage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const { isAuthenticated } = useFinanceStore()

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

  return (
    <>
      <LandingNavbar />

    <div className="min-h-screen">
      <main className="px-4 pb-6 pt-28 md:pt-32">
        <div className="mx-auto max-w-7xl space-y-8 md:space-y-10">
          <section className="hero-panel relative overflow-hidden px-6 py-10 md:px-12 md:py-16">
            <div className="absolute inset-y-0 right-0 hidden w-[42%] bg-[radial-gradient(circle_at_top,rgba(184,149,82,0.16),transparent_52%)] md:block" />
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                  className="space-y-5"
                >
                  <span className="eyebrow tracking-wide text-sm uppercase text-muted-foreground">A Classic Modern Finance Experience</span>
                  <h1 className="max-w-4xl text-6xl font-poppins font-semibold leading-[0.92] text-foreground md:text-8xl">
                    Wealth management,
                    <span className="block text-primary">reframed with calm precision.</span>
                  </h1>
                  <p className="max-w-2xl text-xl font-medium text-muted-foreground md:text-2xl">
                    FinanceFlow combines modern intelligence with timeless visual
                    restraint, helping you track money, understand trends, and
                    make better decisions every day.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="flex flex-col gap-4 sm:flex-row"
                >
                  <Link
                    href="/register"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-primary-foreground shadow-xl shadow-primary/20 hover:-translate-y-0.5 hover:bg-primary/90"
                  >
                    Start Exploring
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex items-center justify-center rounded-full border border-border/70 bg-background/60 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-foreground hover:border-secondary/30 hover:text-primary"
                  >
                    Sign In
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.18 }}
                  className="grid gap-3 sm:grid-cols-3"
                >
                  {highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-2xl border border-border/70 bg-background/45 px-4 py-3"
                    >
                      <CheckCircle className="h-5 w-5 text-secondary" />
                      <p className="text-sm font-medium text-foreground">{item}</p>
                    </div>
                  ))}
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="relative"
              >
                <div className="glass rounded-[2rem] border border-white/50 p-5 shadow-2xl shadow-slate-900/10">
                  <div className="rounded-[1.75rem] bg-gradient-to-br from-primary via-slate-800 to-slate-700 p-6 text-primary-foreground">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-primary-foreground/65">
                          Portfolio Snapshot
                        </p>
                        <p className="mt-3 font-poppins text-5xl font-semibold">
                          {formatCurrency(84240)}
                        </p>
                      </div>
                      <div className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
                        +12.4%
                      </div>
                    </div>
                    <div className="mt-10 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl bg-white/8 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">
                          Monthly Inflow
                        </p>
                        <p className="mt-2 text-2xl font-semibold">{formatCurrency(11830)}</p>
                      </div>
                      <div className="rounded-2xl bg-white/8 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">
                          Savings Rate
                        </p>
                        <p className="mt-2 text-2xl font-semibold">23.8%</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="rounded-[1.5rem] border border-border/60 bg-background/65 p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                        Weekly Spend
                      </p>
                      <p className="mt-2 font-poppins text-3xl font-semibold text-foreground">
                        {formatCurrency(1420)}
                      </p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Down 8.2% from last week with stronger grocery control.
                      </p>
                    </div>
                    <div className="rounded-[1.5rem] border border-border/60 bg-background/65 p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                        AI Guidance
                      </p>
                      <p className="mt-2 text-base font-semibold text-foreground">
                        Move 12% of excess cash into long-term reserves this month.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          <section id="features" className="section-shell">
                    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                      <div className="space-y-3">
                        <span className="eyebrow">{sections.designPhilosophy}</span>
                        <h2 className="text-4xl font-semibold text-foreground md:text-5xl">
                          Designed for measured, confident decisions.
                        </h2>
                      </div>
                      <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
                        The interface blends modern responsiveness with classic editorial
                        hierarchy, so important information feels elevated without being noisy.
                      </p>
                    </div>

            <div className="grid gap-6 md:grid-cols-2">
              {features.map((feature, idx) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="hover-lift rounded-[1.75rem] border border-border/70 bg-background/55 p-7"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-base text-muted-foreground">
                      {feature.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="section-shell">
              <span className="eyebrow">{sections.designRationale}</span>
              <h2 className="mt-4 text-4xl font-semibold text-foreground md:text-5xl">
                Quiet luxury for everyday finance.
              </h2>
              <p className="mt-4 text-base text-muted-foreground md:text-lg">
                FinanceFlow steps away from loud fintech tropes and leans into a
                more timeless visual language: structured spacing, refined type,
                and richer contrast.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  'Warm neutral surfaces that feel premium on both desktop and mobile.',
                  'Typography tuned for readability first, without losing personality.',
                  'Navigation, dashboards, and reports designed as one coherent system.',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-border/70 bg-background/45 p-4"
                  >
                    <CheckCircle className="mt-0.5 h-5 w-5 text-secondary" />
                    <p className="text-sm text-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-shell">
              <span className="eyebrow">{sections.clientInsights}</span>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {testimonials.map((testimonial, idx) => (
                  <motion.div
                    key={testimonial.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="rounded-[1.5rem] border border-border/60 bg-card/90 p-6 shadow-md"
                  >
                    <p className="text-base italic text-foreground/95">"{testimonial.quote}"</p>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="h-10 w-10 flex-shrink-0 rounded-full bg-primary/10 text-primary grid place-items-center font-semibold">
                        {testimonial.name.split(' ').map(n=>n[0]).slice(0,2).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="section-shell overflow-hidden">
            <div className="relative">
              <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-[radial-gradient(circle_at_center,rgba(184,149,82,0.16),transparent_56%)] md:block" />
              <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl space-y-4">
                  <span className="eyebrow">Ready When You Are</span>
                  <h2 className="text-4xl font-semibold text-foreground md:text-5xl">
                    Bring a more modern, classic feel to your financial routine.
                  </h2>
                  <p className="text-base text-muted-foreground md:text-lg">
                    Start with the dashboard, explore your reports, and let the
                    product surface the details that matter most.
                  </p>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Link
                    href="/register"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-primary-foreground shadow-xl shadow-primary/20 hover:-translate-y-0.5 hover:bg-primary/90"
                  >
                    Create Account
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="mailto:hello@financeflow.com"
                    className="inline-flex items-center justify-center rounded-full border border-border/70 bg-background/60 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-foreground hover:border-secondary/30 hover:text-primary"
                  >
                    Contact Sales
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
    </>
  )
}
