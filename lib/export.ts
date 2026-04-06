import { Transaction } from './store'
import { FinancialMetrics, AIInsight } from './insights'

interface ExportPayload {
  exportedAt: string
  metrics: FinancialMetrics
  insights: AIInsight[]
  transactions: Array<
    Omit<Transaction, 'date'> & {
      date: string
    }
  >
}

export function buildExportPayload(
  transactions: Transaction[],
  metrics: FinancialMetrics,
  insights: AIInsight[]
): ExportPayload {
  return {
    exportedAt: new Date().toISOString(),
    metrics,
    insights,
    transactions: transactions.map((transaction) => ({
      ...transaction,
      date: new Date(transaction.date).toISOString(),
    })),
  }
}

export function downloadJsonExport(
  filenamePrefix: string,
  payload: ExportPayload
) {
  if (typeof window === 'undefined') {
    return
  }

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  })
  const url = window.URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  const stamp = new Date().toISOString().replace(/[:.]/g, '-')

  anchor.href = url
  anchor.download = `${filenamePrefix}-${stamp}.json`
  anchor.click()

  window.URL.revokeObjectURL(url)
}
