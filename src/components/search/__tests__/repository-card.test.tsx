import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RepositoryCard } from "@/components/search/repository-card";
import type { RepositorySearchItem } from "@/lib/github/schema";

const repository: RepositorySearchItem = {
  id: 1,
  name: "repo-search",
  fullName: "octocat/repo-search",
  description: "Search project",
  htmlUrl: "https://github.com/octocat/repo-search",
  language: "TypeScript",
  stargazersCount: 133228,
  owner: {
    login: "octocat",
    avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
    htmlUrl: "https://github.com/octocat",
  },
};

describe("RepositoryCard", () => {
  it("renders the main repository information", () => {
    render(
      <RepositoryCard
        repository={repository}
        query="nextjs"
        page={2}
        sort="best-match"
      />,
    );

    expect(screen.getByText("repo-search")).toBeInTheDocument();
    expect(screen.getByText("octocat/repo-search")).toBeInTheDocument();
    expect(screen.getByText("Search project")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("Star 133,228")).toBeInTheDocument();
  });

  it("renders the owner avatar", () => {
    render(
      <RepositoryCard
        repository={repository}
        query="nextjs"
        page={1}
        sort="best-match"
      />,
    );

    expect(screen.getByAltText("octocat avatar")).toHaveAttribute(
      "src",
      "https://avatars.githubusercontent.com/u/1?v=4",
    );
  });

  it("includes q and page in the detail link", () => {
    render(
      <RepositoryCard
        repository={repository}
        query="nextjs"
        page={2}
        sort="best-match"
      />,
    );

    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/repositories/octocat/repo-search?q=nextjs&page=2",
    );
  });

  it("omits page and sort from the detail link when they are defaults", () => {
    render(
      <RepositoryCard
        repository={repository}
        query="nextjs"
        page={1}
        sort="best-match"
      />,
    );

    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/repositories/octocat/repo-search?q=nextjs",
    );
  });

  it("preserves non-default sort in the detail link", () => {
    render(
      <RepositoryCard
        repository={repository}
        query="nextjs"
        page={1}
        sort="stars-desc"
      />,
    );

    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/repositories/octocat/repo-search?q=nextjs&sort=stars-desc",
    );
  });
});
