'use client'

import { motion } from 'framer-motion'
import { Footer } from '@/components/Footer'

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl font-poppins font-bold text-foreground mb-4">
              Terms of Service
            </h1>
            <p className="text-muted-foreground">
              Last updated: January 2024
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {[
              {
                title: '1. Acceptance of Terms',
                content:
                  'By accessing and using FinanceFlow, you accept and agree to be bound by the terms and provision of this agreement.',
              },
              {
                title: '2. Use License',
                content:
                  'Permission is granted to temporarily download one copy of the materials (information or software) on FinanceFlow for personal, non-commercial transitory viewing only.',
              },
              {
                title: '3. Disclaimer',
                content:
                  'The materials on FinanceFlow are provided on an "as is" basis. FinanceFlow makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.',
              },
              {
                title: '4. Limitations',
                content:
                  'In no event shall FinanceFlow or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption).',
              },
              {
                title: '5. Accuracy of Materials',
                content:
                  'The materials appearing on FinanceFlow could include technical, typographical, or photographic errors. FinanceFlow does not warrant that any of the materials on FinanceFlow are accurate, complete, or current.',
              },
              {
                title: '6. Modifications',
                content:
                  'FinanceFlow may revise these terms of service for the platform at any time without notice. By using this platform, you are agreeing to be bound by the then current version of these terms of service.',
              },
            ].map((section, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="space-y-2"
              >
                <h2 className="text-2xl font-poppins font-bold text-foreground">
                  {section.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {section.content}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
