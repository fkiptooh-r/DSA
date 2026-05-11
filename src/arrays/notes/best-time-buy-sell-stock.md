# best-time-buy-sell-stock

## Pattern
Single-pass greedy — track the minimum price seen so far, compute max profit at each step.

## Complexity
- Time: O(n)
- Space: O(1)

## Key insight
The maximum profit if you sell on day i is `prices[i] - minPriceSoFar`.
You don't need to know which day you bought — just the cheapest price seen before today.

As you iterate left to right:
1. Compute profit if you sell today: `prices[i] - minPrice`
2. Update `maxProfit` if this is better
3. Update `minPrice` if today is cheaper

The order matters: update `maxProfit` before `minPrice` (otherwise you'd consider buying and selling on the same day).

## Relation to Kadane's algorithm
This problem can be reframed as Kadane's on the daily profit differences:
```
diffs = [prices[i] - prices[i-1] for i in 1..n]
```
Finding the max subarray sum of `diffs` gives the same answer — it represents the best
contiguous sequence of days to hold the stock.

## Gotchas
- Return 0, not a negative number, when no profitable trade exists. The problem guarantees non-negative profit.
- Handling `prices.length === 1`: the loop doesn't execute, `maxProfit = 0`. Correct — you can't sell if you only have one price.

## Connections
- Generalizes to: best time to buy and sell with cooldown, with at most k transactions
- Built on the same min-tracking as: trapping rain water left boundary
