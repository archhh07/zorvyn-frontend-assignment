'use client'

import { motion } from 'framer-motion'
import { Edit2, Filter, Plus, RotateCcw, Search, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { FilterState, Transaction } from '@/lib/store'
import { formatCurrency } from '@/lib/portfolio'

interface TransactionsTableProps {
  transactions: Transaction[]
  filters: FilterState
  onFilterChange: {
    searchTerm: (term: string) => void
    category: (category: string | null) => void
    type: (type: 'all' | 'income' | 'expense') => void
    dateRange?: (start: Date | null, end: Date | null) => void
    reset?: () => void
  }
  onDeleteTransaction?: (id: string) => void
  onEditTransaction?: (transaction: Transaction) => void
  onAddTransaction?: () => void
  userRole: 'viewer' | 'admin'
}

const categoryColors = {
  Salary: 'bg-green-100 text-green-700',
  Freelance: 'bg-green-100 text-green-700',
  Rent: 'bg-blue-100 text-blue-700',
  Utilities: 'bg-indigo-100 text-indigo-700',
  Groceries: 'bg-emerald-100 text-emerald-700',
  Entertainment: 'bg-purple-100 text-purple-700',
  Transportation: 'bg-orange-100 text-orange-700',
  Healthcare: 'bg-red-100 text-red-700',
  Shopping: 'bg-pink-100 text-pink-700',
  Restaurants: 'bg-amber-100 text-amber-700',
  Other: 'bg-gray-100 text-gray-700',
}

export function TransactionsTable({
  transactions,
  filters,
  onFilterChange,
  onDeleteTransaction,
  onEditTransaction,
  onAddTransaction,
  userRole,
}: TransactionsTableProps) {
  const [sortBy, setSortBy] = useState<'date' | 'amount' | 'category' | 'type'>('date')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((transaction) => {
        const searchMatch =
          !filters.searchTerm ||
          transaction.description.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          (transaction.merchant?.toLowerCase().includes(filters.searchTerm.toLowerCase()) ?? false)

        const categoryMatch =
          !filters.selectedCategory || transaction.category === filters.selectedCategory

        const typeMatch =
          filters.transactionType === 'all' || transaction.type === filters.transactionType

        const startMatch =
          !filters.dateRange.start || new Date(transaction.date) >= filters.dateRange.start
        const endMatch =
          !filters.dateRange.end || new Date(transaction.date) <= filters.dateRange.end

        return searchMatch && categoryMatch && typeMatch && startMatch && endMatch
      })
      .sort((left, right) => {
        const comparison =
          sortBy === 'date'
            ? new Date(right.date).getTime() - new Date(left.date).getTime()
            : sortBy === 'amount'
              ? right.amount - left.amount
              : sortBy === 'category'
                ? right.category.localeCompare(left.category)
                : right.type.localeCompare(left.type)

        return sortOrder === 'asc' ? -comparison : comparison
      })
  }, [filters, sortBy, sortOrder, transactions])

  const categories = [...new Set(transactions.map((transaction) => transaction.category))].sort()

  const sortIndicator = (column: typeof sortBy) => {
    if (sortBy !== column) return ''
    return sortOrder === 'desc' ? 'v' : '^'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="premium-panel"
    >
      <div className="relative z-10">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h3 className="font-poppins text-xl font-semibold text-foreground">Transactions</h3>
            <p className="text-sm text-muted-foreground">
              {filteredTransactions.length} visible transactions
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-border/70 bg-background/45 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {userRole === 'admin' ? 'Admin access enabled' : 'Viewer access enabled'}
            </span>

            {userRole === 'admin' && onAddTransaction ? (
              <button
                onClick={onAddTransaction}
                className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-2.5 text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Plus className="h-4 w-4" />
                Add Transaction
              </button>
            ) : null}
          </div>
        </div>

        <div className="mb-6 space-y-4">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by description or merchant..."
                value={filters.searchTerm}
                onChange={(event) => onFilterChange.searchTerm(event.target.value)}
                className="w-full rounded-xl border border-border bg-muted/30 py-2.5 pl-10 pr-4 text-foreground placeholder-muted-foreground transition-colors focus:border-primary focus:outline-none"
              />
            </div>

            {onFilterChange.reset ? (
              <button
                type="button"
                onClick={onFilterChange.reset}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            ) : null}
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <select
              value={filters.selectedCategory || ''}
              onChange={(event) => onFilterChange.category(event.target.value || null)}
              className="rounded-xl border border-border bg-muted/30 px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:outline-none"
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={filters.transactionType}
              onChange={(event) =>
                onFilterChange.type(event.target.value as 'all' | 'income' | 'expense')
              }
              className="rounded-xl border border-border bg-muted/30 px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:outline-none"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expenses</option>
            </select>

            <input
              type="date"
              value={
                filters.dateRange.start
                  ? new Date(filters.dateRange.start).toISOString().split('T')[0]
                  : ''
              }
              onChange={(event) =>
                onFilterChange.dateRange?.(
                  event.target.value ? new Date(event.target.value) : null,
                  filters.dateRange.end
                )
              }
              className="rounded-xl border border-border bg-muted/30 px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:outline-none"
            />

            <input
              type="date"
              value={
                filters.dateRange.end
                  ? new Date(filters.dateRange.end).toISOString().split('T')[0]
                  : ''
              }
              onChange={(event) =>
                onFilterChange.dateRange?.(
                  filters.dateRange.start,
                  event.target.value ? new Date(event.target.value) : null
                )
              }
              className="rounded-xl border border-border bg-muted/30 px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        {filteredTransactions.length === 0 ? (
          <div className="flex h-48 items-center justify-center rounded-[1.25rem] border border-dashed border-border/70 bg-background/35 text-center">
            <div>
              <Filter className="mx-auto h-12 w-12 text-muted-foreground/50" />
              <p className="mt-2 text-muted-foreground">No transactions found</p>
              <p className="mt-1 text-sm text-muted-foreground/80">
                Try adjusting the search term or filters.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-4 md:hidden">
              {filteredTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="rounded-[1.25rem] border border-border/70 bg-background/45 p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-inter text-sm font-medium text-foreground">
                        {transaction.description}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {transaction.merchant || transaction.category}
                      </p>
                    </div>
                    <span
                      className={`inline-block rounded-lg px-3 py-1 text-xs font-medium ${
                        transaction.type === 'income'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {transaction.type}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Date</p>
                      <p className="mt-1 text-foreground">
                        {new Date(transaction.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Amount</p>
                      <p
                        className={`mt-1 font-poppins font-semibold ${
                          transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span
                      className={`inline-block rounded-lg px-3 py-1 text-xs font-medium ${
                        categoryColors[transaction.category as keyof typeof categoryColors] ||
                        categoryColors.Other
                      }`}
                    >
                      {transaction.category}
                    </span>

                    {userRole === 'admin' ? (
                      <div className="flex items-center gap-2">
                        {onEditTransaction ? (
                          <button
                            onClick={() => onEditTransaction(transaction)}
                            className="rounded-lg border border-border px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
                          >
                            Edit
                          </button>
                        ) : null}
                        {onDeleteTransaction ? (
                          <button
                            onClick={() => onDeleteTransaction(transaction.id)}
                            className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50"
                          >
                            Delete
                          </button>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th
                      className="cursor-pointer px-4 py-3 text-left font-poppins font-semibold text-foreground transition-colors hover:text-primary"
                      onClick={() => {
                        setSortBy('date')
                        setSortOrder(sortBy === 'date' && sortOrder === 'desc' ? 'asc' : 'desc')
                      }}
                    >
                      Date {sortIndicator('date')}
                    </th>
                    <th className="px-4 py-3 text-left font-poppins font-semibold text-foreground">
                      Description
                    </th>
                    <th
                      className="cursor-pointer px-4 py-3 text-left font-poppins font-semibold text-foreground transition-colors hover:text-primary"
                      onClick={() => {
                        setSortBy('category')
                        setSortOrder(sortBy === 'category' && sortOrder === 'desc' ? 'asc' : 'desc')
                      }}
                    >
                      Category {sortIndicator('category')}
                    </th>
                    <th
                      className="cursor-pointer px-4 py-3 text-left font-poppins font-semibold text-foreground transition-colors hover:text-primary"
                      onClick={() => {
                        setSortBy('type')
                        setSortOrder(sortBy === 'type' && sortOrder === 'desc' ? 'asc' : 'desc')
                      }}
                    >
                      Type {sortIndicator('type')}
                    </th>
                    <th
                      className="cursor-pointer px-4 py-3 text-right font-poppins font-semibold text-foreground transition-colors hover:text-primary"
                      onClick={() => {
                        setSortBy('amount')
                        setSortOrder(sortBy === 'amount' && sortOrder === 'desc' ? 'asc' : 'desc')
                      }}
                    >
                      Amount {sortIndicator('amount')}
                    </th>
                    {userRole === 'admin' ? (
                      <th className="px-4 py-3 text-center font-poppins font-semibold text-foreground">
                        Actions
                      </th>
                    ) : null}
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="border-b border-border/50 transition-colors hover:bg-muted/20"
                    >
                      <td className="whitespace-nowrap px-4 py-3 font-inter text-sm text-foreground">
                        {new Date(transaction.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-inter text-sm font-medium text-foreground">
                            {transaction.description}
                          </p>
                          {transaction.merchant ? (
                            <p className="text-xs text-muted-foreground">{transaction.merchant}</p>
                          ) : null}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded-lg px-3 py-1 text-xs font-medium ${
                            categoryColors[transaction.category as keyof typeof categoryColors] ||
                            categoryColors.Other
                          }`}
                        >
                          {transaction.category}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded-lg px-3 py-1 text-xs font-medium ${
                            transaction.type === 'income'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {transaction.type}
                        </span>
                      </td>
                      <td
                        className={`px-4 py-3 text-right font-poppins font-semibold ${
                          transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                      </td>
                      {userRole === 'admin' ? (
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center gap-2">
                            {onEditTransaction ? (
                              <button
                                onClick={() => onEditTransaction(transaction)}
                                className="rounded p-1 text-primary transition-colors hover:bg-primary/10"
                                title="Edit"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                            ) : null}
                            {onDeleteTransaction ? (
                              <button
                                onClick={() => onDeleteTransaction(transaction.id)}
                                className="rounded p-1 text-red-600 transition-colors hover:bg-red-100"
                                title="Delete"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            ) : null}
                          </div>
                        </td>
                      ) : null}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </motion.div>
  )
}
