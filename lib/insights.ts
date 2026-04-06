import { Transaction } from './store'
import { formatCurrency } from './portfolio'

export interface FinancialMetrics {
  totalBalance: number
  totalIncome: number
  totalExpenses: number
  savingsRate: number
  averageTransactionAmount: number
  highestSpendingCategory: string
  highestSpendingAmount: number
  monthlyComparison: {
    thisMonth: number
    lastMonth: number
    percentChange: number
  }
  financialHealthScore: number
}

export interface AIInsight {
  type: 'alert' | 'recommendation' | 'warning'
  title: string
  message: string
  actionable: boolean
  priority: 'high' | 'medium' | 'low'
}

export interface ForecastMetrics {
  predictedBalance: number
  dailyBurnRate: number
  anomalyCount: number
  anomalyTransaction: Transaction | null
}

/**
 * Calculate financial metrics from transactions
 */
export function calculateFinancialMetrics(
  transactions: Transaction[],
  initialBalance: number = 10000
): FinancialMetrics {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalBalance = initialBalance + income - expenses
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0
  const averageAmount =
    transactions.length > 0
      ? transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length
      : 0

  // Find highest spending category
  const categorySpending = transactions
    .filter((t) => t.type === 'expense')
    .reduce(
      (acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount
        return acc
      },
      {} as Record<string, number>
    )

  const [highestCategory, highestAmount] = Object.entries(categorySpending)
    .sort(([, a], [, b]) => b - a)[0] || ['N/A', 0]

  // Monthly comparison
  const now = new Date()
  const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1)
  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0)

  const thisMonthTransactions = transactions.filter(
    (t) => new Date(t.date) >= thisMonthStart
  )
  const lastMonthTransactions = transactions.filter(
    (t) =>
      new Date(t.date) >= lastMonthStart && new Date(t.date) <= lastMonthEnd
  )

  const thisMonthExpenses = thisMonthTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const lastMonthExpenses = lastMonthTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const percentChange =
    lastMonthExpenses > 0
      ? ((thisMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100
      : 0

  // Financial health score (0-100)
  const healthScore = calculateHealthScore(
    savingsRate,
    expenses,
    income,
    Object.keys(categorySpending).length
  )

  return {
    totalBalance: Math.round(totalBalance * 100) / 100,
    totalIncome: Math.round(income * 100) / 100,
    totalExpenses: Math.round(expenses * 100) / 100,
    savingsRate: Math.round(savingsRate * 100) / 100,
    averageTransactionAmount: Math.round(averageAmount * 100) / 100,
    highestSpendingCategory: highestCategory,
    highestSpendingAmount: Math.round(highestAmount * 100) / 100,
    monthlyComparison: {
      thisMonth: Math.round(thisMonthExpenses * 100) / 100,
      lastMonth: Math.round(lastMonthExpenses * 100) / 100,
      percentChange: Math.round(percentChange * 100) / 100,
    },
    financialHealthScore: Math.round(healthScore),
  }
}

/**
 * Calculate financial health score based on various factors
 */
function calculateHealthScore(
  savingsRate: number,
  expenses: number,
  income: number,
  categoryDiversity: number
): number {
  let score = 50 // Base score

  // Savings rate component (0-25 points)
  if (savingsRate >= 30) score += 25
  else if (savingsRate >= 20) score += 20
  else if (savingsRate >= 10) score += 15
  else if (savingsRate >= 0) score += 10
  else score += 0

  // Expense control component (0-25 points)
  const expenseRatio = income > 0 ? (expenses / income) * 100 : 0
  if (expenseRatio <= 50) score += 25
  else if (expenseRatio <= 70) score += 20
  else if (expenseRatio <= 90) score += 10
  else score += 0

  // Spending diversity component (0-25 points)
  if (categoryDiversity >= 8) score += 25
  else if (categoryDiversity >= 6) score += 20
  else if (categoryDiversity >= 4) score += 15
  else if (categoryDiversity >= 2) score += 10
  else score += 0

  // Cap the score at 100
  return Math.min(100, score)
}

/**
 * Generate automated insights and alerts
 */
export function generateAIInsights(
  transactions: Transaction[],
  metrics: FinancialMetrics
): AIInsight[] {
  const insights: AIInsight[] = []

  // Overspending alert
  if (metrics.savingsRate < 0) {
    insights.push({
      type: 'alert',
      title: 'Overspending Alert',
      message:
        'You are spending more than you earn this month. Consider cutting back on discretionary expenses.',
      actionable: true,
      priority: 'high',
    })
  } else if (metrics.savingsRate < 10) {
    insights.push({
      type: 'warning',
      title: 'Low Savings Rate',
      message:
        'Your savings rate is below 10%. Aim to save at least 15-20% of your income.',
      actionable: true,
      priority: 'medium',
    })
  }

  // High spending category
  if (metrics.highestSpendingAmount > metrics.totalExpenses * 0.35) {
    insights.push({
      type: 'warning',
      title: `High ${metrics.highestSpendingCategory} Spending`,
      message: `${metrics.highestSpendingCategory} accounts for ${Math.round((metrics.highestSpendingAmount / metrics.totalExpenses) * 100)}% of your expenses.`,
      actionable: true,
      priority: 'medium',
    })
  }

  // Monthly comparison
  if (metrics.monthlyComparison.percentChange > 20) {
    insights.push({
      type: 'alert',
      title: 'Spending Increase Detected',
      message: `Your expenses are up ${metrics.monthlyComparison.percentChange.toFixed(1)}% compared to last month.`,
      actionable: true,
      priority: 'high',
    })
  } else if (metrics.monthlyComparison.percentChange < -15) {
    insights.push({
      type: 'recommendation',
      title: 'Great Progress',
      message: `You have reduced your expenses by ${Math.abs(metrics.monthlyComparison.percentChange).toFixed(1)}% this month. Keep it up!`,
      actionable: false,
      priority: 'low',
    })
  }

  // Unusual spike detection
  const expenseTransactions = transactions.filter((t) => t.type === 'expense')
  if (expenseTransactions.length > 0) {
    const sortedByAmount = expenseTransactions.sort((a, b) => b.amount - a.amount)
    const avgAmount = metrics.averageTransactionAmount
    const unusualTransactions = sortedByAmount.filter(
      (t) => t.amount > avgAmount * 2.5
    )

    if (unusualTransactions.length > 0) {
      insights.push({
        type: 'warning',
        title: 'Unusual Transaction Detected',
        message: `Transaction of ${formatCurrency(unusualTransactions[0].amount)} on ${unusualTransactions[0].category} is higher than your usual spending.`,
        actionable: true,
        priority: 'medium',
      })
    }
  }

  // Savings goal recommendation
  if (metrics.totalIncome > 0 && metrics.savingsRate > 10) {
    const potentialMonthlyGoal = metrics.totalIncome * 0.2
    insights.push({
      type: 'recommendation',
      title: 'Smart Savings Goal',
      message: `Based on your income, aim to save ${formatCurrency(potentialMonthlyGoal)} per month for long-term financial security.`,
      actionable: true,
      priority: 'low',
    })
  }

  // Health score feedback
  if (metrics.financialHealthScore < 60) {
    insights.push({
      type: 'warning',
      title: 'Financial Health Below Average',
      message:
        'Your financial health score is below average. Focus on increasing savings and controlling expenses.',
      actionable: true,
      priority: 'high',
    })
  }

  return insights
}

/**
 * Predict month-end balance
 */
export function predictMonthEndBalance(
  transactions: Transaction[],
  currentBalance: number
): number {
  const now = new Date()
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0)
  const daysInMonth = monthEnd.getDate()
  const currentDay = now.getDate()
  const daysRemaining = daysInMonth - currentDay

  // Calculate daily burn rate
  const monthTransactions = transactions.filter(
    (t) => new Date(t.date) >= monthStart
  )

  const monthlyExpenses = monthTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const monthlyIncome = monthTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  // Average daily net flow
  const avgDailyNetFlow =
    (monthlyIncome - monthlyExpenses) / (currentDay || 1)

  // Predict end balance
  const predictedBalance =
    currentBalance + avgDailyNetFlow * daysRemaining

  return Math.round(predictedBalance * 100) / 100
}

