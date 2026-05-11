export function runningSum(nums: number[]): number[] {
  const result: number[] = new Array(nums.length);
  result[0] = nums[0] ?? 0;
  for (let i = 1; i < nums.length; i++) {
    result[i] = result[i - 1]! + nums[i]!;
  }
  return result;
}
