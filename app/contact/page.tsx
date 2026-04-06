'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Loader, Mail, MapPin, Phone } from 'lucide-react'
import { toast } from 'sonner'
import { Footer } from '@/components/Footer'
import { useFinanceStore } from '@/lib/store'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [latestRequestId, setLatestRequestId] = useState<string | null>(null)
  const { submitSupportRequest, supportRequests } = useFinanceStore()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setLoading(true)

    try {
      const request = await submitSupportRequest(formData)
      setLatestRequestId(request.id)
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      toast.success('Support request created', {
        description: `Request ${request.id} is now marked as open.`,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1 pb-12 pt-24">
        <div className="mx-auto max-w-6xl space-y-12 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 text-center"
          >
            <h1 className="font-poppins text-5xl font-bold text-foreground">
              Get in Touch
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
              Have questions? Send us a message and the request will be tracked in the app state instead of disappearing into a static form.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="glass w-full rounded-lg border border-border/50 px-4 py-2.5 transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="glass w-full rounded-lg border border-border/50 px-4 py-2.5 transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      className="glass w-full rounded-lg border border-border/50 px-4 py-2.5 transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us more..."
                      rows={5}
                      className="glass w-full resize-none rounded-lg border border-border/50 px-4 py-2.5 transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent py-2.5 font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass space-y-4 rounded-2xl border border-border/50 p-8 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20">
                    <svg
                      className="h-6 w-6 text-green-600 dark:text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="font-poppins text-xl font-bold text-foreground">
                    Message Sent
                  </h3>
                  <p className="text-muted-foreground">
                    Your request has been saved in the app and is now marked as open.
                  </p>
                  {latestRequestId ? (
                    <p className="text-sm text-muted-foreground">
                      Request ID: <span className="font-mono text-foreground">{latestRequestId}</span>
                    </p>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="font-medium text-primary transition-colors hover:text-primary/80"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {[
                {
                  icon: Mail,
                  label: 'Email',
                  value: 'hello@financeflow.com',
                  href: 'mailto:hello@financeflow.com',
                },
                {
                  icon: Phone,
                  label: 'Phone',
                  value: '+1 (234) 567-890',
                  href: 'tel:+12345678900',
                },
                {
                  icon: MapPin,
                  label: 'Address',
                  value: '123 Financial St, New York, NY 10001',
                  href: 'https://maps.google.com/?q=123+Financial+St+New+York+NY+10001',
                },
              ].map((contact, index) => {
                const Icon = contact.icon
                return (
                  <motion.a
                    key={contact.label}
                    href={contact.href}
                    target={contact.label === 'Address' ? '_blank' : undefined}
                    rel={contact.label === 'Address' ? 'noreferrer' : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass group flex gap-4 rounded-2xl border border-border/50 p-6 transition-colors hover:border-primary/50"
                  >
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-muted-foreground">{contact.label}</p>
                      <p className="font-semibold text-foreground">{contact.value}</p>
                    </div>
                  </motion.a>
                )
              })}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="glass space-y-3 rounded-2xl border border-border/50 p-6"
              >
                <h3 className="font-poppins font-bold text-foreground">Support Queue</h3>
                <p className="text-sm text-muted-foreground">
                  Open support requests stored in this session: {supportRequests.length}
                </p>
                {supportRequests.slice(0, 3).map((request) => (
                  <div key={request.id} className="rounded-xl border border-border/60 bg-background/45 p-3">
                    <p className="font-medium text-foreground">{request.subject}</p>
                    <p className="text-sm text-muted-foreground">{request.email}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
