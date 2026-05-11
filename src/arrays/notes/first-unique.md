# first-unique

## Pattern
Two-pass with frequency map — first pass builds counts, second pass finds the answer.

## Complexity
- Time: O(n) — two linear passes
- Space: O(k) — k = distinct element count

## Key insight
You cannot solve this in a single pass because you don't know whether an element is unique until you've seen the entire array. The two-pass structure is the minimum required.

## Why two passes and not one?
In a single pass, when you see element `x` for the first time, you don't know if it will appear again later. You must complete the full scan to determine its final count. The second pass then finds the first element with count 1 in original insertion order.

## Preserving insertion order
`Map` in JavaScript/TypeScript preserves insertion order. The second pass iterates `nums` (not the map) to maintain the original sequence. This is what makes "first" unique meaningful.

## Gotchas
- Do not iterate the map in the second pass — maps don't guarantee the order you need (they guarantee insertion order of the map, not the original array order).
- Return `null` (not `undefined`) to distinguish "not found" from "not yet computed".

## Connections
- Used in: stream problems, character frequency, LeetCode #387
- Generalizes to: "first element appearing exactly K times"
