# Minimum Size Subarray Sum

## Problem

Given an array of **positive** integers and integer `target`, return the length of the
smallest contiguous subarray whose sum is **greater than or equal to** `target`.

Return `0` if no such subarray exists.

## Examples

```
Input:  nums = [2, 3, 1, 2, 4, 3], target = 7
Output: 2   ([4, 3] sums to 7)

Input:  nums = [1, 4, 4], target = 4
Output: 1   ([4])

Input:  nums = [1, 1, 1, 1, 1], target = 11
Output: 0   (no subarray reaches 11)

Input:  nums = [1, 2, 3, 4, 5], target = 15
Output: 5   (entire array)
```

## Constraints

- `1 <= nums.length <= 10^5`
- `1 <= nums[i] <= 10^4`
- `1 <= target <= 10^9`
- All values are positive

## What to return

A `number` — minimum subarray length, or `0` if impossible.

---

<details>
<summary>Hint 1</summary>

Variable sliding window. Expand right, then aggressively shrink from left whenever the sum meets the target.

</details>

<details>
<summary>Hint 2</summary>

When `sum >= target`, record the current window length and shrink left. Keep shrinking and recording as long as the constraint still holds. The shortest window you find is the answer.

</details>
