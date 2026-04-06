'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { LockKeyhole, ShieldCheck } from 'lucide-react'

const authFooterLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Contact Support', href: '/contact' },
]

export function AuthFooter() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/40 bg-white/55 px-4 py-4 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-3">
          <p className="font-medium text-foreground">FinanceFlow</p>
          <span className="hidden text-border md:inline">•</span>
          <p className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Protected authentication workspace
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {authFooterLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-3 flex w-full max-w-5xl flex-col gap-2 border-t border-border/30 pt-3 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>&copy; {currentYear} FinanceFlow. Secure access for every device.</p>
        <p className="inline-flex items-center gap-2">
          <LockKeyhole className="h-3.5 w-3.5 text-primary" />
          By continuing, you agree to our terms and privacy standards.
        </p>
      </div>
    </footer>
  )
}
