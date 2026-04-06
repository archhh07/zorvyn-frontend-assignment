'use client'

import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { AppPage, HeroStat, PageHero, SectionCard } from '@/components/AppShell'
import { calculateFinancialMetrics } from '@/lib/insights'
import {
  buildBalanceSeries,
  formatCurrency,
  getTopCategories,
} from '@/lib/portfolio'
import { useFinanceStore } from '@/lib/store'

export default function AnalyticsPage() {
  const { transactions } = useFinanceStore()

  const analytics = useMemo(() => {
    const metrics = calculateFinancialMetrics(transactions)
    const categories = getTopCategories(transactions, 5).map((item) => ({
      name: item.category,
      total: Math.round(item.amount * 100) / 100,
      share: item.share,
    }))

    return {
      metrics,
      categories,
      timeline: buildBalanceSeries(transactions),
    }
  }, [transactions])

  return (
    <AppPage>
      <PageHero
        eyebrow="Pattern intelligence"
        title="Analytics with the same voice as the dashboard."
        description="The charts now live inside the same page shell and visual rhythm as the rest of the authenticated app, while still using the live transaction model underneath."
        grid
      >
        <HeroStat label="Top category" value={analytics.categories[0]?.name || 'N/A'} />
        <HeroStat label="Balance points" value={String(analytics.timeline.length).padStart(2, '0')} />
        <HeroStat
          label="Expense categories"
          value={String(analytics.categories.length).padStart(2, '0')}
        />
      </PageHero>

      <section className="grid gap-6 xl:grid-cols-2">
        <SectionCard
          title="Top spending categories"
          description="Category pressure comes directly from expense activity and updates automatically after transaction changes."
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.categories}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '16px',
                  }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Bar dataKey="total" radius={[12, 12, 0, 0]} fill="rgb(184, 149, 82)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard
          title="Balance trajectory"
          description="The trend line mirrors the same running balance logic used on the dashboard."
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.timeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="label" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '16px',
                  }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Line
                  type="monotone"
                  dataKey="balance"
                  stroke="rgb(104, 144, 196)"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: 'Monthly movement',
            body: `${analytics.metrics.monthlyComparison.percentChange >= 0 ? 'Spending is up' : 'Spending is down'} ${Math.abs(analytics.metrics.monthlyComparison.percentChange).toFixed(1)}% compared with last month.`,
          },
          {
            title: 'Savings posture',
            body: `Current savings rate sits at ${analytics.metrics.savingsRate.toFixed(1)}%, which keeps the planning story aligned with the dashboard and settings pages.`,
          },
          {
            title: 'Recommended review',
            body: analytics.categories[0]
              ? `${analytics.categories[0].name} is the largest expense concentration right now and is a good candidate for closer review.`
              : 'Add more expense data to unlock stronger category-level guidance.',
          },
        ].map((item) => (
          <SectionCard key={item.title} title={item.title} description={item.body}>
            <div className="rounded-2xl border border-border/70 bg-background/45 p-4 text-sm leading-7 text-muted-foreground">
              These narrative cards are intentionally consistent with the dashboard guidance patterns so the product reads as one system.
            </div>
          </SectionCard>
        ))}
      </section>
    </AppPage>
  )
}
