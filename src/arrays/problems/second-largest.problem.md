# Second Largest Distinct Value

## Problem

Given an array of integers, return the second largest **distinct** value.
If fewer than two distinct values exist, return `null`.

## Examples

```
Input:  [3, 1, 4, 1, 5, 9, 2, 6]
Output: 6

Input:  [5, 5, 5]
Output: null   (only one distinct value)

Input:  [1, 2]
Output: 1

Input:  [7]
Output: null
```

## Constraints

- `1 <= nums.length <= 10^5`
- `-10^9 <= nums[i] <= 10^9`

## What to return

A `number | null`.

---

<details>
<summary>Hint 1</summary>

Can you track the top two distinct values in a single pass?

</details>

<details>
<summary>Hint 2</summary>

When you see a new value larger than your current maximum, the old maximum becomes a candidate for second-largest. When you see a value between the two, only the second-largest changes.

</details>
