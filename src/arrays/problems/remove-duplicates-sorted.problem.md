# Remove Duplicates from Sorted Array

## Problem

Given a **sorted** integer array, remove the duplicates **in-place** so each element
appears only once. Return the number of unique elements `k`.

The first `k` elements of the array should contain the unique values in sorted order.
What lies beyond index `k-1` does not matter.

## Examples

```
Input:  [1, 1, 2]
Output: 2   (array becomes [1, 2, ...])

Input:  [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]
Output: 5   (array becomes [0, 1, 2, 3, 4, ...])

Input:  [1]
Output: 1
```

## Constraints

- `1 <= nums.length <= 3 × 10^4`
- `-100 <= nums[i] <= 100`
- Array is sorted in non-decreasing order

## What to return

An integer `k` — the count of unique elements. The first `k` elements of the modified array must be correct.

---

<details>
<summary>Hint 1</summary>

Use two pointers: one reads ahead, one marks the next position to write.

</details>

<details>
<summary>Hint 2</summary>

Because the array is sorted, duplicates are adjacent. You only need to write an element
when it differs from the element at the write pointer.

</details>
