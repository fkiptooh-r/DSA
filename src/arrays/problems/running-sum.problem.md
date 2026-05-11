# Running Sum

## Problem

Given an array `nums`, return a new array of the same length where each element at index `i`
is the sum of `nums[0]` through `nums[i]` (inclusive).

This is also called the **prefix sum** array.

## Examples

```
Input:  [1, 2, 3, 4]
Output: [1, 3, 6, 10]

Input:  [1, 1, 1, 1, 1]
Output: [1, 2, 3, 4, 5]

Input:  [3, -1, 2]
Output: [3, 2, 4]
```

## Constraints

- `1 <= nums.length <= 10^5`
- `-10^4 <= nums[i] <= 10^4`

## What to return

A new `number[]` of the same length. Do not modify the input array.

---

<details>
<summary>Hint 1</summary>

Each element in the result depends on the previous element in the result — not just the input array.

</details>
