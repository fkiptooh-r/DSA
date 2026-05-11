/**
 * Find the maximum value in a non-empty array of integers.
 *
 * Problem:    problems/find-max.problem.md
 * Reference:  reference/find-max.ts  (look after solving)
 * Tests:      tests/find-max.test.ts
 */
export function findMax(nums: number[]): number {
  let max = nums[0]!;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i]! > max) max = nums[i]!;
  }
  return max;
}
