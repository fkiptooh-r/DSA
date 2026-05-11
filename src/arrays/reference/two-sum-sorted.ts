export function twoSumSorted(nums: number[], target: number): [number, number] {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const sum = nums[left]! + nums[right]!;
    if (sum === target) return [left + 1, right + 1];
    if (sum < target) left++;
    else right--;
  }

  throw new Error("No solution — guaranteed by problem constraints");
}
