# two-sum

## Pattern
Hash map complement lookup — for each element x, check if (target - x) is already in the map.

## Complexity
- Time: O(n) — single pass
- Space: O(n) — map stores up to n entries

## Key insight
For every element `x`, the element you need to pair it with is `target - x`. Instead of searching the array for that complement (O(n) per element = O(n²) total), you store what you've seen in a map and check in O(1).

## Algorithm walkthrough
```
nums = [2, 7, 11, 15], target = 9

i=0: complement = 9-2 = 7. seen = {}. 7 not in seen. Add {2:0}
i=1: complement = 9-7 = 2. seen = {2:0}. 2 IS in seen → return [seen.get(2), 1] = [0, 1] ✓
```

## Why not brute force?
Nested loops: O(n²). For n=10,000, that's 100 million operations vs 10,000 with a hash map.

## Gotchas
- Map stores value → index, not value → value, because the problem asks for indices
- You cannot use the same element twice: store first, then check — or check before storing. The single-pass approach (check complement before adding current) handles this naturally because the complement can only be found if it was added in a previous iteration.

## Connections
- Same pattern: three-sum (fix one element, two-sum on the rest)
- Variant: two-sum-sorted (sorted array allows O(1) space with two pointers)
- Foundation for: four-sum, subarray-sum problems
