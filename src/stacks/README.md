# Stacks

**Status: Upcoming** — start after completing Sliding Window.

Stacks enforce Last-In-First-Out (LIFO) ordering. The key insight for stack problems:
when you see an element that "resolves" a previous element, pop and process the pair.
This pattern is called a monotonic stack.

## What you will practice

- LIFO ordering for matching problems (parentheses, tags)
- Monotonic stack for "next greater/smaller element" problems
- Histogram area computation
- Expression evaluation

## Planned problems

| Problem | Key technique |
|---------|--------------|
| Valid parentheses | Match open/close with stack |
| Daily temperatures | Monotonic decreasing stack |
| Largest rectangle in histogram | Monotonic stack |
| Evaluate reverse Polish notation | Operand stack |
| Min stack | Auxiliary min-tracking stack |
| Next greater element | Monotonic stack |
| Asteroid collision | Stack simulation |

## Key insight to internalize before starting

A **monotonic stack** maintains elements in sorted order. When a new element violates the order, pop and process elements until the order is restored. This gives O(n) solutions to problems that seem to require O(n²) comparisons.

## How to populate

Same folder structure as arrays: `problems/ solutions/ reference/ tests/ notes/`
