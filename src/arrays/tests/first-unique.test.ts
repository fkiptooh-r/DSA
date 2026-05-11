import { describe, it, expect } from "vitest";
import { firstUnique } from "../solutions/first-unique";

describe("firstUnique", () => {
  it("returns the first unique element", () => {
    expect(firstUnique([2, 3, 4, 2, 4, 5])).toBe(3);
  });

  it("returns null when no unique element exists", () => {
    expect(firstUnique([1, 1, 2, 2])).toBeNull();
  });

  it("returns the only element if it is unique", () => {
    expect(firstUnique([9])).toBe(9);
  });

  it("returns null for an empty array", () => {
    expect(firstUnique([])).toBeNull();
  });

  it("preserves order — returns first, not last unique", () => {
    expect(firstUnique([7, 7, 8, 8, 9])).toBe(9);
  });

  it("handles the unique element at the start", () => {
    expect(firstUnique([5, 1, 1, 2, 2])).toBe(5);
  });
});
