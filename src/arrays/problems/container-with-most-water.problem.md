# Container with Most Water

## Problem

You are given an integer array `heights` of length `n`. There are `n` vertical lines
drawn at positions 0..n-1, where the line at position `i` has height `heights[i]`.

Find two lines that together with the x-axis form a container that holds the most water.
Return the maximum amount of water that can be stored.

The container cannot be slanted.

## Examples

```
Input:  [1, 8, 6, 2, 5, 4, 8, 3, 7]
Output: 49
Explanation: heights[1]=8 and heights[8]=7, width=7, water = min(8,7)*7 = 49

Input:  [1, 1]
Output: 1

Input:  [4, 3, 2, 1, 4]
Output: 16   (heights[0]=4 and heights[4]=4, width=4, water=16)
```

## Constraints

- `2 <= heights.length <= 10^5`
- `0 <= heights[i] <= 10^4`

## What to return

A `number` — maximum water volume.

---

<details>
<summary>Hint 1</summary>

The brute force checks every pair in O(n²). The two-pointer approach does it in O(n). Think about which pointer to move.

</details>

<details>
<summary>Hint 2</summary>

Water = min(left height, right height) × width. When you move a pointer inward, the width always decreases. So you should only move the shorter of the two heights — moving the taller one can only make things worse.

</details>
