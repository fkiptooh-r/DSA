# Sliding Window

**Status: Upcoming** — start after completing Sets.

The sliding window technique applies to string and array problems where you need to find
a subarray or substring satisfying a constraint. You've seen it in Arrays (Phases 5–6).
This module focuses on harder variants with more complex window validity conditions.

## What you will practice

- Fixed-size windows over strings (anagram matching, permutation)
- Variable windows with character frequency constraints
- Deque-based windows (sliding window maximum)
- Multi-source window problems

## Planned problems

| Problem | Constraint type |
|---------|----------------|
| Longest substring without repeating characters | No duplicate characters |
| Minimum window substring | Contains all characters of pattern |
| Permutation in string | Fixed-size, anagram match |
| Longest substring with at most K distinct chars | Distinct count ≤ K |
| Sliding window maximum | Maximum in window (deque) |
| Fruits into baskets | At most 2 distinct values |
| Max consecutive ones III | At most K flips allowed |

## Prerequisite patterns (from Arrays)
- Fixed window: `max-sum-subarray-k`
- Variable window: `longest-subarray-sum-lte-k`, `min-size-subarray-sum`

## How to populate

Same folder structure as arrays: `problems/ solutions/ reference/ tests/ notes/`
