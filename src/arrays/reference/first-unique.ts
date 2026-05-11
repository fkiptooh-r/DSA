export function firstUnique(nums: number[]): number | null {
  const freq = new Map<number, number>();
  for (const n of nums) {
    freq.set(n, (freq.get(n) ?? 0) + 1);
  }
  for (const n of nums) {
    if (freq.get(n) === 1) return n;
  }
  return null;
}
