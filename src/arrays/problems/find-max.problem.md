# Find Maximum

## Problem

Given a non-empty array of integers, return the largest value in the array.

## Examples

```
Input:  [3, 1, 4, 1, 5, 9, 2, 6]
Output: 9

Input:  [-3, -1, -7, -2]
Output: -1

Input:  [42]
Output: 42
```

## Constraints

- `1 <= nums.length <= 10^5`
- `-10^9 <= nums[i] <= 10^9`
- Array is non-empty (guaranteed)

## What to return

A single `number` — the maximum value.

---

<details>
<summary>Hint 1 (expand only if stuck after 10 min)</summary>

You can solve this in a single pass. Track the largest value seen so far as you iterate.

</details>

<details>
<summary>Hint 2</summary>

Initialize your tracking variable to the first element, not to 0 or -Infinity.
This avoids an edge case and is the idiomatic approach.

</details>
