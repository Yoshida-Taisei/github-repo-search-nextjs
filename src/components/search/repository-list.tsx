import type { RepositorySearchItem } from "@/lib/github/schema";
import type { SearchSortValue } from "@/lib/utils/search-params";

import { messages } from "@/messages";
import { RepositoryCard } from "@/components/search/repository-card";
import { SearchSort } from "@/components/search/search-sort";

type RepositoryListProps = {
  query: string;
  page: number;
  sort: SearchSortValue;
  repositories: RepositorySearchItem[];
  totalCount: number;
};

export function RepositoryList({
  query,
  page,
  sort,
  repositories,
  totalCount,
}: RepositoryListProps) {
  if (!query) {
    return (
      <section className="rounded-xl border border-dashed border-[#d0d7de] bg-white/70 p-8 text-center shadow-sm">
        <h2 className="text-lg font-semibold text-[#24292f]">
          {messages.searchPage.emptyTitle}
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#57606a]">
          {messages.searchPage.emptyDescription}
        </p>
      </section>
    );
  }

  if (repositories.length === 0) {
    return (
      <section className="rounded-xl border border-[#d0d7de] bg-white p-8 text-center shadow-sm">
        <h2 className="text-lg font-semibold text-[#24292f]">
          {messages.searchPage.noResultsTitle}
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#57606a]">
          {messages.searchPage.noResultsDescription(query)}
        </p>
      </section>
    );
  }

  return (
    <section>
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#24292f]">
            {messages.searchPage.resultsTitle}
          </h2>
          <p className="mt-1 text-sm text-[#57606a]">
            {messages.searchPage.resultsDescription(query, totalCount)}
          </p>
        </div>
        <SearchSort query={query} sort={sort} />
      </div>
      <ul className="space-y-4">
        {repositories.map((repository) => (
          <RepositoryCard
            key={repository.id}
            repository={repository}
            query={query}
            page={page}
            sort={sort}
          />
        ))}
      </ul>
    </section>
  );
}
