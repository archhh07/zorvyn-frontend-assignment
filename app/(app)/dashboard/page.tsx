'use client'

import { useEffect, useMemo, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowDownLeft,
  ArrowUpRight,
  Download,
  MoreHorizontal,
  RefreshCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { AppPage } from '@/components/AppShell'
import { LoadingShimmer } from '@/components/LoadingShimmer'
import { buildExportPayload, downloadJsonExport } from '@/lib/export'
import {
  calculateFinancialMetrics,
  calculateForecastMetrics,
  generateAIInsights,
} from '@/lib/insights'
import {
  formatCurrency,
  formatPercent,
  formatShortDate,
  getRecentTransactions,
  getTopCategories,
} from '@/lib/portfolio'
import { useFinanceStore } from '@/lib/store'

export default function DashboardPage() {
  const router = useRouter()
  const [searchValue, setSearchValue] = useState(
    useFinanceStore.getState().filters.searchTerm || ''
  )
  const searchRef = useRef<HTMLInputElement | null>(null)
  const [mounted, setMounted] = useState(false)
  const {
    transactions,
    user,
    resetFilters,
    setSelectedCategory,
    setTransactionType,
  } = useFinanceStore()

  useEffect(() => {
    setMounted(true)
  }, [])

  // debounce search input: update store and navigate to transactions on desktop
  useEffect(() => {
    const setSearch = useFinanceStore.getState().setSearchTerm
    const handle = setTimeout(() => {
      setSearch(searchValue)
    }, 250)

    return () => clearTimeout(handle)
  }, [searchValue])

  // handle Enter/Escape keys for immediate search or clear
  const handleSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const term = searchValue.trim()
      useFinanceStore.getState().setSearchTerm(term)
      if (term) router.push(`/transactions?search=${encodeURIComponent(term)}`)
    }

    if (e.key === 'Escape') {
      setSearchValue('')
      useFinanceStore.getState().setSearchTerm('')
    }
  }

  // keyboard shortcut: Cmd/Ctrl+K focuses search
  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
        ev.preventDefault()
        searchRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const dashboard = useMemo(() => {
    const metrics = calculateFinancialMetrics(transactions)
    const forecast = calculateForecastMetrics(transactions, metrics.totalBalance, metrics)
    const insights = generateAIInsights(transactions, metrics)
    const recentTransactions = getRecentTransactions(transactions, 5)
    const upcomingTransactions = [...transactions]
      .sort((left, right) => new Date(left.date).getTime() - new Date(right.date).getTime())
      .slice(-5)
      .reverse()
    const categories = getTopCategories(transactions, 3)

    return {
      metrics,
      forecast,
      insights,
      recentTransactions,
      upcomingTransactions,
      categories,
    }
  }, [transactions])

  if (!mounted) return <LoadingShimmer />

  const handleExport = () => {
    const payload = buildExportPayload(
      transactions,
      dashboard.metrics,
      dashboard.insights
    )
    downloadJsonExport('financeflow-dashboard', payload)
    toast.success('Dashboard export created', {
      description: 'A JSON snapshot was downloaded.',
    })
  }


  const handleUpcomingClick = (category: string) => {
    resetFilters()
    setSelectedCategory(category)
    setTransactionType('expense')
    router.push('/transactions')
  }

  const statBars = [
    {
      label: 'Tasks in progress',
      value: String(transactions.length * 18),
      delta: `${dashboard.categories.length + 20}`,
      color: 'bg-[#ff8e6c]',
    },
    {
      label: 'Task completed',
      value: String(Math.max(transactions.length * 14, 1)),
      delta: `${Math.max(dashboard.categories.length * 15, 1)}`,
      color: 'bg-[#6c52d9]',
    },
    {
      label: 'Monthly task summary',
      value: formatCurrency(dashboard.metrics.monthlyComparison.thisMonth, true),
      delta: `${Math.round(Math.abs(dashboard.metrics.monthlyComparison.percentChange) + 100)}`,
      color: 'bg-[#25d0b1]',
    },
  ]

  return (
    <AppPage className="pb-2">
      <section className="premium-panel">
        <div className="relative z-10 space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[13px] font-medium text-muted-foreground">Hi, {user?.name || 'Shakir'}</p>
              <h1 className="mt-1 text-3xl font-semibold text-foreground">
                Welcome to your workspace dashboard
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-3 md:gap-6">
              {/* Desktop-only inline search */}
              <div className="hidden lg:block">
                <label htmlFor="dashboard-search" className="sr-only">Search transactions</label>
                <div className="relative">
                  <input
                    id="dashboard-search"
                    ref={searchRef}
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    onKeyDown={handleSearchKey}
                    placeholder="Search transactions, clients..."
                    className="w-80 rounded-md border border-border/50 bg-transparent px-10 py-2 text-sm focus:border-primary focus:outline-none"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  {searchValue ? (
                    <button
                      aria-label="Clear search"
                      onClick={() => {
                        setSearchValue('')
                        useFinanceStore.getState().setSearchTerm('')
                        searchRef.current?.focus()
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  ) : null}
                </div>
              </div>
              <button
                type="button"
                onClick={handleExport}
                className="rounded-full bg-background px-4 py-2 text-sm font-semibold text-foreground shadow-sm"
              >
                <span className="inline-flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export
                </span>
              </button>
              {/* Reset action removed per request */}
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.15fr_1.15fr_1fr]">
            <div className="accent-card-pink hover-lift rounded-[1.5rem] p-6 text-white shadow-[0_18px_45px_rgba(244,77,135,0.22)]">
              <div className="flex items-start justify-between">
                <div className="rounded-2xl bg-white/18 p-3">+</div>
                <MoreHorizontal className="h-5 w-5 text-white/80" />
              </div>
              <p className="mt-10 text-sm font-medium text-white/80">Your working balance</p>
              <p className="mt-2 text-4xl font-semibold">{formatCurrency(dashboard.metrics.totalBalance)}</p>
              <p className="mt-3 text-sm text-white/80">Primary account performance</p>
            </div>

            <div className="accent-card-purple hover-lift rounded-[1.5rem] p-6 text-white shadow-[0_18px_45px_rgba(140,119,234,0.2)]">
              <div className="flex items-start justify-between">
                <div className="rounded-2xl bg-white/18 p-3">%</div>
                <div className="rounded-full bg-white/18 px-3 py-1 text-xs font-semibold">
                  Health
                </div>
              </div>
              <p className="mt-10 text-sm font-medium text-white/80">Saving status</p>
              <p className="mt-2 text-4xl font-semibold">
                {dashboard.metrics.savingsRate.toFixed(2)}%
              </p>
              <p className="mt-3 text-sm text-white/80">
                {dashboard.metrics.monthlyComparison.percentChange > 0
                  ? 'Your spending increased'
                  : 'Your spending is under control'}
              </p>
            </div>

            <div className="rounded-[1.5rem] bg-[linear-gradient(135deg,#d5ff96_0%,#dfffd4_50%,#e6ffe8_100%)] p-6 shadow-[0_18px_45px_rgba(154,232,125,0.18)]">
              <div className="mb-6 flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-black" />
                <span className="h-6 w-6 rounded-full bg-black/35" />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/55">
                Card number
              </p>
              <p className="mt-2 text-3xl font-semibold text-foreground">3829 4820 4629 5025</p>
              <div className="mt-8 flex items-end justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/55">
                    Card holder
                  </p>
                  <p className="mt-1 font-semibold text-foreground">{user?.name || 'Anita Rose'}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/55">
                    Valid thru
                  </p>
                  <p className="mt-1 font-semibold text-foreground">09/17</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 border-t border-border/70 pt-6 md:grid-cols-3">
            {statBars.map((item) => (
              <div key={item.label} className="rounded-[1.2rem] bg-background/80 px-4 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <p className="text-3xl font-semibold text-foreground">{item.value}</p>
                      <span className="rounded-full bg-[#e7fbf4] px-2 py-0.5 text-xs font-semibold text-[#25d0b1]">
                        {item.delta}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">Current month</p>
                  </div>
                  <div className="flex items-end gap-2">
                    {[30, 18, 24, 52, 28, 34].map((height, index) => (
                      <span
                        key={`${item.label}-${index}`}
                        className={`w-4 rounded-full ${index === 3 ? item.color : 'bg-[#edf0f7]'}`}
                        style={{ height }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.45fr_0.85fr]">
        <div className="premium-panel">
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-foreground">Latest Transactions</h2>
                <p className="mt-2 text-sm text-muted-foreground">Mon, Mar 1</p>
              </div>
              <div className="flex gap-2">
                <button className="rounded-full bg-background p-2 text-muted-foreground">
                  <Search className="h-4 w-4" />
                </button>
                <button className="rounded-full bg-background p-2 text-muted-foreground">
                  <SlidersHorizontal className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {dashboard.recentTransactions.map((transaction) => (
                <button
                  type="button"
                  key={transaction.id}
                  onClick={() => router.push('/transactions')}
                  className="flex w-full items-center justify-between rounded-[1.2rem] px-4 py-4 text-left hover:bg-background/70"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        transaction.type === 'income'
                          ? 'bg-[#e7fbf4] text-[#25d0b1]'
                          : 'bg-[#eef3fb] text-[#6c52d9]'
                      }`}
                    >
                      {transaction.type === 'income' ? (
                        <ArrowUpRight className="h-4 w-4" />
                      ) : (
                        <ArrowDownLeft className="h-4 w-4" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {transaction.merchant || transaction.category}
                      </p>
                    </div>
                  </div>
                  <p
                    className={`text-right font-semibold ${
                      transaction.type === 'income' ? 'text-foreground' : 'text-[#b95c57]'
                    }`}
                  >
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="premium-panel">
            <div className="relative z-10">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-foreground">Upcoming Transactions</h2>
                <button
                  type="button"
                  onClick={() => router.push('/transactions')}
                  className="text-sm font-medium text-muted-foreground hover:text-primary"
                >
                  View all
                </button>
              </div>
              <div className="space-y-4">
                {dashboard.upcomingTransactions.map((transaction, index) => (
                  <button
                    type="button"
                    key={`${transaction.id}-${index}`}
                    onClick={() => handleUpcomingClick(transaction.category)}
                    className="flex w-full items-start gap-3 text-left"
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        transaction.type === 'income'
                          ? 'bg-[#ffedf2] text-[#f44d87]'
                          : 'bg-[#eef3fb] text-[#6c52d9]'
                      }`}
                    >
                      {transaction.type === 'income' ? '+' : '-'}
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">
                        {index === 0 ? 'Today' : 'Tomorrow'}
                      </p>
                      <div className="mt-1 flex items-start justify-between gap-3">
                        <div>
                          <p className="font-medium text-foreground">
                            {transaction.type === 'income' ? 'Income' : transaction.category}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {transaction.description}
                          </p>
                        </div>
                        <p
                          className={`font-semibold ${
                            transaction.type === 'income' ? 'text-foreground' : 'text-[#b95c57]'
                          }`}
                        >
                          {transaction.type === 'income' ? '+' : '-'}
                          {formatCurrency(transaction.amount)}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="premium-panel">
            <div className="relative z-10">
              <h2 className="text-2xl font-semibold text-foreground">Quick Summary</h2>
              <div className="mt-5 space-y-4">
                <div className="rounded-[1.2rem] bg-background/80 p-4">
                  <p className="text-sm text-muted-foreground">Spending change</p>
                  <p className="mt-2 text-3xl font-semibold text-foreground">
                    {formatPercent(dashboard.metrics.monthlyComparison.percentChange)}
                  </p>
                </div>
                <div className="rounded-[1.2rem] bg-background/80 p-4">
                  <p className="text-sm text-muted-foreground">Top category</p>
                  <p className="mt-2 text-2xl font-semibold text-foreground">
                    {dashboard.metrics.highestSpendingCategory}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {formatCurrency(dashboard.metrics.highestSpendingAmount)}
                  </p>
                </div>
                <div className="rounded-[1.2rem] bg-background/80 p-4">
                  <p className="text-sm text-muted-foreground">Forecast</p>
                  <p className="mt-2 text-2xl font-semibold text-foreground">
                    {formatCurrency(dashboard.forecast.predictedBalance)}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Next checkpoint {formatShortDate(new Date())}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AppPage>
  )
}
