import { describe, it, expect } from "vitest";
import { twoSum } from "../solutions/two-sum";

describe("twoSum", () => {
  it("returns indices for a basic case", () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });

  it("handles indices not at the start", () => {
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
  });

  it("handles duplicate values used at different positions", () => {
    const result = twoSum([3, 3], 6);
    expect(result).toContain(0);
    expect(result).toContain(1);
  });

  it("handles negative numbers", () => {
    const result = twoSum([-1, -2, -3, -4, -5], -8);
    const [i, j] = result;
    expect([-1, -2, -3, -4, -5][i]! + [-1, -2, -3, -4, -5][j]!).toBe(-8);
  });

  it("indices are valid and distinct", () => {
    const nums = [2, 7, 11, 15];
    const [i, j] = twoSum(nums, 9);
    expect(i).not.toBe(j);
    expect(nums[i]! + nums[j]!).toBe(9);
  });
});
