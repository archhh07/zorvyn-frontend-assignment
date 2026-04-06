'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Transaction } from '@/lib/store'
import { suggestTransactionCategory } from '@/lib/insights'

interface TransactionModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (transaction: Omit<Transaction, 'id'>) => void
  initialData?: Transaction
  isEditing?: boolean
}

const categories = [
  'Salary',
  'Freelance',
  'Rent',
  'Utilities',
  'Groceries',
  'Entertainment',
  'Transportation',
  'Healthcare',
  'Shopping',
  'Other',
]

export function TransactionModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isEditing = false,
}: TransactionModalProps) {
  const [formData, setFormData] = useState({
    date: initialData
      ? new Date(initialData.date).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0],
    amount: initialData?.amount.toString() || '',
    category: initialData?.category || '',
    type: (initialData?.type || 'expense') as 'income' | 'expense',
    description: initialData?.description || '',
    merchant: initialData?.merchant || '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setFormData({
      date: initialData
        ? new Date(initialData.date).toISOString().split('T')[0]
        : new Date().toISOString().split('T')[0],
      amount: initialData?.amount.toString() || '',
      category: initialData?.category || '',
      type: (initialData?.type || 'expense') as 'income' | 'expense',
      description: initialData?.description || '',
      merchant: initialData?.merchant || '',
    })
    setErrors({})
  }, [initialData, isOpen])

  const handleSuggestCategory = () => {
    const suggested = suggestTransactionCategory(
      formData.description,
      formData.merchant
    )
    setFormData((prev) => ({ ...prev, category: suggested }))
    toast.success(`Category suggested: ${suggested}`)
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    }
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0'
    }
    if (!formData.category) {
      newErrors.category = 'Category is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    onSubmit({
      date: new Date(formData.date),
      amount: parseFloat(formData.amount),
      category: formData.category,
      type: formData.type,
      description: formData.description,
      merchant: formData.merchant || undefined,
    })

    setFormData({
      date: new Date().toISOString().split('T')[0],
      amount: '',
      category: '',
      type: 'expense',
      description: '',
      merchant: '',
    })
    setErrors({})
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2"
          >
            <div className="glass rounded-2xl p-6">
              {/* Header */}
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-poppins text-2xl font-bold text-foreground">
                  {isEditing ? 'Edit Transaction' : 'Add Transaction'}
                </h2>
                <button
                  onClick={onClose}
                  className="rounded-lg p-1 hover:bg-muted transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Date */}
                <div>
                  <label className="block font-inter text-sm font-medium text-foreground mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, date: e.target.value }))
                    }
                    className="w-full rounded-lg border border-border bg-muted/30 px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                {/* Type */}
                <div>
                  <label className="block font-inter text-sm font-medium text-foreground mb-1">
                    Type
                  </label>
                  <div className="flex gap-4">
                    {['income', 'expense'].map((type) => (
                      <label key={type} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="type"
                          value={type}
                          checked={formData.type === type}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              type: e.target.value as 'income' | 'expense',
                            }))
                          }
                          className="cursor-pointer"
                        />
                        <span className="font-inter text-sm text-foreground capitalize">
                          {type}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Amount */}
                <div>
                  <label className="block font-inter text-sm font-medium text-foreground mb-1">
                    Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-foreground">₹</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.amount}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, amount: e.target.value }))
                      }
                      className={`w-full rounded-lg border ${
                        errors.amount ? 'border-red-500' : 'border-border'
                      } bg-muted/30 pl-8 pr-4 py-2 text-foreground focus:border-primary focus:outline-none`}
                      placeholder="0.00"
                    />
                  </div>
                  {errors.amount && (
                    <p className="mt-1 text-xs text-red-500">{errors.amount}</p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="block font-inter text-sm font-medium text-foreground mb-1">
                    Description
                  </label>
                  <input
                    type="text"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    className={`w-full rounded-lg border ${
                      errors.description ? 'border-red-500' : 'border-border'
                    } bg-muted/30 px-4 py-2 text-foreground focus:border-primary focus:outline-none`}
                    placeholder="e.g., Grocery shopping"
                  />
                  {errors.description && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.description}
                    </p>
                  )}
                </div>

                {/* Merchant */}
                <div>
                  <label className="block font-inter text-sm font-medium text-foreground mb-1">
                    Merchant (optional)
                  </label>
                  <input
                    type="text"
                    value={formData.merchant}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, merchant: e.target.value }))
                    }
                    className="w-full rounded-lg border border-border bg-muted/30 px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                    placeholder="e.g., Whole Foods Market"
                  />
                </div>

                {/* Category */}
                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <label className="block font-inter text-sm font-medium text-foreground">
                      Category
                    </label>
                    <button
                      type="button"
                      onClick={handleSuggestCategory}
                      className="text-xs text-primary hover:text-primary/80 transition-colors"
                    >
                      Auto-suggest
                    </button>
                  </div>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    className={`w-full rounded-lg border ${
                      errors.category ? 'border-red-500' : 'border-border'
                    } bg-muted/30 px-4 py-2 text-foreground focus:border-primary focus:outline-none`}
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="mt-1 text-xs text-red-500">{errors.category}</p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 rounded-lg border border-border px-4 py-2 font-medium text-foreground hover:bg-muted transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-lg bg-gradient-to-r from-primary to-secondary px-4 py-2 font-medium text-white hover:shadow-lg hover:-translate-y-0.5 transition-all"
                  >
                    {isEditing ? 'Update' : 'Add'} Transaction
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
