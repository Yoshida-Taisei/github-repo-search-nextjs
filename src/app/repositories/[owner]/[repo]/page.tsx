import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { RepositoryStats } from "@/components/repository/repository-stats";
import {
  getRepository,
  GitHubApiError,
  GitHubNotFoundError,
} from "@/lib/github/client";
import { messages } from "@/messages";
import type { RepositoryDetail } from "@/lib/github/schema";
import {
  buildSearchPageHref,
  parsePageParam,
  parseSearchSortParam,
  type SearchPageParams,
} from "@/lib/utils/search-params";
import { getLanguageColor } from "@/lib/utils/language-colors";

type RepositoryDetailPageProps = {
  params: Promise<{
    owner: string;
    repo: string;
  }>;
  searchParams: Promise<SearchPageParams>;
};

export default async function RepositoryDetailPage({
  params,
  searchParams,
}: RepositoryDetailPageProps) {
  const { owner, repo } = await params;
  const resolvedSearchParams = await searchParams;
  const query =
    typeof resolvedSearchParams.q === "string"
      ? resolvedSearchParams.q
      : resolvedSearchParams.q?.[0] ?? "";
  const page = parsePageParam(resolvedSearchParams.page);
  const sort = parseSearchSortParam(resolvedSearchParams.sort);
  const backHref = buildSearchPageHref({ q: query, page, sort });
  let repository: RepositoryDetail | null = null;
  let errorMessage: string | null = null;

  try {
    repository = await getRepository({ owner, repo });
  } catch (error) {
    if (error instanceof GitHubNotFoundError) {
      notFound();
    }

    errorMessage =
      error instanceof GitHubApiError
        ? error.message
        : messages.errors.repositoryDetailUnexpected;
  }

  if (errorMessage || !repository) {
    return (
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href={backHref}
          className="mb-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#57606a] transition hover:text-[#0969da]"
        >
          <span aria-hidden="true">←</span>
          {messages.common.backToSearch}
        </Link>
        <section className="rounded-xl border border-[#cf222e]/20 bg-[#ffebe9] p-6 text-[#cf222e] shadow-sm">
          <h1 className="text-lg font-semibold">
            {messages.repositoryDetail.loadFailedTitle}
          </h1>
          <p className="mt-2 text-sm leading-6">
            {errorMessage ?? messages.errors.repositoryDetailUnexpected}
          </p>
        </section>
      </main>
    );
  }

  const language = repository.language ?? messages.common.unknownLanguage;
  const languageColor = getLanguageColor(repository.language);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href={backHref}
          className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#57606a] transition hover:text-[#0969da]"
        >
          <span aria-hidden="true">←</span>
          {messages.common.backToSearch}
        </Link>
      </div>

      <section className="rounded-2xl border border-[#d0d7de] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <Image
            src={repository.owner.avatarUrl}
            alt={`${repository.owner.login} avatar`}
            width={88}
            height={88}
            className="rounded-full border border-[#d0d7de]"
          />

          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-sm font-medium text-[#57606a]">
              <span>{messages.repositoryDetail.ownerLabel}:</span>
              <a
                href={repository.owner.htmlUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex text-base font-bold text-[#0969da] underline decoration-2 underline-offset-4 transition hover:text-[#0550ae]"
              >
                {repository.owner.login}
              </a>
            </p>
            <h2 className="mt-2 break-words text-3xl font-semibold text-[#24292f]">
              {repository.fullName}
            </h2>
            <p className="mt-3 text-base text-[#57606a]">
              {messages.repositoryDetail.languageLabel}:{" "}
              <span className="inline-flex items-center gap-2 rounded-full bg-[#f6f8fa] px-2.5 py-1 font-semibold text-[#24292f]">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: languageColor }}
                />
                <span>{language}</span>
              </span>
            </p>
            <p className="mt-4 text-sm leading-7 text-[#24292f]">
              {repository.description ?? messages.common.noDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={repository.htmlUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-md border border-[#0969da] px-4 py-2 text-sm font-medium text-[#0969da] transition hover:bg-[#ddf4ff]"
              >
                {messages.common.openOnGitHub}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <RepositoryStats
            stargazersCount={repository.stargazersCount}
            watchersCount={repository.watchersCount}
            forksCount={repository.forksCount}
            openIssuesCount={repository.openIssuesCount}
          />
        </div>
      </section>
    </main>
  );
}
