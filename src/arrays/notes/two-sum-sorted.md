# two-sum-sorted

## Pattern
Converging two pointers — left from start, right from end, eliminate candidates based on sum.

## Complexity
- Time: O(n)
- Space: O(1) — no extra data structures

## Key insight
Because the array is sorted, you can make a guaranteed decision at each step:
- Sum too small → move left pointer right (need a larger value)
- Sum too large → move right pointer left (need a smaller value)
- Sum equals target → done

Each step eliminates at least one element. So you need at most n steps total.

## Why this is better than hash map for sorted input
Hash map (two-sum unsorted): O(n) time, O(n) space
Two pointers (two-sum sorted): O(n) time, **O(1) space**

When the problem guarantees sorted input, two pointers is the preferred approach. The sorted order is exactly the information that lets you make greedy pointer decisions.

## Connections
- Cornerstone pattern for three-sum (sort first, then two-pointer on the remaining)
- Used in: k-sum problems, pair with given difference, container with most water (different direction)
- Contrast with two-sum (unsorted) which needs a hash map
