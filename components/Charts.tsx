'use client'

import { motion } from 'framer-motion'
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Transaction } from '@/lib/store'
import { formatCurrency } from '@/lib/portfolio'

interface ChartsProps {
  transactions: Transaction[]
}

export function BalanceTrendChart({ transactions }: { transactions: Transaction[] }) {
  // Generate daily balance data
  let runningBalance = 10000
  const data = [...transactions]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((t) => {
      if (t.type === 'income') {
        runningBalance += t.amount
      } else {
        runningBalance -= t.amount
      }
      return {
        date: new Date(t.date).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        }),
        balance: Math.round(runningBalance * 100) / 100,
      }
    })

  // Add initial data point
  if (data.length === 0) {
    data.push({ date: 'Start', balance: 10000 })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="premium-panel"
    >
      <div className="relative z-10">
        <h3 className="font-poppins text-lg font-semibold text-foreground">
          Balance Trend
        </h3>
        <p className="text-sm text-muted-foreground">Last 30 days</p>

        <div className="mt-6 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="rgb(22, 160, 133)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="rgb(22, 160, 133)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="date" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
              }}
              formatter={(value: any) => formatCurrency(Number(value))}
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="rgb(22, 160, 133)"
              fillOpacity={1}
              fill="url(#colorBalance)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      </div>
    </motion.div>
  )
}

export function SpendingBreakdownChart({
  transactions,
}: {
  transactions: Transaction[]
}) {
  // Calculate spending by category
  const categoryData = transactions
    .filter((t) => t.type === 'expense')
    .reduce(
      (acc, t) => {
        const existing = acc.find((item) => item.name === t.category)
        if (existing) {
          existing.value += t.amount
        } else {
          acc.push({ name: t.category, value: t.amount })
        }
        return acc
      },
      [] as Array<{ name: string; value: number }>
    )
    .sort((a, b) => b.value - a.value)

  if (categoryData.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="premium-panel"
      >
        <div className="relative z-10">
          <h3 className="font-poppins text-lg font-semibold text-foreground">
            Spending Breakdown
          </h3>
          <p className="text-sm text-muted-foreground">By category</p>
          <div className="flex h-80 items-center justify-center">
            <p className="text-muted-foreground">No expenses yet</p>
          </div>
        </div>
      </motion.div>
    )
  }

  const COLORS = [
    'rgb(22, 160, 133)',
    'rgb(165, 105, 189)',
    'rgb(15, 52, 96)',
    'rgb(210, 70, 70)',
    'rgb(255, 140, 0)',
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="premium-panel"
    >
      <div className="relative z-10">
        <h3 className="font-poppins text-lg font-semibold text-foreground">
          Spending Breakdown
        </h3>
        <p className="text-sm text-muted-foreground">By category</p>

        <div className="mt-6 flex flex-col gap-6 md:flex-row">
        <div className="h-80 flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                }}
                formatter={(value: any) => formatCurrency(Number(value))}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          {categoryData.map((category, index) => {
            const total = categoryData.reduce((sum, cat) => sum + cat.value, 0)
            const percentage = ((category.value / total) * 100).toFixed(1)

            return (
              <div
                key={category.name}
                className="rounded-lg bg-muted/50 p-3 transition-colors hover:bg-muted"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{
                        backgroundColor:
                          COLORS[index % COLORS.length],
                      }}
                    />
                    <span className="font-inter text-sm font-medium text-foreground">
                      {category.name}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {percentage}%
                  </span>
                </div>
                <p className="mt-1 font-poppins text-sm font-semibold text-foreground">
                  {formatCurrency(category.value)}
                </p>
              </div>
            )
          })}
        </div>
      </div>
      </div>
    </motion.div>
  )
}

export function ChartsGrid({ transactions }: ChartsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <BalanceTrendChart transactions={transactions} />
      <SpendingBreakdownChart transactions={transactions} />
    </div>
  )
}
