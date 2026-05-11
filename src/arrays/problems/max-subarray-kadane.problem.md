# Maximum Subarray (Kadane's Algorithm)

## Problem

Given an integer array, find the **contiguous subarray** (containing at least one element)
with the largest sum and return that sum.

## Examples

```
Input:  [-2, 1, -3, 4, -1, 2, 1, -5, 4]
Output: 6   ([4, -1, 2, 1])

Input:  [1]
Output: 1

Input:  [5, 4, -1, 7, 8]
Output: 23   (entire array)

Input:  [-1, -2, -3]
Output: -1   (best single element)
```

## Constraints

- `1 <= nums.length <= 10^5`
- `-10^4 <= nums[i] <= 10^4`

## What to return

A `number` — maximum subarray sum.

---

<details>
<summary>Hint 1</summary>

At each position, you have a choice: extend the current subarray, or start fresh from this element.

</details>

<details>
<summary>Hint 2</summary>

`currentSum = max(nums[i], currentSum + nums[i])`

If extending the current subarray would make it worse than starting fresh, start fresh.
Track the best `currentSum` seen across all positions.

</details>
