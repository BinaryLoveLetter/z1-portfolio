export default function Loading() {
  return (
    <main className="min-h-screen bg-background text-white">
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 w-32 bg-white/10 rounded-md mb-8" />
            <div className="grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="h-7 w-16 bg-white/10 rounded-md" />
                  <div className="h-7 w-16 bg-white/10 rounded-md" />
                </div>
                <div className="h-8 w-64 bg-white/10 rounded-md" />
                <div className="h-16 w-full bg-white/5 rounded-md" />
                <div className="h-10 w-32 bg-primary/20 rounded-md" />
              </div>
              <div className="h-40 bg-white/5 rounded-lg" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}