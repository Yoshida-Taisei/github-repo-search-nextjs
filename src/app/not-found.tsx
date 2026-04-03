import Link from "next/link";

import { messages } from "@/messages";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-xl border border-[#d0d7de] bg-white p-8 shadow-sm">
        <p className="text-sm font-medium text-[#57606a]">
          {messages.notFound.codeLabel}
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-[#24292f]">
          {messages.notFound.title}
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#57606a]">
          {messages.notFound.description}
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-md border border-[#d0d7de] bg-white px-4 text-sm font-medium text-[#24292f] transition hover:bg-[#f6f8fa]"
          >
            {messages.common.backToSearch}
          </Link>
        </div>
      </section>
    </main>
  );
}
