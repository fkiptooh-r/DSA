# Contains Duplicate

## Problem

Given an integer array, return `true` if any value appears **at least twice**.
Return `false` if every element is distinct.

## Examples

```
Input:  [1, 2, 3, 1]
Output: true

Input:  [1, 2, 3, 4]
Output: false

Input:  [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]
Output: true
```

## Constraints

- `0 <= nums.length <= 10^5`
- `-10^9 <= nums[i] <= 10^9`

## What to return

A `boolean`.

---

<details>
<summary>Hint 1</summary>

You need O(1) membership testing. What data structure gives you that?

</details>

<details>
<summary>Hint 2</summary>

As you iterate, check if you've seen each element before. If yes, return early. If no, record it.

</details>
