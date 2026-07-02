import zhCN from "@/locales/zh-CN";

export default function Loading() {
  const t = zhCN;

  return (
    <main
      className="min-h-[100dvh] bg-transparent text-foreground"
      aria-busy="true"
      aria-labelledby="creation-detail-loading"
    >
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 sm:px-6"
        aria-hidden="true"
      >
        <div className="mx-auto mt-3 max-w-6xl rounded-full border border-white/10 bg-background/[0.88] px-3 shadow-glow-md backdrop-blur-xl sm:px-4 md:mt-4">
          <div className="flex h-12 items-center justify-between md:h-14">
            <div className="h-5 w-36 rounded-full bg-white/10" />
            <div className="flex items-center gap-2">
              <div className="hidden h-10 w-24 rounded-full border border-white/[0.07] bg-white/[0.035] sm:block" />
              <div className="h-11 w-24 rounded-full border border-primary/20 bg-primary/10 md:h-10" />
            </div>
          </div>
        </div>
      </div>

      <section className="relative overflow-hidden border-b border-white/10 pt-16 md:pt-36">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 md:py-8 lg:px-8">
          <p
            id="creation-detail-loading"
            className="sr-only"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {t.creationDetail.loading}
          </p>

          <div className="animate-pulse motion-reduce:animate-none" aria-hidden="true">
            <div className="mb-4 h-11 w-32 rounded-full bg-white/[0.035] md:mb-8 md:h-10 md:border md:border-white/10" />
            <div className="grid gap-6 py-6 md:gap-10 md:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
              <div className="space-y-4">
                <div className="flex gap-2.5 md:gap-3">
                  <div className="h-7 w-24 rounded-full border border-white/10 bg-white/[0.035]" />
                  <div className="h-7 w-20 rounded-full border border-white/10 bg-white/[0.035]" />
                </div>
                <div className="h-5 w-52 rounded-full bg-primary/20" />
                <div className="h-14 w-72 max-w-full rounded-2xl bg-white/10 md:h-16 md:w-[28rem]" />
                <div className="h-28 w-full max-w-3xl rounded-2xl bg-white/[0.055]" />
              </div>
              <div className="h-40 rounded-[1.35rem] border border-white/10 bg-white/[0.04] shadow-glow-md" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
