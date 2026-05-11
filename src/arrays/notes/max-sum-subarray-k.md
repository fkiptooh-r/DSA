# max-sum-subarray-k

## Pattern
Fixed-size sliding window — maintain a window of exactly k elements, slide one step at a time.

## Complexity
- Time: O(n) — one pass after the initial window
- Space: O(1)

## Key insight
When sliding the window one position right:
```
new sum = old sum + nums[right] - nums[right - k]
```

You add the element entering the window and subtract the element leaving it. This avoids recomputing the sum from scratch each step (which would be O(nk)).

## Sliding window mechanics
```
nums = [2, 1, 5, 1, 3, 2], k = 3

Initial window [2,1,5]: sum = 8
Slide → [1,5,1]: sum = 8 + 1 - 2 = 7
Slide → [5,1,3]: sum = 7 + 3 - 1 = 9  ← max
Slide → [1,3,2]: sum = 9 + 2 - 5 = 6
```

## When to use fixed vs variable window
- Fixed window (this problem): window size K is given, never changes
- Variable window (longest-subarray, min-size): window size changes to satisfy a constraint

## Connections
- Foundation for variable sliding window problems
- Generalization: maximum average subarray of size K
- Used in: string problems (anagram in string, permutation in string — window over characters)
