# container-with-most-water

## Pattern
Converging two pointers with greedy elimination — always move the shorter boundary.

## Complexity
- Time: O(n)
- Space: O(1)

## Key insight
Water volume = `min(heights[left], heights[right]) × (right - left)`.

When you move a pointer inward, the width always decreases by 1. To have any chance of
increasing volume, you must increase the height. The only way to possibly find a taller
effective height is to move the **shorter** of the two current boundaries.

Moving the taller one can only make things worse: the width decreases, and the effective
height can't increase (it's still capped by the shorter side).

## Why this greedy choice is correct (proof sketch)
If `heights[left] < heights[right]`, then for all positions `j` between `left` and `right`:
- The pair `(left, j)` has width < `(right - left)` AND height ≤ `heights[left]` (capped by left)
- So all pairs involving `left` are already dominated by the current or later configurations

Therefore, discarding `left` loses nothing. By symmetry, the same applies when `heights[right]` is shorter.

## Connections
- Converging two-pointer pattern: two-sum-sorted, trapping rain water (harder variant)
- Trapping rain water is different: it asks for total water across all bars, not just the max pair
