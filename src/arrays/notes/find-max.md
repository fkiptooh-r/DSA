# find-max

## Pattern
Linear scan — single pass tracking a running maximum.

## Complexity
- Time: O(n) — visit every element once
- Space: O(1) — one variable regardless of input size

## Key insight
Initialize `max` to `nums[0]`, not to `0` or `-Infinity`. If you initialize to `0` and the entire array is negative, you return `0` (wrong). Initializing to the first element is always correct because the array is guaranteed non-empty.

## Gotchas
- With `noUncheckedIndexedAccess` enabled, `nums[0]` is typed as `number | undefined`. You must assert with `nums[0]!` after confirming the array is non-empty.
- `Math.max(...nums)` is idiomatic but unsafe for large arrays — spreading into function arguments hits the call stack limit around 100k elements.

## Connections
- This is the base case for many "find the optimum" problems
- Second-largest extends it with two tracked variables
- Kadane's algorithm (max-subarray) is a generalization: instead of tracking `max element`, it tracks `max subarray sum ending here`
