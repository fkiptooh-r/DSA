# Arrays

The first and most foundational topic. Arrays underpin nearly every other data structure and algorithm pattern you will study.

**20 problems across 6 phases.**

---

## Phase breakdown

| Phase | Theme | Problems |
|-------|-------|----------|
| 1 | Core array fluency | find-max, second-largest, running-sum, frequency-count |
| 2 | Membership and lookup | contains-duplicate, first-unique, two-sum |
| 3 | Prefix sums | range-sum-query, subarray-sum-equals-target, count-subarrays-sum-k |
| 4 | Two pointers | remove-duplicates-sorted, move-zeroes, two-sum-sorted, container-with-most-water |
| 5 | Sliding window | max-sum-subarray-k, longest-subarray-sum-lte-k, min-size-subarray-sum |
| 6 | Medium patterns | product-except-self, max-subarray-kadane, best-time-buy-sell-stock |

---

## How to work through this module

```bash
# Run all array tests
pnpm test:arrays

# Watch a single problem while solving it
pnpm test:watch src/arrays/tests/find-max.test.ts
```

Solve phases in order. Phase 3 (prefix sums) introduces a technique used everywhere in competitive programming. Phase 4 and 5 introduce two-pointers and sliding window — these patterns appear constantly in interview problems.

---

## Patterns introduced here

- **Linear scan** — single pass, tracking running state (Phase 1)
- **Hash map complement lookup** — O(n) membership testing (Phase 2)
- **Prefix sums** — precompute cumulative totals for O(1) range queries (Phase 3)
- **Two pointers** — left and right pointers converging or both moving forward (Phase 4)
- **Fixed sliding window** — window of size K, slide one step at a time (Phase 5)
- **Variable sliding window** — expand right, shrink left when constraint violated (Phase 5)
- **Left/right prefix products** — build output from two passes, no division (Phase 6)
- **Kadane's algorithm** — optimal subarray sum in O(n) (Phase 6)

---

## File structure

```
arrays/
├── problems/    ← read before solving
├── solutions/   ← write your implementation here
├── reference/   ← look after solving
├── tests/       ← run to check your work
└── notes/       ← read after solving
```
