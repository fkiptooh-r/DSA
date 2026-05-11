# DSA — Data Structures and Algorithms in TypeScript

A local-first, deliberate-practice repository for mastering DSA through executable solutions, structured notes, and a clear workflow.

---

## Philosophy

Passive reading does not build pattern recognition. This repo forces the loop that does:

1. **Read** the problem statement — constraints and examples only
2. **Write** your solution — no hints, no peeking
3. **Run** the tests — immediate pass/fail feedback
4. **Review** the notes — complexity, patterns, gotchas
5. **Compare** to the reference solution — only after solving or giving up
6. **Track** your progress — one line in the table, every problem

Repeat that loop for every problem, across every topic, until the patterns are automatic.

---

## Learning Roadmap

| # | Topic | Status |
|---|-------|--------|
| 1 | Arrays | Active |
| 2 | Hash Maps | Upcoming |
| 3 | Sets | Upcoming |
| 4 | Sliding Window | Upcoming |
| 5 | Stacks | Upcoming |
| 6 | Queues | Upcoming |
| 7 | Binary Search | Upcoming |
| 8 | Trees | Future |
| 9 | Heaps | Future |
| 10 | Graphs | Future |
| 11 | Dynamic Programming | Future |

See `docs/roadmap.md` for full phase-by-phase breakdown.

---

## Running Locally

```bash
# Install dependencies
pnpm install

# Run all tests
pnpm test

# Run tests in watch mode (re-runs on save)
pnpm test:watch

# Run tests for a specific topic
pnpm test:arrays

# Type check without running tests
pnpm typecheck
```

---

## How to Solve a Problem

Each problem lives in `src/<topic>/`. The workflow is always the same:

```
src/arrays/
  problems/find-max.problem.md   ← 1. read this
  solutions/find-max.ts          ← 2. write here (stub already set up)
  tests/find-max.test.ts         ← 3. run: pnpm test src/arrays/tests/find-max.test.ts
  notes/find-max.md              ← 4. review after solving
  reference/find-max.ts          ← 5. compare after reviewing
```

Practical command while working on a single problem:

```bash
pnpm test:watch src/arrays/tests/find-max.test.ts
```

This re-runs the test every time you save your solution file, giving a tight feedback loop.

---

## Tracking Progress

Update `docs/progress.md` after each problem. The table is intentionally manual — the act of updating it forces a moment of reflection.

---

## Repository Structure

```
dsa/
├── docs/
│   ├── roadmap.md        full learning path
│   ├── study-guide.md    how to study effectively
│   └── progress.md       your progress table
└── src/
    ├── shared/           types and utilities used across topics
    └── arrays/           first active module
        ├── problems/     problem statements (markdown)
        ├── solutions/    your implementations (TypeScript stubs)
        ├── reference/    reference solutions (look after solving)
        ├── tests/        test suites (import from solutions/)
        └── notes/        complexity and pattern notes (markdown)
```

---

## Forking This Repo

If you're using this as a starting point:

1. Fork or clone the repository
2. Delete the `reference/` folders if you want a clean challenge experience
3. Work through each topic in order — the roadmap is sequenced intentionally
4. Use `pnpm test:watch` while solving problems

The arrays module is fully bootstrapped with 20 problems across 6 phases. All other topics have their folder structure ready — populate them as you progress.

---

## Tech Stack

- **TypeScript 5** with strict mode + `noUncheckedIndexedAccess`
- **Vitest** for fast unit testing
- **pnpm** for package management
- **VS Code** recommended (`.vscode/` with recommended settings in `docs/`)
