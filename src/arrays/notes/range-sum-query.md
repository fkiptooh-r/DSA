# range-sum-query

## Pattern
Prefix sum array with O(1) query — precompute cumulative sums, answer queries by subtraction.

## Complexity
- Preprocessing: O(n)
- Query: O(1)
- Space: O(n) for the prefix array

## Key insight
`prefix[i]` stores the sum of all elements from index 0 through i-1 (exclusive). This means:
```
sumRange(left, right) = prefix[right + 1] - prefix[left]
```

The off-by-one sentinel (`prefix[0] = 0`) is deliberate — it lets you query ranges starting at index 0 without special-casing.

## Prefix array layout
```
nums   = [1, 2, 3, 4, 5]
prefix = [0, 1, 3, 6, 10, 15]
          ^  ^^  ^^^  ^^^^  ^^^^^
         len = n+1

sumRange(1, 3) = prefix[4] - prefix[1] = 10 - 1 = 9 ✓
```

## Trade-off
Useful when: queries are frequent and array is static (no updates).
Not useful when: the array changes frequently — every update invalidates the prefix array. For mutable arrays with range queries, a Fenwick tree (BIT) or segment tree is the right structure.

## Connections
- Foundation for: subarray-sum-equals-target, count-subarrays-sum-k
- 2D extension: "matrix range sum query" uses a 2D prefix sum
