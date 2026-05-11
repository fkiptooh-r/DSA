import { describe, it, expect } from "vitest";
import { subarraySumEqualsTarget } from "../solutions/subarray-sum-equals-target";

describe("subarraySumEqualsTarget", () => {
  it("returns true when a valid subarray exists", () => {
    expect(subarraySumEqualsTarget([1, 2, 3, 4, 5], 9)).toBe(true);
  });

  it("returns false when no subarray sums to k", () => {
    expect(subarraySumEqualsTarget([1, 2, 3], 7)).toBe(false);
  });

  it("handles k equal to a single element", () => {
    expect(subarraySumEqualsTarget([5, 2, 8], 5)).toBe(true);
  });

  it("handles negative numbers", () => {
    expect(subarraySumEqualsTarget([-1, 2, 3], 4)).toBe(true);
  });

  it("handles k = 0 with cancelling elements", () => {
    expect(subarraySumEqualsTarget([1, -1, 2], 0)).toBe(true);
  });

  it("handles a single-element array matching k", () => {
    expect(subarraySumEqualsTarget([7], 7)).toBe(true);
  });

  it("handles a single-element array not matching k", () => {
    expect(subarraySumEqualsTarget([7], 3)).toBe(false);
  });
});
