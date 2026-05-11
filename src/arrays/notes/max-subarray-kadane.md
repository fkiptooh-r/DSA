# max-subarray-kadane

## Pattern
Kadane's algorithm — greedy decision at each step: extend current subarray or start fresh.

## Complexity
- Time: O(n)
- Space: O(1)

## Key insight
At each position, you make a local greedy choice:
```
currentSum = max(nums[i], currentSum + nums[i])
```

If `currentSum + nums[i] < nums[i]`, then the entire sum up to this point is negative — it's better to start a new subarray here. If `currentSum` is positive, extending it can only help.

`maxSum` tracks the best `currentSum` seen across all positions.

## Walkthrough
```
nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]

          cs   maxS
-2:       -2   -2
1:    max(1, -2+1=-1)=1    → cs=1, maxS=1
-3:   max(-3, 1-3=-2)=-2  → cs=-2, maxS=1
4:    max(4, -2+4=2)=4     → cs=4, maxS=4
-1:   max(-1, 4-1=3)=3    → cs=3, maxS=4
2:    max(2, 3+2=5)=5      → cs=5, maxS=5
1:    max(1, 5+1=6)=6      → cs=6, maxS=6  ← [4,-1,2,1]
-5:   max(-5, 6-5=1)=1    → cs=1, maxS=6
4:    max(4, 1+4=5)=5      → cs=5, maxS=6

result: 6 ✓
```

## All-negative case
If all elements are negative, `currentSum` always resets to `nums[i]`. `maxSum` ends up as the largest (least negative) single element. Correctly returns a negative value.

## Connections
- Extends to: maximum subarray product (similar but track both min and max due to negatives)
- Used in: best-time-buy-sell-stock (Kadane applied to daily profit differences)
- 2D version: maximum rectangle sum in a matrix (reduce to 1D Kadane per column strip)
