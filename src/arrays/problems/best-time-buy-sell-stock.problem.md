# Best Time to Buy and Sell Stock

## Problem

Given an array `prices` where `prices[i]` is the price of a stock on day `i`,
return the **maximum profit** from a single buy and sell.

You must buy before you sell. If no profit is possible, return `0`.

## Examples

```
Input:  [7, 1, 5, 3, 6, 4]
Output: 5   (buy at day 1 for 1, sell at day 4 for 6)

Input:  [7, 6, 4, 3, 1]
Output: 0   (prices only decrease — no profitable trade)

Input:  [1, 2]
Output: 1

Input:  [2, 4, 1, 7]
Output: 6   (buy at 1, sell at 7)
```

## Constraints

- `1 <= prices.length <= 10^5`
- `0 <= prices[i] <= 10^4`

## What to return

A `number` — maximum profit, minimum 0.

---

<details>
<summary>Hint 1</summary>

You want to maximize `sell_price - buy_price`, where the buy happens before the sell.

</details>

<details>
<summary>Hint 2</summary>

As you scan left to right, track the minimum price seen so far. At each day, the best profit
if you sell today is `prices[i] - minSoFar`. Track the maximum of those values.

</details>
