# second-largest

## Pattern
Linear scan with two tracked variables (`first`, `second`).

## Complexity
- Time: O(n)
- Space: O(1)

## Key insight
The critical condition when updating `second`: the new value must be strictly less than `first` AND strictly different from `first`. Without the `!== first` check, duplicates of the maximum would incorrectly become the second-largest.

## Algorithm walkthrough
```
[9, 9, 5, 3]

first = -Inf, second = -Inf

n=9: 9 > first → second=-Inf, first=9
n=9: 9 == first → skip (neither branch)
n=5: 5 < first, 5 !== first, 5 > second → second=5
n=3: 3 < second → skip

result: second = 5 ✓
```

## Gotchas
- Initializing `first` and `second` to `-Infinity` allows the algorithm to handle all-negative arrays correctly.
- The return sentinel `second === -Infinity` detects the "no second distinct value" case.

## Connections
- Extends find-max with a second tracked variable
- Same idea generalizes to "top K values" using a min-heap of size K
