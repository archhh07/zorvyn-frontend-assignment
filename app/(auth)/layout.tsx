import { AuthFooter } from '@/components/AuthFooter'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="relative flex-1 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-secondary/12 via-primary/5 to-transparent" />
        <div className="absolute -left-20 top-24 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative z-10">{children}</div>
      </div>
      <AuthFooter />
    </div>
  )
}
