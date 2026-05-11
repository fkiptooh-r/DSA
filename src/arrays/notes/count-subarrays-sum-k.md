# count-subarrays-sum-k

## Pattern
Prefix sum + frequency map — count how many times each prefix sum has appeared.

## Complexity
- Time: O(n)
- Space: O(n)

## Key insight
This is subarray-sum-equals-target extended for counting. Instead of a Set (present/absent),
use a Map from prefix sum → number of times it has appeared.

For each position j, the number of subarrays ending at j with sum k equals the number of times
the prefix sum `(currentSum - k)` has appeared in earlier positions.

## Initialization: why `{0: 1}`
Start with `prefixCounts = Map { 0 → 1 }`.

This accounts for subarrays starting at index 0. Without it, if `currentSum === k` at some
position, `prefixCounts.get(currentSum - k)` = `prefixCounts.get(0)` would return `undefined`
and we'd miss counting that subarray.

## Walkthrough
```
nums = [1, 1, 1], k = 2

prefixCounts = {0:1}, count=0, sum=0

n=1: sum=1. check {0:1}.get(1-2=-1) → undefined → +0. Add sum=1 → {0:1, 1:1}
n=1: sum=2. check {0:1,1:1}.get(2-2=0) → 1 → count=1. Add sum=2 → {0:1,1:1,2:1}
n=1: sum=3. check map.get(3-2=1) → 1 → count=2. Add sum=3 → {...,3:1}

result: 2 ✓
```

## Connections
- Prerequisite: subarray-sum-equals-target
- Extends to: subarrays with sum divisible by K (use modulo on prefix sums)
- 2D version: count submatrices with sum k
