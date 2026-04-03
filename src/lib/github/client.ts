import "server-only";

import {
  githubErrorResponseSchema,
  githubRepositoryDetailResponseSchema,
  githubRepositorySearchResponseSchema,
  type RepositoryDetail,
  type RepositorySearchResult,
} from "@/lib/github/schema";
import type {
  GitHubRepositorySort,
  GitHubSortOrder,
} from "@/lib/utils/search-params";

const GITHUB_API_BASE_URL = "https://api.github.com";
const DEFAULT_PER_PAGE = 10;
const SEARCH_REVALIDATE_SECONDS = 60;
const DETAIL_REVALIDATE_SECONDS = 300;

export class GitHubApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly documentationUrl?: string,
  ) {
    super(message);
    this.name = "GitHubApiError";
  }
}

export class GitHubNotFoundError extends GitHubApiError {
  constructor(message = "The requested repository was not found.") {
    super(message, 404);
    this.name = "GitHubNotFoundError";
  }
}

type SearchRepositoriesParams = {
  q: string;
  page?: number;
  perPage?: number;
  sort?: GitHubRepositorySort;
  order?: GitHubSortOrder;
};

type RepositoryIdentifier = {
  owner: string;
  repo: string;
};

const EMPTY_SEARCH_RESULT: RepositorySearchResult = {
  totalCount: 0,
  incompleteResults: false,
  items: [],
};

function normalizePositiveInteger(value: number | undefined, fallback: number) {
  if (!value || Number.isNaN(value) || value < 1) {
    return fallback;
  }

  return Math.floor(value);
}

function normalizeQuery(value: string) {
  return value.trim();
}

function buildGitHubHeaders(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;

  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function parseErrorResponse(response: Response) {
  try {
    const json = await response.json();
    const parsed = githubErrorResponseSchema.safeParse(json);

    if (parsed.success) {
      return parsed.data;
    }
  } catch {
    // Ignore JSON parse errors and use fallback message below.
  }

  return null;
}

async function githubFetch<T>({
  path,
  schema,
  revalidate,
}: {
  path: string;
  schema: { parse: (value: unknown) => T };
  revalidate: number;
}): Promise<T> {
  const response = await fetch(`${GITHUB_API_BASE_URL}${path}`, {
    headers: buildGitHubHeaders(),
    next: { revalidate },
  });

  if (!response.ok) {
    const errorBody = await parseErrorResponse(response);
    const message =
      errorBody?.message ??
      `GitHub API request failed with status ${response.status}.`;

    if (response.status === 404) {
      throw new GitHubNotFoundError(message);
    }

    throw new GitHubApiError(
      message,
      response.status,
      errorBody?.documentation_url,
    );
  }

  const json = await response.json();
  return schema.parse(json);
}

export function buildRepositorySearchQuery({
  q,
  page = 1,
  perPage = DEFAULT_PER_PAGE,
  sort,
  order,
}: SearchRepositoriesParams) {
  const query = normalizeQuery(q);
  const normalizedPage = normalizePositiveInteger(page, 1);
  const normalizedPerPage = Math.min(
    normalizePositiveInteger(perPage, DEFAULT_PER_PAGE),
    100,
  );

  if (!query) {
    return null;
  }

  const searchParams = new URLSearchParams({
    q: query,
    page: normalizedPage.toString(),
    per_page: normalizedPerPage.toString(),
  });

  if (sort) {
    searchParams.set("sort", sort);
  }

  if (sort && order) {
    searchParams.set("order", order);
  }

  return searchParams.toString();
}

export async function searchRepositories(
  params: SearchRepositoriesParams,
): Promise<RepositorySearchResult> {
  const queryString = buildRepositorySearchQuery(params);

  if (!queryString) {
    return EMPTY_SEARCH_RESULT;
  }

  return githubFetch({
    path: `/search/repositories?${queryString}`,
    schema: githubRepositorySearchResponseSchema,
    revalidate: SEARCH_REVALIDATE_SECONDS,
  });
}

export async function getRepository({
  owner,
  repo,
}: RepositoryIdentifier): Promise<RepositoryDetail> {
  const normalizedOwner = owner.trim();
  const normalizedRepo = repo.trim();

  if (!normalizedOwner || !normalizedRepo) {
    throw new GitHubNotFoundError();
  }

  return githubFetch({
    path: `/repos/${encodeURIComponent(normalizedOwner)}/${encodeURIComponent(
      normalizedRepo,
    )}`,
    schema: githubRepositoryDetailResponseSchema,
    revalidate: DETAIL_REVALIDATE_SECONDS,
  });
}
