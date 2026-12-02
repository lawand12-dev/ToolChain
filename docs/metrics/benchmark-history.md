# Benchmark History

Track retrieval, evaluation, and performance benchmarks over time. Add a row for each meaningful measurement (release, major catalog change, or eval update).

## Snapshots

| Date       | Commit / Release | Tests | Branch coverage | Retrieval (Recall@5 / MRR) | Notes                                                     |
| ---------- | ---------------- | ----: | --------------: | -------------------------- | --------------------------------------------------------- |
| 2026-12-02 | v2.1.0           |   164 |          83.85% | 1.00 / 1.00                | Baseline from roadmap/changelog; 10-query frozen eval set |

## How to update

- Run relevant quality gates: `npm test`, `npm run validate`, `npm run build`.
- Run eval/benchmark scripts when applicable (e.g. `npx tsx scripts/benchmark-scenarios.ts`).
- Record command/date/commit and link to PR or release.
- Add notes for regressions or methodology changes; do not compare incomparable runs silently.
