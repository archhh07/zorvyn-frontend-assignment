import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type UserRole = 'viewer' | 'admin'

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: UserRole
  createdAt: Date
}

export interface Transaction {
  id: string
  date: Date
  amount: number
  category: string
  type: 'income' | 'expense'
  description: string
  merchant?: string
}

export interface FilterState {
  searchTerm: string
  selectedCategory: string | null
  dateRange: {
    start: Date | null
    end: Date | null
  }
  transactionType: 'all' | 'income' | 'expense'
}

export interface NotificationSettings {
  transactionAlerts: boolean
  sessionProtection: boolean
  privacyMode: boolean
}

export interface SupportRequest {
  id: string
  name: string
  email: string
  subject: string
  message: string
  createdAt: Date
  status: 'open' | 'resolved'
}

export interface FinanceStore {
  user: User | null
  isAuthenticated: boolean
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  setUser: (user: User | null) => void
  requestPasswordReset: (email: string) => Promise<{ email: string; requestedAt: Date }>

  userRole: UserRole
  setUserRole: (role: UserRole) => void


  transactions: Transaction[]
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void
  deleteTransaction: (id: string) => void

  filters: FilterState
  setSearchTerm: (term: string) => void
  setSelectedCategory: (category: string | null) => void
  setDateRange: (start: Date | null, end: Date | null) => void
  setTransactionType: (type: 'all' | 'income' | 'expense') => void
  resetFilters: () => void

  darkMode: boolean
  toggleDarkMode: () => void

  notificationSettings: NotificationSettings
  toggleNotificationSetting: (setting: keyof NotificationSettings) => void

  supportRequests: SupportRequest[]
  submitSupportRequest: (request: Omit<SupportRequest, 'id' | 'createdAt' | 'status'>) => Promise<SupportRequest>
}

function daysAgo(days: number) {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date
}

