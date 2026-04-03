import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  buildRepositorySearchQuery,
  getRepository,
  GitHubApiError,
  GitHubNotFoundError,
  searchRepositories,
} from "@/lib/github/client";

const fetchMock = vi.fn<typeof fetch>();

describe("github client", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
  });

  describe("buildRepositorySearchQuery", () => {
    it("builds a normal query string", () => {
      expect(
        buildRepositorySearchQuery({ q: "nextjs", page: 2, perPage: 10 }),
      ).toBe("q=nextjs&page=2&per_page=10");
    });

    it("returns null for blank queries", () => {
      expect(buildRepositorySearchQuery({ q: "   " })).toBeNull();
    });

    it("clamps perPage to 100", () => {
      expect(buildRepositorySearchQuery({ q: "nextjs", perPage: 200 })).toBe(
        "q=nextjs&page=1&per_page=100",
      );
    });

    it("omits sort and order when they are not provided", () => {
      expect(buildRepositorySearchQuery({ q: "nextjs" })).toBe(
        "q=nextjs&page=1&per_page=10",
      );
    });

    it("includes sort and order when they are provided", () => {
      expect(
        buildRepositorySearchQuery({
          q: "nextjs",
          sort: "stars",
          order: "desc",
        }),
      ).toBe("q=nextjs&page=1&per_page=10&sort=stars&order=desc");
    });
  });

  describe("searchRepositories", () => {
    it("returns an empty result and does not call fetch for blank queries", async () => {
      await expect(searchRepositories({ q: " " })).resolves.toEqual({
        totalCount: 0,
        incompleteResults: false,
        items: [],
      });
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("returns transformed search results", async () => {
      fetchMock.mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            total_count: 1,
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
          }),
          { status: 200 },
        ),
      );

      await expect(searchRepositories({ q: "nextjs" })).resolves.toEqual({
        totalCount: 1,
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
  });

  describe("getRepository", () => {
    it("throws GitHubNotFoundError for 404 responses", async () => {
      fetchMock.mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            message: "Not Found",
            documentation_url: "https://docs.github.com/rest/repos/repos#get-a-repository",
          }),
          { status: 404 },
        ),
      );

      await expect(
        getRepository({ owner: "octocat", repo: "missing" }),
      ).rejects.toBeInstanceOf(GitHubNotFoundError);
    });

    it("throws GitHubApiError for 403 responses", async () => {
      fetchMock.mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            message: "API rate limit exceeded",
            documentation_url: "https://docs.github.com/rest/search/search",
          }),
          { status: 403 },
        ),
      );

      await expect(
        getRepository({ owner: "octocat", repo: "repo-search" }),
      ).rejects.toMatchObject<Partial<GitHubApiError>>({
        name: "GitHubApiError",
        status: 403,
      });
    });

    it("throws GitHubNotFoundError for blank owner or repo", async () => {
      await expect(
        getRepository({ owner: " ", repo: "repo-search" }),
      ).rejects.toBeInstanceOf(GitHubNotFoundError);
    });
  });
});
