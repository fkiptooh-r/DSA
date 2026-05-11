export function secondLargest(nums: number[]): number | null {
  let first = -Infinity;
  let second = -Infinity;

  for (const n of nums) {
    if (n > first) {
      second = first;
      first = n;
    } else if (n > second && n !== first) {
      second = n;
    }
  }

  return second === -Infinity ? null : second;
}
