# Move Zeroes

## Problem

Given an integer array, move all `0`s to the **end** while maintaining the relative
order of the non-zero elements. Do this **in-place**.

## Examples

```
Input:  [0, 1, 0, 3, 12]
Output: [1, 3, 12, 0, 0]

Input:  [0, 0, 1]
Output: [1, 0, 0]

Input:  [1, 2, 3]
Output: [1, 2, 3]   (no change)

Input:  [0]
Output: [0]
```

## Constraints

- `1 <= nums.length <= 10^4`
- `-2^31 <= nums[i] <= 2^31 - 1`

## What to return

Nothing (`void`). Modify the array in-place.

---

<details>
<summary>Hint 1</summary>

Think about it as: gather all non-zero elements at the front (in order), then fill the rest with zeros.

</details>

<details>
<summary>Hint 2</summary>

Use a write pointer that only advances when you place a non-zero element.
After one pass, everything from the write pointer to the end should be zero.

</details>
