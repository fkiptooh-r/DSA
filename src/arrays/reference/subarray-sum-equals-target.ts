export function subarraySumEqualsTarget(nums: number[], k: number): boolean {
  const seen = new Set<number>([0]);
  let sum = 0;
  for (const n of nums) {
    sum += n;
    if (seen.has(sum - k)) return true;
    seen.add(sum);
  }
  return false;
}
