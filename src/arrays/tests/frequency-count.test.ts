import { describe, it, expect } from "vitest";
import { frequencyCount } from "../solutions/frequency-count";

describe("frequencyCount", () => {
  it("counts frequencies correctly", () => {
    const result = frequencyCount([1, 2, 2, 3, 3, 3]);
    expect(result.get(1)).toBe(1);
    expect(result.get(2)).toBe(2);
    expect(result.get(3)).toBe(3);
  });

  it("returns a map with one entry for all-same array", () => {
    const result = frequencyCount([5, 5, 5, 5]);
    expect(result.size).toBe(1);
    expect(result.get(5)).toBe(4);
  });

  it("returns empty map for empty array", () => {
    expect(frequencyCount([])).toEqual(new Map());
  });

  it("handles a single element", () => {
    const result = frequencyCount([42]);
    expect(result.get(42)).toBe(1);
    expect(result.size).toBe(1);
  });

  it("handles negative numbers", () => {
    const result = frequencyCount([-1, -1, 2]);
    expect(result.get(-1)).toBe(2);
    expect(result.get(2)).toBe(1);
  });
});
