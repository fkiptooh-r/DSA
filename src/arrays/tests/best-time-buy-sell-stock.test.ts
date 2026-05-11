import { describe, it, expect } from "vitest";
import { maxProfit } from "../solutions/best-time-buy-sell-stock";

describe("maxProfit", () => {
  it("returns 5 for canonical example", () => {
    expect(maxProfit([7, 1, 5, 3, 6, 4])).toBe(5);
  });

  it("returns 0 when prices only decrease", () => {
    expect(maxProfit([7, 6, 4, 3, 1])).toBe(0);
  });

  it("handles two-day array with profit", () => {
    expect(maxProfit([1, 2])).toBe(1);
  });

  it("handles two-day array with no profit", () => {
    expect(maxProfit([2, 1])).toBe(0);
  });

  it("finds the best non-adjacent buy/sell", () => {
    expect(maxProfit([2, 4, 1, 7])).toBe(6);
  });

  it("handles flat prices", () => {
    expect(maxProfit([3, 3, 3, 3])).toBe(0);
  });

  it("handles profit from the very first and last day", () => {
    expect(maxProfit([1, 2, 3, 4, 5])).toBe(4);
  });
});
