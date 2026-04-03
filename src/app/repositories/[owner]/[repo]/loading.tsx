export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 h-5 w-32 animate-pulse rounded bg-[#d8dee4]" />

      <section className="rounded-2xl border border-[#d0d7de] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="h-[88px] w-[88px] animate-pulse rounded-full bg-[#f6f8fa]" />

          <div className="min-w-0 flex-1">
            <div className="h-5 w-40 animate-pulse rounded bg-[#f6f8fa]" />
            <div className="mt-3 h-9 w-72 animate-pulse rounded bg-[#d8dee4]" />
            <div className="mt-4 h-8 w-36 animate-pulse rounded-full bg-[#f6f8fa]" />
            <div className="mt-5 space-y-3">
              <div className="h-4 w-full animate-pulse rounded bg-[#f6f8fa]" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-[#f6f8fa]" />
            </div>
            <div className="mt-6 h-10 w-32 animate-pulse rounded-md bg-[#d8dee4]" />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="rounded-xl border border-[#d0d7de] bg-[#f6f8fa] px-4 py-5"
            >
              <div className="h-4 w-16 animate-pulse rounded bg-[#d8dee4]" />
              <div className="mt-3 h-8 w-20 animate-pulse rounded bg-white" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
