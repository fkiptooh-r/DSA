# Two Sum

## Problem

Given an array of integers `nums` and a target integer `target`, return the **indices**
of two numbers that add up to `target`.

You may assume exactly one solution exists, and you may not use the same element twice.
Return the indices in any order.

## Examples

```
Input:  nums = [2, 7, 11, 15], target = 9
Output: [0, 1]   (nums[0] + nums[1] = 2 + 7 = 9)

Input:  nums = [3, 2, 4], target = 6
Output: [1, 2]

Input:  nums = [3, 3], target = 6
Output: [0, 1]
```

## Constraints

- `2 <= nums.length <= 10^4`
- `-10^9 <= nums[i] <= 10^9`
- `-10^9 <= target <= 10^9`
- Exactly one valid solution exists

## What to return

A tuple `[number, number]` — two indices (order does not matter).

---

<details>
<summary>Hint 1</summary>

The brute-force is O(n²) with two nested loops. Can you do it in O(n)?

</details>

<details>
<summary>Hint 2</summary>

For each element `x`, you need to find `target - x`. Instead of scanning the remaining array,
what if you stored what you've already seen?

</details>

<details>
<summary>Hint 3</summary>

A hash map from value → index lets you check for the complement in O(1).

</details>
