import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RepositoryStats } from "@/components/repository/repository-stats";

describe("RepositoryStats", () => {
  it("renders all required stat labels", () => {
    render(
      <RepositoryStats
        stargazersCount={1234}
        watchersCount={56}
        forksCount={789}
        openIssuesCount={12}
      />,
    );

    expect(screen.getByText("Star")).toBeInTheDocument();
    expect(screen.getByText("Watcher")).toBeInTheDocument();
    expect(screen.getByText("Fork")).toBeInTheDocument();
    expect(screen.getByText("Issue")).toBeInTheDocument();
  });

  it("formats stat values with locale separators", () => {
    render(
      <RepositoryStats
        stargazersCount={1234}
        watchersCount={5678}
        forksCount={9012}
        openIssuesCount={3456}
      />,
    );

    expect(screen.getByText("1,234")).toBeInTheDocument();
    expect(screen.getByText("5,678")).toBeInTheDocument();
    expect(screen.getByText("9,012")).toBeInTheDocument();
    expect(screen.getByText("3,456")).toBeInTheDocument();
  });
});
