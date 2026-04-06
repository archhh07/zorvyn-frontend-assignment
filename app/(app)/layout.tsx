'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useFinanceStore } from '@/lib/store'
import { Sidebar } from '@/components/Sidebar'
import { Footer } from '@/components/Footer'

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const { isAuthenticated, sidebarOpen } = useFinanceStore()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      // Use setTimeout to ensure router is ready
      setTimeout(() => {
        router.push('/login')
      }, 0)
    }
  }, [mounted, isAuthenticated, router])

  if (!mounted || !isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="pt-0">
        <div className="flex min-h-[calc(100vh-4rem)] flex-col md:flex-row">
          <Sidebar />

          <main
            className={`min-w-0 flex-1 overflow-x-hidden transition-all duration-300 ${sidebarOpen && 'md:ml-0'}`}
          >
            <div className="min-h-[calc(100vh-4rem)] rounded-tl-2xl border-t border-border/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.76),rgba(248,249,255,0.76))] shadow-[0_0_40px_rgba(0,0,0,0.02)] transition-colors dark:bg-[linear-gradient(180deg,rgba(32,37,58,0.96),rgba(26,30,48,0.94))] md:mt-0">
              <div className="w-full px-4 pb-0 pt-0 md:px-8 md:pt-0">
                {children}
              </div>
              <Footer />
            </div>
          </main>

          {/* right-side search removed */}
        </div>
      </div>
    </div>
  )
}
