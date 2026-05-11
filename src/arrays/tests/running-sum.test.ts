import { describe, it, expect } from "vitest";
import { runningSum } from "../solutions/running-sum";

describe("runningSum", () => {
  it("returns prefix sums for a typical array", () => {
    expect(runningSum([1, 2, 3, 4])).toEqual([1, 3, 6, 10]);
  });

  it("handles an array of ones", () => {
    expect(runningSum([1, 1, 1, 1, 1])).toEqual([1, 2, 3, 4, 5]);
  });

  it("handles negative numbers", () => {
    expect(runningSum([3, -1, 2])).toEqual([3, 2, 4]);
  });

  it("handles a single element", () => {
    expect(runningSum([7])).toEqual([7]);
  });

  it("handles zeros", () => {
    expect(runningSum([0, 0, 0])).toEqual([0, 0, 0]);
  });

  it("does not modify the input array", () => {
    const input = [1, 2, 3];
    runningSum(input);
    expect(input).toEqual([1, 2, 3]);
  });
});
