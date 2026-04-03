import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SearchPagination } from "@/components/search/search-pagination";

describe("SearchPagination", () => {
  it("renders nothing when query is empty", () => {
    const { container } = render(
      <SearchPagination
        query=""
        page={1}
        sort="best-match"
        totalCount={100}
        perPage={10}
      />,
    );

    expect(container.firstChild).toBeNull();
  });

  it("renders nothing when there is only one page", () => {
    const { container } = render(
      <SearchPagination
        query="nextjs"
        page={1}
        sort="best-match"
        totalCount={10}
        perPage={10}
      />,
    );

    expect(container.firstChild).toBeNull();
  });

  it("renders page links for a normal result set", () => {
    render(
      <SearchPagination
        query="nextjs"
        page={2}
        sort="best-match"
        totalCount={50}
        perPage={10}
      />,
    );

    expect(screen.getByRole("link", { name: "1" })).toHaveAttribute(
      "href",
      "/?q=nextjs",
    );
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("2")).toHaveAttribute("aria-current", "page");
  });

  it("caps the pagination at 100 pages", () => {
    render(
      <SearchPagination
        query="nextjs"
        page={1}
        sort="best-match"
        totalCount={5000}
        perPage={10}
      />,
    );

    expect(screen.getByRole("link", { name: "100" })).toHaveAttribute(
      "href",
      "/?q=nextjs&page=100",
    );
  });

  it("disables previous on the first page and next on the last page", () => {
    const { rerender } = render(
      <SearchPagination
        query="nextjs"
        page={1}
        sort="best-match"
        totalCount={50}
        perPage={10}
      />,
    );

    expect(screen.getByRole("link", { name: /Previous/i })).toHaveAttribute(
      "aria-disabled",
      "true",
    );

    rerender(
      <SearchPagination
        query="nextjs"
        page={5}
        sort="best-match"
        totalCount={50}
        perPage={10}
      />,
    );

    expect(screen.getByRole("link", { name: /Next/i })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });

  it("keeps the current sort in page links", () => {
    render(
      <SearchPagination
        query="nextjs"
        page={2}
        sort="stars-desc"
        totalCount={50}
        perPage={10}
      />,
    );

    expect(screen.getByRole("link", { name: "1" })).toHaveAttribute(
      "href",
      "/?q=nextjs&sort=stars-desc",
    );
  });
});
