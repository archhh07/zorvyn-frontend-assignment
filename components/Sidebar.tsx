'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CircleHelp,
  BarChart3,
  CreditCard,
  Eye,
  LayoutDashboard,
  HandCoins,
  ReceiptText,
  Settings,
  Shield,
  UserRound,
  Wallet,
  X,
  Bell,
  LogOut,
  User,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useFinanceStore } from '@/lib/store'
import { sidebarItems as configSidebarItems } from '@/lib/siteConfig'

const sidebarItems = [
  // merge icons/badges with config labels so existing icon usage stays the same
  ...configSidebarItems.map((c) => {
    const match = {
      '/dashboard': { icon: LayoutDashboard },
      '/accounts': { icon: Wallet },
      '/transactions': { icon: ReceiptText },
      '/investments': { icon: HandCoins },
      '/analytics': { icon: BarChart3 },
      '/cards': { icon: CreditCard },
    }[c.href]

    return {
      href: c.href,
      label: c.label,
      icon: match?.icon ?? LayoutDashboard,
      badge: c.badge ?? null,
    }
  }),
]

const preferenceItems = [
  { href: '/contact', label: 'Help Center', icon: CircleHelp },
  { href: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const { sidebarOpen, toggleSidebar, isAuthenticated, userRole, user, logout } = useFinanceStore()
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !isAuthenticated) return null

  return (
    <>
      <AnimatePresence>
        {sidebarOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="fixed inset-0 z-30 bg-slate-950/30 md:hidden"
          />
        ) : null}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{
          x: sidebarOpen ? 0 : -280,
          opacity: sidebarOpen ? 1 : 0,
        }}
        transition={{ duration: 0.28, ease: 'easeInOut' }}
        id="site-sidebar"
        aria-hidden={!sidebarOpen}
        className="fixed bottom-0 left-0 top-0 z-40 w-72 pt-0 md:sticky md:top-0 md:h-[calc(100vh-1.5rem-3.5rem)] md:translate-x-0 md:border-r md:border-border/70 md:pt-0"
      >
        <div className="sidebar-surface scrollbar-hidden flex h-full min-h-[calc(100vh-4rem)] flex-col overflow-y-auto px-6 pb-0 pt-0 bg-card/95 border-r border-border/60 rounded-r-2xl shadow-sm">
          <button
            onClick={toggleSidebar}
            className="absolute right-5 top-20 rounded-full bg-background/80 p-2 text-muted-foreground md:hidden"
          >
            <X className="h-4.5 w-4.5" />
          </button>

          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 text-base font-bold text-primary-foreground shadow">
              FF
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">FinanceFlow</p>
              <p className="text-sm text-muted-foreground">Admin workspace</p>
            </div>
            <div className="ml-auto hidden md:flex items-center gap-2">
              <a
                href="/notifications"
                aria-label="View notifications"
                className="relative inline-flex h-8 w-8 items-center justify-center rounded-md bg-background/60 p-1 text-muted-foreground hover:bg-background/70"
              >
                <Bell className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mb-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Main Menu
            </p>
            <nav className="space-y-1.5">
              {sidebarItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      if (window.innerWidth < 768) toggleSidebar()
                    }}
                    className={`group relative flex items-center gap-3 rounded-xl px-3 py-3 ${
                      isActive
                        ? 'bg-sidebar-accent text-primary'
                        : 'text-muted-foreground hover:bg-background/70 hover:text-foreground'
                    }`}
                  >
                    {isActive ? (
                      <span className="absolute -left-6 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full bg-primary" />
                    ) : null}
                    <Icon className="h-4.5 w-4.5" />
                    <span className="text-sm font-medium">{item.label}</span>
                    {/* badges removed for a cleaner sidebar */}
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="mb-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Preference
            </p>
            <nav className="space-y-1.5">
              {preferenceItems.map((item) => {
                const Icon = item.icon

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group relative flex items-center gap-3 rounded-xl px-3 py-3 text-muted-foreground hover:bg-background/70 hover:text-foreground"
                  >
                    <Icon className="h-4.5 w-4.5" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="mt-auto space-y-4">
            <div className="rounded-[1.5rem] border border-border/70 bg-background/70 p-4 text-center">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <CircleHelp className="h-5 w-5" />
              </div>
              <p className="text-sm font-semibold text-foreground">Help Center</p>
              <p className="text-sm text-muted-foreground">
                {userRole === 'admin'
                  ? 'Need a hand with the workspace? Support is one click away.'
                  : 'Browse help articles and support options from here.'}
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex rounded-full bg-background px-4 py-2 text-sm font-semibold text-foreground shadow-sm"
              >
                Go to Help Center
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <Link
                href="/profile"
                className="flex items-center gap-3 rounded-xl bg-background/60 px-3 py-3 text-muted-foreground hover:bg-background/70 hover:text-foreground"
              >
                <User className="h-4.5 w-4.5" />
                <span className="text-sm font-medium">Profile</span>
              </Link>

              <button
                onClick={() => {
                  logout()
                  router.push('/login')
                }}
                className="flex items-center gap-3 rounded-xl bg-background/60 px-3 py-3 text-muted-foreground hover:bg-background/70 hover:text-foreground"
              >
                <LogOut className="h-4.5 w-4.5" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  )
}
