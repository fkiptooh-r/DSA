import { describe, it, expect } from "vitest";
import { maxSumSubarrayK } from "../solutions/max-sum-subarray-k";

describe("maxSumSubarrayK", () => {
  it("finds max sum of size-3 window", () => {
    expect(maxSumSubarrayK([2, 1, 5, 1, 3, 2], 3)).toBe(9);
  });

  it("finds max sum of size-2 window", () => {
    expect(maxSumSubarrayK([2, 3, 4, 1, 5], 2)).toBe(7);
  });

  it("works when k equals array length", () => {
    expect(maxSumSubarrayK([1, 1, 1, 1], 4)).toBe(4);
  });

  it("works for k = 1", () => {
    expect(maxSumSubarrayK([3, 1, 4, 1, 5, 9], 1)).toBe(9);
  });

  it("handles negative numbers", () => {
    expect(maxSumSubarrayK([-1, -2, -3, -4], 2)).toBe(-3);
  });

  it("handles the max window at the start", () => {
    expect(maxSumSubarrayK([9, 1, 2, 3], 2)).toBe(10);
  });
});
