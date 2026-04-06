import Link from 'next/link'

export default function DocsPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-3xl rounded-2xl bg-card/95 p-8 shadow-md">
        <h1 className="text-3xl font-poppins font-semibold mb-4">Documentation</h1>
        <p className="text-muted-foreground mb-6">Documentation is being prepared. Check back soon or contact the team for API access.</p>
        <div className="flex gap-3">
          <a href="mailto:hello@financeflow.com" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6c52d9] to-[#25d0b1] px-4 py-2 text-sm font-semibold text-white shadow">Contact</a>
          <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-border/60 px-4 py-2 text-sm font-medium">Home</Link>
        </div>
      </div>
    </div>
  )
}
