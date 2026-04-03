import { z } from "zod";

const githubRepositoryOwnerSchema = z.object({
  login: z.string(),
  avatar_url: z.string().url(),
  html_url: z.string().url(),
});

const githubSearchRepositoryItemSchema = z.object({
  id: z.number().int().nonnegative(),
  name: z.string(),
  full_name: z.string(),
  description: z.string().nullable(),
  html_url: z.string().url(),
  language: z.string().nullable(),
  stargazers_count: z.number().int().nonnegative(),
  owner: githubRepositoryOwnerSchema,
});

export const githubRepositorySearchResponseSchema = z
  .object({
    total_count: z.number().int().nonnegative(),
    incomplete_results: z.boolean(),
    items: z.array(githubSearchRepositoryItemSchema),
  })
  .transform((value) => ({
    totalCount: value.total_count,
    incompleteResults: value.incomplete_results,
    items: value.items.map((item) => ({
      id: item.id,
      name: item.name,
      fullName: item.full_name,
      description: item.description,
      htmlUrl: item.html_url,
      language: item.language,
      stargazersCount: item.stargazers_count,
      owner: {
        login: item.owner.login,
        avatarUrl: item.owner.avatar_url,
        htmlUrl: item.owner.html_url,
      },
    })),
  }));

export const githubRepositoryDetailResponseSchema = z
  .object({
    id: z.number().int().nonnegative(),
    name: z.string(),
    full_name: z.string(),
    description: z.string().nullable(),
    html_url: z.string().url(),
    language: z.string().nullable(),
    stargazers_count: z.number().int().nonnegative(),
    subscribers_count: z.number().int().nonnegative(),
    forks_count: z.number().int().nonnegative(),
    open_issues_count: z.number().int().nonnegative(),
    owner: githubRepositoryOwnerSchema,
  })
  .transform((value) => ({
    id: value.id,
    name: value.name,
    fullName: value.full_name,
    description: value.description,
    htmlUrl: value.html_url,
    language: value.language,
    stargazersCount: value.stargazers_count,
    watchersCount: value.subscribers_count,
    forksCount: value.forks_count,
    openIssuesCount: value.open_issues_count,
    owner: {
      login: value.owner.login,
      avatarUrl: value.owner.avatar_url,
      htmlUrl: value.owner.html_url,
    },
  }));

export const githubErrorResponseSchema = z.object({
  message: z.string(),
  documentation_url: z.string().url().optional(),
});

export type RepositorySearchResult = z.infer<
  typeof githubRepositorySearchResponseSchema
>;

export type RepositorySearchItem = RepositorySearchResult["items"][number];

export type RepositoryDetail = z.infer<
  typeof githubRepositoryDetailResponseSchema
>;
