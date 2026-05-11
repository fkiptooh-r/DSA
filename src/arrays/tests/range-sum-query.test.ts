import { describe, it, expect } from "vitest";
import { RangeSumQuery } from "../solutions/range-sum-query";

describe("RangeSumQuery", () => {
  it("answers full-range query", () => {
    const rsq = new RangeSumQuery([1, 2, 3, 4, 5]);
    expect(rsq.sumRange(0, 4)).toBe(15);
  });

  it("answers a mid-range query", () => {
    const rsq = new RangeSumQuery([1, 2, 3, 4, 5]);
    expect(rsq.sumRange(1, 3)).toBe(9);
  });

  it("answers a single-element query", () => {
    const rsq = new RangeSumQuery([1, 2, 3, 4, 5]);
    expect(rsq.sumRange(2, 2)).toBe(3);
  });

  it("handles negative numbers", () => {
    const rsq = new RangeSumQuery([-1, 2, -3, 4]);
    expect(rsq.sumRange(0, 3)).toBe(2);
    expect(rsq.sumRange(1, 2)).toBe(-1);
  });

  it("answers multiple queries on the same instance", () => {
    const rsq = new RangeSumQuery([3, 5, 2, 8, 1]);
    expect(rsq.sumRange(0, 1)).toBe(8);
    expect(rsq.sumRange(2, 4)).toBe(11);
    expect(rsq.sumRange(0, 4)).toBe(19);
  });
});
