import { describe, expect, it } from "vitest";
import { ZodError } from "zod";

import {
  githubErrorResponseSchema,
  githubRepositoryDetailResponseSchema,
  githubRepositorySearchResponseSchema,
} from "@/lib/github/schema";

describe("github schema", () => {
  it("transforms search responses into camelCase fields", () => {
    const parsed = githubRepositorySearchResponseSchema.parse({
      total_count: 2,
      incomplete_results: false,
      items: [
        {
          id: 1,
          name: "repo-search",
          full_name: "octocat/repo-search",
          description: "Search project",
          html_url: "https://github.com/octocat/repo-search",
          language: "TypeScript",
          stargazers_count: 10,
          owner: {
            login: "octocat",
            avatar_url: "https://avatars.githubusercontent.com/u/1?v=4",
            html_url: "https://github.com/octocat",
          },
        },
      ],
    });

    expect(parsed).toEqual({
      totalCount: 2,
      incompleteResults: false,
      items: [
        {
          id: 1,
          name: "repo-search",
          fullName: "octocat/repo-search",
          description: "Search project",
          htmlUrl: "https://github.com/octocat/repo-search",
          language: "TypeScript",
          stargazersCount: 10,
          owner: {
            login: "octocat",
            avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
            htmlUrl: "https://github.com/octocat",
          },
        },
      ],
    });
  });

  it("maps subscribers_count to watchersCount on repository detail", () => {
    const parsed = githubRepositoryDetailResponseSchema.parse({
      id: 1,
      name: "repo-search",
      full_name: "octocat/repo-search",
      description: "Search project",
      html_url: "https://github.com/octocat/repo-search",
      language: "TypeScript",
      stargazers_count: 10,
      subscribers_count: 5,
      forks_count: 3,
      open_issues_count: 2,
      owner: {
        login: "octocat",
        avatar_url: "https://avatars.githubusercontent.com/u/1?v=4",
        html_url: "https://github.com/octocat",
      },
    });

    expect(parsed.watchersCount).toBe(5);
  });

  it("rejects invalid repository detail responses", () => {
    expect(() =>
      githubRepositoryDetailResponseSchema.parse({
        id: 1,
      }),
    ).toThrow(ZodError);
  });

  it("parses GitHub error responses", () => {
    expect(
      githubErrorResponseSchema.parse({
        message: "API rate limit exceeded",
        documentation_url: "https://docs.github.com/rest/search/search",
      }),
    ).toEqual({
      message: "API rate limit exceeded",
      documentation_url: "https://docs.github.com/rest/search/search",
    });
  });
});
