export function longestSubarraySumLteK(nums: number[], k: number): number {
  let left = 0;
  let sum = 0;
  let maxLen = 0;

  for (let right = 0; right < nums.length; right++) {
    sum += nums[right]!;
    while (sum > k) {
      sum -= nums[left]!;
      left++;
    }
    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}
