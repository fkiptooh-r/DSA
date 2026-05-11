import { describe, it, expect } from "vitest";
import { productExceptSelf } from "../solutions/product-except-self";

describe("productExceptSelf", () => {
  it("computes products for a typical array", () => {
    expect(productExceptSelf([1, 2, 3, 4])).toEqual([24, 12, 8, 6]);
  });

  it("handles array containing zero", () => {
    expect(productExceptSelf([0, 1, 2, 3])).toEqual([6, 0, 0, 0]);
  });

  it("handles two zeros", () => {
    expect(productExceptSelf([0, 0, 2])).toEqual([0, 0, 0]);
  });

  it("handles negative numbers", () => {
    expect(productExceptSelf([-1, 1, 0, -3, 3])).toEqual([0, 0, 9, 0, 0]);
  });

  it("handles two-element array", () => {
    expect(productExceptSelf([3, 4])).toEqual([4, 3]);
  });

  it("handles all ones", () => {
    expect(productExceptSelf([1, 1, 1, 1])).toEqual([1, 1, 1, 1]);
  });
});
