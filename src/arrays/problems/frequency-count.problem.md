# Frequency Count

## Problem

Given an array of integers, return a `Map` where each key is a value from the array
and each value is the number of times it appears.

## Examples

```
Input:  [1, 2, 2, 3, 3, 3]
Output: Map { 1 => 1, 2 => 2, 3 => 3 }

Input:  [5, 5, 5, 5]
Output: Map { 5 => 4 }

Input:  [1]
Output: Map { 1 => 1 }

Input:  []
Output: Map {}
```

## Constraints

- `0 <= nums.length <= 10^5`
- `-10^9 <= nums[i] <= 10^9`

## What to return

A `Map<number, number>`.

---

<details>
<summary>Hint 1</summary>

Iterate once. For each element, look up its current count in the map (default 0), increment it, and store it back.

</details>
