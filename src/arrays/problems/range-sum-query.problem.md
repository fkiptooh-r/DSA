# Range Sum Query

## Problem

Given an integer array, implement a class that can answer multiple range sum queries
efficiently after a one-time preprocessing step.

A range sum query `[left, right]` returns the sum of elements from index `left` to index `right`, inclusive.

## Examples

```
nums = [1, 2, 3, 4, 5]

query(0, 4) → 15   (1+2+3+4+5)
query(1, 3) → 9    (2+3+4)
query(0, 0) → 1
query(2, 2) → 3
```

## Interface

```typescript
class RangeSumQuery {
  constructor(nums: number[]) { ... }
  sumRange(left: number, right: number): number { ... }
}
```

## Constraints

- `1 <= nums.length <= 10^4`
- `-10^5 <= nums[i] <= 10^5`
- `0 <= left <= right < nums.length`
- Up to `10^4` calls to `sumRange`

## Goal

`sumRange` should run in O(1). Preprocessing in the constructor is allowed.

---

<details>
<summary>Hint 1</summary>

If you precompute a prefix sum array, you can answer any range sum query in O(1).

</details>

<details>
<summary>Hint 2</summary>

`prefix[i]` = sum of elements 0..i-1 (with prefix[0] = 0 as a sentinel).
Then `sumRange(left, right) = prefix[right+1] - prefix[left]`.

</details>
