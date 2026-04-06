"use client"

import React, { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Sun, Moon, Search, Bell, Menu } from "lucide-react"

function useDebouncedValue<T>(value: T, delay = 250) {
  const [v, setV] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return v
}

export default function DashboardPanel({ children }: { children?: React.ReactNode }) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const debounced = useDebouncedValue(query, 200)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (debounced && debounced.trim()) {
      // navigate to transactions page with query param
      router.push(`/transactions?search=${encodeURIComponent(debounced)}`)
    }
  }, [debounced, router])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <div className="w-full px-4 pb-12 pt-6 md:px-8 md:pt-8">
      {/* Topbar */}
      <header className="mb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            aria-label="Open menu"
            onClick={() => setMobileOpen((s) => !s)}
            className="rounded-md p-2 hover:bg-muted"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden md:block">
            <h1 className="text-lg font-semibold">Welcome to your workspace dashboard</h1>
            <p className="text-sm text-muted-foreground">Hi, demo</p>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end gap-3">
          <div className="flex flex-1 items-center max-w-xl md:max-w-xs">
            <label className="sr-only">Search</label>
            <div className="relative flex w-full items-center">
              <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search transactions, clients... (Ctrl/Cmd+K)"
                className="w-full rounded-lg border border-border/60 bg-input px-10 py-2 text-sm focus:outline-none focus:ring-2"
              />
            </div>
          </div>

          <button
            onClick={() => setDark((d) => !d)}
            aria-pressed={dark}
            title="Toggle theme"
            className="rounded-full p-2 hover:bg-muted"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button aria-label="Notifications" className="rounded-full p-2 hover:bg-muted">
            <Bell className="h-4 w-4" />
          </button>

          <div className="relative">
            <button className="flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-sm">
              <span className="h-6 w-6 rounded-full bg-gray-800" />
              <span className="hidden sm:inline">demo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer overlay for small screens */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity md:hidden ${mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setMobileOpen(false)}
      />

      <main className="relative z-10">
        {/* Adjust layout for mobile/tablet: stack panels and use full-width cards */}
        <div className={`mx-auto max-w-[980px] space-y-6 ${mobileOpen ? "blur-sm" : ""}`}>
          {children}
        </div>
      </main>
    </div>
  )
}
