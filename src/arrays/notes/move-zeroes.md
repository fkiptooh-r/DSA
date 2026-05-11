# move-zeroes

## Pattern
Two pointers — gather non-zeros at the front, fill the rest with zeros.

## Complexity
- Time: O(n) — two passes
- Space: O(1) — in-place

## Key insight
Treat this as "compact all non-zero elements to the front while preserving order."
The write pointer (`insertPos`) only advances when placing a non-zero element.
After one pass, everything from `insertPos` to the end must be zero.

## Two-pass vs single-pass swap approach
**Two-pass (reference solution):**
- Pass 1: copy non-zeros forward
- Pass 2: fill remaining positions with 0

**Single-pass swap:**
```typescript
let insertPos = 0
for (let i = 0; i < nums.length; i++) {
  if (nums[i] !== 0) {
    [nums[insertPos], nums[i]] = [nums[i], nums[insertPos]]
    insertPos++
  }
}
```
Both are O(n), O(1). The swap approach does fewer writes but modifies order of zeros (which the problem says doesn't matter). The two-pass approach is slightly cleaner to reason about.

## Connections
- remove-duplicates-sorted uses the identical write-pointer pattern
- Basis for partition step in quicksort (Dutch National Flag problem)
