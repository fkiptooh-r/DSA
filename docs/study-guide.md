# Study Guide

How to use this repository effectively and build durable pattern recognition.

---

## The core principle

Reading solutions does not build the ability to write them. You build that ability through retrieval practice — attempting to produce the solution yourself, getting feedback on whether it was correct, then reinforcing or correcting your mental model.

This means every problem should be attempted before looking at the reference. Even a wrong attempt that you think through carefully is worth more than reading a perfect solution.

---

## How to approach each problem

### Step 1 — Understand the problem (5–10 min)
Open `problems/<name>.problem.md`. Read the problem statement, examples, and constraints carefully.

Ask yourself:
- What exactly is the input and output?
- What are the edge cases? (empty array, single element, all duplicates, negative numbers)
- What constraints tell me about the expected time complexity?

Write nothing yet.

### Step 2 — Think before coding (5–15 min)
Close the problem file. Think about the approach:

- What brute force would work? What is its complexity?
- Can I do better? What pattern might apply?
  - Linear scan? Two pointers? Hash map? Prefix sum? Sliding window?
- Walk through an example manually with the approach you're considering.

Only open `solutions/<name>.ts` once you have a plan.

### Step 3 — Implement (10–30 min)
Write your solution in `solutions/<name>.ts`. The stub has the function signature ready.

Do not look at `reference/<name>.ts`. Do not search online for hints.

Run the tests while you work:
```bash
pnpm test:watch src/arrays/tests/<name>.test.ts
```

The tests give immediate feedback. If something fails, read the failure message and reason through it.

### Step 4 — After solving (or after 30 min stuck)
Once the tests pass, or after you've spent 30 minutes without passing:

1. Open `notes/<name>.md` — read the complexity analysis and pattern notes
2. Open `reference/<name>.ts` — compare to your solution

Compare intentionally:
- Where did your approach differ?
- Is the reference more efficient? Why?
- Is your solution more readable? Could it be cleaner?
- What would you do differently on a similar problem?

### Step 5 — Update progress
Open `docs/progress.md`. Fill in the row for this problem.
- Mark the date you attempted it
- Mark whether you solved it unassisted
- Add a short personal note if you noticed something worth remembering

---

## How to review failed attempts

If you couldn't solve a problem:

1. Read the reference solution once, carefully
2. Close it
3. Wait 24 hours
4. Attempt the problem again from scratch, without looking at your previous attempt
5. If you solve it this time, mark it as "solved (2nd attempt)" in progress.md

Solving a problem after studying the reference is not cheating — but it requires the 24-hour gap and a fresh attempt to count as truly solved.

---

## How to build pattern recognition

Pattern recognition develops through deliberate labeling. After solving a problem, always ask: **what pattern does this use?**

The common patterns across this roadmap:

| Pattern | What it solves |
|---------|----------------|
| Linear scan | Finding a single value, tracking running state |
| Two pointers | In-place array manipulation, sorted-array search |
| Hash map | Complement lookup, frequency counting, grouping |
| Prefix sum | Range queries, subarray sum problems |
| Fixed sliding window | Optimal subarray of exact size K |
| Variable sliding window | Longest/shortest subarray satisfying a constraint |
| Monotonic stack | Next greater/smaller element, histogram areas |
| Binary search | Any problem where the search space can be halved |

When you read a new problem, before coding, explicitly label which pattern it most likely uses. Over time this labeling becomes automatic.

---

## Weekly practice structure

A sustainable routine for someone working full-time:

**Monday / Wednesday / Friday**
- 1 new problem per session
- Full solve attempt, notes review, reference comparison

**Saturday**
- Re-attempt 2–3 problems from earlier in the week that you struggled with
- No peeking at solutions — pure retrieval practice

**Sunday**
- Review your progress table for the week
- Read any notes for patterns you found unclear
- Update the roadmap if you're moving to a new phase

At this pace: ~3 problems/week = ~12/month = arrays complete in 7 weeks.

---

## When to move to the next topic

Move to the next topic when:
- You have solved at least 80% of the current topic's problems unassisted
- You can identify the correct pattern within 2–3 minutes of reading a new problem
- You can explain your solution's time and space complexity immediately

Do not move on because you've read all the notes. Move on because you can produce solutions.

---

## VS Code tips

Recommended workflow:
- Open `solutions/<name>.ts` in the editor
- Open `problems/<name>.problem.md` in a side panel (Cmd+\ or View → Editor Layout → Split Right)
- Run `pnpm test:watch src/arrays/tests/<name>.test.ts` in the integrated terminal

This gives you problem statement, solution file, and live test feedback all visible at once.
