import { describe, it, expect } from "vitest";
import { maxSubarray } from "../solutions/max-subarray-kadane";

describe("maxSubarray (Kadane)", () => {
  it("returns 6 for the canonical example", () => {
    expect(maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])).toBe(6);
  });

  it("handles a single element", () => {
    expect(maxSubarray([1])).toBe(1);
  });

  it("handles all positive — returns total sum", () => {
    expect(maxSubarray([5, 4, -1, 7, 8])).toBe(23);
  });

  it("handles all negative — returns the least negative", () => {
    expect(maxSubarray([-1, -2, -3])).toBe(-1);
  });

  it("handles a single negative element", () => {
    expect(maxSubarray([-5])).toBe(-5);
  });

  it("handles array where best subarray is at the end", () => {
    expect(maxSubarray([-3, -2, 5, 6])).toBe(11);
  });
});
