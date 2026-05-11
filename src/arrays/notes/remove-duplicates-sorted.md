# remove-duplicates-sorted

## Pattern
Two pointers (slow/fast) — one pointer marks the write position, one reads ahead.

## Complexity
- Time: O(n)
- Space: O(1) — in-place

## Key insight
Because the array is sorted, duplicates are always adjacent. You only need to write an element
when it differs from the element at the current write position.

```
slow (write) pointer: k
fast (read) pointer: i

nums = [0, 0, 1, 1, 2]

k=1 (first position is always unique)
i=1: nums[1]=0 == nums[0] (nums[k-1]) → skip
i=2: nums[2]=1 != nums[0] → write: nums[1]=1, k=2
i=3: nums[3]=1 == nums[1] → skip
i=4: nums[4]=2 != nums[1] → write: nums[2]=2, k=3

result: k=3, nums=[0,1,2,...]
```

## Why this works
The write pointer never overtakes the read pointer. Every time you write, you overwrite
a value that has already been "consumed" by the read pointer. No information is lost.

## Connections
- Core two-pointer pattern used in: move-zeroes (write non-zeros), remove element
- Variant: "remove duplicates allowing K occurrences" — track position relative to k-back, not 1-back
- Same idea in merge sort merge step: two sorted streams → one output stream
