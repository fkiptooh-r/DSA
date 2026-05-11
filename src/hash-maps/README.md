# Hash Maps

**Status: Upcoming** — start after completing all Arrays phases.

Hash maps provide O(1) average-case insert, lookup, and delete. They are the most universally applicable data structure in interview problems — if you can't solve something in O(n²), a hash map usually gets you to O(n).

## What you will practice

- Complement lookup (two-sum pattern generalized)
- Grouping by computed key (anagrams, equivalences)
- Frequency-based selection (top K, majority element)
- Subarray problems with modular arithmetic (sum divisible by K)
- Multi-source counting (four sum count)

## Planned problems

| Problem | Key technique |
|---------|--------------|
| Group anagrams | Sort chars as map key |
| Top K frequent elements | Frequency map + bucket sort or heap |
| Longest consecutive sequence | Set membership, O(n) start detection |
| Subarray sum divisible by K | Prefix sum + modular arithmetic |
| Four sum count | Split into two halves, count complement |
| Valid sudoku | Hash sets per row/col/box |
| Word pattern | Bijection check with two maps |

## How to populate this module

When you reach this topic, create the standard folder structure:

```
hash-maps/
  problems/
  solutions/
  reference/
  tests/
  notes/
```

Naming convention follows arrays: `group-anagrams.problem.md`, `group-anagrams.ts`, etc.
