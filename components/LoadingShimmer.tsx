export function LoadingShimmer() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Shimmer */}
      <div className="border-b border-border/50 px-4 py-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex gap-4">
            <div className="h-10 w-10 rounded-xl bg-muted animate-pulse" />
            <div className="space-y-2 flex-1">
              <div className="h-6 w-32 rounded bg-muted animate-pulse" />
              <div className="h-4 w-48 rounded bg-muted animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Shimmer */}
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="space-y-8">
          {/* Summary Cards Shimmer */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-40 rounded-2xl bg-gradient-to-br from-muted to-muted/50 animate-pulse"
              />
            ))}
          </div>

          {/* Charts Shimmer */}
          <div className="grid gap-6 md:grid-cols-2">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-80 rounded-2xl bg-muted animate-pulse"
              />
            ))}
          </div>

          {/* Insights Shimmer */}
          <div className="space-y-4">
            <div className="h-12 w-40 rounded bg-muted animate-pulse" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-32 rounded-xl bg-muted animate-pulse"
                />
              ))}
            </div>
          </div>

          {/* Table Shimmer */}
          <div className="h-96 rounded-2xl bg-muted animate-pulse" />
        </div>
      </main>
    </div>
  )
}
