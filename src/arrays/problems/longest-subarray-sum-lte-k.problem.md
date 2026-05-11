# Longest Subarray with Sum ≤ K

## Problem

Given an array of **non-negative** integers and integer `k`, return the length of the
longest contiguous subarray whose sum is less than or equal to `k`.

## Examples

```
Input:  nums = [1, 2, 3, 4, 5], k = 6
Output: 3   ([1, 2, 3] sums to 6)

Input:  nums = [3, 1, 2, 7, 4, 2, 1], k = 7
Output: 3   ([3, 1, 2] = 6 ≤ 7, or [4, 2, 1] = 7 ≤ 7)

Input:  nums = [10, 5, 2], k = 4
Output: 1   (only [2] qualifies)

Input:  nums = [1, 1, 1], k = 10
Output: 3
```

## Constraints

- `1 <= nums.length <= 10^5`
- `0 <= nums[i] <= 10^4`
- `0 <= k <= 10^9`
- All values are non-negative (important for the sliding window approach)

## What to return

A `number` — length of the longest valid subarray.

---

<details>
<summary>Hint 1</summary>

This is a variable-size sliding window problem. The window grows as long as the sum constraint holds.

</details>

<details>
<summary>Hint 2</summary>

Expand the right pointer each iteration. When the sum exceeds `k`, shrink from the left until it's valid again. Track the maximum window size whenever the window is valid.

</details>
