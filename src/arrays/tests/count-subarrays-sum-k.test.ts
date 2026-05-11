import { describe, it, expect } from "vitest";
import { countSubarraysWithSumK } from "../solutions/count-subarrays-sum-k";

describe("countSubarraysWithSumK", () => {
  it("counts two subarrays", () => {
    expect(countSubarraysWithSumK([1, 1, 1], 2)).toBe(2);
  });

  it("counts subarrays including single elements and longer ones", () => {
    expect(countSubarraysWithSumK([1, 2, 3], 3)).toBe(2);
  });

  it("returns 0 when no subarray matches", () => {
    expect(countSubarraysWithSumK([1, 2, 3], 7)).toBe(0);
  });

  it("handles k = 0 with negative and positive values", () => {
    expect(countSubarraysWithSumK([1, -1, 1, -1], 0)).toBe(4);
  });

  it("handles a single-element match", () => {
    expect(countSubarraysWithSumK([5], 5)).toBe(1);
  });

  it("counts multiple overlapping subarrays", () => {
    expect(countSubarraysWithSumK([3, 4, 7, 2, -3, 1, 4, 2], 7)).toBe(4);
  });
});
