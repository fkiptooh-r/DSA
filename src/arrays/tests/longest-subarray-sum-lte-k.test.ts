import { describe, it, expect } from "vitest";
import { longestSubarraySumLteK } from "../solutions/longest-subarray-sum-lte-k";

describe("longestSubarraySumLteK", () => {
  it("finds length 3 for classic example", () => {
    expect(longestSubarraySumLteK([1, 2, 3, 4, 5], 6)).toBe(3);
  });

  it("returns entire array when sum is within limit", () => {
    expect(longestSubarraySumLteK([1, 1, 1], 10)).toBe(3);
  });

  it("returns 1 when only a single element fits", () => {
    expect(longestSubarraySumLteK([10, 5, 2], 4)).toBe(1);
  });

  it("returns 0 when even a single element exceeds k", () => {
    expect(longestSubarraySumLteK([10, 20, 30], 5)).toBe(0);
  });

  it("handles k = 0 with all-zero array", () => {
    expect(longestSubarraySumLteK([0, 0, 0], 0)).toBe(3);
  });

  it("handles window in the middle", () => {
    expect(longestSubarraySumLteK([3, 1, 2, 7, 4, 2, 1], 7)).toBe(3);
  });
});
