# subarray-sum-equals-target

## Pattern
Prefix sum + hash set — track which prefix sums have been seen, check for the complement.

## Complexity
- Time: O(n)
- Space: O(n) — set of prefix sums

## Key insight
If `prefix[j] - prefix[i] = k`, then the subarray from index i to j-1 sums to k.
Rearranging: `prefix[j] - k = prefix[i]`.

So for each new prefix sum `S`, check if `S - k` is in the set of previously seen prefix sums. If yes, there is a subarray ending at the current position that sums to k.

## Why not sliding window?
Sliding window works only when all values are non-negative (you know adding elements increases the sum). With negative numbers, adding an element can decrease the sum, so "shrink from the left when too large" doesn't work.

## Initialization
Add `0` to the set before starting. This handles subarrays that start at index 0:
if `currentSum - k = 0`, it means the subarray from index 0 to the current position sums to k.

```
nums = [3, 4], k = 3
seen = {0}

i=0: sum=3. check 3-3=0 ∈ seen → true ✓
```

## Connections
- Direct extension: count-subarrays-sum-k (replace Set with Map, count occurrences)
- Variant: longest subarray with sum k
- Used in: 2D submatrix sum problems
