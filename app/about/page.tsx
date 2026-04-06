'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Footer } from '@/components/Footer'

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 space-y-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h1 className="text-5xl font-poppins font-bold text-foreground">
              About FinanceFlow
            </h1>
            <p className="text-xl text-muted-foreground">
              We&apos;re on a mission to revolutionize personal finance management
              with AI-powered insights and beautiful design.
            </p>
          </motion.div>

          {/* Mission */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-8 border border-border/50 space-y-4"
          >
            <h2 className="text-3xl font-poppins font-bold text-foreground">
              Our Mission
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              At FinanceFlow, we believe that everyone deserves access to
              powerful financial tools. Our mission is to make financial
              management accessible, intuitive, and empowering for everyone.
            </p>
          </motion.section>

          {/* Values */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-poppins font-bold text-foreground">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Innovation',
                  description: 'We constantly push the boundaries of what&apos;s possible in fintech.',
                },
                {
                  title: 'Security',
                  description: 'Your financial data is protected with military-grade encryption.',
                },
                {
                  title: 'Simplicity',
                  description: 'Complex financial tools should be simple and beautiful to use.',
                },
              ].map((value, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass rounded-2xl p-6 border border-border/50"
                >
                  <h3 className="text-xl font-poppins font-bold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-4 py-8"
          >
            <p className="text-lg text-muted-foreground">
              Ready to get started?
            </p>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium hover:opacity-90 transition-opacity group"
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
