# Count Subarrays with Sum K

## Problem

Given an integer array `nums` and integer `k`, return the **total number of subarrays**
whose elements sum to exactly `k`.

A subarray is a contiguous part of the array.

## Examples

```
Input:  nums = [1, 1, 1], k = 2
Output: 2   (indices [0,1] and [1,2])

Input:  nums = [1, 2, 3], k = 3
Output: 2   ([1,2] and [3])

Input:  nums = [1], k = 1
Output: 1

Input:  nums = [-1, -1, 1], k = 0
Output: 1   ([-1, -1, 1] sums to -1; [-1, 1] sums to 0... wait)
```

## Constraints

- `1 <= nums.length <= 2 × 10^4`
- `-10^4 <= nums[i] <= 10^4`
- `-10^7 <= k <= 10^7`

## What to return

A `number` — the count of subarrays.

---

<details>
<summary>Hint 1</summary>

This extends the previous problem (subarray sum equals target). Instead of returning `true`
on first match, count all matches.

</details>

<details>
<summary>Hint 2</summary>

Use a prefix sum map: `Map<prefixSum, count>`. Initialize with `{0: 1}` to account for
subarrays that start at index 0.

For each position, add `map.get(currentSum - k) ?? 0` to the count.

</details>