function createId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`
}

function createMockTransactions(): Transaction[] {
  return [
    {
      id: '1',
      date: daysAgo(34),
      amount: 4800,
      category: 'Salary',
      type: 'income',
      description: 'Monthly salary deposit',
      merchant: 'Tech Corp Inc',
    },
    {
      id: '2',
      date: daysAgo(32),
      amount: 1250,
      category: 'Rent',
      type: 'expense',
      description: 'Apartment rent',
      merchant: 'Northside Living',
    },
    {
      id: '3',
      date: daysAgo(28),
      amount: 168.4,
      category: 'Groceries',
      type: 'expense',
      description: 'Weekly groceries',
      merchant: 'Whole Foods',
    },
    {
      id: '4',
      date: daysAgo(24),
      amount: 92.5,
      category: 'Entertainment',
      type: 'expense',
      description: 'Streaming and cinema',
      merchant: 'Netflix + AMC',
    },
    {
      id: '5',
      date: daysAgo(18),
      amount: 5200,
      category: 'Salary',
      type: 'income',
      description: 'Monthly salary deposit',
      merchant: 'Tech Corp Inc',
    },
    {
      id: '6',
      date: daysAgo(14),
      amount: 1280,
      category: 'Rent',
      type: 'expense',
      description: 'Apartment rent',
      merchant: 'Northside Living',
    },
    {
      id: '7',
      date: daysAgo(11),
      amount: 214.8,
      category: 'Groceries',
      type: 'expense',
      description: 'Kitchen restock',
      merchant: "Trader Joe's",
    },
    {
      id: '8',
      date: daysAgo(9),
      amount: 76.2,
      category: 'Transportation',
      type: 'expense',
      description: 'Fuel and parking',
      merchant: 'Shell Gas Station',
    },
    {
      id: '9',
      date: daysAgo(6),
      amount: 340,
      category: 'Healthcare',
      type: 'expense',
      description: 'Doctor consultation',
      merchant: 'City Medical Center',
    },
    {
      id: '10',
      date: daysAgo(4),
      amount: 620,
      category: 'Freelance',
      type: 'income',
      description: 'Consulting project payout',
      merchant: 'Client ABC',
    },
    {
      id: '11',
      date: daysAgo(3),
      amount: 410,
      category: 'Utilities',
      type: 'expense',
      description: 'Electricity and water bill',
      merchant: 'City Utilities',
    },
    {
      id: '12',
      date: daysAgo(1),
      amount: 148,
      category: 'Shopping',
      type: 'expense',
      description: 'Home office supplies',
      merchant: 'Target',
    },
  ]
}

const mockTransactions = createMockTransactions()

function normalizeTransaction(transaction: Transaction | (Omit<Transaction, 'date'> & { date: string })) {
  return {
    ...transaction,
    date: new Date(transaction.date),
  }
}

function normalizeUser(user: User | null) {
  if (!user) return null

  return {
    ...user,
    createdAt: new Date(user.createdAt),
  }
}

function normalizeSupportRequest(
  request: SupportRequest | (Omit<SupportRequest, 'createdAt'> & { createdAt: string })
) {
  return {
    ...request,
    createdAt: new Date(request.createdAt),
  }
}

export const useFinanceStore = create<FinanceStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      sidebarOpen: true,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      login: async (email: string) => {
        const mockUser: User = {
          id: createId('user'),
          email,
          name: email.split('@')[0],
          role: 'viewer',
          createdAt: new Date(),
        }
        set({ user: mockUser, isAuthenticated: true })
      },
      register: async (name: string, email: string) => {
        const mockUser: User = {
          id: createId('user'),
          email,
          name,
          role: 'viewer',
          createdAt: new Date(),
        }
        set({ user: mockUser, isAuthenticated: true })
      },
      logout: () => set({ user: null, isAuthenticated: false }),
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      requestPasswordReset: async (email: string) => ({
        email,
        requestedAt: new Date(),
      }),

      userRole: 'viewer',
      setUserRole: (role) =>
        set((state) => ({
          userRole: role,
          user: state.user ? { ...state.user, role } : state.user,
        })),

      // resetDemoData removed

      transactions: mockTransactions,

      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [
            ...state.transactions,
            {
              ...transaction,
              id: createId('txn'),
            },
          ],
        })),

      updateTransaction: (id, transaction) =>
        set((state) => ({
          transactions: state.transactions.map((item) =>
            item.id === id ? { ...item, ...transaction } : item
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((item) => item.id !== id),
        })),

      filters: {
        searchTerm: '',
        selectedCategory: null,
        dateRange: {
          start: null,
          end: null,
        },
        transactionType: 'all',
      },

      setSearchTerm: (term) =>
        set((state) => ({
          filters: { ...state.filters, searchTerm: term },
        })),

      setSelectedCategory: (category) =>
        set((state) => ({
          filters: { ...state.filters, selectedCategory: category },
        })),

      setDateRange: (start, end) =>
        set((state) => ({
          filters: {
            ...state.filters,
            dateRange: { start, end },
          },
        })),

      setTransactionType: (type) =>
        set((state) => ({
          filters: { ...state.filters, transactionType: type },
        })),

      resetFilters: () =>
        set(() => ({
          filters: {
            searchTerm: '',
            selectedCategory: null,
            dateRange: {
              start: null,
              end: null,
            },
            transactionType: 'all',
          },
        })),

      darkMode: false,
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      notificationSettings: {
        transactionAlerts: true,
        sessionProtection: true,
        privacyMode: true,
      },
      toggleNotificationSetting: (setting) =>
        set((state) => ({
          notificationSettings: {
            ...state.notificationSettings,
            [setting]: !state.notificationSettings[setting],
          },
        })),

      supportRequests: [],
      submitSupportRequest: async (request) => {
        const nextRequest: SupportRequest = {
          ...request,
          id: createId('support'),
          createdAt: new Date(),
          status: 'open',
        }

        set((state) => ({
          supportRequests: [nextRequest, ...state.supportRequests],
        }))

        return nextRequest
      },
    }),
    {
      name: 'fintech-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        userRole: state.userRole,
        transactions: state.transactions,
        darkMode: state.darkMode,
        notificationSettings: state.notificationSettings,
        supportRequests: state.supportRequests,
      }),
      merge: (persistedState, currentState) => {
        const typedState = persistedState as Partial<FinanceStore> | undefined

        if (!typedState) {
          return currentState
        }

        return {
          ...currentState,
          ...typedState,
          user: normalizeUser(typedState.user ?? currentState.user),
          transactions: (typedState.transactions ?? currentState.transactions).map(normalizeTransaction),
          supportRequests: (typedState.supportRequests ?? currentState.supportRequests).map(
            normalizeSupportRequest
          ),
        }
      },
    }
  )
)
