import { describe, it, expect } from "vitest";
import { containsDuplicate } from "../solutions/contains-duplicate";

describe("containsDuplicate", () => {
  it("returns true when a duplicate exists", () => {
    expect(containsDuplicate([1, 2, 3, 1])).toBe(true);
  });

  it("returns false when all elements are unique", () => {
    expect(containsDuplicate([1, 2, 3, 4])).toBe(false);
  });

  it("returns true for multiple duplicate pairs", () => {
    expect(containsDuplicate([1, 1, 2, 2])).toBe(true);
  });

  it("returns false for a single element", () => {
    expect(containsDuplicate([1])).toBe(false);
  });

  it("returns false for an empty array", () => {
    expect(containsDuplicate([])).toBe(false);
  });

  it("handles negative numbers", () => {
    expect(containsDuplicate([-1, -2, -1])).toBe(true);
  });

  it("detects duplicates that are far apart", () => {
    expect(containsDuplicate([1, 2, 3, 4, 5, 6, 7, 8, 1])).toBe(true);
  });
});
