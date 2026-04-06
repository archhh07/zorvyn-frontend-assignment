'use client'

import { useMemo } from 'react'
import { AppPage, HeroStat, PageHero, SectionCard } from '@/components/AppShell'
import { calculateFinancialMetrics } from '@/lib/insights'
import { deriveInvestments, formatCurrency } from '@/lib/portfolio'
import { useFinanceStore } from '@/lib/store'

export default function InvestmentsPage() {
  const { transactions } = useFinanceStore()

  const { holdings, totalValue, weightedReturn } = useMemo(() => {
    const metrics = calculateFinancialMetrics(transactions)
    const derivedHoldings = deriveInvestments(transactions, metrics)

    const value = derivedHoldings.reduce((sum, holding) => sum + holding.value, 0)
    const returnRate =
      derivedHoldings.length > 0
        ? derivedHoldings.reduce((sum, holding) => sum + holding.change, 0) / derivedHoldings.length
        : 0

    return {
      holdings: derivedHoldings,
      totalValue: value,
      weightedReturn: returnRate,
    }
  }, [transactions])

  return (
    <AppPage>
      <PageHero
        eyebrow="Investment view"
        title="Long-term allocation with data-aware context."
        description="This page now stays visually aligned with dashboard, analytics, and accounts while using the live portfolio state to estimate allocation, value, and progress."
        grid
      >
        <HeroStat label="Portfolio value" value={formatCurrency(totalValue)} />
        <HeroStat label="Projected return" value={`${weightedReturn.toFixed(1)}%`} />
        <HeroStat label="Holdings" value={String(holdings.length).padStart(2, '0')} />
      </PageHero>

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SectionCard
          title="Current holdings"
          description="Allocation cards stay in sync with the live cash and spending picture rather than static placeholder values."
        >
          <div className="space-y-4">
            {holdings.map((holding) => (
              <div
                key={holding.symbol}
                className="rounded-2xl border border-border/70 bg-background/45 p-4"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                      {holding.symbol}
                    </p>
                    <h2 className="mt-1 text-xl font-semibold text-foreground">{holding.name}</h2>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Allocation</p>
                      <p className="mt-1 font-semibold text-foreground">{holding.allocation}%</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Value</p>
                      <p className="mt-1 font-semibold text-foreground">{formatCurrency(holding.value)}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Change</p>
                      <p className="mt-1 font-semibold text-primary">+{holding.change.toFixed(1)}%</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 h-2.5 rounded-full bg-muted/60">
                  <div
                    className="h-2.5 rounded-full bg-gradient-to-r from-primary to-secondary"
                    style={{ width: `${holding.allocation}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard
            title="Strategy notes"
            description="Narrative guidance is now tied to the same product voice used across the authenticated workspace."
          >
            <div className="space-y-3">
              {[
                'Equity exposure remains the main growth driver across the simulated portfolio.',
                'Fixed income still offsets spending variability and keeps the model balanced.',
                'Cash reserve stays visible so the investments page remains consistent with the accounts page.',
              ].map((note) => (
                <div
                  key={note}
                  className="rounded-2xl border border-border/70 bg-background/45 px-4 py-3 text-sm text-foreground"
                >
                  {note}
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            title="Goal alignment"
            description="The milestone summary now responds to the investment estimate rather than a fixed mock card."
          >
            <div className="rounded-2xl border border-border/70 bg-background/45 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Projected next milestone</p>
              <p className="mt-2 font-poppins text-3xl font-semibold text-foreground">
                {formatCurrency(totalValue * 1.18)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                If the current contribution and savings pace stays intact, the next milestone should be reachable within the next planning cycle.
              </p>
            </div>
          </SectionCard>
        </div>
      </section>
    </AppPage>
  )
}
