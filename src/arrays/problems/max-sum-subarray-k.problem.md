# Maximum Sum Subarray of Size K

## Problem

Given an array of integers and a positive integer `k`, find the maximum sum
of any **contiguous subarray of exactly `k` elements**.

## Examples

```
Input:  nums = [2, 1, 5, 1, 3, 2], k = 3
Output: 9   ([5, 1, 3])

Input:  nums = [2, 3, 4, 1, 5], k = 2
Output: 7   ([3, 4])

Input:  nums = [1, 1, 1, 1], k = 4
Output: 4
```

## Constraints

- `1 <= k <= nums.length <= 10^5`
- `-10^4 <= nums[i] <= 10^4`

## What to return

A `number` — the maximum subarray sum.

---

<details>
<summary>Hint 1</summary>

Recomputing the sum from scratch for each window is O(nk). You can slide the window in O(1) per step.

</details>

<details>
<summary>Hint 2</summary>

Maintain a running window sum. When you slide one position right, add the new element and subtract the element that left the window.

</details>
