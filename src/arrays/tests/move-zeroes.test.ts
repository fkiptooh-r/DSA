import { describe, it, expect } from "vitest";
import { moveZeroes } from "../solutions/move-zeroes";

describe("moveZeroes", () => {
  it("moves zeroes to the end", () => {
    const nums = [0, 1, 0, 3, 12];
    moveZeroes(nums);
    expect(nums).toEqual([1, 3, 12, 0, 0]);
  });

  it("preserves relative order of non-zero elements", () => {
    const nums = [4, 0, 5, 0, 6];
    moveZeroes(nums);
    expect(nums.slice(0, 3)).toEqual([4, 5, 6]);
  });

  it("handles array with no zeroes", () => {
    const nums = [1, 2, 3];
    moveZeroes(nums);
    expect(nums).toEqual([1, 2, 3]);
  });

  it("handles array of all zeroes", () => {
    const nums = [0, 0, 0];
    moveZeroes(nums);
    expect(nums).toEqual([0, 0, 0]);
  });

  it("handles single zero", () => {
    const nums = [0];
    moveZeroes(nums);
    expect(nums).toEqual([0]);
  });

  it("handles zero only at end", () => {
    const nums = [1, 2, 0];
    moveZeroes(nums);
    expect(nums).toEqual([1, 2, 0]);
  });
});
