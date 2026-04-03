import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

const { mockPush } = vi.hoisted(() => ({
  mockPush: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
}));

import { SearchSort } from "@/components/search/search-sort";

describe("SearchSort", () => {
  it("renders the current sort as the selected value", () => {
    render(<SearchSort query="nextjs" sort="stars-desc" />);

    expect(screen.getByRole("combobox", { name: "Sort by" })).toHaveValue(
      "stars-desc",
    );
  });

  it("pushes the updated search URL when the user changes the sort", async () => {
    const user = userEvent.setup();

    render(<SearchSort query="nextjs" sort="best-match" />);

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Sort by" }),
      "forks-desc",
    );

    expect(mockPush).toHaveBeenCalledWith("/?q=nextjs&sort=forks-desc");
  });
});
