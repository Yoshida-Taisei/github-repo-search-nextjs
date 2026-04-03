import { SearchForm } from "@/components/search/search-form";
import { SearchPagination } from "@/components/search/search-pagination";
import { RepositoryList } from "@/components/search/repository-list";
import { GitHubApiError, searchRepositories } from "@/lib/github/client";
import type { RepositorySearchResult } from "@/lib/github/schema";
import { messages } from "@/messages";
import {
  getGitHubSortParams,
  parsePageParam,
  parseSearchSortParam,
  type SearchPageParams,
} from "@/lib/utils/search-params";

const REPOSITORIES_PER_PAGE = 10;

type HomePageProps = {
  searchParams: Promise<SearchPageParams>;
};

function getQueryFromParams(params: SearchPageParams) {
  const rawQuery = params.q;

  if (Array.isArray(rawQuery)) {
    return rawQuery[0]?.trim() ?? "";
  }

  return rawQuery?.trim() ?? "";
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolvedSearchParams = await searchParams;
  const query = getQueryFromParams(resolvedSearchParams);
  const page = parsePageParam(resolvedSearchParams.page);
  const sort = parseSearchSortParam(resolvedSearchParams.sort);
  const githubSortParams = getGitHubSortParams(sort);

  let searchResult: RepositorySearchResult = {
    totalCount: 0,
    incompleteResults: false,
    items: [],
  };
  let errorMessage: string | null = null;

  if (query) {
    try {
      searchResult = await searchRepositories({
        q: query,
        page,
        perPage: REPOSITORIES_PER_PAGE,
        ...githubSortParams,
      });
    } catch (error) {
      if (error instanceof GitHubApiError) {
        errorMessage =
          error.status === 403 ? messages.errors.rateLimit : error.message;
      } else {
        errorMessage = messages.errors.repositoryListUnexpected;
      }
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-10 sm:px-6 lg:px-8">
      <section className="mb-6">
        <SearchForm defaultQuery={query} currentSort={sort} />
      </section>

      {errorMessage ? (
        <section className="mb-6 rounded-xl border border-[#cf222e]/20 bg-[#ffebe9] p-4 text-sm text-[#cf222e] shadow-sm">
          {errorMessage}
        </section>
      ) : null}

      <RepositoryList
        query={query}
        page={page}
        sort={sort}
        repositories={searchResult.items}
        totalCount={searchResult.totalCount}
      />

      <div className="mt-6">
        <SearchPagination
          query={query}
          page={page}
          sort={sort}
          totalCount={searchResult.totalCount}
          perPage={REPOSITORIES_PER_PAGE}
        />
      </div>
    </main>
  );
}
