'use client'

import { useEffect, useMemo, useState } from 'react'
import { ShieldCheck, ShieldEllipsis } from 'lucide-react'
import { toast } from 'sonner'
import { AppPage, HeroStat, PageHero, SectionCard } from '@/components/AppShell'
import { LoadingShimmer } from '@/components/LoadingShimmer'
import { TransactionModal } from '@/components/TransactionModal'
import { TransactionsTable } from '@/components/TransactionsTable'
import { buildExportPayload, downloadJsonExport } from '@/lib/export'
import { calculateFinancialMetrics, generateAIInsights } from '@/lib/insights'
import { formatCurrency } from '@/lib/portfolio'
import { Transaction, useFinanceStore } from '@/lib/store'

export default function TransactionsPage() {
  const {
    transactions,
    filters,
    setSearchTerm,
    setSelectedCategory,
    setTransactionType,
    setDateRange,
    resetFilters,
    userRole,
    setUserRole,
    deleteTransaction,
    addTransaction,
    updateTransaction,
  } = useFinanceStore()

  const [mounted, setMounted] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const summary = useMemo(() => {
    const metrics = calculateFinancialMetrics(transactions)
    const insights = generateAIInsights(transactions, metrics)
    const expenseCount = transactions.filter((transaction) => transaction.type === 'expense').length
    const incomeCount = transactions.length - expenseCount

    return {
      metrics,
      insights,
      expenseCount,
      incomeCount,
    }
  }, [transactions])

  if (!mounted) {
    return <LoadingShimmer />
  }

  const handleExport = () => {
    const payload = buildExportPayload(transactions, summary.metrics, summary.insights)
    downloadJsonExport('financeflow-transactions', payload)
    toast.success('Transactions export created', {
      description: 'A JSON backup of the visible transaction model was downloaded.',
    })
  }

  const handleSubmit = (transaction: Omit<Transaction, 'id'>) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, transaction)
      toast.success('Transaction updated')
      setEditingTransaction(null)
    } else {
      addTransaction(transaction)
      toast.success('Transaction added')
    }
    setIsModalOpen(false)
  }

  return (
    <AppPage>
      <PageHero
        eyebrow="Transactions workspace"
        title="Search, edit, and review activity from one organized surface."
        description="This page is now the operational center for the rest of the product. Dashboard insights, category cards, and analytics routes all lead back here with meaningful filters."
        grid
      >
        <HeroStat label="Total transactions" value={String(transactions.length)} />
        <HeroStat label="Income entries" value={String(summary.incomeCount)} />
        <HeroStat label="Expense entries" value={String(summary.expenseCount)} />
      </PageHero>

      <SectionCard
        title="Role-aware controls"
        description="Admin mode unlocks create, edit, and delete actions. Viewer mode keeps the page interactive while preventing changes."
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExport}
              className="rounded-full border border-border/70 bg-background/45 px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Export JSON
            </button>
            <div className="rounded-full border border-border/70 bg-background/45 px-4 py-2">
              <label className="mr-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Demo role
              </label>
              <select
                value={userRole}
                onChange={(e) => setUserRole(e.target.value as 'viewer' | 'admin')}
                className="bg-transparent text-sm font-semibold text-foreground focus:outline-none"
              >
                <option value="viewer">Viewer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/45 px-4 py-2 text-sm font-semibold text-foreground">
              {userRole === 'admin' ? (
                <ShieldCheck className="h-4 w-4 text-primary" />
              ) : (
                <ShieldEllipsis className="h-4 w-4 text-primary" />
              )}
              {userRole === 'admin' ? 'Admin mode enabled' : 'Viewer mode enabled'}
            </div>
          </div>
          <div className="rounded-[1.2rem] border border-border/70 bg-background/45 px-4 py-3 text-sm text-muted-foreground">
            Live balance impact: <span className="font-semibold text-foreground">{formatCurrency(summary.metrics.totalBalance)}</span>
          </div>
        </div>
      </SectionCard>

      <TransactionsTable
        transactions={transactions}
        filters={filters}
        onFilterChange={{
          searchTerm: setSearchTerm,
          category: setSelectedCategory,
          type: setTransactionType,
          dateRange: setDateRange,
          reset: resetFilters,
        }}
        onDeleteTransaction={(id) => {
          if (userRole === 'admin') {
            deleteTransaction(id)
            toast.success('Transaction deleted')
          }
        }}
        onEditTransaction={(transaction) => {
          if (userRole === 'admin') {
            setEditingTransaction(transaction)
            setIsModalOpen(true)
          }
        }}
        onAddTransaction={() => {
          if (userRole === 'admin') {
            setEditingTransaction(null)
            setIsModalOpen(true)
          }
        }}
        userRole={userRole}
      />

      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingTransaction(null)
        }}
        onSubmit={handleSubmit}
        initialData={editingTransaction || undefined}
        isEditing={!!editingTransaction}
      />
    </AppPage>
  )
}
