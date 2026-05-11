import { describe, it, expect } from "vitest";
import { secondLargest } from "../solutions/second-largest";

describe("secondLargest", () => {
  it("returns second largest in a typical array", () => {
    expect(secondLargest([3, 1, 4, 1, 5, 9, 2, 6])).toBe(6);
  });

  it("returns null when all values are identical", () => {
    expect(secondLargest([5, 5, 5])).toBeNull();
  });

  it("returns null for a single-element array", () => {
    expect(secondLargest([7])).toBeNull();
  });

  it("works with exactly two distinct values", () => {
    expect(secondLargest([1, 2])).toBe(1);
  });

  it("handles duplicates of the maximum", () => {
    expect(secondLargest([9, 9, 5, 3])).toBe(5);
  });

  it("handles negative numbers", () => {
    expect(secondLargest([-1, -2, -3])).toBe(-2);
  });

  it("handles mix of negative and positive", () => {
    expect(secondLargest([-5, 0, 3, 3])).toBe(0);
  });
});
