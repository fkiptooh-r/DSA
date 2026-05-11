# contains-duplicate

## Pattern
Hash set membership — build a set as you iterate, return early on first collision.

## Complexity
- Time: O(n) average — hash set operations are O(1) average
- Space: O(n) — set grows up to n elements in the worst case (no duplicates)

## Key insight
Early return on first duplicate. You don't need to finish scanning the array once you've found one.

## Why not sorting?
Sorting would put duplicates adjacent (`O(n log n)`), then a single pass finds them. But:
- O(n log n) vs O(n) — hash set is asymptotically faster
- Sorting modifies or copies the array — hash set leaves it unchanged

## Connections
- Simplest use of a Set for O(1) lookup
- The same structure (iterate + check if seen) appears in:
  - two-sum (Set → Map to also store the index)
  - first-unique (two passes: build frequency, then scan)
  - cycle detection in linked lists (Floyd's algorithm is O(1) space alternative)
