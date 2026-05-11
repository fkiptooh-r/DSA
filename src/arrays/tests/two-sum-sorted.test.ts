import { describe, it, expect } from "vitest";
import { twoSumSorted } from "../solutions/two-sum-sorted";

describe("twoSumSorted", () => {
  it("returns 1-indexed positions", () => {
    expect(twoSumSorted([2, 7, 11, 15], 9)).toEqual([1, 2]);
  });

  it("handles answer at the ends of the array", () => {
    expect(twoSumSorted([2, 3, 4], 6)).toEqual([1, 3]);
  });

  it("handles negative numbers", () => {
    expect(twoSumSorted([-1, 0], -1)).toEqual([1, 2]);
  });

  it("handles two-element array", () => {
    expect(twoSumSorted([1, 3], 4)).toEqual([1, 2]);
  });

  it("verifies the returned positions produce the target sum", () => {
    const nums = [1, 3, 5, 7, 9, 11];
    const [i, j] = twoSumSorted(nums, 14);
    expect(nums[i - 1]! + nums[j - 1]!).toBe(14);
  });
});
