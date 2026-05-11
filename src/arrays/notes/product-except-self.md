# product-except-self

## Pattern
Left/right prefix products — two passes over the array, each building partial products in opposite directions.

## Complexity
- Time: O(n) — two linear passes
- Space: O(1) extra (output array doesn't count)

## Key insight
For each index i, the answer is:
```
(product of all elements to the LEFT of i) × (product of all elements to the RIGHT of i)
```

Pass 1 (left → right): fill `result[i]` with the product of everything to the left of i.
Pass 2 (right → left): multiply `result[i]` by the running product of everything to the right of i.

```
nums   = [1, 2, 3, 4]

After pass 1 (prefix products):
result = [1, 1, 2, 6]   (result[i] = product of nums[0..i-1])

Pass 2 (suffix products, right-to-left):
suffix = 1
i=3: result[3] *= 1 → 6×1=6.  suffix *= 4 → suffix=4
i=2: result[2] *= 4 → 2×4=8.  suffix *= 3 → suffix=12
i=1: result[1] *= 12 → 1×12=12. suffix *= 2 → suffix=24
i=0: result[0] *= 24 → 1×24=24

result = [24, 12, 8, 6] ✓
```

## Why no division
Division would be the obvious approach: `totalProduct / nums[i]`. This breaks when:
- Any element is 0 (division by zero)
- The problem explicitly forbids it

The two-pass approach handles zeros naturally.

## Connections
- Same two-pass structure: "sum except self" (trivial), "max except self"
- Used in: trapping rain water (max left, max right → combine), stock span problem
