'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { footerLinks as configFooterLinks } from '@/lib/siteConfig'
import { Mail, Phone } from 'lucide-react'

const footerLinks = configFooterLinks

export function Footer() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const currentYear = new Date().getFullYear()

  return (
    <footer className="px-4 pb-8 pt-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-2xl bg-white/50 p-6 shadow-md backdrop-blur-md border border-white/10">
          <div className="grid gap-6 md:grid-cols-3 md:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#6c52d9] to-[#25d0b1] text-lg font-bold text-white">
                F
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">FinanceFlow</p>
                <p className="text-xs text-muted-foreground">A calm, premium workspace</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex justify-end items-center gap-3">
              <a href="mailto:hello@financeflow.com" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6c52d9] to-[#25d0b1] px-4 py-2 text-sm font-semibold text-white shadow">
                Contact Sales
              </a>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2 px-1 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
            <p>&copy; {currentYear} FinanceFlow. All rights reserved.</p>
            <p>Designed with calm, premium typography and refined spacing.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
