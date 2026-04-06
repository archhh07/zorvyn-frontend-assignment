'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function AppPage({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('px-4 md:px-6', className)}>
      <div className="mx-auto max-w-[980px] space-y-6">{children}</div>
    </div>
  )
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  grid = false,
}: {
  eyebrow: string
  title: string
  description: string
  children?: React.ReactNode
  grid?: boolean
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={cn('premium-panel', grid && 'premium-grid')}
    >
      <div className="ambient-orb right-6 top-6 h-28 w-28 bg-secondary/20" />
      <div className="relative z-10 flex flex-col gap-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="text-3xl font-semibold text-foreground md:text-4xl">{title}</h1>
            <p className="max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">
              {description}
            </p>
          </div>
        </div>
        {children ? <div className="grid gap-3 sm:grid-cols-3">{children}</div> : null}
      </div>
    </motion.section>
  )
}

export function HeroStat({
  label,
  value,
  hint,
}: {
  label: string
  value: string
  hint?: string
}) {
  return (
    <div className="premium-stat">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 text-3xl font-semibold text-foreground">{value}</p>
      {hint ? <p className="mt-2 text-sm text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

export function SectionCard({
  title,
  description,
  actionHref,
  actionLabel,
  children,
}: {
  title: string
  description?: string
  actionHref?: string
  actionLabel?: string
  children: React.ReactNode
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="premium-panel"
    >
      <div className="relative z-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className="text-[1.7rem] font-semibold text-foreground">{title}</h2>
            {description ? (
              <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>
          {actionHref && actionLabel ? (
            <Link
              href={actionHref}
              className="inline-flex items-center gap-2 rounded-full bg-background px-4 py-2 text-sm font-semibold text-foreground shadow-sm hover:text-primary"
            >
              {actionLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </motion.section>
  )
}

export function DataStatGrid({
  items,
}: {
  items: Array<{ label: string; value: string; detail?: string }>
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="premium-stat">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {item.label}
          </p>
          <p className="mt-3 text-3xl font-semibold text-foreground">{item.value}</p>
          {item.detail ? <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p> : null}
        </div>
      ))}
    </div>
  )
}
