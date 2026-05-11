# running-sum

## Pattern
Prefix sum construction — each output element depends on the previous output element.

## Complexity
- Time: O(n)
- Space: O(n) for the result array (O(1) extra if done in-place)

## Key insight
`result[i] = result[i-1] + nums[i]`

The output is not built from input elements directly — it's built from the previous output plus the current input. This is a recurrence relation. Recognizing this pattern is the foundation for prefix sum queries.

## Why prefix sums matter
Once you have a prefix sum array, any range sum `[left, right]` is:
```
prefix[right + 1] - prefix[left]
```
This transforms `O(n)` range queries into `O(1)`. This idea is used in:
- range-sum-query (direct)
- subarray-sum-equals-target (implicit prefix sum with hash set)
- count-subarrays-sum-k (prefix sum with frequency map)

## Gotchas
- If you're building the prefix sum in-place, you lose the original array. Return a new array unless in-place is explicitly required.
- The "off-by-one" sentinel pattern: `prefix[0] = 0`, `prefix[i+1] = prefix[i] + nums[i]` makes range queries cleaner but requires a length-n+1 array.
