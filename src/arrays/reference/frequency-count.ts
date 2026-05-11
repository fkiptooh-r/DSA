export function frequencyCount(nums: number[]): Map<number, number> {
  const freq = new Map<number, number>();
  for (const n of nums) {
    freq.set(n, (freq.get(n) ?? 0) + 1);
  }
  return freq;
}
