import { describe, expect, it } from "vitest";

import { getLanguageColor } from "@/lib/utils/language-colors";

describe("getLanguageColor", () => {
  it("returns a known language color", () => {
    expect(getLanguageColor("TypeScript")).toBe("#3178c6");
  });

  it("falls back for unknown languages", () => {
    expect(getLanguageColor("UnknownLang")).toBe("#8c959f");
  });

  it("falls back when language is missing", () => {
    expect(getLanguageColor(null)).toBe("#8c959f");
    expect(getLanguageColor(undefined)).toBe("#8c959f");
  });
});
