import Link from 'next/link'

export function LandingNavbar() {
  return (
    <header className="fixed inset-x-0 top-6 z-50">
      <div className="mx-auto max-w-7xl px-6">
        <nav className="flex items-center justify-between rounded-2xl bg-white/50 px-5 py-3 shadow-md backdrop-blur-md border border-white/10">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-10 w-10 flex-shrink-0 rounded-lg bg-gradient-to-br from-[#6c52d9] to-[#25d0b1] grid place-items-center text-white font-semibold">F</div>
            <span className="font-poppins text-base font-semibold tracking-tight text-foreground">FinanceFlow</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition">Features</Link>
            <Link href="/pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition">Pricing</Link>
            <Link href="/docs" className="text-sm font-medium text-muted-foreground hover:text-foreground transition">Docs</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition"
            >
              Sign In
            </Link>

            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6c52d9] to-[#25d0b1] px-4 py-2 text-sm font-semibold text-white shadow-lg"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
