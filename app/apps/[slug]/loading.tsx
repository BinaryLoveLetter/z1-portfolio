export default function Loading() {
  return (
    <main
      className="min-h-screen bg-transparent text-foreground"
      aria-busy="true"
      aria-labelledby="project-detail-loading"
    >
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 sm:px-6"
        aria-hidden="true"
      >
        <div className="mx-auto mt-4 max-w-6xl rounded-full border border-white/10 bg-background/[0.88] px-3 shadow-glow-md backdrop-blur-xl sm:px-4">
          <div className="flex h-14 items-center justify-between">
            <div className="h-5 w-36 rounded-full bg-white/10" />
            <div className="flex items-center gap-2">
              <div className="hidden h-9 w-24 rounded-full border border-white/[0.07] bg-white/[0.035] sm:block" />
              <div className="h-9 w-24 rounded-full border border-primary/20 bg-primary/10" />
            </div>
          </div>
        </div>
      </div>

      <section className="relative overflow-hidden border-b border-white/10 pt-28 md:pt-36">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <p
            id="project-detail-loading"
            className="sr-only"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            项目详情加载中
          </p>

          <div className="animate-pulse motion-reduce:animate-none" aria-hidden="true">
            <div className="mb-8 h-9 w-36 rounded-full border border-white/10 bg-white/[0.035]" />
            <div className="grid gap-10 py-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="h-7 w-16 rounded-full border border-white/10 bg-white/[0.035]" />
                  <div className="h-7 w-16 rounded-full border border-white/10 bg-white/[0.035]" />
                </div>
                <div className="h-5 w-52 rounded-full bg-primary/20" />
                <div className="h-14 w-72 max-w-full rounded-2xl bg-white/10 md:h-16 md:w-[28rem]" />
                <div className="h-28 w-full max-w-3xl rounded-2xl bg-white/[0.055]" />
                <div className="h-12 w-36 rounded-full bg-primary/25" />
              </div>
              <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-2 shadow-glow-hero">
                <div className="space-y-4 rounded-[1.3rem] border border-white/[0.07] bg-card p-5">
                  <div className="h-4 w-24 rounded-full bg-white/10" />
                  <div className="flex gap-3">
                    <div className="h-10 w-10 flex-shrink-0 rounded-full bg-primary/10" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-20 rounded-full bg-white/10" />
                      <div className="h-6 w-full rounded-full bg-white/[0.055]" />
                    </div>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <div className="h-16 rounded-2xl bg-white/[0.045]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
