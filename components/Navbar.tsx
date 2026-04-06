'use client'

import { useEffect, useState, useTransition } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Bell, Menu, Moon, Search, Sun, LogOut, User as UserIcon, Settings } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useRef } from 'react'
import { useFinanceStore } from '@/lib/store'
import { navItems as configNavItems } from '@/lib/siteConfig'

export function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const [isPending, startTransition] = useTransition()
  const {
    isAuthenticated,
    user,
    logout,
    darkMode,
    toggleDarkMode,
    toggleSidebar,
  } = useFinanceStore()
  const { setSearchTerm } = useFinanceStore()
  const searchRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Keyboard shortcut: Cmd/Ctrl + K to focus search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toLowerCase().includes('mac')
      if ((isMac && e.metaKey && e.key.toLowerCase() === 'k') || (!isMac && e.ctrlKey && e.key.toLowerCase() === 'k')) {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const isAuthPage =
    pathname === '/login' ||
    pathname === '/register' ||
    pathname === '/forgot-password'

  const handleLogout = () => {
    logout()
    startTransition(() => {
      router.push('/')
    })
  }

  if (!mounted) return null

  return (
    <motion.nav
      initial={{ y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.28 }}
      className="fixed left-0 right-0 top-4 z-50 bg-transparent pointer-events-none"
      aria-label="Primary navigation"
    >
      <div className="mx-auto max-w-[1280px] px-4">
        <div className="pointer-events-auto flex h-14 items-center justify-between gap-4 rounded-2xl bg-card/95 border border-border/60 px-3 shadow-md backdrop-blur-sm">

          {/* Left: Search */}
          <div className="flex items-center gap-3 md:gap-4">
            <button
              onClick={toggleSidebar}
              aria-controls="site-sidebar"
              aria-expanded={false}
              aria-label="Open sidebar menu"
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              <Menu className="h-4 w-4" aria-hidden />
            </button>

            <div role="search" aria-label="Site search" className="flex w-full max-w-[520px] items-center gap-3 rounded-full border border-border/20 bg-muted/30 px-3 py-2 shadow-sm md:max-w-md">
              <Search className="h-4 w-4 text-muted-foreground" aria-hidden />
              <label htmlFor="site-search" className="sr-only">Search</label>
              <input
                id="site-search"
                ref={searchRef}
                type="search"
                autoComplete="off"
                placeholder="Search anything... (⌘K)"
                className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                onChange={(e) => {
                  const value = e.target.value
                  if (typeof window !== 'undefined') {
                    ;(window as any)._ff_search_timer && clearTimeout((window as any)._ff_search_timer)
                    ;(window as any)._ff_search_timer = setTimeout(() => {
                      setSearchTerm(value)
                    }, 280)
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') router.push('/transactions')
                }}
              />
            </div>
          </div>

          {/* Right: small action set */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Light mode' : 'Dark mode'}
              className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              aria-label="Notifications"
              title="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              <Bell className="h-4 w-4" aria-hidden />
              <span className="absolute right-2.5 top-2.5 flex h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
            </button>

            <div className="ml-1">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    aria-label="User menu"
                    title="User menu"
                    className="flex items-center gap-2 rounded-full border border-border/40 bg-background/60 px-3 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                  >
                    <div className="hidden shrink-0 text-right md:block">
                      <p className="text-[13px] font-semibold leading-none text-foreground">{user?.name || 'Demo'}</p>
                    </div>
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="" alt={user?.name || 'User'} />
                      <AvatarFallback>{(user?.name || 'DE').slice(0,2)}</AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 p-2 z-[100]">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col">
                      <p className="text-sm font-medium leading-none">{user?.name || 'Demo User'}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user?.email || 'user@financeflow.com'}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem className="cursor-pointer">
                      <UserIcon className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Settings</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
