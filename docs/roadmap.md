# Learning Roadmap

A sequenced path from array fundamentals to advanced algorithmic patterns.
Each topic builds directly on the previous one.

---

## Topic 1 — Arrays

The foundation. Every other topic in this list uses arrays directly or conceptually.
Master the core patterns here before moving on.

### Phase 1 — Core array fluency
| Problem | File |
|---------|------|
| Find maximum | `arrays/problems/find-max.problem.md` |
| Second largest distinct value | `arrays/problems/second-largest.problem.md` |
| Running sum | `arrays/problems/running-sum.problem.md` |
| Frequency counting | `arrays/problems/frequency-count.problem.md` |

### Phase 2 — Membership and lookup
| Problem | File |
|---------|------|
| Contains duplicate | `arrays/problems/contains-duplicate.problem.md` |
| First unique element | `arrays/problems/first-unique.problem.md` |
| Two sum | `arrays/problems/two-sum.problem.md` |

### Phase 3 — Prefix sums
| Problem | File |
|---------|------|
| Range sum query | `arrays/problems/range-sum-query.problem.md` |
| Subarray sum equals target | `arrays/problems/subarray-sum-equals-target.problem.md` |
| Count subarrays with sum K | `arrays/problems/count-subarrays-sum-k.problem.md` |

### Phase 4 — Two pointers
| Problem | File |
|---------|------|
| Remove duplicates from sorted array | `arrays/problems/remove-duplicates-sorted.problem.md` |
| Move zeroes | `arrays/problems/move-zeroes.problem.md` |
| Two sum sorted | `arrays/problems/two-sum-sorted.problem.md` |
| Container with most water | `arrays/problems/container-with-most-water.problem.md` |

### Phase 5 — Sliding window
| Problem | File |
|---------|------|
| Maximum sum subarray of size K | `arrays/problems/max-sum-subarray-k.problem.md` |
| Longest subarray with sum <= K | `arrays/problems/longest-subarray-sum-lte-k.problem.md` |
| Minimum size subarray sum | `arrays/problems/min-size-subarray-sum.problem.md` |

### Phase 6 — Medium-level array patterns
| Problem | File |
|---------|------|
| Product of array except self | `arrays/problems/product-except-self.problem.md` |
| Maximum subarray (Kadane's) | `arrays/problems/max-subarray-kadane.problem.md` |
| Best time to buy and sell stock | `arrays/problems/best-time-buy-sell-stock.problem.md` |

---

## Topic 2 — Hash Maps

Prerequisite: Arrays (Phase 2 introduces hash map usage)

Core skills: frequency maps, complement lookups, grouping, caching intermediate results.

Problems will cover:
- Group anagrams
- Top K frequent elements
- Longest consecutive sequence
- Subarray sum divisible by K
- Four sum count

---

## Topic 3 — Sets

Prerequisite: Hash Maps

Core skills: membership testing in O(1), deduplication, intersection and difference operations.

Problems will cover:
- Intersection of two arrays
- Union find prerequisites
- Happy number
- Longest consecutive sequence (set approach)

---

## Topic 4 — Sliding Window

Prerequisite: Arrays (Phase 5), Sets

Core skills: variable and fixed window management, shrinking on constraint violation, frequency maps inside windows.

Problems will cover:
- Longest substring without repeating characters
- Minimum window substring
- Permutation in string
- Sliding window maximum
- Fruits into baskets

---

## Topic 5 — Stacks

Prerequisite: Arrays

Core skills: LIFO ordering, monotonic stack, matching open/close pairs, expression evaluation.

Problems will cover:
- Valid parentheses
- Daily temperatures
- Largest rectangle in histogram
- Evaluate reverse Polish notation
- Min stack

---

## Topic 6 — Queues

Prerequisite: Stacks

Core skills: FIFO ordering, BFS pattern, sliding window maximum with deque, circular buffers.

Problems will cover:
- Implement queue using stacks
- Sliding window maximum (deque)
- First unique character in stream
- Task scheduler

---

## Topic 7 — Binary Search

Prerequisite: Arrays (all phases)

Core skills: search space reduction, finding boundaries, applying binary search to non-obvious problems.

Problems will cover:
- Classic binary search
- First and last position in sorted array
- Search in rotated sorted array
- Find minimum in rotated sorted array
- Kth smallest element in sorted matrix
- Capacity to ship packages within D days

---

## Future Topics (planned)

| Topic | Key Patterns |
|-------|-------------|
| Trees | DFS, BFS, recursion, level-order traversal |
| Heaps | Top-K, median maintenance, priority queues |
| Graphs | DFS, BFS, topological sort, union find |
| Dynamic Programming | Memoization, tabulation, common subproblems |
| Tries | Prefix search, word dictionaries |
| Intervals | Merge, overlap detection, sweep line |
