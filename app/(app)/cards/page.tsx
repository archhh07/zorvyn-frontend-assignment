'use client'

import { useMemo } from 'react'
import { CreditCard, Shield, Wifi } from 'lucide-react'
import { AppPage, HeroStat, PageHero, SectionCard } from '@/components/AppShell'
import { calculateFinancialMetrics } from '@/lib/insights'
import { deriveCards, formatCurrency } from '@/lib/portfolio'
import { useFinanceStore } from '@/lib/store'

export default function CardsPage() {
  const { transactions } = useFinanceStore()

  const cards = useMemo(() => {
    const metrics = calculateFinancialMetrics(transactions)
    return deriveCards(transactions, metrics)
  }, [transactions])

  const totalSpend = cards.reduce((sum, card) => sum + card.spend, 0)
  const averageUtilization =
    cards.length > 0
      ? cards.reduce((sum, card) => sum + card.utilization, 0) / cards.length
      : 0

  return (
    <AppPage>
      <PageHero
        eyebrow="Card control center"
        title="Card surfaces with live spend context."
        description="Cards now inherit the same premium language as the rest of the workspace and use current spending totals instead of isolated placeholder values."
        grid
      >
        <HeroStat label="Active cards" value={String(cards.length).padStart(2, '0')} />
        <HeroStat label="Monthly spend" value={formatCurrency(totalSpend)} />
        <HeroStat label="Avg utilization" value={`${averageUtilization.toFixed(1)}%`} />
      </PageHero>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-6">
          {cards.map((card) => (
            <div
              key={card.key}
              className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${card.tone} p-6 text-white shadow-2xl`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_32%)]" />
              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/65">{card.name}</p>
                  <p className="mt-8 text-sm text-white/70">**** {card.last4}</p>
                </div>
                <Wifi className="h-5 w-5 text-white/80" />
              </div>

              <div className="relative z-10 mt-10 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/65">This month</p>
                  <p className="mt-2 font-poppins text-3xl font-semibold">
                    {formatCurrency(card.spend)}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/65">Funding</p>
                  <p className="mt-2 font-poppins text-3xl font-semibold">{card.limitLabel}</p>
                </div>
              </div>

              <div className="relative z-10 mt-6 space-y-2">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-white/70">
                  <span>Utilization</span>
                  <span>{card.utilization.toFixed(1)}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/20">
                  <div
                    className="h-2.5 rounded-full bg-white"
                    style={{ width: `${Math.min(card.utilization, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <SectionCard
            title="Security posture"
            description="The same card controls appear in the same style system used on dashboard and settings."
          >
            <div className="space-y-4">
              {[
                'Virtual card masking enabled',
                'Real-time spend notifications active',
                'Travel alerts configured across premium cards',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-border/70 bg-background/45 px-4 py-3"
                >
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            title="Card insights"
            description="Spend concentration and card usage adapt as transaction totals change."
          >
            <div className="space-y-3">
              {cards.map((card) => (
                <div
                  key={`${card.key}-insight`}
                  className="rounded-2xl border border-border/70 bg-background/45 p-4"
                >
                  <div className="flex items-start gap-3">
                    <CreditCard className="mt-1 h-4 w-4 text-primary" />
                    <div>
                      <p className="font-semibold text-foreground">{card.name}</p>
                      <p className="text-sm leading-7 text-muted-foreground">
                        {card.status} with {formatCurrency(card.spend, true)} in monthly activity and a current utilization of {card.utilization.toFixed(1)}%.
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </section>
    </AppPage>
  )
}
