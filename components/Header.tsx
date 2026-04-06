'use client'

import { motion } from 'framer-motion'
import { Moon, Sun, Download, Upload } from 'lucide-react'
import { UserRole } from '@/lib/store'

interface HeaderProps {
  userRole: UserRole
  onRoleChange: (role: UserRole) => void
  darkMode: boolean
  onToggleDarkMode: () => void
  onExport?: () => void
}

export function Header({
  userRole,
  onRoleChange,
  darkMode,
  onToggleDarkMode,
  onExport,
}: HeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-40 backdrop-blur-xl border-b border-border/50"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          {/* Logo/Title */}
          <div className="space-y-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-secondary p-2">
                <svg
                  className="h-full w-full text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="font-poppins text-2xl font-bold text-foreground">
                  FinanceFlow
                </h1>
                <p className="text-xs text-muted-foreground">
                  Intelligent Financial Dashboard
                </p>
              </div>
            </motion.div>
          </div>

          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 flex-wrap"
          >
            {/* Role Selector */}
            <div className="glass rounded-lg px-3 py-2 flex items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                Role:
              </span>
              <select
                value={userRole}
                onChange={(e) => onRoleChange(e.target.value as UserRole)}
                className="bg-transparent font-poppins font-semibold text-foreground text-sm focus:outline-none cursor-pointer"
              >
                <option value="viewer">Viewer</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {/* Export Button */}
            {onExport && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onExport}
                className="glass rounded-lg p-2.5 text-muted-foreground hover:text-foreground transition-colors"
                title="Export data"
              >
                <Download className="h-5 w-5" />
              </motion.button>
            )}

            {/* Dark Mode Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onToggleDarkMode}
              className="glass rounded-lg p-2.5 text-muted-foreground hover:text-foreground transition-colors"
              title="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  )
}
