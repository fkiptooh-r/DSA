# longest-subarray-sum-lte-k

## Pattern
Variable sliding window — expand right, shrink left when constraint violated.

## Complexity
- Time: O(n) — each element enters and leaves the window at most once
- Space: O(1)

## Key insight
For non-negative values:
- Adding an element always increases the sum → expand right is safe
- Removing an element always decreases the sum → shrink left restores validity

This monotonic relationship is what makes the sliding window correct. If values could be negative, adding one might decrease the sum and the "shrink when too large" invariant would break.

## Algorithm
```
left = 0, sum = 0, maxLen = 0

For each right:
  sum += nums[right]
  while sum > k:
    sum -= nums[left]
    left++
  maxLen = max(maxLen, right - left + 1)
```

## Amortized O(n) argument
`left` never decreases. Over the entire algorithm, `left` moves right at most n times total (once per element). `right` also moves n times. Total work: O(2n) = O(n).

## Constraints warning
This approach **requires non-negative values**. The problem states this explicitly. With negative numbers, you'd need prefix sums or a deque.

## Connections
- Mirror problem: min-size-subarray-sum (expand right, then aggressively shrink while still valid)
- Used in: fruits into baskets, longest substring with at most K distinct characters
