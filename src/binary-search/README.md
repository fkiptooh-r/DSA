# Binary Search

**Status: Upcoming** — start after completing Queues.

Binary search is not just "search a sorted array." It's a general technique for eliminating
half of the search space per step. Once you internalize this, you'll recognize binary search
opportunities in problems that don't mention "search" at all.

## What you will practice

- Classic binary search (find element, find boundary)
- Rotated sorted arrays
- Binary search on the answer (search space is a range of values, not indices)
- Finding the first/last occurrence of a condition

## Planned problems

| Problem | Variant |
|---------|---------|
| Binary search | Classic — target in sorted array |
| First and last position | Left and right boundary search |
| Search in rotated sorted array | Rotated variant |
| Find minimum in rotated sorted array | Inflection point |
| Search a 2D matrix | Flatten to 1D indices |
| Kth smallest in sorted matrix | Binary search on value range |
| Capacity to ship in D days | Binary search on answer |
| Split array largest sum | Binary search on answer |

## The key template to learn
```
left = 0, right = n - 1
while (left <= right):
  mid = left + Math.floor((right - left) / 2)
  if condition(mid): right = mid - 1   // or left = mid + 1
  else: left = mid + 1                 // depending on what you're searching for
```

The off-by-one errors in binary search are subtle. Solving 6–8 problems on it is the only way to make the template automatic.

## How to populate

Same folder structure as arrays: `problems/ solutions/ reference/ tests/ notes/`
