/**
 * FinanceFlow Type Definitions
 * Comprehensive TypeScript types for the application
 */

import { Transaction, FilterState, UserRole } from './store'

/**
 * Financial metrics and calculations
 */
export interface FinancialMetrics {
  totalBalance: number
  totalIncome: number
  totalExpenses: number
  savingsRate: number
  averageTransactionAmount: number
  highestSpendingCategory: string
  highestSpendingAmount: number
  monthlyComparison: MonthlyComparison
  financialHealthScore: number
}

export interface MonthlyComparison {
  thisMonth: number
  lastMonth: number
  percentChange: number
}

/**
 * Insights and Recommendations
 */
export interface AIInsight {
  type: 'alert' | 'recommendation' | 'warning'
  title: string
  message: string
  actionable: boolean
  priority: 'high' | 'medium' | 'low'
}

/**
 * Chart Data Structures
 */
export interface BalanceTrendPoint {
  date: string
  balance: number
}

export interface CategorySpendingData {
  name: string
  value: number
}

/**
 * API Response Types
 */
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface TransactionResponse {
  transaction: Transaction
  metrics: FinancialMetrics
}

/**
 * Form Data Types
 */
export interface TransactionFormData {
  date: string
  amount: string
  category: string
  type: 'income' | 'expense'
  description: string
  merchant: string
}

/**
 * UI State Types
 */
export interface ModalState {
  isOpen: boolean
  mode: 'add' | 'edit'
  selectedTransaction?: Transaction
}

export interface DashboardState {
  darkMode: boolean
  userRole: UserRole
  isLoading: boolean
  error?: string
}

/**
 * Report Types
 */
export interface FinancialReport {
  period: string
  metrics: FinancialMetrics
  transactions: Transaction[]
  insights: AIInsight[]
  generatedAt: Date
}

export interface ExportData {
  metrics: FinancialMetrics
  transactions: Transaction[]
  exportDate: string
}

/**
 * Category Types
 */
export type TransactionCategory =
  | 'Salary'
  | 'Freelance'
  | 'Rent'
  | 'Utilities'
  | 'Groceries'
  | 'Entertainment'
  | 'Transportation'
  | 'Healthcare'
  | 'Shopping'
  | 'Other'

export const TRANSACTION_CATEGORIES: TransactionCategory[] = [
  'Salary',
  'Freelance',
  'Rent',
  'Utilities',
  'Groceries',
  'Entertainment',
  'Transportation',
  'Healthcare',
  'Shopping',
  'Other',
]

/**
 * Validation Types
 */
export interface ValidationIssue {
  field: string
  message: string
}

export interface FormValidationResult {
  isValid: boolean
  errors: ValidationIssue[]
}

/**
 * Filter and Sort Types
 */
export type SortField = 'date' | 'amount'
export type SortOrder = 'asc' | 'desc'
export type TransactionType = 'all' | 'income' | 'expense'

export interface TableSortState {
  field: SortField
  order: SortOrder
}

/**
 * Chart Configuration Types
 */
export interface ChartConfig {
  colors: string[]
  animationDuration: number
  animationEasing: string
}

/**
 * Notification Types
 */
export interface Notification {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  title: string
  message: string
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
}

/**
 * User Preferences
 */
export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  role: UserRole
  language: string
  currency: string
  dateFormat: string
  decimalPlaces: number
}

/**
 * Analytics Event Types
 */
export interface AnalyticsEvent {
  name: string
  properties: Record<string, any>
  timestamp: Date
}

/**
 * Error Types
 */
export class FormValidationError extends Error {
  constructor(message: string, public field?: string) {
    super(message)
    this.name = 'FormValidationError'
  }
}

export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public data?: any
  ) {
    super(message)
    this.name = 'ApiError'
  }
}
