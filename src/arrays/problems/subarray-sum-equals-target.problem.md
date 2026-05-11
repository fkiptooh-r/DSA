# Subarray Sum Equals Target

## Problem

Given an integer array `nums` and integer `k`, return `true` if there exists
a **contiguous subarray** whose elements sum to exactly `k`.

Elements may be positive, negative, or zero.

## Examples

```
Input:  nums = [1, 2, 3, 4, 5], k = 9
Output: true   ([2, 3, 4] sums to 9)

Input:  nums = [1, 2, 3], k = 7
Output: false

Input:  nums = [-1, 2, 3, -2], k = 2
Output: true   ([-1, 2, 3, -2] sums to 2, or [2] alone)

Input:  nums = [5], k = 5
Output: true
```

## Constraints

- `1 <= nums.length <= 10^4`
- `-10^4 <= nums[i] <= 10^4`
- `-10^8 <= k <= 10^8`

## What to return

A `boolean`.

---

<details>
<summary>Hint 1</summary>

Sliding window does not work here because of negative numbers. What approach handles negatives?

</details>

<details>
<summary>Hint 2</summary>

Prefix sums. If `prefix[j] - prefix[i] = k`, then the subarray from index `i` to `j-1` sums to `k`.
Rearranging: `prefix[j] - k = prefix[i]`.

</details>

<details>
<summary>Hint 3</summary>

As you build the prefix sum, check if `currentSum - k` was a prefix sum you've seen before.
A hash set is ideal for O(1) lookup.

</details>
