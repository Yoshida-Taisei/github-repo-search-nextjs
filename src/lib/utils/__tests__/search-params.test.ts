import { describe, expect, it } from "vitest";

import {
  buildSearchPageHref,
  getGitHubSortParams,
  getSingleSearchParam,
  parsePageParam,
  parseSearchSortParam,
} from "@/lib/utils/search-params";

describe("search-params", () => {
  describe("getSingleSearchParam", () => {
    it("returns a string value as-is", () => {
      expect(getSingleSearchParam("hello")).toBe("hello");
    });

    it("returns the first value from an array", () => {
      expect(getSingleSearchParam(["a", "b"])).toBe("a");
    });

    it("returns an empty string for undefined", () => {
      expect(getSingleSearchParam(undefined)).toBe("");
    });
  });

  describe("parsePageParam", () => {
    it("parses a valid page number", () => {
      expect(parsePageParam("3")).toBe(3);
    });

    it("falls back for undefined", () => {
      expect(parsePageParam(undefined)).toBe(1);
    });

    it("falls back for zero or negative values", () => {
      expect(parsePageParam("0")).toBe(1);
      expect(parsePageParam("-1")).toBe(1);
    });

    it("falls back for invalid strings", () => {
      expect(parsePageParam("abc")).toBe(1);
    });

    it("uses the first value from arrays", () => {
      expect(parsePageParam(["5", "9"])).toBe(5);
    });
  });

  describe("parseSearchSortParam", () => {
    it("returns a valid sort value", () => {
      expect(parseSearchSortParam("stars-desc")).toBe("stars-desc");
    });

    it("falls back to best match for invalid values", () => {
      expect(parseSearchSortParam("invalid")).toBe("best-match");
    });

    it("falls back to best match when undefined", () => {
      expect(parseSearchSortParam(undefined)).toBe("best-match");
    });
  });

  describe("getGitHubSortParams", () => {
    it("maps sort values to GitHub API params", () => {
      expect(getGitHubSortParams("stars-desc")).toEqual({
        sort: "stars",
        order: "desc",
      });
    });

    it("returns an empty object for best match", () => {
      expect(getGitHubSortParams("best-match")).toEqual({});
    });
  });

  describe("buildSearchPageHref", () => {
    it("omits page when the page is 1", () => {
      expect(buildSearchPageHref({ q: "next", page: 1 })).toBe("/?q=next");
    });

    it("includes page when greater than 1", () => {
      expect(buildSearchPageHref({ q: "next", page: 3 })).toBe(
        "/?q=next&page=3",
      );
    });

    it("returns root for blank queries", () => {
      expect(buildSearchPageHref({ q: "   ", page: 1 })).toBe("/");
    });

    it("omits the default sort from the URL", () => {
      expect(
        buildSearchPageHref({ q: "next", page: 1, sort: "best-match" }),
      ).toBe("/?q=next");
    });

    it("includes non-default sorts in the URL", () => {
      expect(
        buildSearchPageHref({ q: "next", page: 1, sort: "stars-desc" }),
      ).toBe("/?q=next&sort=stars-desc");
    });
  });
});
