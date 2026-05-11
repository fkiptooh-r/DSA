# Two Sum II — Sorted Array

## Problem

Given a **sorted** (non-decreasing) array of integers and a target, return the
**1-indexed** positions of two numbers that add up to the target.

Exactly one solution exists. You may not use the same element twice.

## Examples

```
Input:  nums = [2, 7, 11, 15], target = 9
Output: [1, 2]   (1-indexed: nums[0] + nums[1] = 2 + 7 = 9)

Input:  nums = [2, 3, 4], target = 6
Output: [1, 3]

Input:  nums = [-1, 0], target = -1
Output: [1, 2]
```

## Constraints

- `2 <= nums.length <= 3 × 10^4`
- `-1000 <= nums[i] <= 1000`
- `-1000 <= target <= 1000`
- Array is sorted in non-decreasing order
- Exactly one solution exists

## What to return

A `[number, number]` tuple of 1-indexed positions.

---

<details>
<summary>Hint 1</summary>

The hash map approach from two-sum (unsorted) works here, but there's an O(n) time, O(1) space approach that exploits the sorted order.

</details>

<details>
<summary>Hint 2</summary>

Start with pointers at both ends. If the sum is too large, move the right pointer left.
If too small, move the left pointer right. If equal, return.

</details>
