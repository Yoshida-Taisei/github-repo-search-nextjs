export type SearchPageParams = {
  q?: string | string[];
  page?: string | string[];
  sort?: string | string[];
};

export const SEARCH_SORT_VALUES = [
  "best-match",
  "stars-desc",
  "stars-asc",
  "forks-desc",
  "forks-asc",
  "updated-desc",
  "updated-asc",
] as const;

export type SearchSortValue = (typeof SEARCH_SORT_VALUES)[number];

export type GitHubRepositorySort = "stars" | "forks" | "updated";
export type GitHubSortOrder = "asc" | "desc";

export const DEFAULT_SEARCH_SORT: SearchSortValue = "best-match";

export const SEARCH_SORT_OPTIONS: ReadonlyArray<{
  value: SearchSortValue;
  label: string;
}> = [
  { value: "best-match", label: "Best match" },
  { value: "stars-desc", label: "Most stars" },
  { value: "stars-asc", label: "Fewest stars" },
  { value: "forks-desc", label: "Most forks" },
  { value: "forks-asc", label: "Fewest forks" },
  { value: "updated-desc", label: "Recently updated" },
  { value: "updated-asc", label: "Least recently updated" },
] as const;

export function getSingleSearchParam(
  value: string | string[] | undefined,
): string {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

export function parseSearchSortParam(
  value: string | string[] | undefined,
): SearchSortValue {
  const singleValue = getSingleSearchParam(value);

  if (
    SEARCH_SORT_VALUES.includes(singleValue as SearchSortValue)
  ) {
    return singleValue as SearchSortValue;
  }

  return DEFAULT_SEARCH_SORT;
}

export function getGitHubSortParams(sortValue: SearchSortValue): {
  sort?: GitHubRepositorySort;
  order?: GitHubSortOrder;
} {
  switch (sortValue) {
    case "stars-desc":
      return { sort: "stars", order: "desc" };
    case "stars-asc":
      return { sort: "stars", order: "asc" };
    case "forks-desc":
      return { sort: "forks", order: "desc" };
    case "forks-asc":
      return { sort: "forks", order: "asc" };
    case "updated-desc":
      return { sort: "updated", order: "desc" };
    case "updated-asc":
      return { sort: "updated", order: "asc" };
    default:
      return {};
  }
}

export function parsePageParam(
  value: string | string[] | undefined,
  fallback = 1,
): number {
  const singleValue = getSingleSearchParam(value);
  const parsedValue = Number.parseInt(singleValue, 10);

  if (Number.isNaN(parsedValue) || parsedValue < 1) {
    return fallback;
  }

  return parsedValue;
}

export function buildSearchPageHref({
  q,
  page,
  sort = DEFAULT_SEARCH_SORT,
}: {
  q: string;
  page: number;
  sort?: SearchSortValue;
}) {
  const searchParams = new URLSearchParams();

  if (q.trim()) {
    searchParams.set("q", q.trim());
  }

  if (page > 1) {
    searchParams.set("page", page.toString());
  }

  if (sort !== DEFAULT_SEARCH_SORT) {
    searchParams.set("sort", sort);
  }

  const queryString = searchParams.toString();

  if (!queryString) {
    return "/";
  }

  return `/?${queryString}`;
}
