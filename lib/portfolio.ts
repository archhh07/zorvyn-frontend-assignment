import { AIInsight, FinancialMetrics } from './insights'
import { Transaction, UserRole } from './store'

const ACCOUNT_BASES = [
  { key: 'checking', name: 'Everyday Checking', provider: 'Zorvyn Bank', base: 18420 },
  { key: 'savings', name: 'High-Yield Savings', provider: 'Zorvyn Reserve', base: 42880 },
  { key: 'business', name: 'Business Account', provider: 'Atlas Financial', base: 23190 },
] as const

const CARD_CONFIG = [
  { key: 'debit', name: 'Signature Debit', tone: 'from-primary via-primary to-secondary' },
  { key: 'travel', name: 'Travel Rewards', tone: 'from-secondary via-primary to-slate-700' },
  { key: 'team', name: 'Team Expenses', tone: 'from-slate-700 to-slate-950' },
] as const

const INVESTMENT_BASES = [
  { symbol: 'VOO', name: 'S&P 500 ETF', baseAllocation: 38, growthBias: 1.18 },
  { symbol: 'QQQ', name: 'Nasdaq 100 ETF', baseAllocation: 24, growthBias: 1.12 },
  { symbol: 'BND', name: 'Total Bond Market', baseAllocation: 18, growthBias: 0.76 },
  { symbol: 'Cash', name: 'Dry Powder Reserve', baseAllocation: 20, growthBias: 0.52 },
] as const

