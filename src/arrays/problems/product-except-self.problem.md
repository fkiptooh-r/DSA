# Product of Array Except Self

## Problem

Given an integer array `nums`, return an array `answer` such that `answer[i]`
is equal to the product of all elements of `nums` **except** `nums[i]`.

**Constraints:** O(n) time. No division operator allowed. O(1) extra space (the output array does not count).

## Examples

```
Input:  [1, 2, 3, 4]
Output: [24, 12, 8, 6]
Explanation:
  answer[0] = 2 × 3 × 4 = 24
  answer[1] = 1 × 3 × 4 = 12
  answer[2] = 1 × 2 × 4 = 8
  answer[3] = 1 × 2 × 3 = 6

Input:  [-1, 1, 0, -3, 3]
Output: [0, 0, 9, 0, 0]
```

## Constraints

- `2 <= nums.length <= 10^5`
- `-30 <= nums[i] <= 30`
- The product of any prefix or suffix of nums fits in a 32-bit integer

## What to return

A `number[]` of the same length.

---

<details>
<summary>Hint 1</summary>

For each position, the answer is (product of everything to the left) × (product of everything to the right). Can you compute both separately?

</details>

<details>
<summary>Hint 2</summary>

Two passes: left-to-right (building left products into the result), then right-to-left (multiplying in right products using a running variable). No extra array needed.

</details>
