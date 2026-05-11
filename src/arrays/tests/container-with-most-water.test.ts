import { describe, it, expect } from "vitest";
import { maxWaterContainer } from "../solutions/container-with-most-water";

describe("maxWaterContainer", () => {
  it("returns 49 for the canonical example", () => {
    expect(maxWaterContainer([1, 8, 6, 2, 5, 4, 8, 3, 7])).toBe(49);
  });

  it("handles two equal heights", () => {
    expect(maxWaterContainer([1, 1])).toBe(1);
  });

  it("handles increasing heights", () => {
    expect(maxWaterContainer([4, 3, 2, 1, 4])).toBe(16);
  });

  it("handles decreasing heights", () => {
    expect(maxWaterContainer([4, 1, 1, 1, 4])).toBe(16);
  });

  it("handles all equal heights", () => {
    expect(maxWaterContainer([3, 3, 3, 3])).toBe(9);
  });

  it("handles a tall edge case", () => {
    expect(maxWaterContainer([2, 3, 4, 5, 18, 17, 6])).toBe(17);
  });
});
