export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-xl border border-[#d0d7de] bg-white p-6 shadow-sm">
        <div className="mb-5 h-5 w-32 animate-pulse rounded bg-[#d8dee4]" />
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="h-11 flex-1 animate-pulse rounded-md bg-[#f6f8fa]" />
          <div className="h-11 w-28 animate-pulse rounded-md bg-[#d8dee4]" />
        </div>
      </section>

      <section className="mt-6">
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="h-6 w-32 animate-pulse rounded bg-[#d8dee4]" />
            <div className="h-4 w-64 animate-pulse rounded bg-[#f6f8fa]" />
          </div>
          <div className="h-9 w-52 animate-pulse rounded-md border border-[#d0d7de] bg-white shadow-sm" />
        </div>

        <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-[#d0d7de] bg-white p-5 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 animate-pulse rounded-full bg-[#f6f8fa]" />
              <div className="flex-1 space-y-3">
                <div className="h-5 w-40 animate-pulse rounded bg-[#d8dee4]" />
                <div className="h-4 w-56 animate-pulse rounded bg-[#f6f8fa]" />
                <div className="h-4 w-full animate-pulse rounded bg-[#f6f8fa]" />
              </div>
            </div>
          </div>
        ))}
        </div>
      </section>
    </main>
  );
}
