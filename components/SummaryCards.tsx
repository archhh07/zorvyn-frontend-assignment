'use client'

import { motion } from 'framer-motion'
import { TrendingDown, TrendingUp, Wallet } from 'lucide-react'
import { formatCurrency } from '@/lib/portfolio'

interface SummaryCardsProps {
  totalBalance: number
  totalIncome: number
  totalExpenses: number
}

export function SummaryCards({
  totalBalance,
  totalIncome,
  totalExpenses,
}: SummaryCardsProps) {
  const cards = [
    {
      title: 'Total balance',
      value: totalBalance,
      icon: Wallet,
      iconTone: 'bg-primary/10 text-primary',
      detail: 'Live balance across the connected portfolio.',
    },
    {
      title: 'Total income',
      value: totalIncome,
      icon: TrendingUp,
      iconTone: 'bg-emerald-500/10 text-emerald-600',
      detail: 'Income entries tracked in the current data set.',
    },
    {
      title: 'Total expenses',
      value: totalExpenses,
      icon: TrendingDown,
      iconTone: 'bg-orange-500/10 text-orange-600',
      detail: 'Expense entries feeding charts and insights.',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {cards.map((card, index) => {
        const Icon = card.icon

        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            whileHover={{ y: -4 }}
            className="premium-panel"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  {card.title}
                </p>
                <div className={`rounded-2xl p-3 ${card.iconTone}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-5 font-poppins text-4xl font-semibold text-foreground">
                {formatCurrency(card.value)}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">{card.detail}</p>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
