# frequency-count

## Pattern
Hash map accumulation — single pass building a value → count map.

## Complexity
- Time: O(n)
- Space: O(k) where k = number of distinct values

## Key insight
`map.set(n, (map.get(n) ?? 0) + 1)` is the idiomatic pattern for incrementing a counter that may not yet exist. The `?? 0` default avoids a separate "does the key exist?" check.

## Why this matters
Frequency maps are used everywhere:
- **contains-duplicate**: check if any count > 1
- **first-unique**: find the first element with count == 1
- **two-sum**: store value → index mappings
- **anagram detection**: compare frequency maps of two strings
- **top K frequent elements**: build frequency map, then select by count

## Object vs Map
`Map<K, V>` is preferred over `Record<string, number>` for:
- Non-string keys (numbers, objects)
- Keys that might conflict with Object prototype (`constructor`, `toString`)
- Better iteration order guarantees (insertion order)

Use `Record<string, number>` only when keys are known strings and you need JSON serialization.

## Connections
- Foundation for: contains-duplicate, first-unique, group-anagrams, top-K-frequent
