'use client'

import { Bell, Lock, Palette, ShieldCheck } from 'lucide-react'
import { toast } from 'sonner'
import { AppPage, HeroStat, PageHero, SectionCard } from '@/components/AppShell'
import { calculateFinancialMetrics } from '@/lib/insights'
import { deriveSettingsSummary } from '@/lib/portfolio'
import { useFinanceStore } from '@/lib/store'

export default function SettingsPage() {
  const {
    darkMode,
    toggleDarkMode,
    userRole,
    setUserRole,
    transactions,
    notificationSettings,
    toggleNotificationSetting,
  } = useFinanceStore()
  const metrics = calculateFinancialMetrics(transactions)
  const summary = deriveSettingsSummary(metrics, userRole, darkMode)

  const handleThemeToggle = () => {
    toggleDarkMode()
    toast.success(`Theme changed to ${darkMode ? 'light' : 'dark'} mode`)
  }

  const handleRoleChange = (role: 'viewer' | 'admin') => {
    setUserRole(role)
    toast.success(`Role changed to ${role}`)
  }

  const toggleSetting = (key: keyof typeof notificationSettings, label: string) => {
    toggleNotificationSetting(key)
    toast.success(`${label} ${notificationSettings[key] ? 'disabled' : 'enabled'}`)
  }

  return (
    <AppPage>
      <PageHero
        eyebrow="Preferences"
        title="Controls that shape the whole workspace."
        description="Settings now speak the same design language as the dashboard and the changes you make here are reflected across the authenticated experience."
        grid
      >
        {summary.map((item) => (
          <HeroStat key={item.label} label={item.label} value={item.value} hint={item.detail} />
        ))}
      </PageHero>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <SectionCard
          title="Appearance and mode"
          description="Theme and role controls affect the same shared shell used throughout the app."
        >
          <div className="space-y-4">
            <div className="rounded-2xl border border-border/70 bg-background/45 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Palette className="h-4 w-4 text-primary" />
                    <p className="font-semibold text-foreground">Dark mode</p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Toggle the premium night palette used across dashboard, analytics, accounts, and cards.
                  </p>
                </div>
                <button
                  onClick={handleThemeToggle}
                  className="rounded-full border border-border/70 px-4 py-2 text-sm font-semibold text-foreground hover:border-secondary/40"
                >
                  {darkMode ? 'Disable' : 'Enable'}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-border/70 bg-background/45 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    <p className="font-semibold text-foreground">Demo role</p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Switch between viewer mode and admin mode to control whether transactions can be edited.
                  </p>
                </div>
                <select
                  value={userRole}
                  onChange={(e) => handleRoleChange(e.target.value as 'viewer' | 'admin')}
                  className="rounded-full border border-border/70 bg-transparent px-4 py-2 text-sm font-semibold text-foreground focus:outline-none"
                >
                  <option value="viewer">Viewer</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Alerts and security"
          description="These controls are now interactive and persist in the app state."
        >
          <div className="space-y-4">
            {[
              {
                icon: Bell,
                title: 'Transaction alerts',
                text: 'Push notifications for large expenses and new deposits.',
                key: 'transactionAlerts' as const,
              },
              {
                icon: Lock,
                title: 'Session protection',
                text: 'Short session window with account activity monitoring.',
                key: 'sessionProtection' as const,
              },
              {
                icon: ShieldCheck,
                title: 'Privacy defaults',
                text: 'Sensitive controls stay behind secure actions and stronger review patterns.',
                key: 'privacyMode' as const,
              },
            ].map((item) => {
              const Icon = item.icon
              const enabled = notificationSettings[item.key]

              return (
                <div key={item.title} className="rounded-2xl border border-border/70 bg-background/45 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <Icon className="mt-1 h-4 w-4 text-primary" />
                      <div>
                        <p className="font-semibold text-foreground">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.text}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSetting(item.key, item.title)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold ${
                        enabled
                          ? 'bg-primary text-primary-foreground'
                          : 'border border-border/70 bg-transparent text-foreground'
                      }`}
                    >
                      {enabled ? 'On' : 'Off'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </SectionCard>
      </section>
    </AppPage>
  )
}
