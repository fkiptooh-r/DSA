import { describe, it, expect } from "vitest";
import { removeDuplicatesSorted } from "../solutions/remove-duplicates-sorted";

describe("removeDuplicatesSorted", () => {
  it("removes duplicates and returns count", () => {
    const nums = [1, 1, 2];
    const k = removeDuplicatesSorted(nums);
    expect(k).toBe(2);
    expect(nums.slice(0, k)).toEqual([1, 2]);
  });

  it("handles multiple groups of duplicates", () => {
    const nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
    const k = removeDuplicatesSorted(nums);
    expect(k).toBe(5);
    expect(nums.slice(0, k)).toEqual([0, 1, 2, 3, 4]);
  });

  it("returns 1 for a single-element array", () => {
    const nums = [1];
    expect(removeDuplicatesSorted(nums)).toBe(1);
  });

  it("returns correct count when no duplicates exist", () => {
    const nums = [1, 2, 3, 4, 5];
    const k = removeDuplicatesSorted(nums);
    expect(k).toBe(5);
    expect(nums.slice(0, k)).toEqual([1, 2, 3, 4, 5]);
  });

  it("handles an array of all duplicates", () => {
    const nums = [7, 7, 7, 7];
    const k = removeDuplicatesSorted(nums);
    expect(k).toBe(1);
    expect(nums[0]).toBe(7);
  });
});
