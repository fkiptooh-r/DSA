export function countSubarraysWithSumK(nums: number[], k: number): number {
  const prefixCounts = new Map<number, number>([[0, 1]]);
  let count = 0;
  let sum = 0;

  for (const n of nums) {
    sum += n;
    count += prefixCounts.get(sum - k) ?? 0;
    prefixCounts.set(sum, (prefixCounts.get(sum) ?? 0) + 1);
  }

  return count;
}
