# First Unique Element

## Problem

Return the **first element** in the array that appears exactly once.
If no such element exists, return `null`.

## Examples

```
Input:  [2, 3, 4, 2, 4, 5]
Output: 3

Input:  [1, 1, 2, 2]
Output: null

Input:  [9]
Output: 9

Input:  [7, 7, 8, 8, 9]
Output: 9
```

## Constraints

- `0 <= nums.length <= 10^5`
- `-10^9 <= nums[i] <= 10^9`

## What to return

A `number | null`.

---

<details>
<summary>Hint 1</summary>

This requires two passes. Why can't you do it in one?

</details>

<details>
<summary>Hint 2</summary>

First pass: build a frequency map. Second pass: return the first element whose count is 1.
The second pass preserves insertion order.

</details>
