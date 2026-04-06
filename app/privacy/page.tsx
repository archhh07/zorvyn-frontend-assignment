'use client'

import { motion } from 'framer-motion'
import { Footer } from '@/components/Footer'

export default function PrivacyPage() {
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
              Privacy Policy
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
                title: '1. Introduction',
                content:
                  'FinanceFlow ("we", "our", or "us") operates the platform. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our service.',
              },
              {
                title: '2. Data Collection',
                content:
                  'We collect personal information that you provide directly, such as your name, email, and financial information. We also collect usage data to improve our services.',
              },
              {
                title: '3. Data Use',
                content:
                  'Your data is used to provide and improve our services, communicate with you, and ensure the security of our platform.',
              },
              {
                title: '4. Data Protection',
                content:
                  'We implement appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction.',
              },
              {
                title: '5. Third-Party Services',
                content:
                  'We may use third-party services that collect, use, and analyze your information in accordance with their privacy policies.',
              },
              {
                title: '6. Contact Us',
                content:
                  'If you have questions about this privacy policy, please contact us at privacy@financeflow.com.',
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