export function formatCurrency(value: number, compact = false) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    currencyDisplay: 'symbol',
    notation: compact && Math.abs(value) >= 100000 ? 'compact' : 'standard',
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatPercent(value: number) {
  return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`
}

export function formatShortDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(date)
}

export function getTransactionMix(transactions: Transaction[]) {
  const income = transactions.filter((transaction) => transaction.type === 'income')
  const expenses = transactions.filter((transaction) => transaction.type === 'expense')

  return {
    income,
    expenses,
    incomeCount: income.length,
    expenseCount: expenses.length,
  }
}

export function getCategoryTotals(transactions: Transaction[]) {
  return transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce<Record<string, number>>((accumulator, transaction) => {
      accumulator[transaction.category] =
        (accumulator[transaction.category] || 0) + transaction.amount
      return accumulator
    }, {})
}

export function getTopCategories(transactions: Transaction[], limit = 4) {
  const totals = getCategoryTotals(transactions)
  const totalSpend = Object.values(totals).reduce((sum, value) => sum + value, 0)

  return Object.entries(totals)
    .sort(([, left], [, right]) => right - left)
    .slice(0, limit)
    .map(([category, amount]) => ({
      category,
      amount,
      share: totalSpend > 0 ? (amount / totalSpend) * 100 : 0,
    }))
}

export function getRecentTransactions(transactions: Transaction[], limit = 5) {
  return [...transactions]
    .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime())
    .slice(0, limit)
}

export function buildBalanceSeries(transactions: Transaction[], initialBalance = 10000) {
  const sorted = [...transactions].sort(
    (left, right) => new Date(left.date).getTime() - new Date(right.date).getTime()
  )

  let runningBalance = initialBalance

  if (sorted.length === 0) {
    return [{ label: 'Start', balance: initialBalance }]
  }

  return sorted.map((transaction) => {
    runningBalance += transaction.type === 'income' ? transaction.amount : -transaction.amount

    return {
      label: formatShortDate(new Date(transaction.date)),
      balance: Math.round(runningBalance * 100) / 100,
      type: transaction.type,
      category: transaction.category,
    }
  })
}

export function deriveAccounts(
  transactions: Transaction[],
  metrics: FinancialMetrics
) {
  const recentIncome = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((sum, transaction) => sum + transaction.amount, 0)
  const recentExpenses = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0)

  const weightBase = Math.max(metrics.totalBalance + recentIncome + recentExpenses, 1)

  return ACCOUNT_BASES.map((account, index) => {
    const accountWeight = [0.37, 0.41, 0.22][index]
    const currentBalance = Math.max(account.base + metrics.totalBalance * accountWeight * 0.24, 0)
    const monthlyChange =
      (recentIncome * accountWeight - recentExpenses * (0.18 + index * 0.06)) * 0.18

    return {
      ...account,
      balance: currentBalance,
      change: monthlyChange,
      utilization: (currentBalance / weightBase) * 100,
    }
  })
}

export function deriveCards(
  transactions: Transaction[],
  metrics: FinancialMetrics
) {
  const recentExpenses = getRecentTransactions(
    transactions.filter((transaction) => transaction.type === 'expense'),
    6
  )
  const monthSpend = metrics.monthlyComparison.thisMonth

  return CARD_CONFIG.map((card, index) => {
    const spendShare = [0.46, 0.34, 0.2][index]
    const cardSpend = monthSpend * spendShare
    const activityCount = recentExpenses.filter((_, itemIndex) => itemIndex % 3 === index).length
    const status = activityCount > 0 ? 'Active' : 'Quiet'

    return {
      ...card,
      spend: cardSpend,
      limitLabel:
        index === 0
          ? 'Checking linked'
          : `${formatCurrency(4000 + monthSpend * spendShare * 1.5, true)} limit`,
      last4: String(4821 + index * 1771),
      utilization: Math.min(100, monthSpend > 0 ? (cardSpend / Math.max(monthSpend * 1.4, 1)) * 100 : 0),
      status,
    }
  })
}

export function deriveInvestments(
  transactions: Transaction[],
  metrics: FinancialMetrics
) {
  const savingsAnchor = Math.max(metrics.totalBalance * 0.52, 18000)
  const topCategories = getTopCategories(transactions, 2)

  return INVESTMENT_BASES.map((holding) => {
    const value = savingsAnchor * (holding.baseAllocation / 100) * holding.growthBias
    const adjustment =
      topCategories.length > 0
        ? topCategories.reduce((sum, category) => sum + category.share, 0) * 0.012
        : 0

    return {
      ...holding,
      allocation: holding.baseAllocation,
      value,
      change: holding.symbol === 'Cash' ? 0 : 3.2 + adjustment + holding.baseAllocation / 18,
    }
  })
}

export function deriveSettingsSummary(
  metrics: FinancialMetrics,
  userRole: UserRole,
  darkMode: boolean
) {
  return [
    {
      label: 'Theme',
      value: darkMode ? 'Dark' : 'Light',
      detail: 'Shared palette across every workspace page.',
    },
    {
      label: 'Role',
      value: userRole === 'admin' ? 'Admin' : 'Viewer',
      detail: userRole === 'admin' ? 'Editing and creation enabled.' : 'Read-only mode enabled.',
    },
    {
      label: 'Health',
      value: `${metrics.financialHealthScore}/100`,
      detail: 'Pulled from the live transaction model.',
    },
  ]
}

export function deriveDashboardActions(
  metrics: FinancialMetrics,
  insights: AIInsight[]
) {
  const leadingInsight = insights[0]

  return [
    {
      title: 'Review expenses',
      description: 'Jump straight into expense filters and recent outflows.',
      href: '/transactions',
      metric: formatCurrency(metrics.totalExpenses, true),
    },
    {
      title: 'Open analytics',
      description: 'Inspect category concentration and balance movement.',
      href: '/analytics',
      metric: formatPercent(metrics.monthlyComparison.percentChange),
    },
    {
      title: 'Tune settings',
      description: 'Change role, theme, and workspace behavior.',
      href: '/settings',
      metric: leadingInsight ? leadingInsight.priority : 'stable',
    },
  ]
}

export function deriveUpcomingObligations(transactions: Transaction[]) {
  const topCategories = getTopCategories(transactions, 3)

  const labels = ['Scheduled', 'Pending', 'Upcoming']

  return topCategories.map((category, index) => {
    const dueDate = new Date()
    dueDate.setDate(dueDate.getDate() + 2 + index * 4)

    return {
      title: category.category,
      due: formatShortDate(dueDate),
      amount: category.amount * 0.42,
      status: labels[index] || 'Upcoming',
    }
  })
}
