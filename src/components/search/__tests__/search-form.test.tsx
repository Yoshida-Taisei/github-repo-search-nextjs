import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SearchForm } from "@/components/search/search-form";

describe("SearchForm", () => {
  it("renders the query as the input default value", () => {
    render(<SearchForm defaultQuery="nextjs" />);

    expect(screen.getByRole("searchbox")).toHaveValue("nextjs");
  });

  it("renders a GET form targeting the home page", () => {
    const { container } = render(<SearchForm defaultQuery="" />);
    const form = container.querySelector("form");

    expect(form).toHaveAttribute("action", "/");
    expect(form).toHaveAttribute("method", "get");
  });

  it("renders the q input and submit button", () => {
    render(<SearchForm defaultQuery="" />);

    expect(screen.getByRole("searchbox")).toHaveAttribute("name", "q");
    expect(
      screen.getByRole("button", { name: "Search" }),
    ).toBeInTheDocument();
  });

  it("keeps a non-default sort as a hidden input", () => {
    const { container } = render(
      <SearchForm defaultQuery="nextjs" currentSort="stars-desc" />,
    );

    expect(container.querySelector('input[type="hidden"][name="sort"]')).toHaveValue(
      "stars-desc",
    );
  });

  it("does not render a hidden sort input for best match", () => {
    const { container } = render(
      <SearchForm defaultQuery="nextjs" currentSort="best-match" />,
    );

    expect(
      container.querySelector('input[type="hidden"][name="sort"]'),
    ).not.toBeInTheDocument();
  });
});
