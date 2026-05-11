# Queues

**Status: Upcoming** — start after completing Stacks.

Queues enforce First-In-First-Out (FIFO) ordering. In algorithm problems, queues appear most
commonly as the data structure underlying BFS, and as deques (double-ended queues) for
sliding window maximum problems.

## What you will practice

- FIFO ordering and BFS scaffolding
- Monotonic deque for sliding window maximum
- Circular buffer design
- Stack/queue duality (implement one from the other)

## Planned problems

| Problem | Key technique |
|---------|--------------|
| Implement queue using stacks | Amortized O(1) with two stacks |
| Implement stack using queues | O(n) push or O(n) pop |
| Sliding window maximum | Monotonic deque |
| First unique character in stream | Queue + frequency map |
| Task scheduler | Greedy + queue simulation |
| Design hit counter | Sliding window queue |

## Deque as a superstructure
A deque (double-ended queue) supports push/pop from both ends in O(1). JavaScript's array
is not a true deque (shift/unshift are O(n)) — you'll want a linked-list deque implementation
from the shared utilities when you tackle sliding window maximum.

## How to populate

Same folder structure as arrays: `problems/ solutions/ reference/ tests/ notes/`