export function calculateDailyBurnRate(transactions: Transaction[]): number {
  const now = new Date()
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
  const currentDay = Math.max(now.getDate(), 1)

  const monthlyExpenses = transactions
    .filter((transaction) => new Date(transaction.date) >= monthStart)
    .filter((transaction) => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0)

  return Math.round((monthlyExpenses / currentDay) * 100) / 100
}

export function detectAnomalies(
  transactions: Transaction[],
  metrics?: FinancialMetrics
): Transaction[] {
  const expenseTransactions = transactions.filter(
    (transaction) => transaction.type === 'expense'
  )

  if (expenseTransactions.length === 0) {
    return []
  }

  const averageAmount =
    metrics?.averageTransactionAmount ??
    expenseTransactions.reduce((sum, transaction) => sum + transaction.amount, 0) /
      expenseTransactions.length

  return expenseTransactions
    .filter((transaction) => transaction.amount > averageAmount * 2.5)
    .sort((a, b) => b.amount - a.amount)
}

export function calculateForecastMetrics(
  transactions: Transaction[],
  currentBalance: number,
  metrics?: FinancialMetrics
): ForecastMetrics {
  const anomalies = detectAnomalies(transactions, metrics)

  return {
    predictedBalance: predictMonthEndBalance(transactions, currentBalance),
    dailyBurnRate: calculateDailyBurnRate(transactions),
    anomalyCount: anomalies.length,
    anomalyTransaction: anomalies[0] ?? null,
  }
}

/**
 * Suggest transaction category based on description
 */
export function suggestTransactionCategory(
  description: string,
  merchant?: string
): string {
  const text = `${description} ${merchant || ''}`.toLowerCase()

  const categoryKeywords = {
    'Groceries': [
      'grocery',
      'whole foods',
      'safeway',
      'trader joe',
      'costco',
      'walmart',
      'whole',
      'food',
    ],
    'Entertainment': [
      'restaurant',
      'cafe',
      'diner',
      'pizza',
      'burger',
      'sushi',
      'dining',
      'food delivery',
      'doordash',
      'uber eats',
      'movie',
      'netflix',
      'spotify',
      'gaming',
      'concert',
      'theater',
      'entertainment',
      'game',
    ],
    'Transportation': [
      'gas',
      'shell',
      'chevron',
      'uber',
      'lyft',
      'transit',
      'parking',
      'toll',
      'car',
      'fuel',
    ],
    'Utilities': [
      'electric',
      'gas',
      'water',
      'internet',
      'phone',
      'utility',
      'bill',
    ],
    'Healthcare': [
      'doctor',
      'hospital',
      'pharmacy',
      'medical',
      'dental',
      'health',
      'clinic',
    ],
    'Shopping': [
      'amazon',
      'target',
      'bestbuy',
      'mall',
      'store',
      'shop',
      'purchase',
    ],
  }

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some((keyword) => text.includes(keyword))) {
      return category
    }
  }

  return 'Other'
}
