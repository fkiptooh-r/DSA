import { describe, it, expect } from "vitest";
import { minSizeSubarraySum } from "../solutions/min-size-subarray-sum";

describe("minSizeSubarraySum", () => {
  it("returns 2 for canonical example", () => {
    expect(minSizeSubarraySum([2, 3, 1, 2, 4, 3], 7)).toBe(2);
  });

  it("returns 1 when a single element meets target", () => {
    expect(minSizeSubarraySum([1, 4, 4], 4)).toBe(1);
  });

  it("returns 0 when target is unreachable", () => {
    expect(minSizeSubarraySum([1, 1, 1, 1, 1], 11)).toBe(0);
  });

  it("returns full array length when only the whole array suffices", () => {
    expect(minSizeSubarraySum([1, 2, 3, 4, 5], 15)).toBe(5);
  });

  it("handles a single-element array that meets target", () => {
    expect(minSizeSubarraySum([7], 7)).toBe(1);
  });

  it("finds the minimum among multiple qualifying subarrays", () => {
    expect(minSizeSubarraySum([10, 2, 3], 6)).toBe(1);
  });
});
