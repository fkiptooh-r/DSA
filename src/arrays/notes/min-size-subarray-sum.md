# min-size-subarray-sum

## Pattern
Variable sliding window — expand right to find a valid window, then shrink left as aggressively as possible to minimize size.

## Complexity
- Time: O(n) — amortized, same left/right argument as longest-subarray
- Space: O(1)

## Key insight
Once `sum >= target`, try to shrink from the left. Keep shrinking as long as the window is still valid. Every time you're about to shrink, record the current length — it's a candidate for the minimum.

The "aggressively shrink while valid" step is what distinguishes this from the longest-subarray problem (which only shrinks when the window becomes invalid).

## Algorithm
```
left = 0, sum = 0, minLen = Infinity

For each right:
  sum += nums[right]
  while sum >= target:
    minLen = min(minLen, right - left + 1)  ← record before shrinking
    sum -= nums[left]
    left++

return minLen === Infinity ? 0 : minLen
```

## Initialization: Infinity
Starting at `Infinity` and returning `0` on no-match is cleaner than tracking a boolean flag.
`Math.min(Infinity, x) = x` for any x, so the first valid window size always overwrites it.

## Connections
- Complement to longest-subarray-sum-lte-k
- Used in: minimum window substring (different constraint but same shrink-while-valid structure)
- Important variant: binary search + prefix sums approach (O(n log n)) works for finding if any subarray has sum >= target — useful when values can be negative
