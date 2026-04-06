'use client'

import { useEffect, useState } from 'react'
import { useFinanceStore } from '@/lib/store'
import siteConfig from '@/lib/siteConfig'

export const DarkModeProvider = ({ children }: { children: React.ReactNode }) => {
  const [mounted, setMounted] = useState(false)
  const darkMode = useFinanceStore((state) => state.darkMode)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const root = document.documentElement
    const theme = darkMode ? siteConfig.theme.dark : siteConfig.theme.light

    // Toggle dark class for Tailwind
    if (darkMode) root.classList.add('dark')
    else root.classList.remove('dark')

    // Apply CSS variables for theme tokens
    root.style.setProperty('--theme-background', theme.background)
    root.style.setProperty('--theme-card', theme.card)
    root.style.setProperty('--theme-primary', theme.primary)
    root.style.setProperty('--theme-accent', theme.accent)
    root.style.setProperty('--theme-border', theme.border)
    root.style.setProperty('--theme-foreground', theme.foreground)
    root.style.setProperty('--theme-muted-foreground', theme.mutedForeground)
  }, [mounted, darkMode])

  if (!mounted) {
    return <>{children}</>
  }

  return <>{children}</>
}
