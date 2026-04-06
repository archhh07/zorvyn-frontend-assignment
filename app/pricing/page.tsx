import Link from 'next/link'

export default function PricingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-3xl rounded-2xl bg-card/95 p-8 shadow-md">
        <h1 className="text-3xl font-poppins font-semibold mb-4">Pricing</h1>
        <p className="text-muted-foreground mb-6">Our pricing plans are coming soon. If you'd like early access, contact sales.</p>
        <div className="flex gap-3">
          <a href="mailto:hello@financeflow.com" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6c52d9] to-[#25d0b1] px-4 py-2 text-sm font-semibold text-white shadow">Contact Sales</a>
          <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-border/60 px-4 py-2 text-sm font-medium">Home</Link>
        </div>
      </div>
    </div>
  )
}
