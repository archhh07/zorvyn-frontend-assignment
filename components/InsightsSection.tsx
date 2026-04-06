'use client'

import { motion } from 'framer-motion'
import {
  AlertCircle,
  TrendingUp,
  Brain,
  Zap,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'
import { FinancialMetrics, AIInsight } from '@/lib/insights'
import { formatCurrency } from '@/lib/portfolio'

interface InsightsSectionProps {
  metrics: FinancialMetrics
  insights: AIInsight[]
  onInsightAction?: (insight: AIInsight) => void
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.4,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function getHealthScoreColor(score: number): string {
  if (score >= 80) return 'text-green-600'
  if (score >= 60) return 'text-blue-600'
  if (score >= 40) return 'text-yellow-600'
  return 'text-red-600'
}

function getHealthScoreBg(score: number): string {
  if (score >= 80) return 'bg-green-100'
  if (score >= 60) return 'bg-blue-100'
  if (score >= 40) return 'bg-yellow-100'
  return 'bg-red-100'
}

function getInsightIcon(type: string) {
  switch (type) {
    case 'alert':
      return <AlertCircle className="h-5 w-5 text-red-500" />
    case 'warning':
      return <Zap className="h-5 w-5 text-yellow-500" />
    case 'recommendation':
      return <Brain className="h-5 w-5 text-blue-500" />
    default:
      return <TrendingUp className="h-5 w-5 text-green-500" />
  }
}

function getInsightBg(type: string): string {
  switch (type) {
    case 'alert':
      return 'border-red-200/70 bg-[linear-gradient(135deg,rgba(255,241,242,0.92),rgba(255,255,255,0.7))] dark:border-red-500/20 dark:bg-[linear-gradient(135deg,rgba(83,26,33,0.55),rgba(28,20,25,0.82))]'
    case 'warning':
      return 'border-amber-200/70 bg-[linear-gradient(135deg,rgba(255,251,235,0.96),rgba(255,255,255,0.72))] dark:border-amber-500/20 dark:bg-[linear-gradient(135deg,rgba(84,61,18,0.55),rgba(31,24,18,0.82))]'
    case 'recommendation':
      return 'border-sky-200/70 bg-[linear-gradient(135deg,rgba(239,246,255,0.94),rgba(255,255,255,0.72))] dark:border-sky-500/20 dark:bg-[linear-gradient(135deg,rgba(20,58,96,0.48),rgba(21,25,39,0.82))]'
    default:
      return 'border-emerald-200/70 bg-[linear-gradient(135deg,rgba(236,253,245,0.94),rgba(255,255,255,0.72))] dark:border-emerald-500/20 dark:bg-[linear-gradient(135deg,rgba(18,86,68,0.44),rgba(19,28,28,0.82))]'
  }
}

function getInsightLabel(type: string): string {
  switch (type) {
    case 'alert':
      return 'High Priority'
    case 'warning':
      return 'Watchlist'
    case 'recommendation':
      return 'Opportunity'
    default:
      return 'Signal'
  }
}

export function InsightsSection({
  metrics,
  insights,
  onInsightAction,
}: InsightsSectionProps) {
  const highestSpendingAmount = metrics.highestSpendingAmount ?? 0
  const savingsRate = metrics.savingsRate ?? 0
  const monthlyPercentChange = metrics.monthlyComparison?.percentChange ?? 0
  const monthlySpend = metrics.monthlyComparison?.thisMonth ?? 0
  const financialHealthScore = metrics.financialHealthScore ?? 0

  return (
    <div className="space-y-6">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={itemVariants} className="glass rounded-xl p-4">
          <p className="text-sm text-muted-foreground">Highest Category</p>
          <p className="mt-2 font-poppins text-xl font-bold text-foreground">
            {metrics.highestSpendingCategory || 'N/A'}
          </p>
          <p className="mt-1 font-inter text-xs text-muted-foreground">
            {formatCurrency(highestSpendingAmount)}
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="glass rounded-xl p-4">
          <p className="text-sm text-muted-foreground">Savings Rate</p>
          <p className="mt-2 font-poppins text-xl font-bold text-primary">
            {savingsRate.toFixed(1)}%
          </p>
          <p className="mt-1 font-inter text-xs text-muted-foreground">
            {savingsRate > 20
              ? 'Excellent'
              : savingsRate > 10
              ? 'Good'
              : 'Below target'}
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="glass rounded-xl p-4">
          <p className="text-sm text-muted-foreground">Month vs Last Month</p>
          <p
            className={`mt-2 font-poppins text-xl font-bold ${
              monthlyPercentChange > 0 ? 'text-red-600' : 'text-green-600'
            }`}
          >
            {monthlyPercentChange > 0 ? '+' : ''}
            {monthlyPercentChange.toFixed(1)}%
          </p>
          <p className="mt-1 font-inter text-xs text-muted-foreground">
            {formatCurrency(monthlySpend)}
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className={`glass rounded-xl p-4 ${getHealthScoreBg(financialHealthScore)}`}
        >
          <p className="text-sm text-muted-foreground">Financial Health</p>
          <p
            className={`mt-2 font-poppins text-xl font-bold ${getHealthScoreColor(financialHealthScore)}`}
          >
            {financialHealthScore}/100
          </p>
          <p className="mt-1 font-inter text-xs text-muted-foreground">
            {financialHealthScore >= 80
              ? 'Excellent'
              : financialHealthScore >= 60
              ? 'Good'
              : 'Needs improvement'}
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="premium-panel overflow-hidden"
      >
        <div className="ambient-orb right-0 top-0 h-32 w-32 bg-secondary/20" />
        <div className="relative z-10">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <div className="premium-chip">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Spending Coach
              </div>
              <div className="space-y-2">
                <h3 className="font-poppins text-3xl font-semibold text-foreground">
                  Chic guidance for smarter money moves.
                </h3>
                <p className="max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">
                  A more curated read on your recent spending behavior, savings posture, and standout changes worth your attention.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-[1.25rem] border border-border/70 bg-background/45 px-4 py-3">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Signals
                </p>
                <p className="mt-2 font-poppins text-2xl font-semibold text-foreground">
                  {insights.length.toString().padStart(2, '0')}
                </p>
              </div>
              <div className="rounded-[1.25rem] border border-border/70 bg-background/45 px-4 py-3">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Savings
                </p>
                <p className="mt-2 font-poppins text-2xl font-semibold text-foreground">
                  {savingsRate.toFixed(1)}%
                </p>
              </div>
              <div className="rounded-[1.25rem] border border-border/70 bg-background/45 px-4 py-3">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Health
                </p>
                <p className="mt-2 font-poppins text-2xl font-semibold text-foreground">
                  {financialHealthScore}/100
                </p>
              </div>
            </div>
          </div>

          {insights.length === 0 ? (
            <div className="rounded-[1.75rem] border border-dashed border-border/70 bg-background/35 px-6 py-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Brain className="h-6 w-6" />
              </div>
              <h4 className="mt-4 font-poppins text-2xl font-semibold text-foreground">
                No fresh coaching notes yet
              </h4>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                As more transaction activity comes in, this coach panel will surface stylish summaries, watchouts, and timely suggestions.
              </p>
            </div>
          ) : (
            <motion.div
              className="grid gap-4"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {insights.map((insight, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className={`group relative overflow-hidden rounded-[1.5rem] border p-5 transition-all ${getInsightBg(
                    insight.type
                  )} hover:shadow-xl`}
                >
                  <div className="absolute inset-y-0 right-0 w-24 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.32),transparent_65%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="flex gap-4">
                      <div className="mt-1 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl border border-white/40 bg-white/45 dark:border-white/10 dark:bg-white/5">
                        {getInsightIcon(insight.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-current/10 bg-white/55 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-foreground/70 dark:bg-white/8 dark:text-foreground/75">
                            {getInsightLabel(insight.type)}
                          </span>
                          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                            {insight.priority} priority
                          </span>
                        </div>
                        <p className="mt-3 font-poppins text-2xl font-semibold text-foreground">
                          {insight.title}
                        </p>
                        <p className="mt-2 max-w-2xl text-sm leading-7 text-foreground/80 dark:text-foreground/78">
                          {insight.message}
                        </p>
                      </div>
                    </div>

                    <div className="md:pl-4">
                      {insight.actionable ? (
                        <button
                          type="button"
                          onClick={() => onInsightAction?.(insight)}
                          className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-foreground hover:border-secondary/30 hover:text-primary"
                        >
                          Explore
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      ) : (
                        <div className="rounded-full border border-border/70 bg-background/40 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                          Monitoring
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
