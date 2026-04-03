import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RepositoryList } from "@/components/search/repository-list";
import type { RepositorySearchItem } from "@/lib/github/schema";

const repositories: RepositorySearchItem[] = [
  {
    id: 1,
    name: "repo-one",
    fullName: "octocat/repo-one",
    description: "First repository",
    htmlUrl: "https://github.com/octocat/repo-one",
    language: "TypeScript",
    stargazersCount: 10,
    owner: {
      login: "octocat",
      avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
      htmlUrl: "https://github.com/octocat",
    },
  },
  {
    id: 2,
    name: "repo-two",
    fullName: "octocat/repo-two",
    description: "Second repository",
    htmlUrl: "https://github.com/octocat/repo-two",
    language: "Go",
    stargazersCount: 20,
    owner: {
      login: "octocat",
      avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
      htmlUrl: "https://github.com/octocat",
    },
  },
  {
    id: 3,
    name: "repo-three",
    fullName: "octocat/repo-three",
    description: "Third repository",
    htmlUrl: "https://github.com/octocat/repo-three",
    language: "Rust",
    stargazersCount: 30,
    owner: {
      login: "octocat",
      avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
      htmlUrl: "https://github.com/octocat",
    },
  },
];

describe("RepositoryList", () => {
  it("renders the empty state when no query is provided", () => {
    render(
      <RepositoryList
        query=""
        page={1}
        sort="best-match"
        repositories={[]}
        totalCount={0}
      />,
    );

    expect(screen.getByText("Repository Search")).toBeInTheDocument();
    expect(
      screen.getByText(/キーワードから検索を始めてください/),
    ).toBeInTheDocument();
  });

  it("renders the no results state when a query has no matches", () => {
    render(
      <RepositoryList
        query="unknown"
        page={1}
        sort="best-match"
        repositories={[]}
        totalCount={0}
      />,
    );

    expect(
      screen.getByText("リポジトリが見つかりませんでした"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("unknown に一致する結果はありませんでした。別のキーワードを試してください。"),
    ).toBeInTheDocument();
  });

  it("renders repository cards for search results", () => {
    render(
      <RepositoryList
        query="repo"
        page={1}
        sort="best-match"
        repositories={repositories}
        totalCount={3}
      />,
    );

    expect(screen.getByText("Search results")).toBeInTheDocument();
    expect(screen.getByText("repo に一致するリポジトリが 3 件見つかりました")).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(3);
  });
});
