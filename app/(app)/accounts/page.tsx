'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { AppPage, HeroStat, PageHero, SectionCard } from '@/components/AppShell'
import { calculateFinancialMetrics } from '@/lib/insights'
import {
  deriveAccounts,
  deriveUpcomingObligations,
  formatCurrency,
} from '@/lib/portfolio'
import { useFinanceStore } from '@/lib/store'

export default function AccountsPage() {
  const { transactions } = useFinanceStore()

  const { accounts, obligations, liquidityTotal } = useMemo(() => {
    const metrics = calculateFinancialMetrics(transactions)
    const derivedAccounts = deriveAccounts(transactions, metrics)
    const derivedObligations = deriveUpcomingObligations(transactions)

    return {
      accounts: derivedAccounts,
      obligations: derivedObligations,
      liquidityTotal: derivedAccounts.reduce((sum, account) => sum + account.balance, 0),
    }
  }, [transactions])

  return (
    <AppPage>
      <PageHero
        eyebrow="Account overview"
        title="Cash positions that actually reflect portfolio activity."
        description="Account balances and obligations now follow the live transaction store, so this page stays in sync with the dashboard instead of feeling like a separate mock screen."
        grid
      >
        <HeroStat label="Liquid cash" value={formatCurrency(liquidityTotal)} />
        <HeroStat label="Active accounts" value={String(accounts.length).padStart(2, '0')} />
        <HeroStat
          label="Upcoming obligations"
          value={String(obligations.length).padStart(2, '0')}
        />
      </PageHero>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          {accounts.map((account) => (
            <SectionCard
              key={account.key}
              title={account.name}
              description={`${account.provider} remains tied into transactions, cards, and dashboard totals.`}
              actionHref="/transactions"
              actionLabel="Review activity"
            >
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-border/70 bg-background/45 px-5 py-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Balance</p>
                  <p className="mt-2 font-poppins text-3xl font-semibold text-foreground">
                    {formatCurrency(account.balance)}
                  </p>
                </div>
                <div className="rounded-2xl border border-border/70 bg-background/45 px-5 py-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">30 day move</p>
                  <p className="mt-2 font-poppins text-3xl font-semibold text-primary">
                    {formatCurrency(account.change)}
                  </p>
                </div>
                <div className="rounded-2xl border border-border/70 bg-background/45 px-5 py-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Portfolio share</p>
                  <p className="mt-2 font-poppins text-3xl font-semibold text-foreground">
                    {account.utilization.toFixed(1)}%
                  </p>
                </div>
              </div>
            </SectionCard>
          ))}
        </div>

        <div className="space-y-6">
          <SectionCard
            title="Liquidity mix"
            description="A simple allocation readout for where cash currently sits."
            actionHref="/dashboard"
            actionLabel="Back to overview"
          >
            <div className="space-y-4">
              {accounts.map((account) => (
                <div key={account.key}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-semibold text-foreground">{account.name}</span>
                    <span className="text-muted-foreground">{formatCurrency(account.balance, true)}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-muted/60">
                    <div
                      className="h-2.5 rounded-full bg-gradient-to-r from-primary to-secondary"
                      style={{ width: `${Math.min(account.utilization, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            title="Upcoming obligations"
            description="These obligation cards are generated from the current expense mix so the page changes as the transaction model changes."
            actionHref="/transactions"
            actionLabel="Filter expenses"
          >
            <div className="space-y-3">
              {obligations.map((item) => (
                <div
                  key={`${item.title}-${item.due}`}
                  className="rounded-2xl border border-border/70 bg-background/45 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">Due {item.due}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">{formatCurrency(item.amount)}</p>
                      <p className="text-xs uppercase tracking-[0.18em] text-primary">{item.status}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <div className="rounded-[1.5rem] border border-border/70 bg-background/45 p-5 text-sm leading-7 text-muted-foreground">
            Cross-page continuity:
            <Link href="/cards" className="ml-1 font-semibold text-foreground hover:text-primary">
              cards
            </Link>
            ,
            <Link href="/analytics" className="ml-1 font-semibold text-foreground hover:text-primary">
              analytics
            </Link>
            , and
            <Link href="/dashboard" className="ml-1 font-semibold text-foreground hover:text-primary">
              dashboard
            </Link>
            all pull from the same transaction story now.
          </div>
        </div>
      </section>
    </AppPage>
  )
}
