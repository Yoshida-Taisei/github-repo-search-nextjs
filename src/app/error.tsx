'use client';

import { useEffect } from "react";

import { messages } from "@/messages";

type ErrorPageProps = {
  error: Error & { digest?: string };
  unstable_retry: () => void;
};

export default function ErrorPage({
  error,
  unstable_retry,
}: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-xl border border-[#cf222e]/20 bg-[#ffebe9] p-6 shadow-sm">
        <h1 className="text-xl font-semibold text-[#cf222e]">
          {messages.errors.globalTitle}
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#57606a]">
          {messages.errors.globalDescription}
        </p>
        <div className="mt-5">
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="inline-flex h-10 items-center justify-center rounded-md border border-[#d0d7de] bg-white px-4 text-sm font-medium text-[#24292f] transition hover:bg-[#f6f8fa]"
          >
            {messages.common.retry}
          </button>
        </div>
      </section>
    </main>
  );
}
