import Link from 'next/link'

export default function NotificationsPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-3xl rounded-2xl bg-card/95 p-8 shadow-md">
        <h1 className="text-3xl font-poppins font-semibold mb-4">Notifications</h1>
        <p className="text-muted-foreground mb-6">You have no new notifications.</p>
        <div className="flex gap-3">
          <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Go to Dashboard</Link>
          <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-border/60 px-4 py-2 text-sm font-medium">Home</Link>
        </div>
      </div>
    </div>
  )
}
