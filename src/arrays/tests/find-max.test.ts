import { describe, it, expect } from "vitest";
import { findMax } from "../solutions/find-max";

describe("findMax", () => {
  it("returns max in a typical array", () => {
    expect(findMax([3, 1, 4, 1, 5, 9, 2, 6])).toBe(9);
  });

  it("returns max when all values are negative", () => {
    expect(findMax([-3, -1, -7, -2])).toBe(-1);
  });

  it("handles a single element", () => {
    expect(findMax([42])).toBe(42);
  });

  it("handles an array where all elements are equal", () => {
    expect(findMax([5, 5, 5])).toBe(5);
  });

  it("returns max when it appears at the start", () => {
    expect(findMax([9, 1, 2, 3])).toBe(9);
  });

  it("returns max when it appears at the end", () => {
    expect(findMax([1, 2, 3, 9])).toBe(9);
  });
});
